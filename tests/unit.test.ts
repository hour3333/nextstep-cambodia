import { describe, expect, it } from "vitest";
import en from "@/lib/i18n/dictionaries/en";
import km from "@/lib/i18n/dictionaries/km";
import { fmt } from "@/lib/i18n/config";
import { seedDataset } from "@/lib/data/seed";
import { annualTuition, buildDetail, buildSummaries, type Dataset } from "@/lib/data/dataset";
import { filterUniversities, nearestCampusKm, paginate, parseDirectoryParams, sortUniversities, toQueryString } from "@/lib/data/filters";
import { recommendMajors } from "@/lib/content/quiz";
import { detectIntents, retrieve, composeSearchAnswer } from "@/lib/assistant/retrieval";
import { getResource } from "@/lib/admin/resources";
import { parseRecord } from "@/lib/admin/validation";
import { daysUntil, localized, seedId } from "@/lib/utils";
import type { TuitionFee } from "@/lib/data/types";
import { sharedNoteSuffix } from "@/components/university/tuition-table";

const summaries = buildSummaries(seedDataset);

/** Collect dotted key paths with their value kind. */
function shape(obj: unknown, prefix = ""): string[] {
  if (Array.isArray(obj)) return [`${prefix}:array`];
  if (obj && typeof obj === "object")
    return Object.entries(obj).flatMap(([k, v]) => shape(v, prefix ? `${prefix}.${k}` : k));
  return [`${prefix}:${typeof obj}`];
}

describe("i18n", () => {
  it("Khmer and English dictionaries have identical keys", () => {
    expect(shape(km).sort()).toEqual(shape(en).sort());
  });

  it("keeps the same placeholders in both languages", () => {
    const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
    const walk = (a: unknown, b: unknown, path: string) => {
      if (typeof a === "string") expect(placeholders(b as string), path).toBe(placeholders(a));
      else if (a && typeof a === "object" && !Array.isArray(a))
        Object.keys(a).forEach((k) => walk((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], `${path}.${k}`));
    };
    walk(en, km, "");
  });

  it("formats placeholders", () => {
    expect(fmt("Page {page} of {total}", { page: 2, total: 5 })).toBe("Page 2 of 5");
    expect(fmt("{missing} stays", {})).toBe("{missing} stays");
  });

  it("falls back to English when Khmer is missing", () => {
    expect(localized({ name_en: "A", name_km: "" }, "name", "km")).toBe("A");
    expect(localized({ name_en: "A", name_km: "ក" }, "name", "km")).toBe("ក");
    expect(localized({ name_en: null, name_km: null }, "name", "en")).toBeNull();
  });
});

describe("seed data integrity", () => {
  it("produces stable, unique, UUID-shaped ids", () => {
    expect(seedId("x")).toBe(seedId("x"));
    expect(seedId("x")).not.toBe(seedId("y"));
    expect(seedId("university:abc")).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-a[0-9a-f]{3}-[0-9a-f]{12}$/);
    const ids = [...seedDataset.universities, ...seedDataset.campuses, ...seedDataset.programs, ...seedDataset.majors].map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("references only existing provinces and majors", () => {
    const provinceIds = new Set(seedDataset.provinces.map((p) => p.id));
    const majorIds = new Set(seedDataset.majors.map((m) => m.id));
    seedDataset.universities.forEach((u) => expect(provinceIds.has(u.province_id), u.slug).toBe(true));
    seedDataset.campuses.forEach((c) => expect(c.province_id && provinceIds.has(c.province_id), c.name_en).toBe(true));
    seedDataset.programs.forEach((p) => expect(majorIds.has(p.major_id)).toBe(true));
  });

  it("never claims unverified starter data is verified", () => {
    const trust = [...seedDataset.universities, ...seedDataset.campuses, ...seedDataset.programs, ...seedDataset.scholarships];
    trust.forEach((r) => expect(r.verification_status).not.toBe("verified"));
    seedDataset.campuses.forEach((c) => expect(c.coordinate_accuracy).toBe("approximate"));
  });

  it("only seeds rankings from a named, linked third-party publisher, copied as printed", () => {
    const uniIds = new Set(seedDataset.universities.map((u) => u.id));
    const sources = new Map(seedDataset.rankingSources.map((s) => [s.id, s]));
    seedDataset.rankingSources.forEach((s) => {
      expect(s.url, s.name).toMatch(/^https?:\/\//);
      // Seeded rankings are never presented as official, and always explain their method in both languages.
      expect(s.kind, s.name).toBe("third_party");
      expect(s.methodology_en, s.name).toBeTruthy();
      expect(s.methodology_km, s.name).toBeTruthy();
    });
    const seen = new Set<string>();
    seedDataset.rankings.forEach((r) => {
      expect(sources.has(r.source_id), r.id).toBe(true);
      expect(uniIds.has(r.university_id), r.id).toBe(true);
      expect(r.source_url, r.id).toMatch(/^https?:\/\//);
      expect(r.verification_status, r.id).toBe("unverified");
      expect(r.rank != null && Number.isInteger(r.rank) && r.rank > 0, r.id).toBe(true);
      // One position per university, source and year; positions are the publisher's own (no duplicates).
      const key = `${r.source_id}:${r.year}:${r.university_id}`;
      expect(seen.has(key), r.id).toBe(false);
      seen.add(key);
    });
    const positions = seedDataset.rankings.map((r) => `${r.source_id}:${r.year}:${r.rank}`);
    expect(new Set(positions).size).toBe(positions.length);
  });

  it("contains no invented tuition or admission deadlines", () => {
    const uniIds = new Set(seedDataset.universities.map((u) => u.id));
    const sourced = [...seedDataset.tuition, ...seedDataset.admissions, ...seedDataset.admissionPeriods];
    expect(seedDataset.tuition.length).toBeGreaterThan(0);
    sourced.forEach((r) => {
      // Every fee, admission rule and deadline links its official source …
      expect(r.source_url, r.id).toMatch(/^https?:\/\//);
      // … stays unverified until an editor re-checks it …
      expect(r.verification_status, r.id).toBe("unverified");
      // … names its academic year in the admin format, or none at all …
      if (r.academic_year != null) expect(r.academic_year, r.id).toMatch(/^\d{4}-\d{4}$/);
      // … and belongs to a university in the directory.
      expect(uniIds.has(r.university_id), r.id).toBe(true);
    });
    // Fees without a USD amount must say why in both languages.
    seedDataset.tuition.filter((f) => f.amount_usd == null).forEach((f) => {
      expect(f.notes_en, f.id).toBeTruthy();
      expect(f.notes_km, f.id).toBeTruthy();
    });
    // Rows without an academic year must say so.
    seedDataset.tuition
      .filter((f) => f.academic_year == null)
      .forEach((f) => expect(f.notes_en, f.id).toMatch(/no academic year|starting in 2027|dated 2019/));
    // Any non-demo scholarship with a deadline links its source.
    seedDataset.scholarships
      .filter((s) => s.deadline && s.verification_status !== "demo")
      .forEach((s) => expect(s.source_url, s.slug).toMatch(/^https?:\/\//));
    const ids = [...seedDataset.tuition, ...seedDataset.admissions, ...seedDataset.admissionPeriods, ...seedDataset.scholarships].map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("shows a note shared by every fee row only once", () => {
    expect(sharedNoteSuffix(["Year 1. Same note here.", "Free. Same note here."])).toBe("Same note here.");
    expect(sharedNoteSuffix(["ឆ្នាំទី១។ កំណត់ចំណាំ។", "ឥតគិតថ្លៃ។ កំណត់ចំណាំ។"])).toBe("កំណត់ចំណាំ។");
    // Never cut a sentence in half.
    expect(sharedNoteSuffix(["Paid once.", "Paid twice."])).toBeNull();
    expect(sharedNoteSuffix(["Only one."])).toBeNull();
  });

  it("lists ITC's faculties and departments, each tied to a real faculty", () => {
    const itc = buildDetail(seedDataset, summaries.find((u) => u.slug === "institute-of-technology-of-cambodia")!);
    expect(itc.faculties.length).toBe(5);
    const names = itc.faculties.flatMap((f) => f.departments.map((d) => d.name_en)).join(" | ");
    ["GEE", "GIM", "GIC", "GTR", "AMS", "GCI", "GAR", "GTI"].forEach((code) => expect(names).toContain(code));
    const facultyIds = new Set(seedDataset.faculties.map((f) => f.id));
    seedDataset.departments.forEach((d) => expect(facultyIds.has(d.faculty_id), d.name_en).toBe(true));
    seedDataset.departments.forEach((d) => expect(d.name_km, d.name_en).toBeTruthy());
  });

  it("never advertises a conditional free tier as a university's starting price", () => {
    const aeu = summaries.find((u) => u.slug === "asia-euro-university")!;
    expect(aeu.min_tuition_usd).toBe(290);
  });

  it("keeps campus coordinates inside Cambodia, and paired or empty", () => {
    seedDataset.campuses.forEach((c) => expect(c.lat == null, c.name_en).toBe(c.lng == null));
    seedDataset.campuses.filter((c) => c.lat != null && c.lng != null).forEach((c) => {
      expect(c.lat!).toBeGreaterThan(9.5);
      expect(c.lat!).toBeLessThan(14.8);
      expect(c.lng!).toBeGreaterThan(102.3);
      expect(c.lng!).toBeLessThan(107.7);
    });
  });
});

describe("directory filters", () => {
  it("parses the new finder filters safely", () => {
    const p = parseDirectoryParams({ ministry: "mlvt", open: "1", fees: "1", near: "11.5564,104.9282", sort: "distance" });
    expect(p).toMatchObject({ ministry: "mlvt", open: true, fees: true, sort: "distance" });
    // Location is rounded to ~1 km before it is used or put back in a URL.
    expect(p.near).toEqual({ lat: 11.56, lng: 104.93 });
    expect(toQueryString(p)).toContain("near=11.56%2C104.93");
    expect(parseDirectoryParams({ ministry: "nope" }).ministry).toBeUndefined();
    expect(parseDirectoryParams({ near: "abc" }).near).toBeUndefined();
    // "Nearest" without a location falls back to A–Z.
    expect(parseDirectoryParams({ sort: "distance" }).sort).toBe("name");
    expect(parseDirectoryParams({ sort: "drop table" }).sort).toBe("name");
  });

  it("shows only schools whose application window is open on the given day", () => {
    const nov13 = new Date("2026-11-13T05:00:00Z");
    const open = filterUniversities(summaries, { open: true }, nov13).map((u) => u.slug);
    expect(open).toContain("national-university-of-management"); // 3 Aug – 3 Dec 2026
    expect(open).toContain("paragon-international-university"); // semester 1 closes 15 Nov
    expect(open).not.toContain("cambodia-academy-of-digital-technology"); // closed 30 Sep
    const dec10 = new Date("2026-12-10T05:00:00Z");
    expect(filterUniversities(summaries, { open: true }, dec10).map((u) => u.slug)).not.toContain("national-university-of-management");
  });

  it("filters by published fees and by supervising ministry", () => {
    const fees = filterUniversities(summaries, { fees: true });
    expect(fees.length).toBe(22);
    expect(fees.every((u) => u.fee_count > 0)).toBe(true);
    const mlvt = filterUniversities(summaries, { ministry: "mlvt" });
    expect(mlvt.length).toBeGreaterThan(0);
    expect(mlvt.every((u) => u.type === "public" && u.supervising_ministry === "mlvt")).toBe(true);
  });

  it("sorts by lowest fee and by distance, putting unknown values last", () => {
    const byFee = filterUniversities(summaries, { sort: "tuition" });
    const priced = byFee.filter((u) => u.min_tuition_usd != null);
    expect(byFee.slice(0, priced.length)).toEqual(priced);
    priced.slice(1).forEach((u, i) => expect(u.min_tuition_usd!).toBeGreaterThanOrEqual(priced[i].min_tuition_usd!));

    const battambang = { lat: 13.1, lng: 103.2 };
    const byDistance = filterUniversities(summaries, { sort: "distance", near: battambang });
    const first = byDistance[0];
    expect(first.campus_coords.length).toBeGreaterThan(0);
    expect(nearestCampusKm(first, battambang)!).toBeLessThan(20);
    const unmapped = byDistance.filter((u) => u.campus_coords.length === 0);
    expect(byDistance.slice(byDistance.length - unmapped.length)).toEqual(unmapped);
  });

  it("parses and sanitises search params", () => {
    expect(parseDirectoryParams({ type: "public", page: "3", maxTuition: "abc", sort: "evil" })).toMatchObject({
      type: "public",
      page: 3,
      maxTuition: undefined,
      sort: "name",
    });
    expect(parseDirectoryParams({ type: "other" }).type).toBeUndefined();
  });

  it("searches across names, abbreviations, majors and provinces in both languages", () => {
    expect(filterUniversities(summaries, { q: "RUPP" }).map((u) => u.abbreviation)).toEqual(["RUPP"]);
    expect(filterUniversities(summaries, { q: "បាត់ដំបង" }).length).toBeGreaterThan(0);
    expect(filterUniversities(summaries, { q: "computer science" }).every((u) => u.majors.some((m) => m.slug === "computer-science"))).toBe(true);
  });

  it("keeps every researched record linked to a source", () => {
    seedDataset.universities.forEach((u) => expect(u.source_url, u.slug).toMatch(/^https?:\/\//));
    expect(seedDataset.universities.length).toBeGreaterThanOrEqual(40);
  });

  it("matches a province through branch campuses", () => {
    const siemReap = filterUniversities(summaries, { province: "siem-reap" }).map((u) => u.abbreviation);
    expect(siemReap).toEqual(expect.arrayContaining(["USEA", "AU", "BBU", "PUC"]));
  });

  it("filters by province, type and major together", () => {
    const r = filterUniversities(summaries, { province: "phnom-penh", type: "private", major: "computer-science" });
    expect(r.length).toBeGreaterThan(0);
    r.forEach((u) => {
      expect(u.province?.slug).toBe("phnom-penh");
      expect(u.type).toBe("private");
    });
  });

  it("excludes universities without tuition data when a budget is set", () => {
    const within = filterUniversities(summaries, { maxTuition: 1000 });
    expect(within.length).toBeGreaterThan(0);
    within.forEach((u) => expect(u.min_tuition_usd!).toBeLessThanOrEqual(1000));
    // RUPP publishes no official fee, so a budget filter never shows it.
    expect(within.some((u) => u.slug === "royal-university-of-phnom-penh")).toBe(false);
  });

  it("sorts by published rank and never invents ranks", () => {
    // A university has a rank only if a seeded ranking row gives it one. When several publishers rank it,
    // the newest edition is shown (never a merged or averaged number), labelled with its publisher.
    const sourceName = new Map(seedDataset.rankingSources.map((s) => [s.id, s.name]));
    const published = new Map<string, { rank: number; source: string; year: number }>();
    [...seedDataset.rankings]
      .sort((a, b) => a.year - b.year || b.rank! - a.rank!)
      .forEach((r) => published.set(r.university_id, { rank: r.rank!, source: sourceName.get(r.source_id)!, year: r.year }));
    summaries.forEach((u) => expect(u.best_rank, u.name_en).toEqual(published.get(u.id) ?? null));
    // Both publishers are seeded and kept apart.
    expect(new Set(seedDataset.rankings.map((r) => r.source_id)).size).toBe(seedDataset.rankingSources.length);
    const sorted = sortUniversities(summaries, "ranking");
    const ranked = sorted.filter((u) => u.best_rank != null);
    const unranked = sorted.filter((u) => u.best_rank == null);
    // Ranked first, in the publisher's order; then everyone else alphabetically, never placed by a made-up number.
    expect(sorted.slice(0, ranked.length)).toEqual(ranked);
    const ranks = ranked.map((u) => u.best_rank!.rank);
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
    expect(unranked.map((u) => u.name_en)).toEqual([...unranked.map((u) => u.name_en)].sort((a, b) => a.localeCompare(b)));
  });

  it("ranks published ranks first, then alphabetically", () => {
    const ds: Dataset = {
      ...seedDataset,
      rankingSources: [{ id: "s1", name: "Example Ranking", url: "https://example.org", kind: "third_party", methodology_en: null, methodology_km: null }],
      rankings: [
        { id: "r1", university_id: seedId("university:angkor-university"), source_id: "s1", year: 2026, rank: 2, rank_label: null, subject: null, source_url: null, verification_status: "verified", last_verified_at: null, academic_year: null, verified_by: null },
        { id: "r2", university_id: seedId("university:national-university-of-battambang"), source_id: "s1", year: 2026, rank: 1, rank_label: null, subject: null, source_url: null, verification_status: "verified", last_verified_at: null, academic_year: null, verified_by: null },
      ],
    };
    const sorted = sortUniversities(buildSummaries(ds), "ranking");
    expect(sorted.slice(0, 2).map((u) => u.abbreviation)).toEqual(["NUBB", "AU"]);
  });

  it("paginates and clamps pages", () => {
    const p = paginate(Array.from({ length: 20 }, (_, i) => i), 99, 9);
    expect(p).toMatchObject({ page: 3, totalPages: 3, total: 20 });
    expect(p.items).toEqual([18, 19]);
  });

  it("round-trips query strings", () => {
    expect(toQueryString({ q: "it", type: "public", sort: "name", page: 1 })).toBe("?q=it&type=public");
    expect(toQueryString({ q: "it" }, { page: 2 })).toBe("?q=it&page=2");
  });
});

describe("dataset builders", () => {
  it("annualises tuition only when it is honest to do so", () => {
    const base = { fee_type: "tuition", amount_usd: 500 } as TuitionFee;
    expect(annualTuition({ ...base, period: "year" })).toBe(500);
    expect(annualTuition({ ...base, period: "semester" })).toBe(1000);
    expect(annualTuition({ ...base, period: "credit" })).toBeNull();
    expect(annualTuition({ ...base, fee_type: "registration", period: "year" })).toBeNull();
  });

  it("never exposes unverified campus points", () => {
    const campus = seedDataset.campuses.find((c) => c.lat != null)!;
    const ds: Dataset = {
      ...seedDataset,
      campusPoints: [
        { id: "p1", campus_id: campus.id, kind: "library", name_en: "Library", name_km: "បណ្ណាល័យ", lat: campus.lat!, lng: campus.lng!, verified: false, source_url: null },
        { id: "p2", campus_id: campus.id, kind: "entrance", name_en: "Gate", name_km: "ច្រកចូល", lat: campus.lat!, lng: campus.lng!, verified: true, source_url: null },
      ],
    };
    const summary = buildSummaries(ds).find((u) => u.id === campus.university_id)!;
    const detail = buildDetail(ds, summary);
    expect(detail.campuses[0].points.map((p) => p.id)).toEqual(["p2"]);
  });
});

describe("major quiz", () => {
  it("recommends computing majors for technology answers", () => {
    const top = recommendMajors(seedDataset.majors, ["technology", "technology", "math"]);
    expect(top[0].major.slug).toBe("computer-science");
    expect(top.map((r) => r.major.slug)).toContain("information-technology");
  });
  it("returns nothing when no interests match", () => {
    expect(recommendMajors(seedDataset.majors, [])).toEqual([]);
  });
});

describe("assistant retrieval", () => {
  it("detects intents in English and Khmer", () => {
    expect(detectIntents("Which universities offer scholarships?").scholarship).toBe(true);
    expect(detectIntents("តើមានអាហារូបករណ៍អ្វីខ្លះ?").scholarship).toBe(true);
    expect(detectIntents("What documents do I need?").documents).toBe(true);
    expect(detectIntents("Which university fits my budget?").budget).toBe(true);
  });

  it("answers major questions only with universities that report the major", () => {
    const sections = retrieve(seedDataset, "Which universities offer Computer Science?", "en");
    const cs = sections.find((s) => s.heading === "Computer Science")!;
    expect(cs).toBeDefined();
    const expected = summaries.filter((u) => u.majors.some((m) => m.slug === "computer-science"));
    expected.forEach((u) => expect(cs.lines.join(" ")).toContain(u.name_en));
    expect(cs.sources[0].url).toBe("/majors/computer-science");
  });

  it("does not match aliases inside other words", () => {
    const headings = retrieve(seedDataset, "Which universities are in Battambang?", "en").map((s) => s.heading);
    expect(headings).toEqual(["Battambang"]);
  });

  it("recognises capitalised abbreviations only", () => {
    expect(retrieve(seedDataset, "Where can I study IT?", "en").map((s) => s.heading)).toContain("Information Technology");
    expect(retrieve(seedDataset, "is it expensive to study?", "en").map((s) => s.heading)).not.toContain("Information Technology");
  });

  it("finds universities by province in Khmer", () => {
    const sections = retrieve(seedDataset, "តើមានសាកលវិទ្យាល័យណាខ្លះនៅបាត់ដំបង?", "km");
    expect(sections.some((s) => s.lines.join(" ").includes("វិទ្យាស្ថានគរុកោសល្យបាត់ដំបង"))).toBe(true);
  });

  it("says tuition is unavailable instead of inventing prices", () => {
    const empty: Dataset = { ...seedDataset, tuition: [] };
    const answer = composeSearchAnswer(retrieve(empty, "Which university is cheapest for my budget?", "en"));
    expect(answer).toContain("No verified tuition data");
    expect(answer).not.toMatch(/\$\d/);
  });

  it("quotes only published tuition, with caveats and a source per university", () => {
    const sections = retrieve(seedDataset, "Which university is cheapest for my budget?", "en");
    const tuition = sections.find((s) => s.heading === "Tuition")!;
    expect(tuition.lines.join(" ")).toMatch(/not yet verified/);
    const listed = tuition.lines.filter((l) => l.includes(": from $"));
    expect(listed.length).toBeGreaterThan(0);
    expect(tuition.sources.filter((s) => s.title.includes("tuition source"))).toHaveLength(listed.length);
  });

  it("labels demo scholarships", () => {
    const answer = composeSearchAnswer(retrieve(seedDataset, "Which scholarships are available?", "en"));
    expect(answer).toContain("DEMO");
  });

  it("falls back to the admission guide for unknown questions", () => {
    const s = retrieve(seedDataset, "hello", "en");
    expect(s.at(-1)?.heading).toBe("Steps to apply after Bac II");
  });
});

describe("admin validation", () => {
  const scholarships = getResource("scholarships")!;
  const form = (entries: Record<string, string>) => {
    const f = new FormData();
    Object.entries(entries).forEach(([k, v]) => f.set(k, v));
    return f;
  };
  const valid = {
    slug: "new-scholarship",
    provider_en: "P",
    provider_km: "P",
    name_en: "N",
    name_km: "N",
    verification_status: "unverified",
  };

  it("accepts a valid record and converts lists", () => {
    const { data, errors } = parseRecord(scholarships, form({ ...valid, documents_en: "ID\n\nPhoto " }), "Admin");
    expect(errors).toEqual({});
    expect(data.documents_en).toEqual(["ID", "Photo"]);
    expect(data.deadline).toBeNull();
  });

  it("rejects bad slugs, URLs and dates", () => {
    const { errors } = parseRecord(scholarships, form({ ...valid, slug: "Bad Slug", application_url: "javascript:alert(1)", deadline: "31/01/2027" }), "Admin");
    expect(Object.keys(errors).sort()).toEqual(["application_url", "deadline", "slug"]);
  });

  it("requires a source URL to mark a record verified and stamps the verifier", () => {
    expect(parseRecord(scholarships, form({ ...valid, verification_status: "verified" }), "Admin").errors.source_url).toBeDefined();
    const ok = parseRecord(scholarships, form({ ...valid, verification_status: "verified", source_url: "https://moeys.gov.kh" }), "Dara", new Date("2026-11-13T00:00:00Z"));
    expect(ok.errors).toEqual({});
    expect(ok.data).toMatchObject({ verified_by: "Dara", last_verified_at: "2026-11-13" });
  });

  it("ignores fields that are not whitelisted", () => {
    const { data } = parseRecord(scholarships, form({ ...valid, id: "x", role: "admin" }), "Admin");
    expect(data).not.toHaveProperty("role");
    expect(data).not.toHaveProperty("id");
  });

  it("requires a rank or rank label for rankings", () => {
    const rankings = getResource("university_rankings")!;
    const { errors } = parseRecord(rankings, form({ university_id: seedId("u"), source_id: seedId("s"), year: "2026", verification_status: "unverified" }), "Admin");
    expect(errors.rank).toBeDefined();
  });
});

describe("dates", () => {
  it("counts days in Phnom Penh time", () => {
    const now = new Date("2026-11-13T20:00:00Z"); // already 14 Nov in Phnom Penh
    expect(daysUntil("2026-11-14", now)).toBe(0);
    expect(daysUntil("2026-11-20", now)).toBe(6);
    expect(daysUntil("2026-11-13", now)).toBe(-1);
  });
});

describe("date formatting", () => {
  it("formats deterministically in both languages without relying on Intl locale data", async () => {
    const { formatDate } = await import("@/lib/utils");
    expect(formatDate("2027-01-31", "en")).toBe("31 Jan 2027");
    expect(formatDate("2027-01-31", "km")).toBe("31 មករា 2027");
    // Timestamps are shown in Phnom Penh time (UTC+7).
    expect(formatDate("2026-10-31T18:00:00Z", "en")).toBe("1 Nov 2026");
    expect(formatDate("not a date", "en")).toBeNull();
  });
});

describe("university logos", () => {
  it("every logo belongs to a real university, has an official http(s) source URL and a file on disk", async () => {
    const { logoSources } = await import("@/lib/data/seed/logos");
    const { existsSync } = await import("node:fs");
    const { join } = await import("node:path");
    const slugs = new Set(seedDataset.universities.map((u) => u.slug));
    for (const [slug, source] of Object.entries(logoSources)) {
      expect(slugs.has(slug), slug).toBe(true);
      expect(/^https?:\/\//.test(source), slug).toBe(true);
      expect(existsSync(join(process.cwd(), "public", "logos", `${slug}.webp`)), slug).toBe(true);
    }
  });

  it("universities without a sourced logo fall back to the monogram (logo_url null)", () => {
    const withLogo = seedDataset.universities.filter((u) => u.logo_url);
    expect(withLogo.length).toBeGreaterThan(0);
    for (const u of withLogo) expect(u.logo_url).toBe(`/logos/${u.slug}.webp`);
  });
});

describe("assistant rate limiting", () => {
  it("ignores a client-chosen first X-Forwarded-For entry", async () => {
    const { clientIp } = await import("@/lib/rate-limit");
    // Vercel sets x-real-ip itself; a spoofed XFF value must not change the key.
    expect(clientIp(new Headers({ "x-real-ip": "1.1.1.1", "x-forwarded-for": "9.9.9.9" }))).toBe("1.1.1.1");
    // Without x-real-ip, only the proxy-appended (last) entry counts.
    expect(clientIp(new Headers({ "x-forwarded-for": "9.9.9.9, 2.2.2.2" }))).toBe("2.2.2.2");
    // Cloudflare sets cf-connecting-ip itself.
    expect(clientIp(new Headers({ "cf-connecting-ip": "3.3.3.3", "x-forwarded-for": "9.9.9.9" }))).toBe("3.3.3.3");
    expect(clientIp(new Headers())).toBe("local");
  });

  it("limits per key within the window and forgets old hits", async () => {
    const { createLimiter } = await import("@/lib/rate-limit");
    const limited = createLimiter(2, 1000, 1);
    expect([limited("a", 0), limited("a", 1), limited("a", 2)]).toEqual([false, false, true]);
    expect(limited("b", 3)).toBe(false);
    // After the window passes, "a" is allowed again and expired keys are pruned.
    expect(limited("a", 5000)).toBe(false);
  });
});
