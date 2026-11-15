/**
 * Admin resource definitions. Each resource maps to one Supabase table and
 * drives the generic list/edit screens and the server-side validation in
 * actions.ts. Adding a field here is enough to make it editable.
 */

export type RefTable = "universities" | "campuses" | "majors" | "faculties" | "provinces" | "ranking_sources";

export type Field =
  | { name: string; label: string; type: "text" | "url" | "date" | "textarea"; required?: boolean; help?: string }
  | { name: string; label: string; type: "number"; required?: boolean; step?: number; min?: number; max?: number; help?: string }
  | { name: string; label: string; type: "boolean"; help?: string }
  | { name: string; label: string; type: "select"; options: string[]; required?: boolean; help?: string }
  | { name: string; label: string; type: "ref"; table: RefTable; required?: boolean; help?: string }
  | { name: string; label: string; type: "list"; help?: string };

export interface Resource {
  key: string;
  table: string;
  label: string;
  /** Column shown as the row title in lists. */
  titleField: string;
  /** Extra columns shown in lists. */
  listFields: string[];
  fields: Field[];
  /** Adds source / verification / academic year fields (spec §21). */
  trust: boolean;
  /** Only admins (not editors) may manage this resource. */
  adminOnly?: boolean;
}

const bi = (name: string, label: string, type: "text" | "textarea" = "text", required = false): Field[] => [
  { name: `${name}_en`, label: `${label} (English)`, type, required },
  { name: `${name}_km`, label: `${label} (ខ្មែរ)`, type, required },
];
const biList = (name: string, label: string): Field[] => [
  { name: `${name}_en`, label: `${label} (English)`, type: "list", help: "One item per line" },
  { name: `${name}_km`, label: `${label} (ខ្មែរ)`, type: "list", help: "One item per line" },
];

export const TRUST_FIELDS: Field[] = [
  { name: "source_url", label: "Source URL", type: "url", help: "Official page this information was taken from" },
  { name: "verification_status", label: "Verification status", type: "select", options: ["unverified", "verified", "demo"], required: true },
  { name: "last_verified_at", label: "Last verified", type: "date", help: "Set automatically when marked verified" },
  { name: "academic_year", label: "Academic year", type: "text", help: "e.g. 2026-2027" },
];

export const resources: Resource[] = [
  {
    key: "universities",
    table: "universities",
    label: "Universities",
    titleField: "name_en",
    listFields: ["abbreviation", "type", "verification_status"],
    trust: true,
    fields: [
      { name: "slug", label: "URL slug", type: "text", required: true, help: "lowercase-with-dashes" },
      ...bi("name", "Name", "text", true),
      { name: "abbreviation", label: "Abbreviation", type: "text" },
      { name: "type", label: "Type", type: "select", options: ["public", "private"], required: true },
      { name: "supervising_ministry", label: "Supervising ministry (public only)", type: "select", options: ["moeys", "mlvt", "maff", "moh", "mptc", "mcfa", "mef", "mod", "other"], help: "moeys = Education · mlvt = Labour · maff = Agriculture · moh = Health · mptc = Post & Telecom · mcfa = Culture · mef = Finance · mod = Defence" },
      { name: "province_id", label: "Province", type: "ref", table: "provinces", required: true },
      { name: "founded_year", label: "Founded year", type: "number", min: 1800, max: 2100 },
      { name: "website", label: "Official website", type: "url" },
      { name: "email", label: "Email", type: "text" },
      { name: "phone", label: "Phone", type: "text" },
      ...bi("address", "Address"),
      ...bi("intro", "Introduction", "textarea"),
      ...bi("history", "History", "textarea"),
      { name: "logo_url", label: "Logo URL", type: "url", help: "Upload to Supabase Storage bucket 'university-media' and paste the public URL" },
      { name: "cover_url", label: "Cover photo URL", type: "url" },
      { name: "gallery_urls", label: "Gallery photo URLs", type: "list", help: "One URL per line" },
      { name: "is_featured", label: "Featured on homepage", type: "boolean" },
    ],
  },
  {
    key: "campuses",
    table: "campuses",
    label: "Campuses & coordinates",
    titleField: "name_en",
    listFields: ["university_id", "province_id", "lat", "is_main"],
    trust: true,
    fields: [
      { name: "university_id", label: "University", type: "ref", table: "universities", required: true },
      ...bi("name", "Campus name", "text", true),
      { name: "is_main", label: "Main campus", type: "boolean" },
      { name: "province_id", label: "Province", type: "ref", table: "provinces", required: true },
      { name: "lat", label: "Latitude", type: "number", step: 0.000001, min: 9, max: 15, help: "Leave empty if no citable location — the campus is listed but not mapped" },
      { name: "lng", label: "Longitude", type: "number", step: 0.000001, min: 102, max: 108 },
      { name: "coordinate_accuracy", label: "Coordinate accuracy", type: "select", options: ["approximate", "exact"], required: true, help: "Use 'exact' only for surveyed / officially published coordinates" },
      ...bi("address", "Address"),
    ],
  },
  {
    key: "campus_points",
    table: "campus_points",
    label: "Campus map points",
    titleField: "name_en",
    listFields: ["kind", "campus_id", "verified"],
    trust: false,
    fields: [
      { name: "campus_id", label: "Campus", type: "ref", table: "campuses", required: true },
      { name: "kind", label: "Kind", type: "select", options: ["entrance", "academic_building", "library", "laboratory", "dormitory", "parking", "landmark", "transport"], required: true },
      ...bi("name", "Name", "text", true),
      { name: "lat", label: "Latitude", type: "number", step: 0.000001, required: true },
      { name: "lng", label: "Longitude", type: "number", step: 0.000001, required: true },
      { name: "verified", label: "Verified (shown publicly)", type: "boolean", help: "Unverified points are never displayed" },
      { name: "source_url", label: "Source URL", type: "url" },
    ],
  },
  {
    key: "faculties",
    table: "faculties",
    label: "Faculties",
    titleField: "name_en",
    listFields: ["university_id"],
    trust: false,
    fields: [{ name: "university_id", label: "University", type: "ref", table: "universities", required: true }, ...bi("name", "Name", "text", true)],
  },
  {
    key: "departments",
    table: "departments",
    label: "Departments",
    titleField: "name_en",
    listFields: ["faculty_id"],
    trust: false,
    fields: [{ name: "faculty_id", label: "Faculty", type: "ref", table: "faculties", required: true }, ...bi("name", "Name", "text", true)],
  },
  {
    key: "majors",
    table: "majors",
    label: "Majors",
    titleField: "name_en",
    listFields: ["category", "typical_duration_years"],
    trust: false,
    fields: [
      { name: "slug", label: "URL slug", type: "text", required: true },
      { name: "category", label: "Category", type: "select", options: ["computing", "engineering", "business", "health", "law", "education", "arts", "tourism", "agriculture", "languages"], required: true },
      ...bi("name", "Name", "text", true),
      ...bi("description", "Description", "textarea", true),
      ...biList("learn", "What students learn"),
      ...biList("skills", "Required skills"),
      ...biList("careers", "Careers"),
      ...biList("industries", "Industries"),
      { name: "typical_duration_years", label: "Typical duration (years)", type: "number", min: 1, max: 10, required: true },
      { name: "interest_tags", label: "Quiz interest tags", type: "list", help: "technology, math, science, building, people, money, health, justice, teaching, creative, travel, nature, languages" },
    ],
  },
  {
    key: "programs",
    table: "programs",
    label: "Programs",
    titleField: "name_en",
    listFields: ["university_id", "major_id", "degree_level", "verification_status"],
    trust: true,
    fields: [
      { name: "university_id", label: "University", type: "ref", table: "universities", required: true },
      { name: "major_id", label: "Major", type: "ref", table: "majors", required: true },
      { name: "faculty_id", label: "Faculty", type: "ref", table: "faculties" },
      ...bi("name", "Official program name"),
      { name: "degree_level", label: "Degree", type: "select", options: ["associate", "bachelor", "master", "doctorate"], required: true },
      { name: "duration_years", label: "Duration (years)", type: "number", step: 0.5, min: 1, max: 10 },
      ...bi("description", "Description", "textarea"),
    ],
  },
  {
    key: "tuition_fees",
    table: "tuition_fees",
    label: "Tuition & fees",
    titleField: "label_en",
    listFields: ["university_id", "amount_usd", "period", "verification_status"],
    trust: true,
    fields: [
      { name: "university_id", label: "University", type: "ref", table: "universities", required: true },
      { name: "fee_type", label: "Fee type", type: "select", options: ["tuition", "registration", "other"], required: true },
      ...bi("label", "Label", "text", true),
      { name: "amount_usd", label: "Amount (USD)", type: "number", step: 0.01, min: 0, help: "Leave empty if not published" },
      { name: "period", label: "Period", type: "select", options: ["year", "semester", "credit", "once"], required: true },
      ...bi("notes", "Notes / programme", "textarea"),
    ],
  },
  {
    key: "admission_requirements",
    table: "admission_requirements",
    label: "Admission requirements",
    titleField: "university_id",
    listFields: ["verification_status", "academic_year"],
    trust: true,
    fields: [
      { name: "university_id", label: "University", type: "ref", table: "universities", required: true },
      ...biList("requirements", "Requirements"),
      ...biList("documents", "Required documents"),
      ...biList("process", "Application process steps"),
      ...bi("entrance_exam", "Entrance examination", "textarea"),
      { name: "application_url", label: "Official application link", type: "url" },
    ],
  },
  {
    key: "admission_periods",
    table: "admission_periods",
    label: "Admission periods",
    titleField: "label_en",
    listFields: ["university_id", "opens_on", "closes_on"],
    trust: true,
    fields: [
      { name: "university_id", label: "University", type: "ref", table: "universities", required: true },
      ...bi("label", "Label", "text", true),
      { name: "opens_on", label: "Opens on", type: "date" },
      { name: "closes_on", label: "Closes on (deadline)", type: "date" },
    ],
  },
  {
    key: "scholarships",
    table: "scholarships",
    label: "Scholarships",
    titleField: "name_en",
    listFields: ["deadline", "verification_status"],
    trust: true,
    fields: [
      { name: "slug", label: "URL slug", type: "text", required: true },
      { name: "university_id", label: "University (optional)", type: "ref", table: "universities" },
      ...bi("provider", "Provider", "text", true),
      ...bi("name", "Name", "text", true),
      ...bi("eligibility", "Eligibility", "textarea"),
      ...bi("academic_requirement", "Academic requirements", "textarea"),
      ...bi("coverage", "Financial support / coverage", "textarea"),
      { name: "amount_text", label: "Amount (quote the source exactly)", type: "text" },
      { name: "deadline", label: "Deadline", type: "date" },
      ...biList("documents", "Required documents"),
      { name: "application_url", label: "Official application link", type: "url" },
    ],
  },
  {
    key: "ranking_sources",
    table: "ranking_sources",
    label: "Ranking sources",
    titleField: "name",
    listFields: ["kind", "url"],
    trust: false,
    fields: [
      { name: "name", label: "Publisher / ranking name", type: "text", required: true },
      { name: "url", label: "URL", type: "url" },
      { name: "kind", label: "Kind", type: "select", options: ["official", "third_party", "platform"], required: true },
      ...bi("methodology", "Methodology summary", "textarea"),
    ],
  },
  {
    key: "university_rankings",
    table: "university_rankings",
    label: "Rankings",
    titleField: "university_id",
    listFields: ["source_id", "year", "rank", "subject"],
    trust: true,
    fields: [
      { name: "university_id", label: "University", type: "ref", table: "universities", required: true },
      { name: "source_id", label: "Source", type: "ref", table: "ranking_sources", required: true },
      { name: "year", label: "Year", type: "number", min: 2000, max: 2100, required: true },
      { name: "rank", label: "Rank (number)", type: "number", min: 1 },
      { name: "rank_label", label: "Rank label (e.g. 1201-1500)", type: "text" },
      { name: "subject", label: "Subject (empty = overall)", type: "text" },
    ],
  },
  {
    key: "facilities",
    table: "facilities",
    label: "Facilities",
    titleField: "name_en",
    listFields: ["university_id", "kind", "verification_status"],
    trust: true,
    fields: [
      { name: "university_id", label: "University", type: "ref", table: "universities", required: true },
      { name: "campus_id", label: "Campus", type: "ref", table: "campuses" },
      { name: "kind", label: "Kind", type: "select", options: ["library", "laboratory", "classroom", "dormitory", "sports", "student_service"], required: true },
      ...bi("name", "Name", "text", true),
      ...bi("description", "Description", "textarea"),
    ],
  },
  {
    key: "news",
    table: "news",
    label: "News",
    titleField: "title_en",
    listFields: ["category", "published_at", "is_demo"],
    trust: false,
    fields: [
      { name: "slug", label: "URL slug", type: "text", required: true },
      { name: "category", label: "Category", type: "select", options: ["admission", "scholarship", "university", "guide"], required: true },
      ...bi("title", "Title", "text", true),
      ...bi("summary", "Summary", "textarea", true),
      ...bi("body", "Body", "textarea", true),
      { name: "university_id", label: "Related university", type: "ref", table: "universities" },
      { name: "published_at", label: "Publish date", type: "date", required: true },
      { name: "source_url", label: "Official notice URL", type: "url" },
      { name: "is_demo", label: "Demo content", type: "boolean" },
    ],
  },
];

export const getResource = (key: string) => resources.find((r) => r.key === key);

export const allFields = (r: Resource): Field[] => (r.trust ? [...r.fields, ...TRUST_FIELDS] : r.fields);
