import type { Scholarship } from "@/lib/data/types";
import { seedId } from "@/lib/utils";

/**
 * SOURCED SCHOLARSHIPS AND STUDY AID — RESEARCHED 2026-11-13, NOT YET
 * EDITOR-VERIFIED. Source: reports/Top Cambodian university profiles.md and
 * reports/Cambodia university tuition fees.md. Each entry links the official
 * page it came from. Deadlines are the 2026–27 ones; most have already passed
 * and will show as closed. Figures reported only by news (e.g. a Techo monthly
 * stipend) are deliberately left out.
 */

interface Seed {
  slug: string;
  university: string | null;
  provider: [string, string];
  name: [string, string];
  eligibility: [string, string];
  academic: [string, string] | null;
  coverage: [string, string];
  amount: string | null;
  deadline: string | null;
  apply: string | null;
  source: string;
  year: string | null;
}

const seeds: Seed[] = [
  {
    slug: "techo-digital-talent-scholarship",
    university: "cambodia-academy-of-digital-technology",
    provider: ["Techo Digital Talent programme (administered by CADT)", "កម្មវិធី តេជោ ទេពកោសល្យឌីជីថល (គ្រប់គ្រងដោយ CADT)"],
    name: ["Techo Digital Talent Scholarship", "អាហារូបករណ៍ តេជោ ទេពកោសល្យឌីជីថល"],
    eligibility: [
      "Students who passed Bac II in 2026 with grade A, B or C. 600 bachelor's places in digital fields for 2026–27; CADT's page lists CADT 200, RUPP 75, ITC 65, Paragon 20, NUM 20 and UC 20 (the remaining places are not itemised there).",
      "សិស្សដែលជាប់បាក់ឌុបឆ្នាំ ២០២៦ និទ្ទេស A, B ឬ C។ កន្លែងបរិញ្ញាបត្រ 600 ផ្នែកឌីជីថល សម្រាប់ ២០២៦–២០២៧; ទំព័រ CADT បង្ហាញ CADT 200, RUPP 75, ITC 65, Paragon 20, NUM 20 និង UC 20 (កន្លែងដែលនៅសល់មិនបានរៀបរាប់នៅទីនោះទេ)។",
    ],
    academic: ["Two exam rounds and an in-person interview.", "ប្រឡងពីរជុំ និងសម្ភាសផ្ទាល់។"],
    coverage: ["100% of tuition until graduation, plus a laptop.", "ថ្លៃសិក្សា 100% រហូតដល់បញ្ចប់ការសិក្សា និងកុំព្យូទ័រយួរដៃ។"],
    amount: "100% tuition + laptop",
    deadline: "2026-09-30",
    apply: "https://cadt.edu.kh/techo",
    source: "https://cadt.edu.kh/scholarship",
    year: "2026-2027",
  },
  {
    slug: "mptc-dsdp-study-loan",
    university: "cambodia-academy-of-digital-technology",
    provider: ["Ministry of Post and Telecommunications (MPTC)", "ក្រសួងប្រៃសណីយ៍ និងទូរគមនាគមន៍"],
    name: ["Digital Skills Development Program (DSDP) — 0% study loan", "កម្មវិធីអភិវឌ្ឍជំនាញឌីជីថល (DSDP) — ប្រាក់កម្ចីសិក្សាការប្រាក់ 0%"],
    eligibility: [
      "Students in digital fields. This is a loan, not a scholarship: CADT calls it \"financial assistance\".",
      "និស្សិតផ្នែកឌីជីថល។ នេះជាប្រាក់កម្ចី មិនមែនអាហារូបករណ៍ទេ៖ CADT ហៅវាថា \"ជំនួយហិរញ្ញវត្ថុ\"។",
    ],
    academic: null,
    coverage: [
      "0% interest study funding, repaid once the graduate earns at least USD 500 a month.",
      "ប្រាក់សិក្សាការប្រាក់ 0% ដែលត្រូវសងវិញនៅពេលនិស្សិតបញ្ចប់ការសិក្សារកចំណូលបានយ៉ាងតិច 500 ដុល្លារ ក្នុងមួយខែ។",
    ],
    amount: "0% interest loan",
    deadline: "2026-10-31",
    apply: null,
    source: "https://cadt.edu.kh/academic/admission/",
    year: "2026-2027",
  },
  {
    slug: "itc-full-tuition-exemptions",
    university: "institute-of-technology-of-cambodia",
    provider: ["Institute of Technology of Cambodia (ITC)", "វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា"],
    name: ["ITC full tuition exemptions", "ការលើកលែងថ្លៃសិក្សាពេញលេញ ITC"],
    eligibility: [
      "First-year engineering students in Phnom Penh. Places: 60% merit, 20% financial hardship, 5% remote areas, 15% women. Students who apply directly at ITC (not through their high school) are not eligible.",
      "និស្សិតវិស្វកម្មឆ្នាំទី១ នៅភ្នំពេញ។ កន្លែង៖ 60% តាមសមត្ថភាព 20% ជួបការលំបាកហិរញ្ញវត្ថុ 5% តំបន់ដាច់ស្រយាល 15% និស្សិតស្រី។ សិស្សដែលដាក់ពាក្យផ្ទាល់នៅ ITC (មិនមែនតាមវិទ្យាល័យ) មិនមានសិទ្ធិទេ។",
    ],
    academic: ["Withdrawn if the student repeats a year.", "ដកហូតវិញ ប្រសិនបើនិស្សិតត្រួតថ្នាក់។"],
    coverage: [
      "Full tuition for 5 years; 80 places. All first-year engineers at the Kep and Tbong Khmum campuses are exempt, and every female student gets a partial discount.",
      "ថ្លៃសិក្សាពេញលេញរយៈពេល ៥ ឆ្នាំ; 80 កន្លែង។ និស្សិតវិស្វកម្មឆ្នាំទី១ ទាំងអស់នៅសាខាកែប និងត្បូងឃ្មុំត្រូវបានលើកលែង ហើយនិស្សិតស្រីគ្រប់រូបទទួលបានការបញ្ចុះតម្លៃមួយផ្នែក។",
    ],
    amount: "100% tuition (80 places)",
    deadline: null,
    apply: null,
    source: "https://itc.edu.kh/wp-content/uploads/2025/09/photo_2025-09-04_16-43-56.jpg",
    year: "2025-2026",
  },
  {
    slug: "paragon-grade-based-scholarship",
    university: "paragon-international-university",
    provider: ["Paragon International University", "សាកលវិទ្យាល័យអន្តរជាតិ ផារ៉ាហ្គន"],
    name: ["Paragon Grade-Based Scholarship", "អាហារូបករណ៍តាមនិទ្ទេស Paragon"],
    eligibility: [
      "Bac II graduates, chosen by lottery within each grade (lottery held 9–10 Sep 2026). Paragon also runs a Scholarship Exam (25–100%) and a Rector's Scholarship.",
      "សិស្សជាប់បាក់ឌុប ជ្រើសរើសដោយការចាប់ឆ្នោតតាមនិទ្ទេសនីមួយៗ (ចាប់ឆ្នោតថ្ងៃ ៩–១០ កញ្ញា ២០២៦)។ Paragon ក៏មានការប្រឡងអាហារូបករណ៍ (25–100%) និងអាហារូបករណ៍សាកលវិទ្យាធិការផងដែរ។",
    ],
    academic: [
      "Grade A 100% (28 awards), B 75% (84), C 50% (140), D 25% (245).",
      "និទ្ទេស A 100% (28 កន្លែង), B 75% (84), C 50% (140), D 25% (245)។",
    ],
    coverage: ["Tuition only; never covers the USD 500 registration fee.", "តែថ្លៃសិក្សាប៉ុណ្ណោះ; មិនគ្របដណ្ដប់ថ្លៃចុះឈ្មោះ 500 ដុល្លារទេ។"],
    amount: "25–100% tuition",
    deadline: null,
    apply: "https://www.paragoniu.edu.kh/admissions/scholarships/",
    source: "https://paragoniu.edu.kh/?p=157309",
    year: "2026-2027",
  },
  {
    slug: "aupp-academic-excellence-scholarship",
    university: "american-university-of-phnom-penh",
    provider: ["American University of Phnom Penh (AUPP)", "សាកលវិទ្យាល័យអាមេរិកាំងភ្នំពេញ"],
    name: ["AUPP Academic Excellence Scholarship", "អាហារូបករណ៍ឧត្តមភាពសិក្សា AUPP"],
    eligibility: ["Bac II graduates with A grades in individual subjects.", "សិស្សជាប់បាក់ឌុបដែលមាននិទ្ទេស A ក្នុងមុខវិជ្ជានីមួយៗ។"],
    academic: ["5% off for each Bac II subject graded A, up to 35% for seven A's.", "បញ្ចុះ 5% សម្រាប់មុខវិជ្ជានីមួយៗដែលបាននិទ្ទេស A រហូតដល់ 35% សម្រាប់ A ចំនួនប្រាំពីរ។"],
    coverage: ["Tuition discount of 5–35%.", "បញ្ចុះថ្លៃសិក្សា 5–35%។"],
    amount: "5–35% tuition",
    deadline: null,
    apply: null,
    source: "https://www.aupp.edu.kh/aupp-scholarships/aupp-academic-excellence-scholarships/",
    year: null,
  },
  {
    slug: "aupp-financial-need-scholarship",
    university: "american-university-of-phnom-penh",
    provider: ["American University of Phnom Penh (AUPP)", "សាកលវិទ្យាល័យអាមេរិកាំងភ្នំពេញ"],
    name: ["AUPP Financial Need Scholarship", "អាហារូបករណ៍តម្រូវការហិរញ្ញវត្ថុ AUPP"],
    eligibility: [
      "2026 Bac II graduates with grade A or B from families in financial need. Selection includes exams and a home-verification visit. The window ran 2–18 Sep 2026.",
      "សិស្សជាប់បាក់ឌុបឆ្នាំ ២០២៦ និទ្ទេស A ឬ B មកពីគ្រួសារមានតម្រូវការហិរញ្ញវត្ថុ។ ការជ្រើសរើសមានការប្រឡង និងការចុះផ្ទៀងផ្ទាត់ដល់ផ្ទះ។ ដាក់ពាក្យពីថ្ងៃ ២–១៨ កញ្ញា ២០២៦។",
    ],
    academic: ["Bac II grade A or B (2026).", "បាក់ឌុបនិទ្ទេស A ឬ B (ឆ្នាំ ២០២៦)។"],
    coverage: ["Up to 100% of tuition.", "រហូតដល់ 100% នៃថ្លៃសិក្សា។"],
    amount: "Up to 100% tuition",
    deadline: "2026-09-18",
    apply: null,
    source: "https://www.aupp.edu.kh/aupp-scholarships/aupp-financial-need-scholarships/",
    year: "2026-2027",
  },
  {
    slug: "eu-cambodia-stem-scholarship-2026",
    university: null,
    provider: ["Ministry of Education, Youth and Sport (MoEYS) — EU–Cambodia programme", "ក្រសួងអប់រំ យុវជន និងកីឡា — កម្មវិធីសហភាពអឺរ៉ុប–កម្ពុជា"],
    name: ["EU–Cambodia STEM bachelor's scholarships (Notice No. 57)", "អាហារូបករណ៍បរិញ្ញាបត្រ STEM សហភាពអឺរ៉ុប–កម្ពុជា (សេចក្ដីជូនដំណឹងលេខ ៥៧)"],
    eligibility: [
      "153 places at 9 public universities: RUPP 12, NUCK 24, UHST 21, NMU 15, NUBB 15, SRU 15, University of Kratie 15, Kampong Chheuteal Institute of Technology 18, KSIT 18. Selection exam at ITC on 14 Sep 2026.",
      "153 កន្លែង នៅសាកលវិទ្យាល័យរដ្ឋ ៩៖ RUPP 12, NUCK 24, UHST 21, NMU 15, NUBB 15, SRU 15, សាកលវិទ្យាល័យក្រចេះ 15, វិទ្យាស្ថានបច្ចេកវិទ្យាកំពង់ឈើទាល 18, KSIT 18។ ប្រឡងជ្រើសរើសនៅ ITC ថ្ងៃ ១៤ កញ្ញា ២០២៦។",
    ],
    academic: null,
    coverage: ["Full tuition plus a monthly stipend.", "ថ្លៃសិក្សាពេញលេញ និងប្រាក់ឧបត្ថម្ភប្រចាំខែ។"],
    amount: "100% tuition + monthly stipend",
    deadline: "2026-09-11",
    apply: null,
    source: "https://prmis.dricam.com/announcements/1",
    year: "2026-2027",
  },
];

export const sourcedScholarships: Scholarship[] = seeds.map((s) => ({
  id: seedId(`scholarship:${s.slug}`),
  slug: s.slug,
  university_id: s.university ? seedId(`university:${s.university}`) : null,
  provider_en: s.provider[0],
  provider_km: s.provider[1],
  name_en: s.name[0],
  name_km: s.name[1],
  eligibility_en: s.eligibility[0],
  eligibility_km: s.eligibility[1],
  academic_requirement_en: s.academic?.[0] ?? null,
  academic_requirement_km: s.academic?.[1] ?? null,
  coverage_en: s.coverage[0],
  coverage_km: s.coverage[1],
  amount_text: s.amount,
  deadline: s.deadline,
  documents_en: [],
  documents_km: [],
  application_url: s.apply,
  source_url: s.source,
  verification_status: "unverified",
  last_verified_at: null,
  academic_year: s.year,
  verified_by: null,
}));
