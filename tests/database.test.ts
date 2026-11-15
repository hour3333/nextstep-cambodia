/**
 * Runs the real SQL migrations + generated seed on PGlite (Postgres in WASM)
 * and checks constraints and Row Level Security behave as intended.
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { seedId } from "@/lib/utils";

const root = path.resolve(import.meta.dirname, "..");
const read = (p: string) => readFileSync(path.join(root, p), "utf8");

let db: PGlite;
const STUDENT = "11111111-1111-4111-a111-111111111111";
const OTHER = "22222222-2222-4222-a222-222222222222";
const ADMIN = "33333333-3333-4333-a333-333333333333";
const RUPP = seedId("university:royal-university-of-phnom-penh");

/** Run a callback as a given Postgres role / auth user, then reset. */
async function as<T>(role: "anon" | "authenticated", uid: string | null, fn: () => Promise<T>): Promise<T> {
  await db.exec(`set role ${role}; select set_config('request.jwt.claim.sub', '${uid ?? ""}', false);`);
  try {
    return await fn();
  } finally {
    await db.exec(`reset role; select set_config('request.jwt.claim.sub', '', false);`);
  }
}

beforeAll(async () => {
  db = new PGlite();
  await db.exec(read("tests/supabase-shim.sql"));
  for (const f of readdirSync(path.join(root, "supabase/migrations")).sort()) {
    await db.exec(read(`supabase/migrations/${f}`));
  }
  await db.exec(read("supabase/seed.sql"));
  await db.exec(`
    insert into auth.users (id, email, raw_user_meta_data) values
      ('${STUDENT}', 's@example.com', '{"full_name":"Sok Dara"}'),
      ('${OTHER}', 'o@example.com', '{"full_name":"Other Student"}'),
      ('${ADMIN}', 'a@example.com', '{"full_name":"Admin User"}');
    update profiles set role = 'admin' where id = '${ADMIN}';
  `);
}, 60_000);

afterAll(async () => db?.close());

describe("schema and seed", () => {
  it("loads the seed data", async () => {
    const r = await db.query<{ n: number }>("select count(*)::int as n from universities");
    expect(r.rows[0].n).toBeGreaterThanOrEqual(15);
    const p = await db.query<{ n: number }>("select count(*)::int as n from provinces");
    expect(p.rows[0].n).toBe(25);
  });

  it("creates a profile for each new auth user", async () => {
    const r = await db.query<{ full_name: string; role: string }>(`select full_name, role from profiles where id = '${STUDENT}'`);
    expect(r.rows[0]).toEqual({ full_name: "Sok Dara", role: "student" });
  });

  it("rejects a verified university without a source URL", async () => {
    await expect(db.exec(`update universities set verification_status = 'verified', source_url = null where id = '${RUPP}'`)).rejects.toThrow();
  });

  it("rejects coordinates outside Cambodia", async () => {
    await expect(db.exec(`update campuses set lat = 48.8 where university_id = '${RUPP}'`)).rejects.toThrow();
  });

  it("allows at most three universities in a saved comparison", async () => {
    await expect(
      db.exec(`insert into saved_comparisons (user_id, name, university_ids) values ('${STUDENT}', 'x', array[gen_random_uuid(), gen_random_uuid(), gen_random_uuid(), gen_random_uuid()])`),
    ).rejects.toThrow();
  });
});

describe("row level security", () => {
  it("lets anonymous visitors read the catalogue but not write it", async () => {
    await as("anon", null, async () => {
      const r = await db.query("select id from universities");
      expect(r.rows.length).toBeGreaterThan(0);
      await expect(db.exec(`update universities set name_en = 'Hacked' where id = '${RUPP}'`)).resolves.toBeDefined();
    });
    // The update above must have matched zero rows under RLS.
    const r = await db.query<{ name_en: string }>(`select name_en from universities where id = '${RUPP}'`);
    expect(r.rows[0].name_en).toBe("Royal University of Phnom Penh");
  });

  it("blocks students from writing catalogue data", async () => {
    await as("authenticated", STUDENT, async () => {
      await expect(
        db.exec(`insert into news (slug, category, title_en, title_km, summary_en, summary_km, body_en, body_km) values ('x', 'guide', 'a', 'a', 'a', 'a', 'a', 'a')`),
      ).rejects.toThrow(/row-level security/);
    });
  });

  it("lets staff write catalogue data", async () => {
    await as("authenticated", ADMIN, async () => {
      await db.exec(`update universities set phone = '+855 00 000 000' where id = '${RUPP}'`);
    });
    const r = await db.query<{ phone: string }>(`select phone from universities where id = '${RUPP}'`);
    expect(r.rows[0].phone).toBe("+855 00 000 000");
  });

  it("keeps applications private to their owner", async () => {
    await as("authenticated", STUDENT, async () => {
      await db.exec(`insert into applications (user_id, university_id, program_label) values ('${STUDENT}', '${RUPP}', 'Computer Science')`);
      await expect(
        db.exec(`insert into applications (user_id, university_id, program_label) values ('${OTHER}', '${RUPP}', 'Spoofed')`),
      ).rejects.toThrow(/row-level security/);
    });
    const other = await as("authenticated", OTHER, () => db.query("select * from applications"));
    expect(other.rows).toHaveLength(0);
    const own = await as("authenticated", STUDENT, () => db.query("select * from applications"));
    expect(own.rows).toHaveLength(1);
  });

  it("prevents students from promoting themselves", async () => {
    await as("authenticated", STUDENT, async () => {
      await expect(db.exec(`update profiles set role = 'admin' where id = '${STUDENT}'`)).rejects.toThrow(/Only admins/);
      await db.exec(`update profiles set bac_year = 2026 where id = '${STUDENT}'`);
    });
    const r = await db.query<{ role: string; bac_year: number }>(`select role, bac_year from profiles where id = '${STUDENT}'`);
    expect(r.rows[0]).toEqual({ role: "student", bac_year: 2026 });
  });

  it("hides other users' profiles from students", async () => {
    const r = await as("authenticated", STUDENT, () => db.query("select id from profiles"));
    expect(r.rows).toHaveLength(1);
  });

  it("forces new reviews to pending and only publishes approved ones", async () => {
    await as("authenticated", STUDENT, async () => {
      await db.exec(
        `insert into student_reviews (university_id, user_id, rating, comment, status) values ('${RUPP}', '${STUDENT}', 5, 'A long enough comment about the campus.', 'approved')`,
      );
    });
    const pending = await db.query<{ status: string; author_name: string }>(`select status, author_name from student_reviews where user_id = '${STUDENT}'`);
    expect(pending.rows[0]).toEqual({ status: "pending", author_name: "Sok" });

    const before = await as("anon", null, () => db.query("select * from public_reviews"));
    expect(before.rows).toHaveLength(0);

    await as("authenticated", ADMIN, () => db.exec(`update student_reviews set status = 'approved' where user_id = '${STUDENT}'`));
    const after = await as("anon", null, () => db.query<Record<string, unknown>>("select * from public_reviews"));
    expect(after.rows).toHaveLength(1);
    expect(after.rows[0]).not.toHaveProperty("user_id");
  });

  it("restricts staff RPCs", async () => {
    await as("authenticated", STUDENT, async () => {
      await expect(db.query("select admin_stats()")).rejects.toThrow(/forbidden/);
    });
    const stats = await as("authenticated", ADMIN, () => db.query<{ s: { users: number } }>("select admin_stats() as s"));
    expect(stats.rows[0].s.users).toBe(3);

    const sent = await as("authenticated", ADMIN, () => db.query<{ n: number }>("select broadcast_notification('Hello', null, '/scholarships') as n"));
    expect(sent.rows[0].n).toBe(2); // two students
    const mine = await as("authenticated", STUDENT, () => db.query("select * from notifications"));
    expect(mine.rows).toHaveLength(1);
  });

  it("lets students only mark notifications as read", async () => {
    await as("authenticated", STUDENT, async () => {
      await db.exec(`update notifications set read_at = now() where user_id = '${STUDENT}'`);
      await expect(db.exec(`update notifications set title = 'changed' where user_id = '${STUDENT}'`)).rejects.toThrow(/permission denied/);
    });
  });
});
