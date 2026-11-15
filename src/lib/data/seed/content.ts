import type { NewsItem, Scholarship } from "@/lib/data/types";
import { seedId } from "@/lib/utils";

/**
 * Scholarships.
 * - The MoEYS entry describes a real, recurring government programme. Its
 *   quota changes every year, so no deadline is set; the coverage text cites
 *   the latest figures found (see reports/Cambodia university tuition fees.md).
 * - Sourced university and government scholarships live in ./scholarships.ts.
 * - Entries with verification_status "demo" are SAMPLE DATA used to
 *   demonstrate filtering, saving and deadline reminders. They are not real
 *   offers and are not linked to any real university.
 */
export const scholarships: Scholarship[] = [
  {
    id: seedId("scholarship:moeys-government-scholarship"),
    slug: "moeys-government-scholarship",
    university_id: null,
    provider_en: "Ministry of Education, Youth and Sport (MoEYS)",
    provider_km: "ក្រសួងអប់រំ យុវជន និងកីឡា",
    name_en: "Government scholarships for bachelor's study",
    name_km: "អាហារូបករណ៍រដ្ឋាភិបាលសម្រាប់ការសិក្សាថ្នាក់បរិញ្ញាបត្រ",
    eligibility_en:
      "Bac II graduates. Selection criteria, quotas and participating institutions are announced each year by MoEYS.",
    eligibility_km:
      "សិស្សដែលបានប្រឡងជាប់សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)។ លក្ខខណ្ឌជ្រើសរើស ចំនួនកូតា និងគ្រឹះស្ថានចូលរួម ត្រូវបានប្រកាសជារៀងរាល់ឆ្នាំដោយក្រសួងអប់រំ។",
    academic_requirement_en: "Based on Bac II results — see the official announcement for the current year.",
    academic_requirement_km: "ផ្អែកលើលទ្ធផលប្រឡងបាក់ឌុប — សូមមើលសេចក្ដីប្រកាសផ្លូវការសម្រាប់ឆ្នាំបច្ចុប្បន្ន។",
    coverage_en:
      "100% tuition-free bachelor's places at participating public and private institutions. MoEYS's scholarship page lists 9,901 places at 20 public and 23 private institutions (read from a search extract); news reports gave 8,621 places for 2024–25.",
    coverage_km:
      "កន្លែងសិក្សាបរិញ្ញាបត្រឥតបង់ថ្លៃ 100% នៅគ្រឹះស្ថានរដ្ឋ និងឯកជនដែលចូលរួម។ ទំព័រអាហារូបករណ៍របស់ក្រសួងអប់រំបង្ហាញ 9,901 កន្លែង នៅគ្រឹះស្ថានរដ្ឋ 20 និងឯកជន 23 (អានពីការដកស្រង់ម៉ាស៊ីនស្វែងរក); ព័ត៌មានរាយការណ៍ 8,621 កន្លែង សម្រាប់ ២០២៤–២០២៥។",
    amount_text: "100% tuition",
    deadline: null,
    documents_en: [],
    documents_km: [],
    application_url: "https://moeys.gov.kh/en/scholarship",
    source_url: "https://moeys.gov.kh/en/scholarship",
    verification_status: "unverified",
    last_verified_at: null,
    academic_year: null,
    verified_by: null,
  },
  ...(
    [
      {
        slug: "demo-merit-scholarship",
        name_en: "Sample Merit Scholarship",
        name_km: "អាហារូបករណ៍ឧទាហរណ៍ សម្រាប់សិស្សពូកែ",
        eligibility_en: "Example: Bac II graduates entering a bachelor's programme.",
        eligibility_km: "ឧទាហរណ៍៖ សិស្សជាប់បាក់ឌុបដែលចូលរៀនថ្នាក់បរិញ្ញាបត្រ។",
        academic_en: "Example: Bac II grade B or higher.",
        academic_km: "ឧទាហរណ៍៖ និទ្ទេស B ឬខ្ពស់ជាងនេះ។",
        coverage_en: "Example: partial tuition support.",
        coverage_km: "ឧទាហរណ៍៖ ឧបត្ថម្ភថ្លៃសិក្សាមួយផ្នែក។",
        deadline: "2027-01-31",
      },
      {
        slug: "demo-need-based-scholarship",
        name_en: "Sample Need-Based Scholarship",
        name_km: "អាហារូបករណ៍ឧទាហរណ៍ សម្រាប់គ្រួសារមានចំណូលទាប",
        eligibility_en: "Example: students from low-income families, with a recommendation letter.",
        eligibility_km: "ឧទាហរណ៍៖ សិស្សមកពីគ្រួសារមានចំណូលទាប ដោយមានលិខិតណែនាំ។",
        academic_en: "Example: passed Bac II.",
        academic_km: "ឧទាហរណ៍៖ ប្រឡងជាប់បាក់ឌុប។",
        coverage_en: "Example: tuition and a study-materials allowance.",
        coverage_km: "ឧទាហរណ៍៖ ថ្លៃសិក្សា និងប្រាក់ឧបត្ថម្ភសម្ភារៈសិក្សា។",
        deadline: "2027-02-28",
      },
      {
        slug: "demo-women-in-stem-scholarship",
        name_en: "Sample Women in STEM Scholarship",
        name_km: "អាហារូបករណ៍ឧទាហរណ៍ សម្រាប់និស្សិតស្រីផ្នែក STEM",
        eligibility_en: "Example: female students choosing science, technology, engineering or maths.",
        eligibility_km: "ឧទាហរណ៍៖ និស្សិតស្រីដែលជ្រើសរើសវិទ្យាសាស្ត្រ បច្ចេកវិទ្យា វិស្វកម្ម ឬគណិតវិទ្យា។",
        academic_en: "Example: strong results in maths and science subjects.",
        academic_km: "ឧទាហរណ៍៖ លទ្ធផលល្អក្នុងមុខវិជ្ជាគណិតវិទ្យា និងវិទ្យាសាស្ត្រ។",
        coverage_en: "Example: full tuition.",
        coverage_km: "ឧទាហរណ៍៖ ថ្លៃសិក្សាពេញលេញ។",
        deadline: "2027-03-15",
      },
    ] as const
  ).map(
    (d): Scholarship => ({
      id: seedId(`scholarship:${d.slug}`),
      slug: d.slug,
      university_id: null,
      provider_en: "Demo data — not a real provider",
      provider_km: "ទិន្នន័យសាកល្បង — មិនមែនជាអ្នកផ្ដល់ពិតប្រាកដ",
      name_en: d.name_en,
      name_km: d.name_km,
      eligibility_en: d.eligibility_en,
      eligibility_km: d.eligibility_km,
      academic_requirement_en: d.academic_en,
      academic_requirement_km: d.academic_km,
      coverage_en: d.coverage_en,
      coverage_km: d.coverage_km,
      amount_text: null,
      deadline: d.deadline,
      documents_en: ["Bac II certificate (or temporary certificate)", "National ID or birth certificate", "Photos"],
      documents_km: ["សញ្ញាបត្របាក់ឌុប (ឬលិខិតបញ្ជាក់បណ្ដោះអាសន្ន)", "អត្តសញ្ញាណប័ណ្ណ ឬសំបុត្រកំណើត", "រូបថត"],
      application_url: null,
      source_url: null,
      verification_status: "demo",
      last_verified_at: null,
      academic_year: null,
      verified_by: null,
    }),
  ),
];

/**
 * News. Guides are platform-written guidance (not time-sensitive claims).
 * Items with is_demo=true are SAMPLE content to demonstrate the layout.
 */
export const news: NewsItem[] = [
  {
    id: seedId("news:after-bac-ii-checklist"),
    slug: "after-bac-ii-checklist",
    category: "guide",
    title_en: "Just finished Bac II? A simple checklist for the next weeks",
    title_km: "ទើបប្រឡងបាក់ឌុបរួច? បញ្ជីការងារសាមញ្ញសម្រាប់សប្ដាហ៍ខាងមុខ",
    summary_en: "Collect your documents, shortlist universities and watch for official announcements.",
    summary_km: "ប្រមូលឯកសារ ជ្រើសរើសសាកលវិទ្យាល័យ និងតាមដានសេចក្ដីប្រកាសផ្លូវការ។",
    body_en:
      "1. Keep your exam admission card safe until results and certificates are issued.\n2. Make several copies of your ID or birth certificate and take recent photos.\n3. Shortlist 3–5 universities and note the official website of each.\n4. Follow official university pages and the Ministry of Education for announcements — dates change every year.\n5. Compare total costs, not only tuition: registration, transport and accommodation matter too.\n6. Ask about scholarships early; many have deadlines soon after results are published.",
    body_km:
      "១. រក្សាទុកប័ណ្ណប្រឡងរបស់អ្នកឱ្យបានល្អ រហូតដល់មានលទ្ធផល និងសញ្ញាបត្រ។\n២. ថតចម្លងអត្តសញ្ញាណប័ណ្ណ ឬសំបុត្រកំណើតច្រើនច្បាប់ ហើយថតរូបថ្មី។\n៣. ជ្រើសរើសសាកលវិទ្យាល័យ ៣–៥ ហើយកត់ចំណាំគេហទំព័រផ្លូវការរបស់សាលានីមួយៗ។\n៤. តាមដានទំព័រផ្លូវការរបស់សាកលវិទ្យាល័យ និងក្រសួងអប់រំ ព្រោះកាលបរិច្ឆេទផ្លាស់ប្ដូររៀងរាល់ឆ្នាំ។\n៥. ប្រៀបធៀបចំណាយសរុប មិនមែនតែថ្លៃសិក្សាទេ៖ ថ្លៃចុះឈ្មោះ ការធ្វើដំណើរ និងកន្លែងស្នាក់នៅក៏សំខាន់ដែរ។\n៦. សួរពីអាហារូបករណ៍ឱ្យបានឆាប់ ព្រោះច្រើនមានថ្ងៃផុតកំណត់ភ្លាមៗក្រោយប្រកាសលទ្ធផល។",
    university_id: null,
    published_at: "2026-11-01T00:00:00+07:00",
    source_url: null,
    is_demo: false,
  },
  {
    id: seedId("news:choosing-a-major"),
    slug: "choosing-a-major",
    category: "guide",
    title_en: "How to choose a major you will not regret",
    title_km: "របៀបជ្រើសរើសជំនាញដែលអ្នកនឹងមិនស្ដាយក្រោយ",
    summary_en: "Match your interests, strengths and the careers you want — then check which universities teach it.",
    summary_km: "ផ្គូផ្គងចំណាប់អារម្មណ៍ ចំណុចខ្លាំង និងអាជីពដែលអ្នកចង់បាន បន្ទាប់មកពិនិត្យមើលសាកលវិទ្យាល័យដែលបង្រៀនជំនាញនោះ។",
    body_en:
      "Start with what you enjoy and what you are good at. Read what students actually study in the first two years — not only the job title at the end. Talk to someone already working in the field. Then check which universities offer the major, how long it takes and what it costs. Our major questionnaire can help you get started.",
    body_km:
      "ចាប់ផ្ដើមពីអ្វីដែលអ្នកចូលចិត្ត និងអ្វីដែលអ្នកពូកែ។ អានពីអ្វីដែលនិស្សិតពិតជាសិក្សាក្នុងឆ្នាំទី១ និងទី២ មិនមែនតែឈ្មោះការងារនៅចុងបញ្ចប់ទេ។ និយាយជាមួយអ្នកដែលកំពុងធ្វើការក្នុងវិស័យនោះ។ បន្ទាប់មកពិនិត្យមើលសាកលវិទ្យាល័យដែលមានជំនាញនេះ រយៈពេលសិក្សា និងតម្លៃ។ កម្រងសំណួរជ្រើសរើសជំនាញរបស់យើងអាចជួយអ្នកចាប់ផ្ដើម។",
    university_id: null,
    published_at: "2026-10-20T00:00:00+07:00",
    source_url: null,
    is_demo: false,
  },
  {
    id: seedId("news:demo-admission-announcement"),
    slug: "demo-admission-announcement",
    category: "admission",
    title_en: "Sample: How an admission announcement will appear",
    title_km: "ឧទាហរណ៍៖ របៀបដែលសេចក្ដីប្រកាសចូលរៀននឹងបង្ហាញ",
    summary_en: "This is demonstration content. Real announcements will link to the university's official notice.",
    summary_km: "នេះជាខ្លឹមសារសាកល្បង។ សេចក្ដីប្រកាសពិតនឹងភ្ជាប់ទៅសេចក្ដីជូនដំណឹងផ្លូវការរបស់សាកលវិទ្យាល័យ។",
    body_en:
      "When administrators publish an admission announcement, it will show the university, the academic year, the application window and a link to the official notice. This sample item exists only to demonstrate the layout.",
    body_km:
      "នៅពេលអ្នកគ្រប់គ្រងផ្សព្វផ្សាយសេចក្ដីប្រកាសចូលរៀន វានឹងបង្ហាញសាកលវិទ្យាល័យ ឆ្នាំសិក្សា រយៈពេលដាក់ពាក្យ និងតំណទៅសេចក្ដីជូនដំណឹងផ្លូវការ។ ធាតុគំរូនេះមានសម្រាប់បង្ហាញប្លង់តែប៉ុណ្ណោះ។",
    university_id: null,
    published_at: "2026-10-05T00:00:00+07:00",
    source_url: null,
    is_demo: true,
  },
  {
    id: seedId("news:demo-scholarship-update"),
    slug: "demo-scholarship-update",
    category: "scholarship",
    title_en: "Sample: Scholarship update format",
    title_km: "ឧទាហរណ៍៖ ទម្រង់ព័ត៌មានថ្មីអំពីអាហារូបករណ៍",
    summary_en: "Demonstration content showing how scholarship news and deadlines will be presented.",
    summary_km: "ខ្លឹមសារសាកល្បង បង្ហាញពីរបៀបបង្ហាញព័ត៌មាន និងថ្ងៃផុតកំណត់អាហារូបករណ៍។",
    body_en:
      "Scholarship updates will include the provider, who can apply, what is covered, the deadline and the official application link. This sample item exists only to demonstrate the layout.",
    body_km:
      "ព័ត៌មានថ្មីអំពីអាហារូបករណ៍នឹងរួមមាន អ្នកផ្ដល់ អ្នកដែលអាចដាក់ពាក្យ អ្វីដែលត្រូវបានឧបត្ថម្ភ ថ្ងៃផុតកំណត់ និងតំណដាក់ពាក្យផ្លូវការ។ ធាតុគំរូនេះមានសម្រាប់បង្ហាញប្លង់តែប៉ុណ្ណោះ។",
    university_id: null,
    published_at: "2026-09-28T00:00:00+07:00",
    source_url: null,
    is_demo: true,
  },
];
