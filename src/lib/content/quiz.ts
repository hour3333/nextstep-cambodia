import type { InterestTag, Major } from "@/lib/data/types";

type T = { en: string; km: string };

export interface QuizQuestion {
  id: string;
  prompt: T;
  options: { label: T; tags: InterestTag[] }[];
}

/** Interest questionnaire. Each option adds weight to interest tags. */
export const quiz: QuizQuestion[] = [
  {
    id: "subjects",
    prompt: { en: "Which school subjects do you enjoy most?", km: "តើអ្នកចូលចិត្តមុខវិជ្ជាណាជាងគេ?" },
    options: [
      { label: { en: "Mathematics", km: "គណិតវិទ្យា" }, tags: ["math"] },
      { label: { en: "Physics or chemistry", km: "រូបវិទ្យា ឬគីមីវិទ្យា" }, tags: ["science", "building"] },
      { label: { en: "Biology", km: "ជីវវិទ្យា" }, tags: ["health", "nature", "science"] },
      { label: { en: "Khmer literature or foreign languages", km: "អក្សរសាស្ត្រខ្មែរ ឬភាសាបរទេស" }, tags: ["languages", "teaching"] },
      { label: { en: "History, geography or civics", km: "ប្រវត្តិវិទ្យា ភូមិវិទ្យា ឬពលរដ្ឋវិជ្ជា" }, tags: ["justice", "travel", "people"] },
      { label: { en: "Art, drawing or design", km: "សិល្បៈ គំនូរ ឬការរចនា" }, tags: ["creative"] },
    ],
  },
  {
    id: "activity",
    prompt: { en: "What would you most like to do in your job?", km: "តើអ្នកចង់ធ្វើអ្វីជាងគេក្នុងការងាររបស់អ្នក?" },
    options: [
      { label: { en: "Build apps or work with computers", km: "បង្កើតកម្មវិធី ឬធ្វើការជាមួយកុំព្យូទ័រ" }, tags: ["technology"] },
      { label: { en: "Design or build roads, buildings or machines", km: "រចនា ឬសាងសង់ផ្លូវ អគារ ឬម៉ាស៊ីន" }, tags: ["building", "math"] },
      { label: { en: "Care for sick people", km: "ថែទាំអ្នកជំងឺ" }, tags: ["health", "people"] },
      { label: { en: "Teach and explain things", km: "បង្រៀន និងពន្យល់" }, tags: ["teaching", "people"] },
      { label: { en: "Run a business or manage money", km: "ដំណើរការអាជីវកម្ម ឬគ្រប់គ្រងប្រាក់" }, tags: ["money", "people"] },
      { label: { en: "Defend people's rights", km: "ការពារសិទ្ធិរបស់មនុស្ស" }, tags: ["justice"] },
    ],
  },
  {
    id: "place",
    prompt: { en: "Where would you like to work?", km: "តើអ្នកចង់ធ្វើការនៅកន្លែងណា?" },
    options: [
      { label: { en: "Technology company", km: "ក្រុមហ៊ុនបច្ចេកវិទ្យា" }, tags: ["technology"] },
      { label: { en: "Hospital or clinic", km: "មន្ទីរពេទ្យ ឬគ្លីនិក" }, tags: ["health"] },
      { label: { en: "Bank or office", km: "ធនាគារ ឬការិយាល័យ" }, tags: ["money"] },
      { label: { en: "Hotel, airline or travelling", km: "សណ្ឋាគារ ក្រុមហ៊ុនអាកាសចរណ៍ ឬការធ្វើដំណើរ" }, tags: ["travel", "languages"] },
      { label: { en: "Outdoors, on farms or in nature", km: "ខាងក្រៅ នៅកសិដ្ឋាន ឬក្នុងធម្មជាតិ" }, tags: ["nature"] },
      { label: { en: "Design studio or construction site", km: "ស្ទូឌីយោរចនា ឬការដ្ឋានសំណង់" }, tags: ["creative", "building"] },
      { label: { en: "School or court", km: "សាលារៀន ឬតុលាការ" }, tags: ["teaching", "justice"] },
    ],
  },
  {
    id: "personality",
    prompt: { en: "Which describes you best?", km: "តើពាក្យណាពិពណ៌នាអ្នកបានល្អជាងគេ?" },
    options: [
      { label: { en: "Logical — I like solving puzzles", km: "តក្កវិជ្ជា — ខ្ញុំចូលចិត្តដោះស្រាយល្បែងប្រាជ្ញា" }, tags: ["math", "technology"] },
      { label: { en: "Caring — I like helping others", km: "យកចិត្តទុកដាក់ — ខ្ញុំចូលចិត្តជួយអ្នកដទៃ" }, tags: ["health", "teaching"] },
      { label: { en: "Creative — I like making new things", km: "ច្នៃប្រឌិត — ខ្ញុំចូលចិត្តបង្កើតរបស់ថ្មី" }, tags: ["creative"] },
      { label: { en: "Sociable — I like meeting people", km: "រួសរាយ — ខ្ញុំចូលចិត្តជួបមនុស្ស" }, tags: ["people", "travel"] },
      { label: { en: "Organised — I like plans and numbers", km: "មានរបៀប — ខ្ញុំចូលចិត្តផែនការ និងលេខ" }, tags: ["money", "math"] },
      { label: { en: "Curious about nature and science", km: "ចង់ដឹងពីធម្មជាតិ និងវិទ្យាសាស្ត្រ" }, tags: ["nature", "science"] },
    ],
  },
];

/**
 * Score majors by how many selected tags they share. A major's own tag list is
 * ordered by importance, so the first tag counts double.
 */
export function recommendMajors(majors: Major[], selectedTags: InterestTag[], limit = 3) {
  const counts = new Map<InterestTag, number>();
  selectedTags.forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1));
  return majors
    .map((m) => ({
      major: m,
      score: m.interest_tags.reduce((sum, tag, i) => sum + (counts.get(tag) ?? 0) * (i === 0 ? 2 : 1), 0),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.major.name_en.localeCompare(b.major.name_en))
    .slice(0, limit);
}
