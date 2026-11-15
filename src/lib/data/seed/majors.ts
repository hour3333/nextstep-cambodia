import type { Major } from "@/lib/data/types";
import { seedId } from "@/lib/utils";

/**
 * General, institution-independent descriptions of common fields of study.
 * `typical_duration_years` is general guidance for a bachelor-level path in
 * Cambodia; actual duration is set per program by each university.
 */
type MajorSeed = Omit<Major, "id">;

const seeds: MajorSeed[] = [
  {
    slug: "computer-science",
    category: "computing",
    name_en: "Computer Science",
    name_km: "វិទ្យាសាស្ត្រកុំព្យូទ័រ",
    description_en:
      "Computer Science is about how computers solve problems. You learn to write programs, design algorithms and build software such as apps, websites and AI systems.",
    description_km:
      "វិទ្យាសាស្ត្រកុំព្យូទ័រ សិក្សាពីរបៀបដែលកុំព្យូទ័រដោះស្រាយបញ្ហា។ អ្នកនឹងរៀនសរសេរកម្មវិធី រចនាក្បួនដោះស្រាយ (Algorithm) និងបង្កើតកម្មវិធីដូចជា App គេហទំព័រ និងប្រព័ន្ធ AI។",
    learn_en: ["Programming (e.g. Python, Java, C++)", "Data structures and algorithms", "Databases", "Computer networks", "Software engineering", "Artificial intelligence basics"],
    learn_km: ["ការសរសេរកម្មវិធី (Python, Java, C++)", "រចនាសម្ព័ន្ធទិន្នន័យ និងក្បួនដោះស្រាយ", "មូលដ្ឋានទិន្នន័យ", "បណ្ដាញកុំព្យូទ័រ", "វិស្វកម្មកម្មវិធី", "មូលដ្ឋានគ្រឹះបញ្ញាសិប្បនិម្មិត (AI)"],
    skills_en: ["Logical thinking", "Mathematics", "Patience when debugging", "English reading"],
    skills_km: ["ការគិតបែបតក្កវិជ្ជា", "គណិតវិទ្យា", "ការអត់ធ្មត់ពេលរកកំហុសកម្មវិធី", "ការអានភាសាអង់គ្លេស"],
    careers_en: ["Software developer", "Web/mobile developer", "Data analyst", "AI/ML engineer", "System analyst"],
    careers_km: ["អ្នកអភិវឌ្ឍកម្មវិធី", "អ្នកអភិវឌ្ឍគេហទំព័រ/App", "អ្នកវិភាគទិន្នន័យ", "វិស្វករ AI", "អ្នកវិភាគប្រព័ន្ធ"],
    industries_en: ["Software & technology", "Banking & fintech", "Telecommunications", "E-commerce", "Government digital services"],
    industries_km: ["បច្ចេកវិទ្យា និងកម្មវិធី", "ធនាគារ និង Fintech", "ទូរគមនាគមន៍", "ពាណិជ្ជកម្មអេឡិចត្រូនិក", "សេវាឌីជីថលរដ្ឋាភិបាល"],
    typical_duration_years: 4,
    interest_tags: ["technology", "math", "science"],
  },
  {
    slug: "information-technology",
    category: "computing",
    name_en: "Information Technology",
    name_km: "បច្ចេកវិទ្យាព័ត៌មាន",
    description_en:
      "Information Technology focuses on using and managing technology in organisations: networks, servers, security, databases and the systems people use every day.",
    description_km:
      "បច្ចេកវិទ្យាព័ត៌មាន ផ្ដោតលើការប្រើប្រាស់ និងគ្រប់គ្រងបច្ចេកវិទ្យាក្នុងស្ថាប័ន៖ បណ្ដាញ ម៉ាស៊ីនមេ សុវត្ថិភាព មូលដ្ឋានទិន្នន័យ និងប្រព័ន្ធដែលមនុស្សប្រើប្រាស់ជារៀងរាល់ថ្ងៃ។",
    learn_en: ["Networking and system administration", "Cybersecurity fundamentals", "Database management", "Web development", "IT project management"],
    learn_km: ["បណ្ដាញ និងការគ្រប់គ្រងប្រព័ន្ធ", "មូលដ្ឋានសុវត្ថិភាពព័ត៌មានវិទ្យា", "ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ", "ការអភិវឌ្ឍគេហទំព័រ", "ការគ្រប់គ្រងគម្រោង IT"],
    skills_en: ["Problem solving", "Attention to detail", "Communication", "Willingness to keep learning"],
    skills_km: ["ការដោះស្រាយបញ្ហា", "ការយកចិត្តទុកដាក់លើព័ត៌មានលម្អិត", "ការប្រាស្រ័យទាក់ទង", "ឆន្ទៈរៀនសូត្រជានិច្ច"],
    careers_en: ["Network administrator", "IT support specialist", "Cybersecurity analyst", "Database administrator", "Cloud engineer"],
    careers_km: ["អ្នកគ្រប់គ្រងបណ្ដាញ", "អ្នកជំនាញជំនួយ IT", "អ្នកវិភាគសុវត្ថិភាពព័ត៌មានវិទ្យា", "អ្នកគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ", "វិស្វករ Cloud"],
    industries_en: ["Banking", "Telecommunications", "Government", "Education", "Any organisation with IT systems"],
    industries_km: ["ធនាគារ", "ទូរគមនាគមន៍", "រដ្ឋាភិបាល", "អប់រំ", "គ្រប់ស្ថាប័នដែលមានប្រព័ន្ធ IT"],
    typical_duration_years: 4,
    interest_tags: ["technology", "people"],
  },
  {
    slug: "engineering",
    category: "engineering",
    name_en: "Engineering",
    name_km: "វិស្វកម្ម",
    description_en:
      "Engineering applies maths and science to design and build things: roads, bridges, electrical systems, machines and factories. Common branches include civil, electrical, mechanical and industrial engineering.",
    description_km:
      "វិស្វកម្ម អនុវត្តគណិតវិទ្យា និងវិទ្យាសាស្ត្រ ដើម្បីរចនា និងសាងសង់ផ្លូវ ស្ពាន ប្រព័ន្ធអគ្គិសនី ម៉ាស៊ីន និងរោងចក្រ។ ជំនាញសំខាន់ៗរួមមាន វិស្វកម្មសំណង់ស៊ីវិល អគ្គិសនី មេកានិក និងឧស្សាហកម្ម។",
    learn_en: ["Advanced mathematics and physics", "Technical drawing and CAD", "Materials and structures", "Electrical circuits", "Project and construction management"],
    learn_km: ["គណិតវិទ្យា និងរូបវិទ្យាកម្រិតខ្ពស់", "គំនូរបច្ចេកទេស និង CAD", "សម្ភារៈ និងរចនាសម្ព័ន្ធ", "សៀគ្វីអគ្គិសនី", "ការគ្រប់គ្រងគម្រោង និងសំណង់"],
    skills_en: ["Strong maths and physics", "Analytical thinking", "Teamwork", "Practical, hands-on interest"],
    skills_km: ["គណិតវិទ្យា និងរូបវិទ្យាល្អ", "ការគិតវិភាគ", "ការធ្វើការជាក្រុម", "ចំណាប់អារម្មណ៍លើការងារអនុវត្ត"],
    careers_en: ["Civil engineer", "Electrical engineer", "Mechanical engineer", "Site/project engineer", "Quality control engineer"],
    careers_km: ["វិស្វករសំណង់ស៊ីវិល", "វិស្វករអគ្គិសនី", "វិស្វករមេកានិក", "វិស្វករការដ្ឋាន/គម្រោង", "វិស្វករត្រួតពិនិត្យគុណភាព"],
    industries_en: ["Construction", "Energy", "Manufacturing", "Infrastructure", "Telecommunications"],
    industries_km: ["សំណង់", "ថាមពល", "ផលិតកម្ម", "ហេដ្ឋារចនាសម្ព័ន្ធ", "ទូរគមនាគមន៍"],
    typical_duration_years: 5,
    interest_tags: ["math", "science", "building"],
  },
  {
    slug: "business-administration",
    category: "business",
    name_en: "Business Administration",
    name_km: "គ្រប់គ្រងពាណិជ្ជកម្ម",
    description_en:
      "Business Administration teaches how organisations work: management, marketing, human resources and strategy. It suits students who want to lead teams or start a business.",
    description_km:
      "គ្រប់គ្រងពាណិជ្ជកម្ម បង្រៀនពីរបៀបដែលស្ថាប័នដំណើរការ៖ ការគ្រប់គ្រង ទីផ្សារ ធនធានមនុស្ស និងយុទ្ធសាស្ត្រ។ សមស្របសម្រាប់សិស្សដែលចង់ដឹកនាំក្រុម ឬបង្កើតអាជីវកម្មផ្ទាល់ខ្លួន។",
    learn_en: ["Principles of management", "Marketing", "Human resource management", "Business law", "Entrepreneurship"],
    learn_km: ["គោលការណ៍គ្រប់គ្រង", "ទីផ្សារ", "ការគ្រប់គ្រងធនធានមនុស្ស", "ច្បាប់ពាណិជ្ជកម្ម", "សហគ្រិនភាព"],
    skills_en: ["Communication", "Leadership", "Organisation", "Basic maths"],
    skills_km: ["ការប្រាស្រ័យទាក់ទង", "ភាពជាអ្នកដឹកនាំ", "ការរៀបចំការងារ", "គណិតវិទ្យាមូលដ្ឋាន"],
    careers_en: ["Business manager", "Marketing officer", "HR officer", "Sales manager", "Entrepreneur"],
    careers_km: ["អ្នកគ្រប់គ្រងអាជីវកម្ម", "មន្ត្រីទីផ្សារ", "មន្ត្រីធនធានមនុស្ស", "អ្នកគ្រប់គ្រងផ្នែកលក់", "សហគ្រិន"],
    industries_en: ["Retail", "Banking", "Manufacturing", "NGOs", "Start-ups"],
    industries_km: ["លក់រាយ", "ធនាគារ", "ផលិតកម្ម", "អង្គការមិនមែនរដ្ឋាភិបាល", "ក្រុមហ៊ុនថ្មី (Start-up)"],
    typical_duration_years: 4,
    interest_tags: ["people", "money"],
  },
  {
    slug: "accounting-finance",
    category: "business",
    name_en: "Accounting and Finance",
    name_km: "គណនេយ្យ និងហិរញ្ញវត្ថុ",
    description_en:
      "Accounting and Finance is about recording, analysing and planning money in organisations — from bookkeeping and tax to banking and investment.",
    description_km:
      "គណនេយ្យ និងហិរញ្ញវត្ថុ សិក្សាពីការកត់ត្រា វិភាគ និងរៀបចំផែនការប្រាក់ក្នុងស្ថាប័ន ចាប់ពីការកាន់បញ្ជី និងពន្ធ រហូតដល់ធនាគារ និងការវិនិយោគ។",
    learn_en: ["Financial accounting", "Managerial accounting", "Taxation", "Auditing", "Corporate finance and banking"],
    learn_km: ["គណនេយ្យហិរញ្ញវត្ថុ", "គណនេយ្យគ្រប់គ្រង", "ពន្ធដារ", "សវនកម្ម", "ហិរញ្ញវត្ថុសាជីវកម្ម និងធនាគារ"],
    skills_en: ["Accuracy with numbers", "Honesty and integrity", "Spreadsheet skills", "Analytical thinking"],
    skills_km: ["ភាពត្រឹមត្រូវជាមួយលេខ", "ភាពស្មោះត្រង់", "ជំនាញ Excel", "ការគិតវិភាគ"],
    careers_en: ["Accountant", "Auditor", "Bank officer", "Financial analyst", "Tax consultant"],
    careers_km: ["គណនេយ្យករ", "សវនករ", "មន្ត្រីធនាគារ", "អ្នកវិភាគហិរញ្ញវត្ថុ", "ទីប្រឹក្សាពន្ធដារ"],
    industries_en: ["Banking & microfinance", "Audit firms", "Government", "Insurance", "All businesses"],
    industries_km: ["ធនាគារ និងមីក្រូហិរញ្ញវត្ថុ", "ក្រុមហ៊ុនសវនកម្ម", "រដ្ឋាភិបាល", "ធានារ៉ាប់រង", "គ្រប់អាជីវកម្ម"],
    typical_duration_years: 4,
    interest_tags: ["money", "math"],
  },
  {
    slug: "medicine",
    category: "health",
    name_en: "Medicine",
    name_km: "វេជ្ជសាស្ត្រ",
    description_en:
      "Medicine trains doctors to prevent, diagnose and treat illness. It is a long and demanding programme that combines science study with clinical practice in hospitals.",
    description_km:
      "វេជ្ជសាស្ត្រ បណ្ដុះបណ្ដាលវេជ្ជបណ្ឌិតឱ្យការពារ ធ្វើរោគវិនិច្ឆ័យ និងព្យាបាលជំងឺ។ ជាកម្មវិធីសិក្សាវែង និងតម្រូវការខ្ពស់ ដែលរួមបញ្ចូលការសិក្សាវិទ្យាសាស្ត្រ និងការអនុវត្តផ្ទាល់នៅមន្ទីរពេទ្យ។",
    learn_en: ["Anatomy and physiology", "Biochemistry", "Pharmacology", "Clinical medicine", "Hospital internships"],
    learn_km: ["កាយវិភាគសាស្ត្រ និងសរីរវិទ្យា", "ជីវគីមីវិទ្យា", "ឱសថសាស្ត្រ", "វេជ្ជសាស្ត្រគ្លីនិក", "កម្មសិក្សានៅមន្ទីរពេទ្យ"],
    skills_en: ["Strong biology and chemistry", "Empathy", "Discipline", "Working under pressure"],
    skills_km: ["ជីវវិទ្យា និងគីមីវិទ្យាល្អ", "ការយល់ចិត្តអ្នកដទៃ", "វិន័យ", "ការធ្វើការក្រោមសម្ពាធ"],
    careers_en: ["Medical doctor", "Specialist physician", "Public health officer", "Medical researcher"],
    careers_km: ["វេជ្ជបណ្ឌិត", "វេជ្ជបណ្ឌិតឯកទេស", "មន្ត្រីសុខភាពសាធារណៈ", "អ្នកស្រាវជ្រាវវេជ្ជសាស្ត្រ"],
    industries_en: ["Public hospitals", "Private clinics", "NGOs and international health organisations", "Research"],
    industries_km: ["មន្ទីរពេទ្យរដ្ឋ", "គ្លីនិកឯកជន", "អង្គការសុខាភិបាលជាតិ និងអន្តរជាតិ", "ការស្រាវជ្រាវ"],
    typical_duration_years: 7,
    interest_tags: ["health", "science", "people"],
  },
  {
    slug: "law",
    category: "law",
    name_en: "Law",
    name_km: "នីតិសាស្ត្រ",
    description_en:
      "Law teaches how legal systems work and how to apply laws to real situations — contracts, land, business, criminal and international law.",
    description_km:
      "នីតិសាស្ត្រ បង្រៀនពីរបៀបដែលប្រព័ន្ធច្បាប់ដំណើរការ និងរបៀបអនុវត្តច្បាប់ក្នុងស្ថានភាពជាក់ស្ដែង ដូចជាកិច្ចសន្យា ដីធ្លី ពាណិជ្ជកម្ម ព្រហ្មទណ្ឌ និងច្បាប់អន្តរជាតិ។",
    learn_en: ["Constitutional law", "Civil and criminal law", "Business and contract law", "International law", "Legal writing and research"],
    learn_km: ["ច្បាប់រដ្ឋធម្មនុញ្ញ", "ច្បាប់រដ្ឋប្បវេណី និងព្រហ្មទណ្ឌ", "ច្បាប់ពាណិជ្ជកម្ម និងកិច្ចសន្យា", "ច្បាប់អន្តរជាតិ", "ការសរសេរ និងស្រាវជ្រាវផ្នែកច្បាប់"],
    skills_en: ["Reading and writing", "Critical thinking", "Public speaking", "Sense of fairness"],
    skills_km: ["ការអាន និងសរសេរ", "ការគិតពិចារណា", "ការនិយាយជាសាធារណៈ", "ការយល់ពីយុត្តិធម៌"],
    careers_en: ["Lawyer", "Legal officer", "Judge or prosecutor (after further training)", "Compliance officer", "Notary or legal consultant"],
    careers_km: ["មេធាវី", "មន្ត្រីផ្នែកច្បាប់", "ចៅក្រម ឬព្រះរាជអាជ្ញា (ក្រោយការបណ្ដុះបណ្ដាលបន្ថែម)", "មន្ត្រីអនុលោមភាព", "ទីប្រឹក្សាច្បាប់"],
    industries_en: ["Law firms", "Courts and government", "Banks", "NGOs", "International organisations"],
    industries_km: ["ក្រុមហ៊ុនមេធាវី", "តុលាការ និងរដ្ឋាភិបាល", "ធនាគារ", "អង្គការមិនមែនរដ្ឋាភិបាល", "អង្គការអន្តរជាតិ"],
    typical_duration_years: 4,
    interest_tags: ["justice", "people", "languages"],
  },
  {
    slug: "education",
    category: "education",
    name_en: "Education",
    name_km: "វិទ្យាសាស្ត្រអប់រំ",
    description_en:
      "Education prepares students to teach and to work in schools and learning programmes. You learn how people learn, how to plan lessons and how to support students.",
    description_km:
      "វិទ្យាសាស្ត្រអប់រំ រៀបចំសិស្សឱ្យក្លាយជាគ្រូបង្រៀន និងធ្វើការក្នុងវិស័យអប់រំ។ អ្នកនឹងរៀនពីរបៀបដែលមនុស្សរៀន របៀបរៀបចំមេរៀន និងរបៀបគាំទ្រសិស្ស។",
    learn_en: ["Educational psychology", "Teaching methods", "Curriculum design", "Classroom management", "Teaching practice in schools"],
    learn_km: ["ចិត្តវិទ្យាអប់រំ", "វិធីសាស្ត្របង្រៀន", "ការរចនាកម្មវិធីសិក្សា", "ការគ្រប់គ្រងថ្នាក់រៀន", "ការអនុវត្តបង្រៀននៅសាលា"],
    skills_en: ["Patience", "Clear communication", "Care for young people", "Organisation"],
    skills_km: ["ការអត់ធ្មត់", "ការពន្យល់ច្បាស់លាស់", "ការយកចិត្តទុកដាក់លើយុវជន", "ការរៀបចំការងារ"],
    careers_en: ["Teacher", "School administrator", "Education officer", "Curriculum developer", "Trainer"],
    careers_km: ["គ្រូបង្រៀន", "អ្នកគ្រប់គ្រងសាលា", "មន្ត្រីអប់រំ", "អ្នករៀបចំកម្មវិធីសិក្សា", "គ្រូបណ្ដុះបណ្ដាល"],
    industries_en: ["Public and private schools", "Ministry of Education", "NGOs", "Training centres"],
    industries_km: ["សាលារដ្ឋ និងឯកជន", "ក្រសួងអប់រំ", "អង្គការមិនមែនរដ្ឋាភិបាល", "មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាល"],
    typical_duration_years: 4,
    interest_tags: ["teaching", "people"],
  },
  {
    slug: "architecture",
    category: "arts",
    name_en: "Architecture",
    name_km: "ស្ថាបត្យកម្ម",
    description_en:
      "Architecture combines art and engineering to design buildings and spaces that are safe, useful and beautiful. Students spend a lot of time in design studios.",
    description_km:
      "ស្ថាបត្យកម្ម រួមបញ្ចូលសិល្បៈ និងវិស្វកម្ម ដើម្បីរចនាអគារ និងទីកន្លែងដែលមានសុវត្ថិភាព មានប្រយោជន៍ និងស្រស់ស្អាត។ និស្សិតចំណាយពេលច្រើននៅក្នុងស្ទូឌីយោរចនា។",
    learn_en: ["Architectural design studio", "History of architecture", "Building technology", "Urban planning", "3D modelling and drawing"],
    learn_km: ["ស្ទូឌីយោរចនាស្ថាបត្យកម្ម", "ប្រវត្តិស្ថាបត្យកម្ម", "បច្ចេកវិទ្យាសំណង់", "ផែនការនគរូបនីយកម្ម", "ការគូរ និងគំរូ 3D"],
    skills_en: ["Drawing and creativity", "Spatial thinking", "Maths", "Time management"],
    skills_km: ["ការគូរ និងភាពច្នៃប្រឌិត", "ការគិតពីលំហ", "គណិតវិទ្យា", "ការគ្រប់គ្រងពេលវេលា"],
    careers_en: ["Architect", "Interior designer", "Urban planner", "3D visualiser", "Construction project coordinator"],
    careers_km: ["ស្ថាបត្យករ", "អ្នករចនាផ្ទៃក្នុង", "អ្នករៀបចំផែនការទីក្រុង", "អ្នករចនារូបភាព 3D", "អ្នកសម្របសម្រួលគម្រោងសំណង់"],
    industries_en: ["Architecture firms", "Construction", "Real estate", "Government urban planning"],
    industries_km: ["ក្រុមហ៊ុនស្ថាបត្យកម្ម", "សំណង់", "អចលនទ្រព្យ", "ផែនការនគរូបនីយកម្មរដ្ឋ"],
    typical_duration_years: 5,
    interest_tags: ["creative", "building", "math"],
  },
  {
    slug: "tourism-hospitality",
    category: "tourism",
    name_en: "Tourism and Hospitality",
    name_km: "ទេសចរណ៍ និងបដិសណ្ឋារកិច្ច",
    description_en:
      "Tourism and Hospitality prepares students to work in hotels, travel, events and tourism planning — one of Cambodia's most important industries.",
    description_km:
      "ទេសចរណ៍ និងបដិសណ្ឋារកិច្ច រៀបចំសិស្សឱ្យធ្វើការក្នុងសណ្ឋាគារ ការធ្វើដំណើរ ព្រឹត្តិការណ៍ និងផែនការទេសចរណ៍ ដែលជាវិស័យសំខាន់មួយរបស់កម្ពុជា។",
    learn_en: ["Tourism management", "Hotel operations", "Customer service", "Event management", "Foreign languages"],
    learn_km: ["ការគ្រប់គ្រងទេសចរណ៍", "ប្រតិបត្តិការសណ្ឋាគារ", "សេវាអតិថិជន", "ការគ្រប់គ្រងព្រឹត្តិការណ៍", "ភាសាបរទេស"],
    skills_en: ["Friendliness", "Foreign languages", "Teamwork", "Problem solving"],
    skills_km: ["ភាពរួសរាយរាក់ទាក់", "ភាសាបរទេស", "ការធ្វើការជាក្រុម", "ការដោះស្រាយបញ្ហា"],
    careers_en: ["Hotel manager", "Tour operator", "Event coordinator", "Travel consultant", "Tourism officer"],
    careers_km: ["អ្នកគ្រប់គ្រងសណ្ឋាគារ", "ប្រតិបត្តិករទេសចរណ៍", "អ្នកសម្របសម្រួលព្រឹត្តិការណ៍", "ទីប្រឹក្សាការធ្វើដំណើរ", "មន្ត្រីទេសចរណ៍"],
    industries_en: ["Hotels and resorts", "Travel agencies", "Airlines", "Events", "Ministry of Tourism"],
    industries_km: ["សណ្ឋាគារ និងរីសត", "ភ្នាក់ងារទេសចរណ៍", "ក្រុមហ៊ុនអាកាសចរណ៍", "ព្រឹត្តិការណ៍", "ក្រសួងទេសចរណ៍"],
    typical_duration_years: 4,
    interest_tags: ["travel", "people", "languages"],
  },
  {
    slug: "agriculture",
    category: "agriculture",
    name_en: "Agriculture",
    name_km: "កសិកម្ម",
    description_en:
      "Agriculture studies how to grow food and raise animals in productive and sustainable ways, including agribusiness, food technology and natural resource management.",
    description_km:
      "កសិកម្ម សិក្សាពីរបៀបដាំដំណាំ និងចិញ្ចឹមសត្វឱ្យមានផលិតភាព និងនិរន្តរភាព រួមទាំងកសិពាណិជ្ជកម្ម បច្ចេកវិទ្យាចំណីអាហារ និងការគ្រប់គ្រងធនធានធម្មជាតិ។",
    learn_en: ["Crop science", "Animal science", "Soil and water management", "Agribusiness", "Food processing"],
    learn_km: ["វិទ្យាសាស្ត្រដំណាំ", "វិទ្យាសាស្ត្រសត្វ", "ការគ្រប់គ្រងដី និងទឹក", "កសិពាណិជ្ជកម្ម", "កែច្នៃចំណីអាហារ"],
    skills_en: ["Interest in nature", "Biology and chemistry", "Practical field work", "Problem solving"],
    skills_km: ["ចំណាប់អារម្មណ៍លើធម្មជាតិ", "ជីវវិទ្យា និងគីមីវិទ្យា", "ការងារអនុវត្តនៅវាលស្រែ", "ការដោះស្រាយបញ្ហា"],
    careers_en: ["Agronomist", "Agribusiness manager", "Agricultural extension officer", "Food quality officer", "Researcher"],
    careers_km: ["អ្នកកសិកម្មវិទ្យា", "អ្នកគ្រប់គ្រងកសិពាណិជ្ជកម្ម", "មន្ត្រីផ្សព្វផ្សាយកសិកម្ម", "មន្ត្រីគុណភាពចំណីអាហារ", "អ្នកស្រាវជ្រាវ"],
    industries_en: ["Agribusiness", "Food processing", "Ministry of Agriculture", "NGOs", "Research institutes"],
    industries_km: ["កសិពាណិជ្ជកម្ម", "កែច្នៃចំណីអាហារ", "ក្រសួងកសិកម្ម", "អង្គការមិនមែនរដ្ឋាភិបាល", "វិទ្យាស្ថានស្រាវជ្រាវ"],
    typical_duration_years: 4,
    interest_tags: ["nature", "science"],
  },
  {
    slug: "english-languages",
    category: "languages",
    name_en: "English and Foreign Languages",
    name_km: "ភាសាអង់គ្លេស និងភាសាបរទេស",
    description_en:
      "Language programmes build advanced skills in English or another foreign language, along with translation, teaching and communication for international work.",
    description_km:
      "កម្មវិធីភាសា ពង្រឹងជំនាញកម្រិតខ្ពស់ក្នុងភាសាអង់គ្លេស ឬភាសាបរទេសផ្សេងទៀត ព្រមទាំងការបកប្រែ ការបង្រៀន និងការប្រាស្រ័យទាក់ទងសម្រាប់ការងារអន្តរជាតិ។",
    learn_en: ["Advanced reading and writing", "Linguistics", "Translation and interpreting", "Literature", "Language teaching methods"],
    learn_km: ["ការអាន និងសរសេរកម្រិតខ្ពស់", "ភាសាវិទ្យា", "ការបកប្រែ", "អក្សរសិល្ប៍", "វិធីសាស្ត្របង្រៀនភាសា"],
    skills_en: ["Love of reading", "Good memory", "Communication", "Cultural curiosity"],
    skills_km: ["ចូលចិត្តអាន", "ការចងចាំល្អ", "ការប្រាស្រ័យទាក់ទង", "ចំណង់ចង់ដឹងពីវប្បធម៌"],
    careers_en: ["English teacher", "Translator/interpreter", "Communications officer", "Customer relations", "Journalist"],
    careers_km: ["គ្រូភាសាអង់គ្លេស", "អ្នកបកប្រែ", "មន្ត្រីទំនាក់ទំនង", "ទំនាក់ទំនងអតិថិជន", "អ្នកសារព័ត៌មាន"],
    industries_en: ["Education", "International organisations", "Tourism", "Media", "Business services"],
    industries_km: ["អប់រំ", "អង្គការអន្តរជាតិ", "ទេសចរណ៍", "ប្រព័ន្ធផ្សព្វផ្សាយ", "សេវាពាណិជ្ជកម្ម"],
    typical_duration_years: 4,
    interest_tags: ["languages", "teaching", "people"],
  },
];

export const majors: Major[] = seeds.map((m) => ({ ...m, id: seedId(`major:${m.slug}`) }));

export const majorId = (slug: string) => seedId(`major:${slug}`);
