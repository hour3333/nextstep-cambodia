import type { Dataset } from "@/lib/data/dataset";
import { provinces } from "./provinces";
import { majors } from "./majors";
import { campuses, programs, universities } from "./universities";
import { news, scholarships } from "./content";
import { rankingSources, rankings } from "./rankings";
import { tuition } from "./tuition";
import { admissionPeriods, admissions } from "./admissions";
import { sourcedScholarships } from "./scholarships";
import { departments, faculties } from "./faculties";

/**
 * Bundled starter data used in local mode and exported to supabase/seed.sql
 * by `npm run db:seed-sql`. See the header comments in each file for what is
 * verified, unverified or demo.
 */
export const seedDataset: Dataset = {
  provinces,
  universities,
  campuses,
  campusPoints: [],
  faculties,
  departments,
  majors,
  programs,
  tuition,
  admissions,
  admissionPeriods,
  scholarships: [...sourcedScholarships, ...scholarships],
  rankingSources,
  rankings,
  facilities: [],
  reviews: [],
  news,
};
