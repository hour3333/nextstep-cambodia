import "server-only";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireStaff, type SessionUser } from "@/lib/auth/session";
import { seedDataset } from "@/lib/data/seed";
import type { Dataset } from "@/lib/data/dataset";
import type { RefTable } from "./resources";

export type AdminContext = { mode: "local"; user: null } | { mode: "supabase"; user: SessionUser };

/** Local mode: read-only preview of seed data. Supabase mode: staff only. */
export async function adminContext(): Promise<AdminContext> {
  if (!isSupabaseConfigured()) return { mode: "local", user: null };
  return { mode: "supabase", user: await requireStaff() };
}

const SEED_TABLES: Record<string, keyof Dataset> = {
  provinces: "provinces",
  universities: "universities",
  campuses: "campuses",
  campus_points: "campusPoints",
  faculties: "faculties",
  departments: "departments",
  majors: "majors",
  programs: "programs",
  tuition_fees: "tuition",
  admission_requirements: "admissions",
  admission_periods: "admissionPeriods",
  scholarships: "scholarships",
  ranking_sources: "rankingSources",
  university_rankings: "rankings",
  facilities: "facilities",
  news: "news",
};

export type Row = Record<string, unknown> & { id: string };

export async function listRows(ctx: AdminContext, table: string): Promise<Row[]> {
  if (ctx.mode === "local") return ((seedDataset[SEED_TABLES[table]] ?? []) as unknown as Row[]).slice();
  const sb = (await createSupabaseServerClient())!;
  const { data, error } = await sb.from(table).select("*").limit(2000);
  if (error) throw new Error(error.message);
  return (data ?? []) as Row[];
}

export async function getRow(ctx: AdminContext, table: string, id: string): Promise<Row | null> {
  const rows = await listRows(ctx, table);
  return rows.find((r) => r.id === id) ?? null;
}

const REF_LABEL: Record<RefTable, string> = {
  universities: "name_en",
  campuses: "name_en",
  majors: "name_en",
  faculties: "name_en",
  provinces: "name_en",
  ranking_sources: "name",
};

/** id → label lookups for reference fields (campus labels include their university). */
export async function refOptions(ctx: AdminContext, tables: RefTable[]): Promise<Record<string, { id: string; label: string }[]>> {
  const out: Record<string, { id: string; label: string }[]> = {};
  const unis = tables.includes("campuses") || tables.includes("faculties") ? await listRows(ctx, "universities") : [];
  const uniName = new Map(unis.map((u) => [u.id, String(u.abbreviation ?? u.name_en)]));
  for (const t of new Set(tables)) {
    const rows = await listRows(ctx, t);
    out[t] = rows
      .map((r) => {
        const base = String(r[REF_LABEL[t]] ?? r.id);
        const owner = r.university_id ? uniName.get(String(r.university_id)) : null;
        return { id: r.id, label: owner ? `${owner} — ${base}` : base };
      })
      .sort((a, b) => a.label.localeCompare(b.label));
  }
  return out;
}
