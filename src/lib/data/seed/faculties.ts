import type { Department, Faculty } from "@/lib/data/types";
import { seedId } from "@/lib/utils";

/**
 * FACULTIES AND DEPARTMENTS — RESEARCHED 2026-11-13, NOT YET EDITOR-VERIFIED.
 *
 * ITC only for now. Structure and codes come from ITC's site menu
 * (https://itc.edu.kh/engineering-degree/) and the 2026 Board of Trustees
 * documents (Report of Director 2025-2026; General & Pedagogical Documents
 * 2026-2027, which also tie each engineering major to its department).
 * Khmer major names are copied from ITC's Khmer major list; department and
 * faculty names in Khmer are NextStep translations awaiting editor review.
 * The Foundation Year department (TC/DTC) belongs to no faculty, so it is
 * described in the ITC admission record rather than listed here.
 */

type Bi = [en: string, km: string];

interface DeptSeed {
  code: string;
  name: Bi;
  majors: Bi;
}

interface FacultySeed {
  university: string;
  key: string;
  name: Bi;
  departments: DeptSeed[];
}

const seeds: FacultySeed[] = [
  {
    university: "institute-of-technology-of-cambodia",
    key: "electrical",
    name: ["Faculty of Electrical Engineering", "មហាវិទ្យាល័យវិស្វកម្មអគ្គិសនី"],
    departments: [
      { code: "GEE", name: ["Electrical and Energy Engineering", "វិស្វកម្មអគ្គិសនី និងថាមពល"], majors: ["Electrical and Energy; Electronics and Automation", "អគ្គិសនីនិងថាមពល; អេឡិចត្រូនិចនិងស្វ័យប្រវត្តិកម្ម"] },
      { code: "GIM", name: ["Industrial and Mechanical Engineering", "វិស្វកម្មឧស្សាហកម្ម និងមេកានិច"], majors: ["Mechanical Engineering; Industrial Engineering", "វិស្វកម្មមេកានិច; វិស្វកម្មឧស្សាហកម្ម"] },
      { code: "GIC", name: ["Information and Communication Engineering", "វិស្វកម្មព័ត៌មានវិទ្យា និងទំនាក់ទំនង"], majors: ["Information and Communication Engineering", "វិស្វកម្មព័ត៌មានវិទ្យានិងទំនាក់ទំនង"] },
      { code: "GTR", name: ["Telecommunication and Network Engineering", "វិស្វកម្មទូរគមនាគមន៍ និងបណ្ដាញ"], majors: ["Telecommunication and Network Engineering", "វិស្វកម្មទូរគមនាគមន៍និងបណ្តាញ"] },
      { code: "AMS", name: ["Applied Mathematics and Statistics", "គណិតវិទ្យាអនុវត្ត និងស្ថិតិ"], majors: ["Data Science Engineering; Financial Engineering", "វិស្វកម្មវិទ្យាសាស្ត្រទិន្នន័យ; វិស្វកម្មហិរញ្ញវត្ថុ"] },
    ],
  },
  {
    university: "institute-of-technology-of-cambodia",
    key: "civil",
    name: ["Faculty of Civil Engineering", "មហាវិទ្យាល័យវិស្វកម្មសំណង់"],
    departments: [
      { code: "GCI", name: ["Civil Engineering", "វិស្វកម្មសំណង់ស៊ីវិល"], majors: ["Civil Engineering", "សំណង់ស៊ីវិល"] },
      { code: "GAR", name: ["Architectural Engineering", "វិស្វកម្មស្ថាបត្យកម្ម"], majors: ["Architecture", "ស្ថាបត្យកម្ម"] },
      { code: "GTI", name: ["Transport and Infrastructure Engineering", "វិស្វកម្មហេដ្ឋារចនាសម្ព័ន្ធ និងដឹកជញ្ជូន"], majors: ["Infrastructure and Transport Engineering", "វិស្វកម្មហេដ្ឋារចនាសម្ព័ន្ធនិងដឹកជញ្ជូន"] },
    ],
  },
  {
    university: "institute-of-technology-of-cambodia",
    key: "chemical-food",
    name: ["Faculty of Chemical and Food Engineering (GCA)", "មហាវិទ្យាល័យវិស្វកម្មគីមី និងចំណីអាហារ (GCA)"],
    departments: [
      { code: "GCA", name: ["Chemical Engineering", "វិស្វកម្មគីមី"], majors: ["Chemical Engineering", "វិស្វកម្មគីមី"] },
      { code: "GCA", name: ["Food Science and Technology", "វិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យាអាហារ"], majors: ["Food Engineering and Technology", "វិស្វកម្មនិងបច្ចេកវិទ្យាអាហារ"] },
    ],
  },
  {
    university: "institute-of-technology-of-cambodia",
    key: "hydrology",
    name: ["Faculty of Hydrology and Water Resources Engineering (GRU)", "មហាវិទ្យាល័យវិស្វកម្មជលសាស្ត្រ និងធនធានទឹក (GRU)"],
    departments: [
      { code: "GRU", name: ["Water Resources and Rural Infrastructure (WRI)", "ធនធានទឹក និងហេដ្ឋារចនាសម្ព័ន្ធជនបទ (WRI)"], majors: ["Water Resources and Rural Infrastructure", "ធនធានទឹកនិងហេដ្ឋារចនាសម្ព័ន្ធជនបទ"] },
      { code: "GRU", name: ["Water and Environmental Engineering (WEE)", "វិស្វកម្មទឹក និងបរិស្ថាន (WEE)"], majors: ["Water and Environment", "ទឹកនិងបរិស្ថាន"] },
    ],
  },
  {
    university: "institute-of-technology-of-cambodia",
    key: "georesources",
    name: ["Faculty of Geo-resources and Geotechnical Engineering (GGG)", "មហាវិទ្យាល័យវិស្វកម្មធនធានភូគព្ភ និងគ្រឹះភូគព្ភសាស្ត្រ (GGG)"],
    departments: [
      { code: "GGG", name: ["Geotechnical Engineering", "វិស្វកម្មគ្រឹះភូគព្ភសាស្ត្រ"], majors: ["Geotechnical Engineering", "វិស្វកម្មគ្រឹះភូគព្ភសាស្ត្រ"] },
      { code: "GGG", name: ["Geo-resources and Petroleum", "ធនធានរ៉ែ និងប្រេងកាត"], majors: ["Mineral and Petroleum Resources", "ធនធានរ៉ែនិងប្រេងកាត"] },
    ],
  },
];

export const faculties: Faculty[] = seeds.map((f) => ({
  id: seedId(`faculty:${f.university}:${f.key}`),
  university_id: seedId(`university:${f.university}`),
  name_en: f.name[0],
  name_km: f.name[1],
}));

/** Department names carry ITC's code and the engineering major(s) they teach. */
export const departments: Department[] = seeds.flatMap((f) =>
  f.departments.map((d) => {
    // Codes such as GCA cover two departments, so the key uses the English name.
    const prefix = f.key === "chemical-food" || f.key === "hydrology" || f.key === "georesources" ? "" : `${d.code} · `;
    return {
      id: seedId(`department:${f.university}:${d.name[0]}`),
      faculty_id: seedId(`faculty:${f.university}:${f.key}`),
      name_en: `${prefix}${d.name[0]} — ${d.majors[0].includes(";") ? "majors" : "major"}: ${d.majors[0]}`,
      name_km: `${prefix}${d.name[1]} — ជំនាញ៖ ${d.majors[1]}`,
    };
  }),
);
