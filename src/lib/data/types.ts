/**
 * Domain types. These mirror the PostgreSQL schema in supabase/migrations.
 * Bilingual text fields use the `_en` / `_km` suffix convention; use
 * `localized()` from "@/lib/utils" to read them for the active locale.
 */

export type Locale = "km" | "en";

/** How much a record can be trusted. Rendered as a badge everywhere. */
export type VerificationStatus = "verified" | "unverified" | "demo";

/** Data-quality fields stored on every important record (spec §21). */
export interface TrustFields {
  source_url: string | null;
  verification_status: VerificationStatus;
  last_verified_at: string | null; // ISO date
  academic_year: string | null; // e.g. "2026-2027"
  verified_by: string | null; // responsible administrator (display name)
}

export interface Province {
  id: string;
  slug: string;
  name_en: string;
  name_km: string;
  /** Approximate provincial capital, used to centre the map. */
  lat: number;
  lng: number;
}

export type UniversityType = "public" | "private";

/** Ministry supervising a public institution. */
export type SupervisingMinistry = "moeys" | "mlvt" | "maff" | "moh" | "mptc" | "mcfa" | "mef" | "mod" | "other";
export const MINISTRIES: SupervisingMinistry[] = ["moeys", "mlvt", "maff", "moh", "mptc", "mcfa", "mef", "mod", "other"];

export interface University extends TrustFields {
  id: string;
  slug: string;
  name_en: string;
  name_km: string;
  abbreviation: string | null;
  type: UniversityType;
  /** Public institutions only; null when not sourced. */
  supervising_ministry: SupervisingMinistry | null;
  province_id: string;
  founded_year: number | null;
  website: string | null;
  email: string | null;
  phone: string | null;
  address_en: string | null;
  address_km: string | null;
  intro_en: string | null;
  intro_km: string | null;
  history_en: string | null;
  history_km: string | null;
  logo_url: string | null;
  cover_url: string | null;
  gallery_urls: string[];
  is_featured: boolean;
}

export type CoordinateAccuracy = "exact" | "approximate";

export interface Campus extends TrustFields {
  id: string;
  university_id: string;
  name_en: string;
  name_km: string;
  is_main: boolean;
  /** Province of this campus (branches can be in other provinces than the university). */
  province_id: string | null;
  /** Null when no citable location exists: the campus is listed but not mapped. */
  lat: number | null;
  lng: number | null;
  coordinate_accuracy: CoordinateAccuracy;
  address_en: string | null;
  address_km: string | null;
}

export type CampusPointKind =
  | "entrance"
  | "academic_building"
  | "library"
  | "laboratory"
  | "dormitory"
  | "parking"
  | "landmark"
  | "transport";

/** Points shown on a campus map. Only records with verified=true are rendered. */
export interface CampusPoint {
  id: string;
  campus_id: string;
  kind: CampusPointKind;
  name_en: string;
  name_km: string;
  lat: number;
  lng: number;
  verified: boolean;
  source_url: string | null;
}

export interface Faculty {
  id: string;
  university_id: string;
  name_en: string;
  name_km: string;
}

export interface Department {
  id: string;
  faculty_id: string;
  name_en: string;
  name_km: string;
}

export type MajorCategory =
  | "computing"
  | "engineering"
  | "business"
  | "health"
  | "law"
  | "education"
  | "arts"
  | "tourism"
  | "agriculture"
  | "languages";

export interface Major {
  id: string;
  slug: string;
  category: MajorCategory;
  name_en: string;
  name_km: string;
  description_en: string;
  description_km: string;
  learn_en: string[];
  learn_km: string[];
  skills_en: string[];
  skills_km: string[];
  careers_en: string[];
  careers_km: string[];
  industries_en: string[];
  industries_km: string[];
  /** Typical bachelor duration in Cambodia, in years (general guidance). */
  typical_duration_years: number;
  /** Interest tags used by the major-recommendation questionnaire. */
  interest_tags: InterestTag[];
}

export type InterestTag =
  | "technology"
  | "math"
  | "science"
  | "building"
  | "people"
  | "money"
  | "health"
  | "justice"
  | "teaching"
  | "creative"
  | "travel"
  | "nature"
  | "languages";

export type DegreeLevel = "associate" | "bachelor" | "master" | "doctorate";

export interface Program extends TrustFields {
  id: string;
  university_id: string;
  major_id: string;
  faculty_id: string | null;
  department_id: string | null;
  name_en: string | null;
  name_km: string | null;
  degree_level: DegreeLevel;
  duration_years: number | null;
  description_en: string | null;
  description_km: string | null;
}

export type FeeType = "tuition" | "registration" | "other";
export type FeePeriod = "year" | "semester" | "credit" | "once";

export interface TuitionFee extends TrustFields {
  id: string;
  university_id: string;
  program_id: string | null;
  fee_type: FeeType;
  label_en: string;
  label_km: string;
  amount_usd: number | null;
  period: FeePeriod;
  notes_en: string | null;
  notes_km: string | null;
}

export interface AdmissionRequirement extends TrustFields {
  id: string;
  university_id: string;
  program_id: string | null;
  requirements_en: string[];
  requirements_km: string[];
  documents_en: string[];
  documents_km: string[];
  process_en: string[];
  process_km: string[];
  entrance_exam_en: string | null;
  entrance_exam_km: string | null;
  application_url: string | null;
}

export interface AdmissionPeriod extends TrustFields {
  id: string;
  university_id: string;
  label_en: string;
  label_km: string;
  opens_on: string | null;
  closes_on: string | null;
}

export interface Scholarship extends TrustFields {
  id: string;
  slug: string;
  university_id: string | null;
  provider_en: string;
  provider_km: string;
  name_en: string;
  name_km: string;
  eligibility_en: string | null;
  eligibility_km: string | null;
  academic_requirement_en: string | null;
  academic_requirement_km: string | null;
  coverage_en: string | null;
  coverage_km: string | null;
  /** Free text so that sources can be quoted exactly (e.g. "100% tuition"). */
  amount_text: string | null;
  deadline: string | null; // ISO date
  documents_en: string[];
  documents_km: string[];
  application_url: string | null;
}

export type RankingSourceKind = "official" | "third_party" | "platform";

export interface RankingSource {
  id: string;
  name: string;
  url: string | null;
  kind: RankingSourceKind;
  methodology_en: string | null;
  methodology_km: string | null;
}

export interface UniversityRanking extends TrustFields {
  id: string;
  university_id: string;
  source_id: string;
  year: number;
  rank: number | null;
  /** Free text: some publishers report bands like "1201-1500". */
  rank_label: string | null;
  subject: string | null;
}

export type FacilityKind =
  | "library"
  | "laboratory"
  | "classroom"
  | "dormitory"
  | "sports"
  | "student_service";

export interface Facility extends TrustFields {
  id: string;
  university_id: string;
  campus_id: string | null;
  kind: FacilityKind;
  name_en: string;
  name_km: string;
  description_en: string | null;
  description_km: string | null;
}

export type ReviewStatus = "pending" | "approved" | "rejected";

export interface StudentReview {
  id: string;
  university_id: string;
  user_id: string;
  author_name: string | null;
  rating: number;
  title: string | null;
  comment: string;
  status: ReviewStatus;
  created_at: string;
}

export type NewsCategory = "admission" | "scholarship" | "university" | "guide";

export interface NewsItem {
  id: string;
  slug: string;
  category: NewsCategory;
  title_en: string;
  title_km: string;
  summary_en: string;
  summary_km: string;
  body_en: string;
  body_km: string;
  university_id: string | null;
  published_at: string;
  source_url: string | null;
  is_demo: boolean;
}

/* ─── Student-owned records (Supabase-backed, or localStorage in local mode) ─── */

export type ApplicationStatus =
  | "planning"
  | "preparing"
  | "submitted"
  | "accepted"
  | "rejected"
  | "enrolled";

export interface StudentApplication {
  id: string;
  university_id: string;
  program_label: string;
  status: ApplicationStatus;
  deadline: string | null;
  notes: string | null;
  updated_at: string;
}

export interface SavedComparison {
  id: string;
  name: string;
  university_ids: string[];
  created_at: string;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string | null;
  link: string | null;
  read_at: string | null;
  created_at: string;
}

export type UserRole = "student" | "editor" | "admin";

export interface Profile {
  id: string;
  full_name: string | null;
  role: UserRole;
  province_id: string | null;
  bac_year: number | null;
  created_at: string;
}

/* ─── Aggregates used by pages ─── */

export interface UniversitySummary extends University {
  province: Province | null;
  majors: Pick<Major, "id" | "slug" | "name_en" | "name_km" | "category">[];
  main_campus: Campus | null;
  /** Provinces of all campuses, including the main one (for province filtering). */
  campus_provinces: Province[];
  campus_count: number;
  scholarship_count: number;
  /** Lowest annual tuition with a known amount, in USD, else null. */
  min_tuition_usd: number | null;
  /** Best rank from a non-platform ranking source, if any. */
  best_rank: { rank: number; source: string; year: number } | null;
  /** Sourced application windows (for "applications open now"). */
  admission_windows: { opens_on: string | null; closes_on: string | null }[];
  /** Number of sourced tuition / fee rows (with an amount or an explanatory note). */
  fee_count: number;
  /** Every campus with a citable location (for "nearest to me"). */
  campus_coords: { lat: number; lng: number }[];
}

export interface UniversityDetail extends UniversitySummary {
  campuses: (Campus & { points: CampusPoint[] })[];
  faculties: (Faculty & { departments: Department[] })[];
  programs: (Program & { major: Major | null })[];
  tuition: TuitionFee[];
  admissions: AdmissionRequirement[];
  admission_periods: AdmissionPeriod[];
  scholarships: Scholarship[];
  facilities: Facility[];
  rankings: (UniversityRanking & { source: RankingSource | null })[];
  reviews: StudentReview[];
}
