/**
 * Long-form bilingual guidance. This is general advice written for students,
 * not data about specific institutions, so it carries no dates, fees or
 * quotas — those change yearly and come from official announcements.
 */
type T = { en: string; km: string };

export const admissionSteps: { title: T; body: T; href?: string }[] = [
  {
    title: { en: "Complete Bac II", km: "បញ្ចប់ការប្រឡងបាក់ឌុប" },
    body: {
      en: "Sit the national upper-secondary exam. Keep your exam card safe and check your results when the Ministry publishes them. You will need your certificate (or a temporary certificate) to apply.",
      km: "ប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ។ រក្សាប័ណ្ណប្រឡងឱ្យបានល្អ ហើយពិនិត្យលទ្ធផលនៅពេលក្រសួងប្រកាស។ អ្នកនឹងត្រូវការសញ្ញាបត្រ (ឬលិខិតបញ្ជាក់បណ្ដោះអាសន្ន) ដើម្បីដាក់ពាក្យ។",
    },
    href: "/bac-ii",
  },
  {
    title: { en: "Explore universities", km: "ស្វែងរកសាកលវិទ្យាល័យ" },
    body: {
      en: "List universities near you or where you would like to live. Look at public and private options, location, and what each one teaches.",
      km: "រាយបញ្ជីសាកលវិទ្យាល័យនៅជិតអ្នក ឬនៅកន្លែងដែលអ្នកចង់រស់នៅ។ ពិនិត្យជម្រើសរដ្ឋ និងឯកជន ទីតាំង និងអ្វីដែលសាលានីមួយៗបង្រៀន។",
    },
    href: "/universities",
  },
  {
    title: { en: "Select a major", km: "ជ្រើសរើសជំនាញ" },
    body: {
      en: "Choose a field that matches your interests and strengths. Read what you will actually study and which careers it leads to. Try the major quiz if you are unsure.",
      km: "ជ្រើសរើសជំនាញដែលស្របនឹងចំណាប់អារម្មណ៍ និងចំណុចខ្លាំងរបស់អ្នក។ អានពីអ្វីដែលអ្នកនឹងសិក្សាពិតប្រាកដ និងអាជីពដែលវានាំទៅដល់។ សាកល្បងកម្រងសំណួរ ប្រសិនបើអ្នកមិនទាន់ប្រាកដ។",
    },
    href: "/majors",
  },
  {
    title: { en: "Check admission requirements", km: "ពិនិត្យលក្ខខណ្ឌចូលរៀន" },
    body: {
      en: "Each university sets its own requirements — some programmes need a minimum Bac II grade, an entrance exam or an interview. Check the university's official website for the current year.",
      km: "សាកលវិទ្យាល័យនីមួយៗកំណត់លក្ខខណ្ឌផ្ទាល់ខ្លួន — កម្មវិធីខ្លះតម្រូវនិទ្ទេសបាក់ឌុបអប្បបរមា ការប្រឡងចូល ឬការសម្ភាសន៍។ សូមពិនិត្យគេហទំព័រផ្លូវការរបស់សាកលវិទ្យាល័យសម្រាប់ឆ្នាំបច្ចុប្បន្ន។",
    },
  },
  {
    title: { en: "Prepare documents", km: "រៀបចំឯកសារ" },
    body: {
      en: "Gather your Bac II certificate, ID or birth certificate, photos and any forms the university asks for. Make copies and keep originals safe.",
      km: "ប្រមូលសញ្ញាបត្របាក់ឌុប អត្តសញ្ញាណប័ណ្ណ ឬសំបុត្រកំណើត រូបថត និងទម្រង់ណាមួយដែលសាកលវិទ្យាល័យស្នើសុំ។ ថតចម្លងទុក ហើយរក្សាច្បាប់ដើមឱ្យបានល្អ។",
    },
  },
  {
    title: { en: "Submit an application", km: "ដាក់ពាក្យ" },
    body: {
      en: "Apply online or in person, following the official instructions. Pay any application fee only through official university channels and keep the receipt.",
      km: "ដាក់ពាក្យតាមអនឡាញ ឬដោយផ្ទាល់ តាមការណែនាំផ្លូវការ។ បង់ថ្លៃដាក់ពាក្យតែតាមរយៈបណ្ដាញផ្លូវការរបស់សាកលវិទ្យាល័យប៉ុណ្ណោះ ហើយរក្សាវិក្កយបត្រ។",
    },
  },
  {
    title: { en: "Track application progress", km: "តាមដានដំណើរការពាក្យសុំ" },
    body: {
      en: "Note each deadline, exam date and result announcement. Use your dashboard to track every application in one place.",
      km: "កត់ចំណាំថ្ងៃផុតកំណត់ ថ្ងៃប្រឡង និងការប្រកាសលទ្ធផលនីមួយៗ។ ប្រើផ្ទាំងរបស់អ្នកដើម្បីតាមដានពាក្យសុំទាំងអស់នៅកន្លែងតែមួយ។",
    },
    href: "/dashboard",
  },
  {
    title: { en: "Complete registration", km: "បញ្ចប់ការចុះឈ្មោះ" },
    body: {
      en: "After you are accepted, confirm your place, pay registration and tuition as instructed, and attend orientation. Ask about scholarships and payment plans before paying.",
      km: "ក្រោយពេលទទួលបានការទទួលយក សូមបញ្ជាក់កន្លែងសិក្សា បង់ថ្លៃចុះឈ្មោះ និងថ្លៃសិក្សាតាមការណែនាំ ហើយចូលរួមវគ្គណែនាំ។ សួរពីអាហារូបករណ៍ និងផែនការបង់ប្រាក់មុនពេលបង់។",
    },
  },
];

export const typicalDocuments: T[] = [
  { en: "Bac II certificate or temporary certificate (original and copies)", km: "សញ្ញាបត្របាក់ឌុប ឬលិខិតបញ្ជាក់បណ្ដោះអាសន្ន (ច្បាប់ដើម និងច្បាប់ចម្លង)" },
  { en: "National ID card or birth certificate", km: "អត្តសញ្ញាណប័ណ្ណសញ្ជាតិខ្មែរ ឬសំបុត្រកំណើត" },
  { en: "Recent passport-size photos", km: "រូបថតថ្មីទំហំលិខិតឆ្លងដែន" },
  { en: "Completed application form", km: "ទម្រង់ពាក្យសុំដែលបានបំពេញ" },
  { en: "Application or registration fee receipt (if required)", km: "វិក្កយបត្របង់ថ្លៃដាក់ពាក្យ ឬចុះឈ្មោះ (ប្រសិនបើតម្រូវ)" },
];

export const faqs: { q: T; a: T }[] = [
  {
    q: { en: "Can I apply to more than one university?", km: "តើខ្ញុំអាចដាក់ពាក្យច្រើនជាងមួយសាកលវិទ្យាល័យបានទេ?" },
    a: {
      en: "Usually yes. Many students apply to several universities to keep options open. Check each university's rules and fees.",
      km: "ជាទូទៅបាន។ សិស្សជាច្រើនដាក់ពាក្យនៅសាកលវិទ្យាល័យច្រើន ដើម្បីរក្សាជម្រើស។ សូមពិនិត្យច្បាប់ និងថ្លៃរបស់សាកលវិទ្យាល័យនីមួយៗ។",
    },
  },
  {
    q: { en: "What is the difference between public and private universities?", km: "តើសាកលវិទ្យាល័យរដ្ឋ និងឯកជនខុសគ្នាយ៉ាងដូចម្ដេច?" },
    a: {
      en: "Public universities are run by the state and often have lower fees and government scholarships. Private universities are run independently and may offer different schedules, programmes and facilities. Compare the specific programme, not just the type.",
      km: "សាកលវិទ្យាល័យរដ្ឋគ្រប់គ្រងដោយរដ្ឋ ហើយជាញឹកញាប់មានថ្លៃទាប និងអាហារូបករណ៍រដ្ឋាភិបាល។ សាកលវិទ្យាល័យឯកជនគ្រប់គ្រងដោយឯករាជ្យ ហើយអាចមានកាលវិភាគ កម្មវិធី និងបរិក្ខារខុសគ្នា។ សូមប្រៀបធៀបកម្មវិធីជាក់លាក់ មិនមែនតែប្រភេទទេ។",
    },
  },
  {
    q: { en: "What if I did not pass Bac II?", km: "ចុះបើខ្ញុំប្រឡងបាក់ឌុបមិនជាប់?" },
    a: {
      en: "You have options: retake the exam, or look at technical and vocational training (TVET) programmes. Talk to your school and check official Ministry guidance.",
      km: "អ្នកនៅមានជម្រើស៖ ប្រឡងម្ដងទៀត ឬស្វែងរកកម្មវិធីបណ្ដុះបណ្ដាលបច្ចេកទេស និងវិជ្ជាជីវៈ (TVET)។ សូមពិភាក្សាជាមួយសាលារបស់អ្នក និងពិនិត្យការណែនាំផ្លូវការរបស់ក្រសួង។",
    },
  },
  {
    q: { en: "How do I know if information is up to date?", km: "តើខ្ញុំដឹងយ៉ាងដូចម្ដេចថាព័ត៌មានទាន់សម័យ?" },
    a: {
      en: "Every record on NextStep shows whether it is verified, its source and the date it was last checked. When in doubt, the university's official website is always the final authority.",
      km: "កំណត់ត្រានីមួយៗលើ NextStep បង្ហាញថាវាបានផ្ទៀងផ្ទាត់ឬអត់ ប្រភព និងកាលបរិច្ឆេទពិនិត្យចុងក្រោយ។ ពេលមានការសង្ស័យ គេហទំព័រផ្លូវការរបស់សាកលវិទ្យាល័យគឺជាប្រភពចុងក្រោយជានិច្ច។",
    },
  },
  {
    q: { en: "How much does university cost?", km: "តើការសិក្សានៅសាកលវិទ្យាល័យចំណាយប៉ុន្មាន?" },
    a: {
      en: "It depends on the university and programme. Besides tuition, budget for registration, books, transport, food and accommodation. We only show fees that come from an official source.",
      km: "វាអាស្រ័យលើសាកលវិទ្យាល័យ និងកម្មវិធីសិក្សា។ ក្រៅពីថ្លៃសិក្សា សូមគិតគូរថ្លៃចុះឈ្មោះ សៀវភៅ ការធ្វើដំណើរ អាហារ និងកន្លែងស្នាក់នៅ។ យើងបង្ហាញតែថ្លៃដែលមកពីប្រភពផ្លូវការប៉ុណ្ណោះ។",
    },
  },
];

export const parentTips: T[] = [
  { en: "Ask your child what they enjoy and are good at before discussing jobs and salaries.", km: "សួរកូនរបស់អ្នកពីអ្វីដែលគេចូលចិត្ត និងពូកែ មុនពេលពិភាក្សាពីការងារ និងប្រាក់ខែ។" },
  { en: "Visit campuses together where possible, and check transport and safety.", km: "ទៅមើលបរិវេណសាកលវិទ្យាល័យជាមួយគ្នា ប្រសិនបើអាច ហើយពិនិត្យការធ្វើដំណើរ និងសុវត្ថិភាព។" },
  { en: "Plan the full cost for all study years, not only the first year's tuition.", km: "រៀបចំផែនការចំណាយសរុបសម្រាប់គ្រប់ឆ្នាំសិក្សា មិនមែនតែថ្លៃសិក្សាឆ្នាំដំបូងទេ។" },
  { en: "Pay fees only to official university accounts and keep every receipt.", km: "បង់ថ្លៃតែទៅគណនីផ្លូវការរបស់សាកលវិទ្យាល័យប៉ុណ្ណោះ ហើយរក្សាវិក្កយបត្រទាំងអស់។" },
  { en: "Look for scholarships early — many close soon after Bac II results.", km: "ស្វែងរកអាហារូបករណ៍ឱ្យបានឆាប់ — ច្រើនបិទភ្លាមៗក្រោយប្រកាសលទ្ធផលបាក់ឌុប។" },
];

export const afterGraduation: T[] = [
  { en: "Bachelor's degree: the most common path, usually four years or more depending on the field.", km: "បរិញ្ញាបត្រ៖ ជាផ្លូវទូទៅបំផុត ជាធម្មតា ៤ ឆ្នាំ ឬច្រើនជាងនេះ អាស្រ័យលើជំនាញ។" },
  { en: "Associate degree: a shorter, practical programme that can lead to work or further study.", km: "បរិញ្ញាបត្ររង៖ កម្មវិធីខ្លីជាង និងអនុវត្តច្រើន អាចនាំទៅការងារ ឬការសិក្សាបន្ត។" },
  { en: "Technical and vocational training (TVET): hands-on skills for specific jobs.", km: "ការបណ្ដុះបណ្ដាលបច្ចេកទេស និងវិជ្ជាជីវៈ (TVET)៖ ជំនាញអនុវត្តសម្រាប់ការងារជាក់លាក់។" },
  { en: "Study abroad: plan a year ahead for language tests, applications and scholarships.", km: "សិក្សានៅបរទេស៖ រៀបចំផែនការមុនមួយឆ្នាំ សម្រាប់ការប្រឡងភាសា ការដាក់ពាក្យ និងអាហារូបករណ៍។" },
];

export const officialResources: { label: T; url: string }[] = [
  { label: { en: "Ministry of Education, Youth and Sport (MoEYS)", km: "ក្រសួងអប់រំ យុវជន និងកីឡា" }, url: "https://moeys.gov.kh" },
];
