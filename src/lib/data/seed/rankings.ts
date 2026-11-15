import type { RankingSource, UniversityRanking } from "@/lib/data/types";
import { seedId } from "@/lib/utils";

/**
 * RANKINGS — copied 2026-11-16 from named, published third-party sources.
 * Each publisher is kept separate: positions are never merged, averaged or
 * renumbered, and no NextStep score is calculated.
 *
 * 1. uniRank "2026 Cambodian University Ranking" (https://www.unirank.org/kh/ranking/).
 *    uniRank describes it as a non-academic league table based on "valid and
 *    unbiased web metrics provided by independent web intelligence sources",
 *    not on data submitted by universities. It measures web visibility, NOT
 *    teaching quality, research or graduate outcomes.
 *    Gaps (15, 22, 28, 31, 35, 42, 44, 45) are institutions uniRank ranks that
 *    are not in this directory (Royal Academy of Cambodia, East Asia Management
 *    University, National Institute of Education, École Royale d'Administration,
 *    Panha Chiet University, Khemarak University, Economics and Finance
 *    Institute, Chenla University). uniRank lists BELTEI, Limkokwing and
 *    Kampong Cham NIA as "unranked".
 *    Name matches: "Université des Sciences de la Santé" = University of Health
 *    Sciences; "Vanda Institute" = VANDA University.
 *
 * 2. UNIRANKS "2027 University Rankings — Cambodia" (https://www.uniranks.com/ranking/cambodia).
 *    A different company from uniRank. Scores 11 dimensions from a mix of
 *    university submissions, official/accreditation records, research data, web
 *    measurements and student feedback (https://www.uniranks.com/methodology).
 *    It lists 65 Cambodian institutions and ranks 34 ("Recognized, Verified");
 *    the rest are "Reported — No published 2027 ranking" or "Under review".
 *    Gaps (28, 31, 33, 34) are Economics & Finance Institute, IFA Institute,
 *    Khemarak University and Chamroeun University of Poly Technology, which are
 *    not in this directory.
 *    Name matches: "Vanda Institute of Accounting" = VANDA University; "Mean
 *    Chey University" = National Meanchey University; "Chea Sim University of
 *    Kamchaymear" = National University of Cheasim Kamchaymear; "International
 *    University Cambodia" = International University; "Western University Phnom
 *    Penh" = Western University.
 *
 * Re-check every year (both publish a new edition annually).
 * Records stay "unverified" until an editor confirms them on the live page.
 */

type Edition = { key: string; source: RankingSource; year: number; ranks: [number, string][] };

const UNIRANK: Edition = {
  key: "unirank",
  year: 2026,
  source: {
    id: seedId("ranking-source:unirank"),
    name: "uniRank",
    url: "https://www.unirank.org/kh/ranking/",
    kind: "third_party",
    methodology_en:
      "uniRank's 2026 Cambodian University Ranking orders institutions by web visibility, using metrics from independent web-intelligence sources. It does not measure teaching quality, research or graduate outcomes, and universities do not submit data. Numbers are uniRank's own country ranks; missing numbers belong to institutions uniRank ranks that are not on NextStep.",
    methodology_km:
      "ចំណាត់ថ្នាក់សាកលវិទ្យាល័យកម្ពុជា ឆ្នាំ ២០២៦ របស់ uniRank រៀបលំដាប់តាមភាពលេចធ្លោលើអ៊ីនធឺណិត ដោយប្រើទិន្នន័យពីប្រភពវិភាគគេហទំព័រឯករាជ្យ។ វាមិនវាស់គុណភាពបង្រៀន ការស្រាវជ្រាវ ឬលទ្ធផលរបស់និស្សិតបញ្ចប់ការសិក្សាទេ ហើយសាកលវិទ្យាល័យមិនបានផ្ញើទិន្នន័យទេ។ លេខជាចំណាត់ថ្នាក់ផ្ទាល់របស់ uniRank។ លេខដែលបាត់ ជាស្ថាប័នដែល uniRank ចាត់ថ្នាក់ ប៉ុន្តែមិនមាននៅលើ NextStep។",
  },
  /** [uniRank country rank, directory slug] — copied in uniRank's order. */
  ranks: [
    [1, "royal-university-of-phnom-penh"],
    [2, "institute-of-technology-of-cambodia"],
    [3, "paragon-international-university"],
    [4, "university-of-cambodia"],
    [5, "pannasastra-university-of-cambodia"],
    [6, "royal-university-of-agriculture"],
    [7, "american-university-of-phnom-penh"],
    [8, "royal-university-of-fine-arts"],
    [9, "university-of-puthisastra"],
    [10, "national-university-of-management"],
    [11, "university-of-health-sciences"],
    [12, "norton-university"],
    [13, "national-university-of-battambang"],
    [14, "royal-university-of-law-and-economics"],
    [16, "build-bright-university"],
    [17, "national-polytechnic-institute-of-cambodia"],
    [18, "camed-business-school"],
    [19, "cambodian-mekong-university"],
    [20, "asia-euro-university"],
    [21, "international-university"],
    [23, "svay-rieng-university"],
    [24, "iic-university-of-technology"],
    [25, "angkor-university"],
    [26, "phnom-penh-international-university"],
    [27, "university-of-management-and-economics"],
    [29, "cambodian-university-for-specialties"],
    [30, "prek-leap-national-institute-of-agriculture"],
    [32, "national-university-of-cheasim-kamchaymear"],
    [33, "university-of-south-east-asia"],
    [34, "life-university"],
    [36, "national-meanchey-university"],
    [37, "vanda-university"],
    [38, "national-institute-of-business"],
    [39, "western-university"],
    [40, "human-resource-university"],
    [41, "dewey-international-university"],
    [43, "preah-sihanouk-raja-buddhist-university"],
  ],
};

const UNIRANKS: Edition = {
  key: "uniranks",
  year: 2027,
  source: {
    id: seedId("ranking-source:uniranks"),
    name: "UNIRANKS",
    url: "https://www.uniranks.com/ranking/cambodia",
    kind: "third_party",
    methodology_en:
      "UNIRANKS (a different company from uniRank) scores universities on 11 areas such as teaching, research, employability and student experience, using a mix of data the universities submit themselves, official and accreditation records, research databases, web measurements and student feedback. Part of the data is self-reported, and it is not a government assessment. Numbers are UNIRANKS's own Cambodia positions in its 2027 edition; missing numbers belong to institutions it ranks that are not on NextStep.",
    methodology_km:
      "UNIRANKS (ជាក្រុមហ៊ុនផ្សេងពី uniRank) ដាក់ពិន្ទុសាកលវិទ្យាល័យលើ ១១ ផ្នែក ដូចជា ការបង្រៀន ការស្រាវជ្រាវ ឱកាសការងារ និងបទពិសោធន៍និស្សិត ដោយប្រើទិន្នន័យចម្រុះ ដែលរួមមានទិន្នន័យដែលសាកលវិទ្យាល័យផ្ញើដោយខ្លួនឯង កំណត់ត្រាផ្លូវការ និងការទទួលស្គាល់គុណភាព មូលដ្ឋានទិន្នន័យស្រាវជ្រាវ ការវាស់វែងលើអ៊ីនធឺណិត និងមតិនិស្សិត។ ទិន្នន័យមួយផ្នែកជាទិន្នន័យដែលសាកលវិទ្យាល័យរាយការណ៍ខ្លួនឯង ហើយវាមិនមែនជាការវាយតម្លៃរបស់រដ្ឋាភិបាលទេ។ លេខជាលំដាប់ផ្ទាល់របស់ UNIRANKS ក្នុងប្រទេសកម្ពុជា (បោះពុម្ព ២០២៧)។ លេខដែលបាត់ ជាស្ថាប័នដែលវាចាត់ថ្នាក់ ប៉ុន្តែមិនមាននៅលើ NextStep។",
  },
  /** [UNIRANKS Cambodia position, directory slug] — copied in UNIRANKS's order. */
  ranks: [
    [1, "royal-university-of-phnom-penh"],
    [2, "institute-of-technology-of-cambodia"],
    [3, "royal-university-of-agriculture"],
    [4, "university-of-puthisastra"],
    [5, "university-of-cambodia"],
    [6, "pannasastra-university-of-cambodia"],
    [7, "international-university"],
    [8, "university-of-health-sciences"],
    [9, "build-bright-university"],
    [10, "national-polytechnic-institute-of-cambodia"],
    [11, "national-university-of-management"],
    [12, "western-university"],
    [13, "royal-university-of-law-and-economics"],
    [14, "cambodian-mekong-university"],
    [15, "asia-euro-university"],
    [16, "iic-university-of-technology"],
    [17, "angkor-university"],
    [18, "university-of-management-and-economics"],
    [19, "cambodian-university-for-specialties"],
    [20, "phnom-penh-international-university"],
    [21, "vanda-university"],
    [22, "university-of-south-east-asia"],
    [23, "human-resource-university"],
    [24, "svay-rieng-university"],
    [25, "national-meanchey-university"],
    [26, "national-technical-training-institute"],
    [27, "national-university-of-cheasim-kamchaymear"],
    [29, "norton-university"],
    [30, "national-university-of-battambang"],
    [32, "preah-kossomak-polytechnic-institute"],
  ],
};

const EDITIONS = [UNIRANK, UNIRANKS];

export const rankingSources: RankingSource[] = EDITIONS.map((e) => e.source);

export const rankings: UniversityRanking[] = EDITIONS.flatMap(({ key, source, year, ranks }) =>
  ranks.map(([rank, slug]) => ({
    id: seedId(`ranking:${key}:${year}:${slug}`),
    university_id: seedId(`university:${slug}`),
    source_id: source.id,
    year,
    rank,
    rank_label: null,
    subject: null,
    source_url: source.url,
    verification_status: "unverified" as const,
    last_verified_at: null,
    academic_year: null,
    verified_by: null,
  })),
);
