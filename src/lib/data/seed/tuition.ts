import type { FeePeriod, FeeType, TuitionFee } from "@/lib/data/types";
import { seedId } from "@/lib/utils";

/**
 * OFFICIAL BACHELOR TUITION — RESEARCHED 2026-11-13, NOT YET EDITOR-VERIFIED.
 *
 * Source: reports/Cambodia university tuition fees.md and
 * reports/Top Cambodian university profiles.md (notes in research_notes/).
 * Only figures published by the institution itself are entered. Rules:
 * - amounts are stored exactly as printed (USD, in the printed period); nothing
 *   is converted from riel, annualised or summed. Where the page does not print
 *   a period, or prices only in riel, `amount_usd` is null and the figure is in
 *   the notes;
 * - `academic_year` is set only where the page states it or it is directly
 *   inferable (said so in the notes); otherwise null;
 * - news-only figures (RUPP/IFL/IISPP 2022–23 tables) and aggregator prices are
 *   deliberately left out; those institutions show "Not available";
 * - every row stays "unverified" until an editor re-opens the source.
 */

type FeeSeed = {
  key: string;
  type?: FeeType;
  en: string;
  km: string;
  usd: number | null;
  per?: FeePeriod;
  noteEn?: string;
  noteKm?: string;
  /** Per-row overrides of the group's source / year. */
  source?: string;
  year?: string | null;
};

type Group = {
  slug: string;
  source: string;
  year: string | null;
  /** Appended to every row's notes (year caveats, image transcription …). */
  noteEn?: string;
  noteKm?: string;
  fees: FeeSeed[];
};

const NO_YEAR_EN = "The official page prints no academic year (checked 13 Nov 2026).";
const NO_YEAR_KM = "ទំព័រផ្លូវការមិនបានបញ្ជាក់ឆ្នាំសិក្សាទេ (ពិនិត្យថ្ងៃទី១៣ ខែវិច្ឆិកា ឆ្នាំ២០២៦)។";
const INFERRED_EN = "Academic year inferred from 2026 enrolment dates on the same page.";
const INFERRED_KM = "ឆ្នាំសិក្សាសន្និដ្ឋានពីកាលបរិច្ឆេទចុះឈ្មោះឆ្នាំ២០២៦ នៅលើទំព័រដដែល។";
const IMAGE_EN = "Read from a poster image — check the official notice before relying on it.";
const IMAGE_KM = "អានចេញពីរូបភាពផ្ទាំងប្រកាស — សូមពិនិត្យសេចក្ដីជូនដំណឹងផ្លូវការមុនពេលប្រើ។";

const groups: Group[] = [
  /* ─── Public ─── */
  {
    slug: "national-university-of-management",
    source: "https://numuniversity.com/faq/",
    year: "2026-2027",
    noteEn: INFERRED_EN,
    noteKm: INFERRED_KM,
    fees: [
      { key: "national", en: "National bachelor programme (Khmer-taught)", km: "កម្មវិធីបរិញ្ញាបត្រជាតិ (បង្រៀនជាភាសាខ្មែរ)", usd: 800, noteEn: "Or USD 400 per semester.", noteKm: "ឬ 400 ដុល្លារ ក្នុងមួយឆមាស។" },
      { key: "international", en: "International bachelor programme (English-taught)", km: "កម្មវិធីបរិញ្ញាបត្រអន្តរជាតិ (បង្រៀនជាភាសាអង់គ្លេស)", usd: 1600, noteEn: "Or USD 800 per semester. NUM's iBBA page gives USD 850 per semester.", noteKm: "ឬ 800 ដុល្លារ ក្នុងមួយឆមាស។ ទំព័រ iBBA របស់ NUM បង្ហាញ 850 ដុល្លារ ក្នុងមួយឆមាស។" },
      { key: "admin-national", type: "registration", en: "Administration fee, national programme", km: "ថ្លៃរដ្ឋបាល កម្មវិធីជាតិ", usd: 50, per: "once", noteEn: "Paid at first registration.", noteKm: "បង់នៅពេលចុះឈ្មោះលើកដំបូង។" },
      { key: "admin-international", type: "registration", en: "Administration fee, international programme", km: "ថ្លៃរដ្ឋបាល កម្មវិធីអន្តរជាតិ", usd: 100 },
    ],
  },
  {
    slug: "cambodia-academy-of-digital-technology",
    source: "https://cadt.edu.kh/academic/admission/",
    year: "2026-2027",
    fees: [
      { key: "bachelor", en: "All bachelor programmes (fee-paying route)", km: "កម្មវិធីបរិញ្ញាបត្រទាំងអស់ (ផ្លូវបង់ថ្លៃ)", usd: 2500, noteEn: "Entrance-test scores of 56–74% earn 50% off; 75% or above earns 75% off. Whether this combines with the women's discount is not stated. Every student receives a laptop.", noteKm: "ពិន្ទុប្រឡងចូល 56–74% ទទួលបានការបញ្ចុះ 50%; ពិន្ទុ 75% ឡើងទៅ ទទួលបានការបញ្ចុះ 75%។ មិនបានបញ្ជាក់ថាអាចបូកបញ្ចូលជាមួយការបញ្ចុះតម្លៃសម្រាប់និស្សិតស្រីឬទេ។ និស្សិតគ្រប់រូបទទួលបានកុំព្យូទ័រយួរដៃ។" },
      { key: "bachelor-women", en: "All bachelor programmes — female students", km: "កម្មវិធីបរិញ្ញាបត្រទាំងអស់ — និស្សិតស្រី", usd: 1250, noteEn: "50% off, applied automatically.", noteKm: "បញ្ចុះ 50% ដោយស្វ័យប្រវត្តិ។" },
    ],
  },
  {
    slug: "institute-of-technology-of-cambodia",
    source: "https://itc.edu.kh/international-engineering-program-2026/",
    year: "2026-2027",
    fees: [
      {
        key: "engineer-national",
        en: "Engineering degree (national, Khmer-taught)",
        km: "សញ្ញាបត្រវិស្វករ (កម្មវិធីជាតិ បង្រៀនជាភាសាខ្មែរ)",
        usd: null,
        source: "https://itc.edu.kh/wp-content/uploads/2025/09/photo_2025-09-04_16-43-56-2.jpg",
        year: "2025-2026",
        noteEn: "3,200,000 riel a year; female students 2,600,000 riel (official 2025–26 notice, priced in riel). ITC's board documents propose USD 800 (women USD 650) for 2026–27, but adoption is not confirmed.",
        noteKm: "3,200,000 រៀល ក្នុងមួយឆ្នាំ; និស្សិតស្រី 2,600,000 រៀល (សេចក្ដីជូនដំណឹងផ្លូវការ ឆ្នាំសិក្សា ២០២៥–២០២៦ គិតជារៀល)។ ឯកសារក្រុមប្រឹក្សាភិបាល ITC ស្នើ 800 ដុល្លារ (និស្សិតស្រី 650 ដុល្លារ) សម្រាប់ឆ្នាំ ២០២៦–២០២៧ ប៉ុន្តែមិនទាន់បញ្ជាក់ថាបានអនុម័តទេ។",
      },
      {
        key: "associate-national",
        en: "Associate (technician) degree",
        km: "សញ្ញាបត្របរិញ្ញាបត្ររង (បច្ចេកទេស)",
        usd: null,
        source: "https://itc.edu.kh/wp-content/uploads/2025/09/photo_2025-09-04_16-43-56-2.jpg",
        year: "2025-2026",
        noteEn: "1,400,000 riel a year; female students 1,000,000 riel (official 2025–26 notice). Proposed for 2026–27: USD 350 / USD 250 (not confirmed).",
        noteKm: "1,400,000 រៀល ក្នុងមួយឆ្នាំ; និស្សិតស្រី 1,000,000 រៀល (សេចក្ដីជូនដំណឹងផ្លូវការ ២០២៥–២០២៦)។ សំណើសម្រាប់ ២០២៦–២០២៧៖ 350 / 250 ដុល្លារ (មិនទាន់បញ្ជាក់)។",
      },
      { key: "iep", en: "International Engineering Program (English-taught)", km: "កម្មវិធីវិស្វកម្មអន្តរជាតិ (បង្រៀនជាភាសាអង់គ្លេស)", usd: 2500, noteEn: "Classes start 20 Oct 2026.", noteKm: "ចូលរៀនថ្ងៃទី២០ ខែតុលា ឆ្នាំ២០២៦។" },
      { key: "iep-exam", type: "registration", en: "Entrance-exam registration, International Engineering Program", km: "ថ្លៃចុះឈ្មោះប្រឡងចូល កម្មវិធីវិស្វកម្មអន្តរជាតិ", usd: 30, per: "once" },
      { key: "ecam", en: "ECAM double engineering degree", km: "សញ្ញាបត្រវិស្វករទ្វេ ECAM", usd: 2200, source: "https://itc.edu.kh/ecam-engineering/", year: null, noteEn: `Cambodian students; international students USD 2,800. ${NO_YEAR_EN}`, noteKm: `សម្រាប់និស្សិតកម្ពុជា; និស្សិតបរទេស 2,800 ដុល្លារ។ ${NO_YEAR_KM}` },
    ],
  },
  {
    slug: "university-of-health-sciences",
    source: "https://www.uhs.edu.kh/announcement/?view=new&id=1641",
    year: "2023-2024",
    noteEn: "Latest fee notice UHS has published (2023–24); no later notice was found. Read from scanned images — check the notice.",
    noteKm: "សេចក្ដីជូនដំណឹងថ្លៃសិក្សាចុងក្រោយបំផុតរបស់ UHS (២០២៣–២០២៤); រកមិនឃើញសេចក្ដីជូនដំណឹងថ្មីជាងនេះទេ។ អានចេញពីរូបភាពស្កេន — សូមពិនិត្យសេចក្ដីជូនដំណឹង។",
    fees: [
      { key: "md-dds-pharm", en: "Medicine, Dentistry, Pharmacy (new students)", km: "វេជ្ជសាស្ត្រ ទន្តសាស្ត្រ ឱសថសាស្ត្រ (និស្សិតថ្មី)", usd: 1650 },
      { key: "bachelor-4yr", en: "4-year bachelor's (Public Health, Nursing, Midwifery, Physiotherapy)", km: "បរិញ្ញាបត្រ ៤ ឆ្នាំ (សុខភាពសាធារណៈ គិលានុបដ្ឋាក ឆ្មប ចលនាព្យាបាល)", usd: 1300 },
      { key: "instalment", type: "other", en: "Surcharge for paying in two instalments", km: "ថ្លៃបន្ថែមសម្រាប់ការបង់ពីរដំណាក់កាល", usd: 15, per: "once", noteEn: "Added at semester 2. Students repeating a year pay 50% of that year's tuition.", noteKm: "បន្ថែមនៅឆមាសទី២។ និស្សិតត្រួតថ្នាក់បង់ 50% នៃថ្លៃសិក្សាឆ្នាំនោះ។" },
    ],
  },
  {
    slug: "royal-university-of-fine-arts",
    source: "https://www.rufa.edu.kh/kh_Admission.html",
    year: null,
    noteEn: "The page does not state the period (per year or per course). Page last modified in 2022; no academic year printed.",
    noteKm: "ទំព័រមិនបានបញ្ជាក់រយៈពេល (ក្នុងមួយឆ្នាំ ឬទាំងវគ្គ) ទេ។ ទំព័រកែប្រែចុងក្រោយឆ្នាំ២០២២ ហើយមិនបញ្ជាក់ឆ្នាំសិក្សា។",
    fees: [
      { key: "archaeology", en: "Archaeology", km: "បុរាណវិទ្យា", usd: null, noteEn: "USD 300 in Year 1, USD 400 in Years 2–5.", noteKm: "ឆ្នាំទី១ 300 ដុល្លារ ឆ្នាំទី២–៥ 400 ដុល្លារ។" },
      { key: "architecture", en: "Architecture & Urbanism", km: "ស្ថាបត្យកម្ម និងនគរូបនីយកម្ម", usd: null, noteEn: "USD 550 in Year 1, USD 750 in Years 2–5.", noteKm: "ឆ្នាំទី១ 550 ដុល្លារ ឆ្នាំទី២–៥ 750 ដុល្លារ។" },
      { key: "plastic-arts", en: "Plastic Arts", km: "សិល្បៈប្លាស្ទិក", usd: null, noteEn: "USD 500 in Year 1, USD 600 in Years 2–4.", noteKm: "ឆ្នាំទី១ 500 ដុល្លារ ឆ្នាំទី២–៤ 600 ដុល្លារ។" },
      { key: "music", en: "Music", km: "តន្ត្រី", usd: null, noteEn: "USD 400 in all years.", noteKm: "400 ដុល្លារ គ្រប់ឆ្នាំ។" },
    ],
  },
  {
    slug: "university-of-heng-samrin-thbongkhmum",
    source: "https://www.uhst.edu.kh/study/admission",
    year: "2026-2027",
    noteEn: "Priced by Bac II grade. The table does not name the degree level.",
    noteKm: "តម្លៃតាមនិទ្ទេសបាក់ឌុប។ តារាងមិនបានបញ្ជាក់កម្រិតសញ្ញាបត្រទេ។",
    fees: [
      { key: "grade-a", en: "Bac II grade A", km: "និទ្ទេស A", usd: 0, noteEn: "Free in Years 1–4.", noteKm: "ឥតគិតថ្លៃ ឆ្នាំទី១–៤។" },
      { key: "grade-b", en: "Bac II grade B", km: "និទ្ទេស B", usd: 390, noteEn: "Year 1. Years 2–4: USD 440, 490, 550.", noteKm: "ឆ្នាំទី១។ ឆ្នាំទី២–៤៖ 440, 490, 550 ដុល្លារ។" },
      { key: "grade-c", en: "Bac II grade C", km: "និទ្ទេស C", usd: 410, noteEn: "Year 1. Years 2–4: USD 460, 510, 560.", noteKm: "ឆ្នាំទី១។ ឆ្នាំទី២–៤៖ 460, 510, 560 ដុល្លារ។" },
      { key: "grade-d", en: "Bac II grade D", km: "និទ្ទេស D", usd: 430, noteEn: "Year 1. Years 2–4: USD 480, 530, 580.", noteKm: "ឆ្នាំទី១។ ឆ្នាំទី២–៤៖ 480, 530, 580 ដុល្លារ។" },
      { key: "grade-e", en: "Bac II grade E", km: "និទ្ទេស E", usd: 450, noteEn: "Year 1. Years 2–4: USD 500, 550, 600.", noteKm: "ឆ្នាំទី១។ ឆ្នាំទី២–៤៖ 500, 550, 600 ដុល្លារ។" },
    ],
  },
  {
    slug: "svay-rieng-university",
    source: "https://sru.edu.kh/admissions/",
    year: null,
    noteEn: NO_YEAR_EN,
    noteKm: NO_YEAR_KM,
    fees: [
      { key: "weekday", en: "Bachelor's, weekday classes", km: "បរិញ្ញាបត្រ ថ្នាក់ថ្ងៃធម្មតា", usd: 350 },
      { key: "weekend", en: "Bachelor's, weekend classes", km: "បរិញ្ញាបត្រ ថ្នាក់ចុងសប្ដាហ៍", usd: 450 },
      { key: "engineering", en: "Mechanical; Electronic & Automation Engineering", km: "វិស្វកម្មមេកានិច; វិស្វកម្មអេឡិចត្រូនិច និងស្វ័យប្រវត្តិកម្ម", usd: 500 },
    ],
  },
  {
    slug: "national-technical-training-institute",
    source: "https://ntti.edu.kh/home/school_fees",
    year: null,
    noteEn: `USD 10 off when paying the whole year at once. ${NO_YEAR_EN}`,
    noteKm: `បញ្ចុះ 10 ដុល្លារ ពេលបង់ពេញមួយឆ្នាំក្នុងពេលតែមួយ។ ${NO_YEAR_KM}`,
    fees: [
      { key: "bachelor", en: "Bachelor programme (4.5 years)", km: "កម្មវិធីបរិញ្ញាបត្រ (៤ ឆ្នាំកន្លះ)", usd: 500, noteEn: "Year 1. Years 2–5: USD 550, 600, 600, 350.", noteKm: "ឆ្នាំទី១។ ឆ្នាំទី២–៥៖ 550, 600, 600, 350 ដុល្លារ។" },
      { key: "transfer", en: "Undergraduate transfer programme (2.5 years)", km: "កម្មវិធីបរិញ្ញាបត្របន្ត (២ ឆ្នាំកន្លះ)", usd: 600, noteEn: "Year 1. Years 2–3: USD 600, 350.", noteKm: "ឆ្នាំទី១។ ឆ្នាំទី២–៣៖ 600, 350 ដុល្លារ។" },
    ],
  },

  /* ─── Private ─── */
  {
    slug: "american-university-of-phnom-penh",
    source: "https://www.aupp.edu.kh/tuition-fees/",
    year: null,
    noteEn: NO_YEAR_EN,
    noteKm: NO_YEAR_KM,
    fees: [
      { key: "single", en: "Single degree (Business, ICT, AI, Cybersecurity, Digital Infrastructure, Software Development, Law, International Relations)", km: "សញ្ញាបត្រតែមួយ (ពាណិជ្ជកម្ម ICT បញ្ញាសិប្បនិម្មិត សន្តិសុខសាយប័រ ហេដ្ឋារចនាសម្ព័ន្ធឌីជីថល ការអភិវឌ្ឍកម្មវិធី នីតិសាស្ត្រ ទំនាក់ទំនងអន្តរជាតិ)", usd: 3000, per: "semester" },
      { key: "dual", en: "US dual degree (Business, Communication, Digital Marketing, Computer Science, Data Analytics, App Design, Law)", km: "សញ្ញាបត្រទ្វេជាមួយសាកលវិទ្យាល័យអាមេរិក (ពាណិជ្ជកម្ម ទំនាក់ទំនង ទីផ្សារឌីជីថល វិទ្យាសាស្ត្រកុំព្យូទ័រ វិភាគទិន្នន័យ រចនាកម្មវិធី នីតិសាស្ត្រ)", usd: 4500, per: "semester" },
      { key: "application", type: "registration", en: "Application fee", km: "ថ្លៃពាក្យសុំ", usd: 35, per: "once", source: "https://www.aupp.edu.kh/other-fees/" },
      { key: "admin", type: "other", en: "Administration fee", km: "ថ្លៃរដ្ឋបាល", usd: 150, per: "semester", source: "https://www.aupp.edu.kh/other-fees/", noteEn: 'Printed as "per term" (since July 2023).', noteKm: 'បោះពុម្ពថា "ក្នុងមួយវគ្គ" (ចាប់ពីខែកក្កដា ឆ្នាំ២០២៣)។' },
    ],
  },
  {
    slug: "paragon-international-university",
    source: "https://www.paragoniu.edu.kh/wp-content/uploads/2026/08/Undergraduate-Brochure-24-July-2026.pdf",
    year: "2026-2027",
    fees: [
      { key: "engineering", en: "Engineering & Architecture (Architecture, Interior Architecture, Civil, Industrial Engineering)", km: "វិស្វកម្ម និងស្ថាបត្យកម្ម (ស្ថាបត្យកម្ម ស្ថាបត្យកម្មផ្ទៃក្នុង វិស្វកម្មសំណង់ស៊ីវិល វិស្វកម្មឧស្សាហកម្ម)", usd: 4500, noteEn: "USD 2,250 per semester.", noteKm: "2,250 ដុល្លារ ក្នុងមួយឆមាស។" },
      { key: "ict-media", en: "ICT and Media (Computer Science, MIS, Digital Arts & Design, Media & Communications)", km: "ICT និងប្រព័ន្ធផ្សព្វផ្សាយ (វិទ្យាសាស្ត្រកុំព្យូទ័រ MIS សិល្បៈ និងរចនាឌីជីថល ប្រព័ន្ធផ្សព្វផ្សាយ និងទំនាក់ទំនង)", usd: 4000, noteEn: "USD 2,000 per semester.", noteKm: "2,000 ដុល្លារ ក្នុងមួយឆមាស។" },
      { key: "business", en: "Economics & Administrative Sciences; Mathematics", km: "សេដ្ឋកិច្ច និងវិទ្យាសាស្ត្ររដ្ឋបាល; គណិតវិទ្យា", usd: 3500, noteEn: "USD 1,750 per semester.", noteKm: "1,750 ដុល្លារ ក្នុងមួយឆមាស។" },
      { key: "registration", type: "registration", en: "Registration fee (all students)", km: "ថ្លៃចុះឈ្មោះ (និស្សិតទាំងអស់)", usd: 500, noteEn: "Scholarships do not cover it. Another Paragon page gives USD 510.", noteKm: "អាហារូបករណ៍មិនគ្របដណ្ដប់ថ្លៃនេះទេ។ ទំព័រមួយទៀតរបស់ Paragon បង្ហាញ 510 ដុល្លារ។" },
      { key: "english-prep", type: "other", en: "English preparatory year (only if needed)", km: "ឆ្នាំត្រៀមភាសាអង់គ្លេស (បើចាំបាច់)", usd: 2500, source: "https://paragoniu.edu.kh/admissions/tuition-fees/", year: null, noteEn: `For students who do not pass the English placement test. ${NO_YEAR_EN}`, noteKm: `សម្រាប់និស្សិតដែលមិនជាប់តេស្តកម្រិតភាសាអង់គ្លេស។ ${NO_YEAR_KM}` },
    ],
  },
  {
    slug: "camtech-university",
    source: "https://camtech.edu.kh/bp/",
    year: null,
    noteEn: NO_YEAR_EN,
    noteKm: NO_YEAR_KM,
    fees: [
      { key: "engineering", en: "AI & Data Science, Architecture, Cyber Security, Robotics & AI, Software Engineering", km: "បញ្ញាសិប្បនិម្មិត និងវិទ្យាសាស្ត្រទិន្នន័យ ស្ថាបត្យកម្ម សន្តិសុខសាយប័រ រ៉ូបូត និងបញ្ញាសិប្បនិម្មិត វិស្វកម្មកម្មវិធី", usd: 4000, noteEn: "USD 16,000 over 4 years.", noteKm: "16,000 ដុល្លារ សម្រាប់ ៤ ឆ្នាំ។" },
      { key: "business-intelligence", en: "Business Intelligence", km: "Business Intelligence", usd: 3500, noteEn: "USD 14,000 over 4 years.", noteKm: "14,000 ដុល្លារ សម្រាប់ ៤ ឆ្នាំ។" },
    ],
  },
  {
    slug: "camed-business-school",
    source: "https://cam-ed.edu.kh/ba-program/",
    year: null,
    noteEn: "Published for new students starting in 2027. CamEd's site blocked automated access, so these come from search extracts of its official page — check before relying on them.",
    noteKm: "ប្រកាសសម្រាប់និស្សិតថ្មីចាប់ផ្ដើមឆ្នាំ២០២៧។ គេហទំព័រ CamEd រារាំងការចូលដោយស្វ័យប្រវត្តិ ដូច្នេះតួលេខទាំងនេះយកពីការដកស្រង់ទំព័រផ្លូវការដោយម៉ាស៊ីនស្វែងរក — សូមពិនិត្យមុនពេលប្រើ។",
    fees: [
      { key: "ba", en: "BA in Accounting & Finance", km: "បរិញ្ញាបត្រគណនេយ្យ និងហិរញ្ញវត្ថុ", usd: 6198, noteEn: "Year 1 (USD 3,099 per semester). Years 2–4: USD 6,698, 6,998, 5,598.", noteKm: "ឆ្នាំទី១ (3,099 ដុល្លារ ក្នុងមួយឆមាស)។ ឆ្នាំទី២–៤៖ 6,698, 6,998, 5,598 ដុល្លារ។" },
      { key: "registration", type: "registration", en: "Initial registration", km: "ថ្លៃចុះឈ្មោះដំបូង", usd: 299, per: "once" },
      { key: "admin", type: "other", en: "Annual administration fee", km: "ថ្លៃរដ្ឋបាលប្រចាំឆ្នាំ", usd: 49 },
    ],
  },
  {
    slug: "pannasastra-university-of-cambodia",
    source: "https://www.puc.edu.kh/?p=3951",
    year: null,
    noteEn: NO_YEAR_EN,
    noteKm: NO_YEAR_KM,
    fees: [
      { key: "ba-bsc", en: "B.A. / B.Ed. / B.Sc. programmes", km: "កម្មវិធី B.A. / B.Ed. / B.Sc.", usd: 798, noteEn: "Year 1, excluding admin fee. Years 2–4: USD 849, 899, 949.", noteKm: "ឆ្នាំទី១ មិនរាប់ថ្លៃរដ្ឋបាល។ ឆ្នាំទី២–៤៖ 849, 899, 949 ដុល្លារ។" },
      { key: "architecture", en: "Architecture (5 years)", km: "ស្ថាបត្យកម្ម (៥ ឆ្នាំ)", usd: 798, noteEn: "Year 1, excluding admin fee. Years 2–5: USD 849, 899, 949, 999.", noteKm: "ឆ្នាំទី១ មិនរាប់ថ្លៃរដ្ឋបាល។ ឆ្នាំទី២–៥៖ 849, 899, 949, 999 ដុល្លារ។" },
      { key: "admin", type: "other", en: "Administration fee", km: "ថ្លៃរដ្ឋបាល", usd: 99, noteEn: "USD 149 in the final year.", noteKm: "ឆ្នាំចុងក្រោយ 149 ដុល្លារ។" },
    ],
  },
  {
    slug: "university-of-puthisastra",
    source: "https://www.puthisastra.edu.kh/faculty-of-science-and-technology/",
    year: "2025-2026",
    fees: [
      { key: "fst", en: "Bachelor's degree (Faculty of Science & Technology page)", km: "បរិញ្ញាបត្រ (ទំព័រមហាវិទ្យាល័យវិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យា)", usd: null, noteEn: "USD 750, printed without a period in a scholarship section of one faculty page. May not apply to health-science programmes; UP publishes no medicine, dentistry, pharmacy or nursing fees.", noteKm: "750 ដុល្លារ បោះពុម្ពដោយគ្មានរយៈពេល នៅក្នុងផ្នែកអាហារូបករណ៍នៃទំព័រមហាវិទ្យាល័យមួយ។ ប្រហែលមិនអនុវត្តចំពោះកម្មវិធីវិទ្យាសាស្ត្រសុខាភិបាលទេ; UP មិនបានប្រកាសថ្លៃវេជ្ជសាស្ត្រ ទន្តសាស្ត្រ ឱសថសាស្ត្រ ឬគិលានុបដ្ឋាកទេ។" },
    ],
  },
  {
    slug: "beltei-international-university",
    source: "https://www.beltei.edu.kh/biu/admission/price",
    year: null,
    noteEn: NO_YEAR_EN,
    noteKm: NO_YEAR_KM,
    fees: [
      { key: "national-general", en: "National programme: Business, Finance & Banking, Economics, Law, Education/Arts/Humanities, Tourism", km: "កម្មវិធីជាតិ៖ ពាណិជ្ជកម្ម ហិរញ្ញវត្ថុ និងធនាគារ សេដ្ឋកិច្ច នីតិសាស្ត្រ អប់រំ/សិល្បៈ/មនុស្សសាស្ត្រ ទេសចរណ៍", usd: 400, per: "semester", noteEn: "Years 1–2; USD 450 in Years 3–4.", noteKm: "ឆ្នាំទី១–២; ឆ្នាំទី៣–៤ 450 ដុល្លារ។" },
      { key: "national-it", en: "National programme: IT & Science; Digital Technology & Telecom", km: "កម្មវិធីជាតិ៖ IT និងវិទ្យាសាស្ត្រ; បច្ចេកវិទ្យាឌីជីថល និងទូរគមនាគមន៍", usd: 450, per: "semester", noteEn: "Years 1–2; USD 500 in Years 3–4.", noteKm: "ឆ្នាំទី១–២; ឆ្នាំទី៣–៤ 500 ដុល្លារ។" },
      { key: "national-engineering", en: "National programme: Engineering; Architecture (5 years)", km: "កម្មវិធីជាតិ៖ វិស្វកម្ម; ស្ថាបត្យកម្ម (៥ ឆ្នាំ)", usd: 400, per: "semester", noteEn: "Years 1–2; USD 450 in Years 3–5.", noteKm: "ឆ្នាំទី១–២; ឆ្នាំទី៣–៥ 450 ដុល្លារ។" },
      { key: "international-general", en: "International programme: Business, Finance & Banking, Economics, Law, Education/Arts/Humanities, IR, Chinese", km: "កម្មវិធីអន្តរជាតិ៖ ពាណិជ្ជកម្ម ហិរញ្ញវត្ថុ និងធនាគារ សេដ្ឋកិច្ច នីតិសាស្ត្រ អប់រំ/សិល្បៈ/មនុស្សសាស្ត្រ ទំនាក់ទំនងអន្តរជាតិ ភាសាចិន", usd: 550, per: "semester", noteEn: "Years 1–2; USD 600 in Years 3–4.", noteKm: "ឆ្នាំទី១–២; ឆ្នាំទី៣–៤ 600 ដុល្លារ។" },
      { key: "aviation", en: "International programme: Civil Aviation", km: "កម្មវិធីអន្តរជាតិ៖ អាកាសចរណ៍ស៊ីវិល", usd: 1100, per: "semester", noteEn: "Years 1–2; USD 1,200 in Years 3–4.", noteKm: "ឆ្នាំទី១–២; ឆ្នាំទី៣–៤ 1,200 ដុល្លារ។" },
    ],
  },
  {
    slug: "university-of-cambodia",
    source: "https://uc.edu.kh/ucb/26/2019-10-02%2011:30:25/37",
    year: null,
    fees: [
      { key: "credit", en: "All bachelor programmes (Khmer and International Track)", km: "កម្មវិធីបរិញ្ញាបត្រទាំងអស់ (ផ្នែកខ្មែរ និងអន្តរជាតិ)", usd: 30, per: "credit", noteEn: "Up to 15 credits (USD 450) per term; 135 credits (USD 4,050) in total. Non-Cambodian students pay 50% more. The page URL is dated 2019, so rates may be old.", noteKm: "អតិបរមា 15 ក្រេឌីត (450 ដុល្លារ) ក្នុងមួយវគ្គ; សរុប 135 ក្រេឌីត (4,050 ដុល្លារ)។ និស្សិតបរទេសបង់បន្ថែម 50%។ URL ទំព័រមានកាលបរិច្ឆេទឆ្នាំ២០១៩ ដូច្នេះតម្លៃអាចចាស់។" },
    ],
  },
  {
    slug: "asia-euro-university",
    source: "https://www.aeu.edu.kh/kh/scholarship",
    year: "2026-2027",
    noteEn: `Priced by Bac II grade, from AEU's Khmer page (its English page shows different figures). ${INFERRED_EN}`,
    noteKm: `តម្លៃតាមនិទ្ទេសបាក់ឌុប យកពីទំព័រភាសាខ្មែររបស់ AEU (ទំព័រភាសាអង់គ្លេសបង្ហាញតួលេខខុសគ្នា)។ ${INFERRED_KM}`,
    fees: [
      { key: "all-a", en: "All majors — Bac II grade A", km: "គ្រប់ជំនាញ — និទ្ទេស A", usd: 0, noteEn: "Free in Years 1–4.", noteKm: "ឥតគិតថ្លៃ ឆ្នាំទី១–៤។" },
      { key: "all-b", en: "All majors — grade B", km: "គ្រប់ជំនាញ — និទ្ទេស B", usd: 290, noteEn: "Same in Years 1–4.", noteKm: "ដូចគ្នា ឆ្នាំទី១–៤។" },
      { key: "all-c", en: "All majors — grade C", km: "គ្រប់ជំនាញ — និទ្ទេស C", usd: 410, noteEn: "Years 1–3; USD 580 in Year 4.", noteKm: "ឆ្នាំទី១–៣; ឆ្នាំទី៤ 580 ដុល្លារ។" },
      { key: "all-d", en: "All majors — grade D", km: "គ្រប់ជំនាញ — និទ្ទេស D", usd: 465, noteEn: "Years 1–2; USD 580 in Years 3–4.", noteKm: "ឆ្នាំទី១–២; ឆ្នាំទី៣–៤ 580 ដុល្លារ។" },
      { key: "all-ef", en: "All majors — grade E or F", km: "គ្រប់ជំនាញ — និទ្ទេស E ឬ F", usd: 525, noteEn: "Year 1; USD 580 in Years 2–4.", noteKm: "ឆ្នាំទី១; ឆ្នាំទី២–៤ 580 ដុល្លារ។" },
      { key: "it-a", en: "Computer Science, IT, Electrical & Electronic Eng. — grade A", km: "វិទ្យាសាស្ត្រកុំព្យូទ័រ IT វិស្វកម្មអគ្គិសនី និងអេឡិចត្រូនិច — និទ្ទេស A", usd: 0, noteEn: "Free in Years 1–4.", noteKm: "ឥតគិតថ្លៃ ឆ្នាំទី១–៤។" },
      { key: "it-b", en: "Computer Science, IT, Electrical & Electronic Eng. — grade B", km: "វិទ្យាសាស្ត្រកុំព្យូទ័រ IT វិស្វកម្មអគ្គិសនី និងអេឡិចត្រូនិច — និទ្ទេស B", usd: 340, noteEn: "Same in Years 1–4.", noteKm: "ដូចគ្នា ឆ្នាំទី១–៤។" },
      { key: "it-c", en: "Computer Science, IT, Electrical & Electronic Eng. — grade C", km: "វិទ្យាសាស្ត្រកុំព្យូទ័រ IT វិស្វកម្មអគ្គិសនី និងអេឡិចត្រូនិច — និទ្ទេស C", usd: 475, noteEn: "Years 1–3; USD 680 in Year 4.", noteKm: "ឆ្នាំទី១–៣; ឆ្នាំទី៤ 680 ដុល្លារ។" },
      { key: "it-d", en: "Computer Science, IT, Electrical & Electronic Eng. — grade D", km: "វិទ្យាសាស្ត្រកុំព្យូទ័រ IT វិស្វកម្មអគ្គិសនី និងអេឡិចត្រូនិច — និទ្ទេស D", usd: 545, noteEn: "Years 1–2; USD 680 in Years 3–4.", noteKm: "ឆ្នាំទី១–២; ឆ្នាំទី៣–៤ 680 ដុល្លារ។" },
      { key: "it-ef", en: "Computer Science, IT, Electrical & Electronic Eng. — grade E or F", km: "វិទ្យាសាស្ត្រកុំព្យូទ័រ IT វិស្វកម្មអគ្គិសនី និងអេឡិចត្រូនិច — និទ្ទេស E ឬ F", usd: 615, noteEn: "Year 1; USD 680 in Years 2–4.", noteKm: "ឆ្នាំទី១; ឆ្នាំទី២–៤ 680 ដុល្លារ។" },
      { key: "data-ai", en: "Data Science, AI & Machine Learning, Cybersecurity (entrance exam)", km: "វិទ្យាសាស្ត្រទិន្នន័យ បញ្ញាសិប្បនិម្មិត និង Machine Learning សន្តិសុខសាយប័រ (មានប្រឡងចូល)", usd: 830, noteEn: "Years 1–2; USD 1,200 in Years 3–4.", noteKm: "ឆ្នាំទី១–២; ឆ្នាំទី៣–៤ 1,200 ដុល្លារ។" },
    ],
  },
  {
    slug: "iic-university-of-technology",
    source: "https://www.iic.edu.kh/images/Home_promo/price2022.jpg",
    year: null,
    noteEn: `The poster does not state the period. ${IMAGE_EN} ${NO_YEAR_EN}`,
    noteKm: `ផ្ទាំងប្រកាសមិនបានបញ្ជាក់រយៈពេលទេ។ ${IMAGE_KM} ${NO_YEAR_KM}`,
    fees: [
      { key: "grades-a-c", en: "All faculties — Bac II grades A, B, C", km: "គ្រប់មហាវិទ្យាល័យ — និទ្ទេស A, B, C", usd: null, noteEn: "Years 1–4: grade A free, free, USD 330, 330; grade B 330, 370, 370, 370; grade C 380, 420, 420, 420.", noteKm: "ឆ្នាំទី១–៤៖ និទ្ទេស A ឥតគិតថ្លៃ, ឥតគិតថ្លៃ, 330, 330 ដុល្លារ; និទ្ទេស B 330, 370, 370, 370; និទ្ទេស C 380, 420, 420, 420។" },
      { key: "grades-d-e", en: "Grades D and E (by faculty)", km: "និទ្ទេស D និង E (តាមមហាវិទ្យាល័យ)", usd: null, noteEn: "Business, Economics & Social Science — D: 430, 470, 470, 470; E: 460, 500, 500, 500. Arts, Humanities & Languages and Maths & Science — D: 430, 510, 510, 510; E: 460, 540, 540, 540 (USD, Years 1–4).", noteKm: "ពាណិជ្ជកម្ម សេដ្ឋកិច្ច និងវិទ្យាសាស្ត្រសង្គម — D៖ 430, 470, 470, 470; E៖ 460, 500, 500, 500។ សិល្បៈ មនុស្សសាស្ត្រ និងភាសា និងគណិតវិទ្យា និងវិទ្យាសាស្ត្រ — D៖ 430, 510, 510, 510; E៖ 460, 540, 540, 540 (ដុល្លារ ឆ្នាំទី១–៤)។" },
    ],
  },
  {
    slug: "human-resource-university",
    source: "http://hru.edu.kh/academics/tuition-fees/",
    year: null,
    noteEn: `Priced by Bac II grade. ${IMAGE_EN} ${NO_YEAR_EN}`,
    noteKm: `តម្លៃតាមនិទ្ទេសបាក់ឌុប។ ${IMAGE_KM} ${NO_YEAR_KM}`,
    fees: [
      { key: "grade-a", en: "Bac II grade A", km: "និទ្ទេស A", usd: null, noteEn: "Free for 10 students, then USD 140 (period not printed).", noteKm: "ឥតគិតថ្លៃសម្រាប់និស្សិត 10 នាក់ បន្ទាប់មក 140 ដុល្លារ (មិនបញ្ជាក់រយៈពេល)។" },
      { key: "grade-b", en: "Years 1–2, grade B", km: "ឆ្នាំទី១–២ និទ្ទេស B", usd: 170, per: "semester" },
      { key: "grade-c", en: "Years 1–2, grade C", km: "ឆ្នាំទី១–២ និទ្ទេស C", usd: 205, per: "semester" },
      { key: "grade-d", en: "Years 1–2, grade D", km: "ឆ្នាំទី១–២ និទ្ទេស D", usd: 215, per: "semester" },
      { key: "grade-ef", en: "Years 1–2, grades E and F", km: "ឆ្នាំទី១–២ និទ្ទេស E និង F", usd: 225, per: "semester" },
      { key: "years-3-4", en: "Years 3–4, grades B to F", km: "ឆ្នាំទី៣–៤ និទ្ទេស B ដល់ F", usd: 255, per: "semester" },
      { key: "hotel-tourism", en: "Hotel & Tourism", km: "សណ្ឋាគារ និងទេសចរណ៍", usd: 300, noteEn: "For 4 years.", noteKm: "សម្រាប់ ៤ ឆ្នាំ។" },
    ],
  },
  {
    slug: "vanda-university",
    source: "https://vanda.edu.kh/admission/",
    year: null,
    noteEn: NO_YEAR_EN,
    noteKm: NO_YEAR_KM,
    fees: [{ key: "bachelor", en: "All bachelor programmes", km: "កម្មវិធីបរិញ្ញាបត្រទាំងអស់", usd: 680, noteEn: "Or USD 350 per semester.", noteKm: "ឬ 350 ដុល្លារ ក្នុងមួយឆមាស។" }],
  },
  {
    slug: "life-university",
    source: "https://lifeun.edu.kh/tuition-fees-2/",
    year: "2026-2027",
    noteEn: "Amount payable after Life University's scholarship for all students. Payments are non-refundable.",
    noteKm: "ចំនួនត្រូវបង់ក្រោយអាហារូបករណ៍របស់សាកលវិទ្យាល័យសម្រាប់និស្សិតទាំងអស់។ ប្រាក់ដែលបានបង់មិនអាចដកវិញបានទេ។",
    fees: [
      { key: "general", en: "Architecture; English/Chinese/Korean; Business; Hospitality & Tourism", km: "ស្ថាបត្យកម្ម; ភាសាអង់គ្លេស/ចិន/កូរ៉េ; ពាណិជ្ជកម្ម; បដិសណ្ឋារកិច្ច និងទេសចរណ៍", usd: 550, noteEn: "List price USD 1,050 minus a USD 500 scholarship. Online study: USD 400.", noteKm: "តម្លៃដើម 1,050 ដុល្លារ ដកអាហារូបករណ៍ 500 ដុល្លារ។ សិក្សាតាមអនឡាញ៖ 400 ដុល្លារ។" },
      { key: "nursing", en: "Nursing; Midwifery", km: "គិលានុបដ្ឋាក; ឆ្មប", usd: 550, noteEn: "List price USD 1,550 minus a USD 1,000 scholarship. Online study: USD 550.", noteKm: "តម្លៃដើម 1,550 ដុល្លារ ដកអាហារូបករណ៍ 1,000 ដុល្លារ។ សិក្សាតាមអនឡាញ៖ 550 ដុល្លារ។" },
      { key: "theology", en: "Theology", km: "ទេវវិទ្យា", usd: 0, noteEn: "List price USD 1,000 minus a USD 1,000 scholarship.", noteKm: "តម្លៃដើម 1,000 ដុល្លារ ដកអាហារូបករណ៍ 1,000 ដុល្លារ។" },
    ],
  },
  {
    slug: "saint-paul-institute",
    source: "https://spi.edu.kh/admission/",
    year: null,
    noteEn: NO_YEAR_EN,
    noteKm: NO_YEAR_KM,
    fees: [{ key: "bachelor", en: "All bachelor programmes (\"full fees\")", km: "កម្មវិធីបរិញ្ញាបត្រទាំងអស់ (\"ថ្លៃពេញ\")", usd: 500 }],
  },
];

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(" ") || null;

export const tuitionSlugs = groups.map((g) => g.slug);

export const tuition: TuitionFee[] = groups.flatMap((g) =>
  g.fees.map((f) => ({
    id: seedId(`tuition:${g.slug}:${f.key}`),
    university_id: seedId(`university:${g.slug}`),
    program_id: null,
    fee_type: f.type ?? "tuition",
    label_en: f.en,
    label_km: f.km,
    amount_usd: f.usd,
    period: f.per ?? "year",
    // A row-level note that already carries its own year caveat replaces the group one.
    notes_en: join(f.noteEn, f.year === undefined ? g.noteEn : undefined),
    notes_km: join(f.noteKm, f.year === undefined ? g.noteKm : undefined),
    source_url: f.source ?? g.source,
    verification_status: "unverified" as const,
    last_verified_at: null,
    academic_year: f.year === undefined ? g.year : f.year,
    verified_by: null,
  })),
);
