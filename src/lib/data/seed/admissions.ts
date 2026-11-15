import type { AdmissionPeriod, AdmissionRequirement } from "@/lib/data/types";
import { seedId } from "@/lib/utils";

/**
 * ADMISSION RULES AND 2026–27 APPLICATION PERIODS — RESEARCHED 2026-11-13,
 * NOT YET EDITOR-VERIFIED.
 *
 * Source: reports/Top Cambodian university profiles.md (notes in
 * research_notes/Top Cambodian university profiles/). Only the competitive
 * institutions that publish entry rules are covered; IFL and IISPP are
 * institutes of RUPP and appear under RUPP. News-only facts are labelled as
 * such in the text. Nothing missing is filled in: empty lists render as
 * "Not available".
 */

type Bi = [en: string, km: string];

interface AdmissionSeed {
  slug: string;
  source: string;
  year: string | null;
  requirements: Bi[];
  documents?: Bi[];
  process: Bi[];
  exam: Bi | null;
  apply: string | null;
}

const seeds: AdmissionSeed[] = [
  {
    slug: "institute-of-technology-of-cambodia",
    source: "https://itc.edu.kh/engineering-degree/",
    year: "2026-2027",
    requirements: [
      ["Bac II pass at any grade from A to E.", "ជាប់បាក់ឌុប និទ្ទេស A ដល់ E។"],
      [
        "Students who apply directly at ITC, instead of through their high school's MoEYS process, cannot receive a scholarship.",
        "សិស្សដែលដាក់ពាក្យផ្ទាល់នៅ ITC ជំនួសឱ្យការដាក់តាមវិទ្យាល័យ (តាមនីតិវិធីក្រសួងអប់រំ) មិនអាចទទួលបានអាហារូបករណ៍ទេ។",
      ],
      ["International Engineering Program (English-taught): IELTS 5.0 or higher.", "កម្មវិធីវិស្វកម្មអន្តរជាតិ (ភាសាអង់គ្លេស)៖ IELTS 5.0 ឡើងទៅ។"],
    ],
    process: [
      [
        "Register for the entrance exam. 2026–27 (news report, Kampuchea Thmey): 31 Aug–22 Sep 2026, exam fee 20,000 riel.",
        "ចុះឈ្មោះប្រឡងចូល។ ឆ្នាំ ២០២៦–២០២៧ (តាមព័ត៌មាន កម្ពុជាថ្មី)៖ ៣១ សីហា–២២ កញ្ញា ២០២៦ ថ្លៃប្រឡង 20,000 រៀល។",
      ],
      [
        "Sit the written exam: 25 Sep 2026; results 28 Sep 2026. The same dates appear on ITC's official International Engineering Program page.",
        "ប្រឡងសរសេរ៖ ២៥ កញ្ញា ២០២៦; លទ្ធផល ២៨ កញ្ញា ២០២៦។ កាលបរិច្ឆេទដដែលមាននៅលើទំព័រផ្លូវការកម្មវិធីវិស្វកម្មអន្តរជាតិរបស់ ITC។",
      ],
      [
        "About 1,400 first-year engineering places in Phnom Penh are planned for 2026–27 (board proposal).",
        "គ្រោងទទួលនិស្សិតវិស្វកម្មឆ្នាំទី១ ប្រហែល 1,400 នាក់ នៅភ្នំពេញ សម្រាប់ ២០២៦–២០២៧ (សំណើក្រុមប្រឹក្សាភិបាល)។",
      ],
    ],
    exam: [
      "Written exam in Khmer: Mathematics (2 h), Logic (1 h) and Physics-Chemistry (2 h); the same exam on all three campuses. In 2025, 1,500 of 4,076 Phnom Penh candidates passed (about 37%, ITC board report). Over 99% of entrants come from the science stream.",
      "ប្រឡងសរសេរជាភាសាខ្មែរ៖ គណិតវិទ្យា (២ ម៉ោង) តក្កវិទ្យា (១ ម៉ោង) និងរូបវិទ្យា-គីមីវិទ្យា (២ ម៉ោង); វិញ្ញាសាដូចគ្នានៅទីតាំងទាំងបី។ ឆ្នាំ២០២៥ បេក្ខជន 1,500 នាក់ ក្នុងចំណោម 4,076 នាក់ នៅភ្នំពេញ បានជាប់ (ប្រហែល 37% តាមរបាយការណ៍ក្រុមប្រឹក្សាភិបាល ITC)។ និស្សិតចូលរៀនជាង 99% មកពីថ្នាក់វិទ្យាសាស្ត្រ។",
    ],
    apply: "https://itc.edu.kh/engineering-degree/",
  },
  {
    slug: "cambodia-academy-of-digital-technology",
    source: "https://cadt.edu.kh/academic/admission/",
    year: "2026-2027",
    requirements: [
      [
        "Fee-paying route (150 places): passed Bac II between 2021 and 2026, at any grade and from either stream.",
        "ផ្លូវបង់ថ្លៃ (150 កន្លែង)៖ ជាប់បាក់ឌុបពីឆ្នាំ ២០២១ ដល់ ២០២៦ គ្រប់និទ្ទេស និងគ្រប់ថ្នាក់។",
      ],
      [
        "Techo Digital Talent scholarship (200 places at CADT): passed Bac II in 2026 with grade A, B or C.",
        "អាហារូបករណ៍ តេជោ ទេពកោសល្យឌីជីថល (200 កន្លែងនៅ CADT)៖ ជាប់បាក់ឌុបឆ្នាំ ២០២៦ និទ្ទេស A, B ឬ C។",
      ],
    ],
    process: [
      [
        "Register online: cadt.edu.kh/apply (fee-paying) or cadt.edu.kh/techo (scholarship). Both closed on 30 Sep 2026.",
        "ចុះឈ្មោះតាមអនឡាញ៖ cadt.edu.kh/apply (បង់ថ្លៃ) ឬ cadt.edu.kh/techo (អាហារូបករណ៍)។ ទាំងពីរបិទនៅថ្ងៃ ៣០ កញ្ញា ២០២៦។",
      ],
      ["Fee-paying route: computer-based test in maths, logic and English.", "ផ្លូវបង់ថ្លៃ៖ ប្រឡងលើកុំព្យូទ័រ មុខវិជ្ជាគណិតវិទ្យា តក្កវិទ្យា និងភាសាអង់គ្លេស។"],
      [
        "Techo route: two exam rounds and an in-person interview. Results were released on 9 Oct 2026.",
        "ផ្លូវតេជោ៖ ប្រឡងពីរជុំ និងសម្ភាសផ្ទាល់។ លទ្ធផលបានប្រកាសថ្ងៃ ៩ តុលា ២០២៦។",
      ],
    ],
    exam: [
      "Computer-based test in maths, logic and English. Scores of 56–74% earn 50% off tuition; 75% or above earns 75% off.",
      "ប្រឡងលើកុំព្យូទ័រ៖ គណិតវិទ្យា តក្កវិទ្យា និងភាសាអង់គ្លេស។ ពិន្ទុ 56–74% ទទួលបានការបញ្ចុះថ្លៃសិក្សា 50%; ពិន្ទុ 75% ឡើងទៅ ទទួលបានការបញ្ចុះ 75%។",
    ],
    apply: "https://www.cadt.edu.kh/apply",
  },
  {
    slug: "royal-university-of-phnom-penh",
    source: "https://www.rupp.edu.kh/office-and-center/office/foundation_department_studies",
    year: "2026-2027",
    requirements: [
      [
        "Main faculties: scholarship places are allocated by MoEYS on Bac II results; fee-paying places are filled through a RUPP selection exam.",
        "មហាវិទ្យាល័យចម្បង៖ កន្លែងអាហារូបករណ៍បែងចែកដោយក្រសួងអប់រំ តាមលទ្ធផលបាក់ឌុប; កន្លែងបង់ថ្លៃជ្រើសរើសតាមការប្រឡងរបស់ RUPP។",
      ],
      [
        "Anyone who passes the fee-paying exam cannot then request a RUPP scholarship (2026 application form).",
        "អ្នកដែលប្រឡងជាប់ផ្លូវបង់ថ្លៃ មិនអាចស្នើសុំអាហារូបករណ៍ពី RUPP បានទៀតទេ (ពាក្យសុំឆ្នាំ ២០២៦)។",
      ],
      [
        "Institute of Foreign Languages (IFL): each department sets its own entrance exam. Chinese requires at least an overall grade E and a 90-minute Chinese exam; French a written French exam; Korean a general-knowledge paper and interview.",
        "វិទ្យាស្ថានភាសាបរទេស (IFL)៖ ដេប៉ាតឺម៉ង់នីមួយៗរៀបចំការប្រឡងចូលផ្ទាល់ខ្លួន។ ភាសាចិន ត្រូវមាននិទ្ទេសរួមយ៉ាងតិច E និងប្រឡងភាសាចិន ៩០ នាទី; ភាសាបារាំង ប្រឡងសរសេរភាសាបារាំង; ភាសាកូរ៉េ ប្រឡងចំណេះដឹងទូទៅ និងសម្ភាស។",
      ],
      [
        "Institute for International Studies and Public Policy (IISPP): exam in English and regional/global affairs (International Relations; Politics & Public Administration), or English, basic economics and maths (Economics). All three degrees are taught in English.",
        "វិទ្យាស្ថានសិក្សាអន្តរជាតិ និងគោលនយោបាយសាធារណៈ (IISPP)៖ ប្រឡងភាសាអង់គ្លេស និងកិច្ចការតំបន់/ពិភពលោក (ទំនាក់ទំនងអន្តរជាតិ; នយោបាយ និងរដ្ឋបាលសាធារណៈ) ឬភាសាអង់គ្លេស សេដ្ឋកិច្ចមូលដ្ឋាន និងគណិតវិទ្យា (សេដ្ឋកិច្ច)។ ជំនាញទាំងបីបង្រៀនជាភាសាអង់គ្លេស។",
      ],
      [
        "Media Management: its own exam in English, current affairs and writing.",
        "គ្រប់គ្រងប្រព័ន្ធផ្សព្វផ្សាយ៖ ប្រឡងផ្ទាល់ខ្លួន លើភាសាអង់គ្លេស ព្រឹត្តិការណ៍បច្ចុប្បន្ន និងការសរសេរ។",
      ],
    ],
    process: [
      [
        "Fee-paying applicants fill in RUPP's 2026 paper form and choose a morning, afternoon or evening shift.",
        "បេក្ខជនបង់ថ្លៃ បំពេញពាក្យសុំក្រដាសឆ្នាំ ២០២៦ របស់ RUPP ហើយជ្រើសវេនព្រឹក រសៀល ឬល្ងាច។",
      ],
      ["Every student starts with a common Foundation Year, which must be passed in full.", "និស្សិតគ្រប់រូបចាប់ផ្ដើមដោយឆ្នាំសិក្សាមូលដ្ឋានរួម ដែលត្រូវប្រឡងជាប់ទាំងស្រុង។"],
    ],
    exam: [
      "RUPP's general fee-paying selection exam: 2026–27 subjects, dates and fee are not published online. IFL, IISPP and Media Management run their own exams (see requirements); their 2026–27 dates and places were not found.",
      "ការប្រឡងជ្រើសរើសបង់ថ្លៃទូទៅរបស់ RUPP៖ មុខវិជ្ជា កាលបរិច្ឆេទ និងថ្លៃសម្រាប់ ២០២៦–២០២៧ មិនបានផ្សព្វផ្សាយតាមអនឡាញទេ។ IFL, IISPP និងគ្រប់គ្រងប្រព័ន្ធផ្សព្វផ្សាយ មានការប្រឡងផ្ទាល់ខ្លួន (មើលលក្ខខណ្ឌ); រកមិនឃើញកាលបរិច្ឆេទ និងចំនួនកន្លែងសម្រាប់ ២០២៦–២០២៧ ទេ។",
    ],
    apply: "https://www.rupp.edu.kh/documents/a4-2/view",
  },
  {
    slug: "national-university-of-management",
    source: "https://numuniversity.com/",
    year: "2026-2027",
    requirements: [["National high-school diploma (Bac II).", "សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)។"]],
    process: [
      ["Apply online at numregister.com: 3 Aug–3 Dec 2026.", "ដាក់ពាក្យតាមអនឡាញនៅ numregister.com៖ ៣ សីហា–៣ ធ្នូ ២០២៦។"],
      ["2026–27 cohorts start on 19 Oct, 5 Dec and 7 Dec 2026.", "ជំនាន់ ២០២៦–២០២៧ ចាប់ផ្ដើមថ្ងៃ ១៩ តុលា, ៥ ធ្នូ និង ៧ ធ្នូ ២០២៦។"],
    ],
    exam: [
      "Depends on the programme: a written test, a paper submission or an interview.",
      "អាស្រ័យលើកម្មវិធីសិក្សា៖ ប្រឡងសរសេរ ដាក់ឯកសារ ឬសម្ភាស។",
    ],
    apply: "https://numregister.com/admission/apply",
  },
  {
    slug: "royal-university-of-law-and-economics",
    source: "https://admission.rule.edu.kh/km/",
    year: null,
    requirements: [
      [
        "Each major has a fixed number of seats on the online portal: Law 840, Public Administration 910, Accounting 260, and 65–130 for each other major. The portal shows no academic year.",
        "ជំនាញនីមួយៗមានចំនួនកន្លែងកំណត់នៅលើប្រព័ន្ធអនឡាញ៖ នីតិសាស្ត្រ 840 រដ្ឋបាលសាធារណៈ 910 គណនេយ្យ 260 និង 65–130 សម្រាប់ជំនាញផ្សេងទៀត។ ប្រព័ន្ធមិនបង្ហាញឆ្នាំសិក្សាទេ។",
      ],
    ],
    process: [["Apply through RULE's online admission portal, which fills each major's seats in order.", "ដាក់ពាក្យតាមប្រព័ន្ធចុះឈ្មោះអនឡាញរបស់ RULE ដែលបំពេញកន្លែងនៃជំនាញនីមួយៗតាមលំដាប់។"]],
    exam: null,
    apply: "https://admission.rule.edu.kh/km/",
  },
  {
    slug: "university-of-health-sciences",
    source: "https://www.uhs.edu.kh/announcement/?view=new&id=2215",
    year: null,
    requirements: [
      ["Bac II certificate.", "សញ្ញាបត្របាក់ឌុប។"],
      [
        "Medicine, pharmacy and dentistry places are filled through the Ministry of Health national entrance exam, shared with other health training institutions.",
        "កន្លែងសិក្សាវេជ្ជសាស្ត្រ ឱសថសាស្ត្រ និងទន្តសាស្ត្រ ជ្រើសរើសតាមការប្រឡងចូលថ្នាក់ជាតិរបស់ក្រសួងសុខាភិបាល ដែលរួមគ្នាជាមួយគ្រឹះស្ថានបណ្ដុះបណ្ដាលសុខាភិបាលផ្សេងទៀត។",
      ],
    ],
    process: [
      [
        "Watch UHS announcements: the 2026–27 exam notice had not been published by 13 Nov 2026.",
        "តាមដានសេចក្ដីជូនដំណឹង UHS៖ គិតត្រឹមថ្ងៃ ១៣ វិច្ឆិកា ២០២៦ មិនទាន់មានសេចក្ដីជូនដំណឹងប្រឡងសម្រាប់ ២០២៦–២០២៧ ទេ។",
      ],
    ],
    exam: [
      "Ministry of Health national exam. The 2024–25 exam (news report) covered biology & chemistry (90 min) and mathematics (120 min).",
      "ការប្រឡងថ្នាក់ជាតិរបស់ក្រសួងសុខាភិបាល។ ការប្រឡងឆ្នាំ ២០២៤–២០២៥ (តាមព័ត៌មាន) មានជីវវិទ្យា និងគីមីវិទ្យា (៩០ នាទី) និងគណិតវិទ្យា (១២០ នាទី)។",
    ],
    apply: "https://www.uhs.edu.kh/announcement",
  },
  {
    slug: "paragon-international-university",
    source: "https://www.paragoniu.edu.kh/admissions/admission-requirements/undergraduate/",
    year: "2026-2027",
    requirements: [
      ["Bac II pass. There is no separate entrance exam.", "ជាប់បាក់ឌុប។ មិនមានការប្រឡងចូលដាច់ដោយឡែកទេ។"],
      ["English placement test, waived with IELTS 5.5 or TOEFL iBT 60.", "តេស្តកម្រិតភាសាអង់គ្លេស (លើកលែងបើមាន IELTS 5.5 ឬ TOEFL iBT 60)។"],
    ],
    process: [
      ["Submit the application form (USD 10).", "ដាក់ពាក្យសុំ (10 ដុល្លារ)។"],
      ["Pay the USD 500 registration fee.", "បង់ថ្លៃចុះឈ្មោះ 500 ដុល្លារ។"],
      ["Take the English placement test. All programmes are taught in English.", "ធ្វើតេស្តកម្រិតភាសាអង់គ្លេស។ កម្មវិធីទាំងអស់បង្រៀនជាភាសាអង់គ្លេស។"],
    ],
    exam: ["No entrance exam; English placement test only.", "គ្មានការប្រឡងចូលទេ មានតែតេស្តកម្រិតភាសាអង់គ្លេស។"],
    apply: "https://www.paragoniu.edu.kh/admissions/admission-requirements/undergraduate/",
  },
  {
    slug: "american-university-of-phnom-penh",
    source: "https://www.aupp.edu.kh/bachelors-admission/admission-criteria/",
    year: null,
    requirements: [
      ["National high-school diploma (Bac II).", "សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)។"],
      ["AUPP English Placement Test, or IELTS 6.0 / TOEFL iBT 79 / Duolingo 110.", "តេស្តកម្រិតភាសាអង់គ្លេសរបស់ AUPP ឬ IELTS 6.0 / TOEFL iBT 79 / Duolingo 110។"],
    ],
    process: [
      ["Pay the USD 35 application fee.", "បង់ថ្លៃពាក្យសុំ 35 ដុល្លារ។"],
      ["Next intake: January 2027.", "ការចូលរៀនបន្ទាប់៖ ខែមករា ឆ្នាំ២០២៧។"],
    ],
    exam: ["No competitive entrance exam; English test or certificate.", "គ្មានការប្រឡងប្រកួតប្រជែងទេ មានតែតេស្តភាសាអង់គ្លេស ឬវិញ្ញាបនបត្រ។"],
    apply: "https://www.aupp.edu.kh/bachelors-admission/admission-criteria/",
  },
  {
    slug: "camtech-university",
    source: "https://camtech.edu.kh/how-to-apply/",
    year: null,
    requirements: [
      ["High-school diploma.", "សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ។"],
      ["IELTS 5.5 or equivalent (2023–24 criteria, the latest published).", "IELTS 5.5 ឬស្មើ (លក្ខខណ្ឌឆ្នាំ ២០២៣–២០២៤ ដែលជាលក្ខខណ្ឌចុងក្រោយបំផុតដែលបានផ្សព្វផ្សាយ)។"],
    ],
    process: [
      ["Sit the entrance exam: Maths (90 min) and English (60 min).", "ប្រឡងចូល៖ គណិតវិទ្យា (៩០ នាទី) និងភាសាអង់គ្លេស (៦០ នាទី)។"],
      ["15-minute interview.", "សម្ភាស ១៥ នាទី។"],
    ],
    exam: ["Maths (90 min) and English (60 min), then a 15-minute interview.", "គណិតវិទ្យា (៩០ នាទី) និងភាសាអង់គ្លេស (៦០ នាទី) បន្ទាប់មកសម្ភាស ១៥ នាទី។"],
    apply: "https://camtech.edu.kh/how-to-apply/",
  },
];

const en = (xs: Bi[] = []) => xs.map((x) => x[0]);
const km = (xs: Bi[] = []) => xs.map((x) => x[1]);
const trust = (source: string, year: string | null) => ({
  source_url: source,
  verification_status: "unverified" as const,
  last_verified_at: null,
  academic_year: year,
  verified_by: null,
});

export const admissions: AdmissionRequirement[] = seeds.map((s) => ({
  id: seedId(`admission:${s.slug}`),
  university_id: seedId(`university:${s.slug}`),
  program_id: null,
  requirements_en: en(s.requirements),
  requirements_km: km(s.requirements),
  documents_en: en(s.documents),
  documents_km: km(s.documents),
  process_en: en(s.process),
  process_km: km(s.process),
  entrance_exam_en: s.exam?.[0] ?? null,
  entrance_exam_km: s.exam?.[1] ?? null,
  application_url: s.apply,
  ...trust(s.source, s.year),
}));

interface PeriodSeed {
  slug: string;
  key: string;
  label: Bi;
  opens: string | null;
  closes: string | null;
  source: string;
}

const periodSeeds: PeriodSeed[] = [
  {
    slug: "institute-of-technology-of-cambodia",
    key: "engineer-exam-2026",
    label: ["Engineering entrance exam registration (dates from a news report)", "ចុះឈ្មោះប្រឡងចូលវិស្វកម្ម (កាលបរិច្ឆេទតាមព័ត៌មាន)"],
    opens: "2026-08-31",
    closes: "2026-09-22",
    source: "https://www.kampucheathmey.com/kpt-plus/1148967",
  },
  {
    slug: "institute-of-technology-of-cambodia",
    key: "iep-2026",
    label: ["International Engineering Program applications", "ដាក់ពាក្យកម្មវិធីវិស្វកម្មអន្តរជាតិ"],
    opens: "2026-08-31",
    closes: "2026-09-22",
    source: "https://itc.edu.kh/international-engineering-program-2026/",
  },
  {
    slug: "cambodia-academy-of-digital-technology",
    key: "fee-paying-2026",
    label: ["Fee-paying route registration", "ចុះឈ្មោះផ្លូវបង់ថ្លៃ"],
    opens: null,
    closes: "2026-09-30",
    source: "https://cadt.edu.kh/academic/admission/",
  },
  {
    slug: "cambodia-academy-of-digital-technology",
    key: "techo-2026",
    label: ["Techo Digital Talent scholarship registration", "ចុះឈ្មោះអាហារូបករណ៍ តេជោ ទេពកោសល្យឌីជីថល"],
    opens: null,
    closes: "2026-09-30",
    source: "https://cadt.edu.kh/academic/admission/",
  },
  {
    slug: "national-university-of-management",
    key: "online-2026",
    label: ["Online applications (numregister.com)", "ដាក់ពាក្យតាមអនឡាញ (numregister.com)"],
    opens: "2026-08-03",
    closes: "2026-12-03",
    source: "https://numuniversity.com/",
  },
  {
    slug: "paragon-international-university",
    key: "semester-1-2026",
    label: ["Semester 1 applications", "ដាក់ពាក្យឆមាសទី១"],
    opens: null,
    closes: "2026-11-15",
    source: "https://www.paragoniu.edu.kh/admissions/admission-requirements/undergraduate/",
  },
  {
    slug: "paragon-international-university",
    key: "semester-2-2026",
    label: ["Semester 2 applications", "ដាក់ពាក្យឆមាសទី២"],
    opens: "2026-12-22",
    closes: null,
    source: "https://www.paragoniu.edu.kh/admissions/admission-requirements/undergraduate/",
  },
];

export const admissionPeriods: AdmissionPeriod[] = periodSeeds.map((p) => ({
  id: seedId(`admission-period:${p.slug}:${p.key}`),
  university_id: seedId(`university:${p.slug}`),
  label_en: p.label[0],
  label_km: p.label[1],
  opens_on: p.opens,
  closes_on: p.closes,
  ...trust(p.source, "2026-2027"),
}));
