import type {
  AdmissionPeriod,
  AdmissionRequirement,
  Campus,
  CampusPoint,
  Department,
  Facility,
  Faculty,
  Major,
  NewsItem,
  Program,
  Province,
  RankingSource,
  Scholarship,
  StudentReview,
  TuitionFee,
  University,
  UniversityDetail,
  UniversityRanking,
  UniversitySummary,
} from "./types";

/**
 * Every public table, loaded in one go. The catalogue is small (tens to a few
 * hundred universities), so building page models in memory keeps queries
 * simple and makes all filtering logic pure and unit-testable.
 */
export interface Dataset {
  provinces: Province[];
  universities: University[];
  campuses: Campus[];
  campusPoints: CampusPoint[];
  faculties: Faculty[];
  departments: Department[];
  majors: Major[];
  programs: Program[];
  tuition: TuitionFee[];
  admissions: AdmissionRequirement[];
  admissionPeriods: AdmissionPeriod[];
  scholarships: Scholarship[];
  rankingSources: RankingSource[];
  rankings: UniversityRanking[];
  facilities: Facility[];
  /** Approved reviews only. */
  reviews: StudentReview[];
  news: NewsItem[];
}

function groupBy<T, K extends keyof T>(rows: T[], key: K): Map<T[K], T[]> {
  const map = new Map<T[K], T[]>();
  for (const row of rows) {
    const k = row[key];
    const list = map.get(k);
    if (list) list.push(row);
    else map.set(k, [row]);
  }
  return map;
}

/** Annualised tuition in USD, or null if it cannot be derived honestly. */
export function annualTuition(fee: TuitionFee): number | null {
  if (fee.fee_type !== "tuition" || fee.amount_usd == null) return null;
  // Free rows are conditional (e.g. Bac II grade A only), so they never count
  // as a university's "from" price.
  if (fee.amount_usd === 0) return null;
  if (fee.period === "year") return fee.amount_usd;
  if (fee.period === "semester") return fee.amount_usd * 2;
  return null; // per-credit or one-off fees cannot be annualised without assumptions
}

export function buildSummaries(ds: Dataset): UniversitySummary[] {
  const provinceById = new Map(ds.provinces.map((p) => [p.id, p]));
  const majorById = new Map(ds.majors.map((m) => [m.id, m]));
  const sourceById = new Map(ds.rankingSources.map((s) => [s.id, s]));
  const programsByUni = groupBy(ds.programs, "university_id");
  const campusesByUni = groupBy(ds.campuses, "university_id");
  const tuitionByUni = groupBy(ds.tuition, "university_id");
  const rankingsByUni = groupBy(ds.rankings, "university_id");
  const periodsByUni = groupBy(ds.admissionPeriods, "university_id");
  const scholarshipsByUni = groupBy(
    ds.scholarships.filter((s) => s.university_id),
    "university_id",
  );

  return ds.universities.map((u) => {
    const majorIds = new Set((programsByUni.get(u.id) ?? []).map((p) => p.major_id));
    const majors = [...majorIds]
      .map((id) => majorById.get(id))
      .filter((m): m is Major => Boolean(m))
      .map(({ id, slug, name_en, name_km, category }) => ({ id, slug, name_en, name_km, category }));
    const campuses = campusesByUni.get(u.id) ?? [];
    const campusProvinceIds = new Set([u.province_id, ...campuses.map((c) => c.province_id).filter((x): x is string => Boolean(x))]);
    const annual = (tuitionByUni.get(u.id) ?? [])
      .map(annualTuition)
      .filter((n): n is number => n != null);
    const ranked = (rankingsByUni.get(u.id) ?? [])
      .filter((r) => r.rank != null && r.subject == null)
      .map((r) => ({ r, s: sourceById.get(r.source_id) }))
      .filter(({ s }) => s && s.kind !== "platform")
      .sort((a, b) => b.r.year - a.r.year || a.r.rank! - b.r.rank!);
    const best = ranked[0];
    return {
      ...u,
      province: provinceById.get(u.province_id) ?? null,
      majors,
      main_campus: campuses.find((c) => c.is_main) ?? campuses[0] ?? null,
      campus_provinces: [...campusProvinceIds].map((id) => provinceById.get(id)).filter((p): p is Province => Boolean(p)),
      campus_count: campuses.length,
      scholarship_count: scholarshipsByUni.get(u.id)?.length ?? 0,
      min_tuition_usd: annual.length ? Math.min(...annual) : null,
      best_rank: best ? { rank: best.r.rank!, source: best.s!.name, year: best.r.year } : null,
      admission_windows: (periodsByUni.get(u.id) ?? []).map((p) => ({ opens_on: p.opens_on, closes_on: p.closes_on })),
      fee_count: (tuitionByUni.get(u.id) ?? []).length,
      campus_coords: campuses
        .filter((c) => c.lat != null && c.lng != null)
        .map((c) => ({ lat: c.lat!, lng: c.lng! })),
    };
  });
}

export function buildDetail(ds: Dataset, summary: UniversitySummary): UniversityDetail {
  const id = summary.id;
  const majorById = new Map(ds.majors.map((m) => [m.id, m]));
  const sourceById = new Map(ds.rankingSources.map((s) => [s.id, s]));
  const campuses = ds.campuses
    .filter((c) => c.university_id === id)
    .sort((a, b) => Number(b.is_main) - Number(a.is_main))
    .map((c) => ({
      ...c,
      // Never render unverified campus-layout points (spec: do not invent buildings).
      points: ds.campusPoints.filter((p) => p.campus_id === c.id && p.verified),
    }));
  const faculties = ds.faculties
    .filter((f) => f.university_id === id)
    .map((f) => ({ ...f, departments: ds.departments.filter((d) => d.faculty_id === f.id) }));
  return {
    ...summary,
    campuses,
    faculties,
    programs: ds.programs
      .filter((p) => p.university_id === id)
      .map((p) => ({ ...p, major: majorById.get(p.major_id) ?? null })),
    tuition: ds.tuition.filter((t) => t.university_id === id),
    admissions: ds.admissions.filter((a) => a.university_id === id),
    admission_periods: ds.admissionPeriods.filter((a) => a.university_id === id),
    scholarships: ds.scholarships.filter((s) => s.university_id === id),
    facilities: ds.facilities.filter((f) => f.university_id === id),
    rankings: ds.rankings
      .filter((r) => r.university_id === id)
      .map((r) => ({ ...r, source: sourceById.get(r.source_id) ?? null }))
      .sort((a, b) => b.year - a.year),
    reviews: ds.reviews
      .filter((r) => r.university_id === id && r.status === "approved")
      .sort((a, b) => b.created_at.localeCompare(a.created_at)),
  };
}
