import "server-only";
import { cache } from "react";
import { createSupabasePublicClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { buildDetail, buildSummaries, type Dataset } from "./dataset";
import { seedDataset } from "./seed";
import type { UniversityDetail, UniversitySummary } from "./types";

export type DataMode = "supabase" | "local";

export const dataMode = (): DataMode => (isSupabaseConfigured() ? "supabase" : "local");

/** Table name → Dataset key. Order is irrelevant; all are fetched in parallel. */
const TABLES = {
  provinces: "provinces",
  universities: "universities",
  campuses: "campuses",
  campusPoints: "campus_points",
  faculties: "faculties",
  departments: "departments",
  majors: "majors",
  programs: "programs",
  tuition: "tuition_fees",
  admissions: "admission_requirements",
  admissionPeriods: "admission_periods",
  scholarships: "scholarships",
  rankingSources: "ranking_sources",
  rankings: "university_rankings",
  facilities: "facilities",
  reviews: "public_reviews", // view: approved reviews without user_id exposure
  news: "news",
} as const satisfies Record<keyof Dataset, string>;

async function loadFromSupabase(): Promise<Dataset> {
  const sb = createSupabasePublicClient()!;
  const entries = await Promise.all(
    Object.entries(TABLES).map(async ([key, table]) => {
      const { data, error } = await sb.from(table).select("*").limit(5000);
      if (error) throw new Error(`Failed to load "${table}": ${error.message}`);
      return [key, data ?? []] as const;
    }),
  );
  const ds = Object.fromEntries(entries) as unknown as Dataset;
  // Postgres numeric columns arrive as strings via PostgREST.
  ds.tuition = ds.tuition.map((t) => ({ ...t, amount_usd: t.amount_usd == null ? null : Number(t.amount_usd) }));
  const num = (v: unknown) => (v == null ? null : Number(v));
  ds.campuses = ds.campuses.map((c) => ({ ...c, lat: num(c.lat), lng: num(c.lng) }));
  ds.campusPoints = ds.campusPoints.map((c) => ({ ...c, lat: Number(c.lat), lng: Number(c.lng) }));
  ds.provinces = ds.provinces.map((p) => ({ ...p, lat: Number(p.lat), lng: Number(p.lng) }));
  ds.news = ds.news.filter((n) => new Date(n.published_at) <= new Date());
  return ds;
}

/** Load the full public catalogue once per request. */
export const getDataset = cache(async (): Promise<Dataset> => {
  return dataMode() === "supabase" ? loadFromSupabase() : seedDataset;
});

export const getUniversitySummaries = cache(async (): Promise<UniversitySummary[]> => {
  return buildSummaries(await getDataset());
});

export const getUniversityDetail = cache(async (slug: string): Promise<UniversityDetail | null> => {
  const [ds, summaries] = await Promise.all([getDataset(), getUniversitySummaries()]);
  const summary = summaries.find((u) => u.slug === slug);
  return summary ? buildDetail(ds, summary) : null;
});

export async function getUniversityDetailsByIds(ids: string[]): Promise<UniversityDetail[]> {
  const [ds, summaries] = await Promise.all([getDataset(), getUniversitySummaries()]);
  return ids
    .map((id) => summaries.find((u) => u.id === id || u.slug === id))
    .filter((u): u is UniversitySummary => Boolean(u))
    .map((u) => buildDetail(ds, u));
}
