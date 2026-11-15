import { MINISTRIES, type SupervisingMinistry, type UniversitySummary, type UniversityType } from "./types";
import { distanceKm, type LatLng } from "@/lib/geo";
import { daysUntil } from "@/lib/utils";

export const PAGE_SIZE = 9;

export interface DirectoryParams {
  q?: string;
  province?: string; // province slug
  type?: UniversityType;
  major?: string; // major slug
  /** Maximum annual tuition in USD; excludes universities without tuition data. */
  maxTuition?: number;
  scholarship?: boolean;
  /** Supervising ministry (public schools): universities, polytechnics, health … */
  ministry?: SupervisingMinistry;
  /** Only schools with an application window open today. */
  open?: boolean;
  /** Only schools that publish official fees. */
  fees?: boolean;
  /** Visitor location, rounded to ~1 km, for "nearest to me". */
  near?: LatLng;
  sort?: SortKey;
  page?: number;
}

/**
 * The fields filtering and sorting read. UniversitySummary satisfies it; the
 * finder sends only these to the browser.
 */
export interface FilterableUniversity {
  name_en: string;
  name_km: string;
  abbreviation: string | null;
  type: UniversityType;
  supervising_ministry: SupervisingMinistry | null;
  founded_year: number | null;
  campus_provinces: { slug: string; name_en: string; name_km: string }[];
  majors: { slug: string; name_en: string; name_km: string }[];
  min_tuition_usd: number | null;
  scholarship_count: number;
  best_rank: { rank: number } | null;
  admission_windows: UniversitySummary["admission_windows"];
  fee_count: number;
  campus_coords: LatLng[];
}

export const SORT_KEYS = ["name", "ranking", "tuition", "distance", "majors", "oldest"] as const;
export type SortKey = (typeof SORT_KEYS)[number];

/** Round a location to 2 decimals (~1 km) before it goes into a URL. */
export const roundCoord = (n: number) => Math.round(n * 100) / 100;

type RawParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** Parse and sanitise URL search params for the directory page. */
export function parseDirectoryParams(raw: RawParams): DirectoryParams {
  const type = first(raw.type);
  const sort = first(raw.sort);
  const maxTuition = Number(first(raw.maxTuition));
  const page = Number(first(raw.page));
  const ministry = first(raw.ministry);
  const nearParts = (first(raw.near) ?? "").split(",").map(Number);
  const near =
    nearParts.length === 2 && nearParts.every(Number.isFinite) && Math.abs(nearParts[0]) <= 90 && Math.abs(nearParts[1]) <= 180
      ? { lat: roundCoord(nearParts[0]), lng: roundCoord(nearParts[1]) }
      : undefined;
  return {
    q: first(raw.q)?.trim().slice(0, 100) || undefined,
    province: first(raw.province) || undefined,
    type: type === "public" || type === "private" ? type : undefined,
    major: first(raw.major) || undefined,
    maxTuition: Number.isFinite(maxTuition) && maxTuition > 0 ? maxTuition : undefined,
    scholarship: first(raw.scholarship) === "1" || undefined,
    ministry: (MINISTRIES as string[]).includes(ministry ?? "") ? (ministry as SupervisingMinistry) : undefined,
    open: first(raw.open) === "1" || undefined,
    fees: first(raw.fees) === "1" || undefined,
    near,
    // "Nearest" needs a location; without one fall back to A–Z.
    sort: (SORT_KEYS as readonly string[]).includes(sort ?? "") && !(sort === "distance" && !near) ? (sort as SortKey) : "name",
    page: Number.isInteger(page) && page > 1 ? page : 1,
  };
}

const normalise = (s: string) => s.toLowerCase().normalize("NFKC");

export function matchesQuery(u: FilterableUniversity, q: string): boolean {
  const needle = normalise(q);
  const haystack = [
    u.name_en,
    u.name_km,
    u.abbreviation ?? "",
    ...u.campus_provinces.flatMap((p) => [p.name_en, p.name_km]),
    ...u.majors.flatMap((m) => [m.name_en, m.name_km]),
  ]
    .map(normalise)
    .join(" | ");
  return needle.split(/\s+/).every((token) => haystack.includes(token));
}

type Window = FilterableUniversity["admission_windows"][number];

/** A window is open when today is on or after it opens and on or before it closes. */
function windowOpen(w: Window, now: Date): boolean {
  if (!w.opens_on && !w.closes_on) return false;
  const started = !w.opens_on || daysUntil(w.opens_on, now) <= 0;
  const notEnded = !w.closes_on || daysUntil(w.closes_on, now) >= 0;
  return started && notEnded;
}

export function isApplicationOpen(u: Pick<FilterableUniversity, "admission_windows">, now: Date = new Date()): boolean {
  return u.admission_windows.some((w) => windowOpen(w, now));
}

/** Earliest closing date among windows open today, if any. */
export function openUntil(u: Pick<FilterableUniversity, "admission_windows">, now: Date = new Date()): string | null {
  const ends = u.admission_windows.filter((w) => windowOpen(w, now) && w.closes_on).map((w) => w.closes_on!);
  return ends.sort()[0] ?? null;
}

/** Distance from `near` to the closest mapped campus, or null if none is mapped. */
export function nearestCampusKm(u: Pick<FilterableUniversity, "campus_coords">, near: LatLng): number | null {
  if (!u.campus_coords.length) return null;
  return Math.min(...u.campus_coords.map((c) => distanceKm(near, c)));
}

export function filterUniversities<T extends FilterableUniversity>(list: T[], p: DirectoryParams, now: Date = new Date()): T[] {
  const filtered = list.filter((u) => {
    if (p.q && !matchesQuery(u, p.q)) return false;
    // A university matches a province if its main campus or any branch campus is there.
    if (p.province && !u.campus_provinces.some((cp) => cp.slug === p.province)) return false;
    if (p.type && u.type !== p.type) return false;
    if (p.major && !u.majors.some((m) => m.slug === p.major)) return false;
    if (p.maxTuition != null && (u.min_tuition_usd == null || u.min_tuition_usd > p.maxTuition)) return false;
    if (p.scholarship && u.scholarship_count === 0) return false;
    if (p.ministry && u.supervising_ministry !== p.ministry) return false;
    if (p.open && !isApplicationOpen(u, now)) return false;
    if (p.fees && u.fee_count === 0) return false;
    return true;
  });
  return sortUniversities(filtered, p.sort ?? "name", p.near);
}

/**
 * "ranking" sort only orders universities that have a published third-party
 * or official rank; unranked universities follow alphabetically. We never
 * synthesise a rank.
 */
export function sortUniversities<T extends FilterableUniversity>(list: T[], sort: SortKey, near?: LatLng): T[] {
  const byName = (a: T, b: T) => a.name_en.localeCompare(b.name_en);
  const copy = [...list];
  // Schools without the value being sorted on (no published fee, no mapped
  // campus, no founding year) always follow, alphabetically — never estimated.
  const byKnown = (key: (u: T) => number | null) => {
    const keyed = copy.map((u) => ({ u, k: key(u) }));
    return keyed
      .sort((a, b) => (a.k == null ? (b.k == null ? byName(a.u, b.u) : 1) : b.k == null ? -1 : a.k - b.k || byName(a.u, b.u)))
      .map((x) => x.u);
  };
  if (sort === "tuition") return byKnown((u) => u.min_tuition_usd);
  if (sort === "distance" && near) return byKnown((u) => nearestCampusKm(u, near));
  if (sort === "oldest") return byKnown((u) => u.founded_year);
  if (sort === "majors") return copy.sort((a, b) => b.majors.length - a.majors.length || byName(a, b));
  if (sort === "ranking") {
    return copy.sort((a, b) => {
      if (a.best_rank && b.best_rank) return a.best_rank.rank - b.best_rank.rank || byName(a, b);
      if (a.best_rank) return -1;
      if (b.best_rank) return 1;
      return byName(a, b);
    });
  }
  return copy.sort(byName);
}

export function paginate<T>(items: T[], page: number, size = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(Math.max(1, page), totalPages);
  return {
    items: items.slice((current - 1) * size, current * size),
    page: current,
    totalPages,
    total: items.length,
  };
}

/** Serialise params back to a query string (drops defaults). */
export function toQueryString(p: DirectoryParams, overrides: Partial<DirectoryParams> = {}): string {
  const merged = { ...p, ...overrides };
  const qs = new URLSearchParams();
  if (merged.q) qs.set("q", merged.q);
  if (merged.province) qs.set("province", merged.province);
  if (merged.type) qs.set("type", merged.type);
  if (merged.major) qs.set("major", merged.major);
  if (merged.maxTuition) qs.set("maxTuition", String(merged.maxTuition));
  if (merged.scholarship) qs.set("scholarship", "1");
  if (merged.ministry) qs.set("ministry", merged.ministry);
  if (merged.open) qs.set("open", "1");
  if (merged.fees) qs.set("fees", "1");
  if (merged.near) qs.set("near", `${roundCoord(merged.near.lat)},${roundCoord(merged.near.lng)}`);
  if (merged.sort && merged.sort !== "name") qs.set("sort", merged.sort);
  if (merged.page && merged.page > 1) qs.set("page", String(merged.page));
  const s = qs.toString();
  return s ? `?${s}` : "";
}
