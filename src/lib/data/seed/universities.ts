import type { Campus, Program, SupervisingMinistry, University, UniversityType } from "@/lib/data/types";
import { seedId } from "@/lib/utils";
import { provinceId } from "./provinces";
import { majorId } from "./majors";
import { logoPath } from "./logos";

/**
 * UNIVERSITY DIRECTORY — RESEARCHED 2026-11-13, NOT YET EDITOR-VERIFIED.
 *
 * Generated from the sourced research in research_notes/Cambodia university
 * directory research/ (summary: reports/Cambodia university directory research.md)
 * and the second round in research_notes/Cambodia university directory additions/
 * (public/ministry institutes, remaining private candidates, open checks).
 * Names, type, province, website, founding year and fields of study come from
 * each institution's official website where available (otherwise an official
 * ministry directory or Open Development Cambodia); every record keeps its
 * source URL. Records stay "unverified" until a NextStep editor confirms them.
 *
 * Coordinates: only where a citable point exists (OpenStreetMap, Wikidata,
 * Open Development Cambodia, Wikipedia, or the viewport centre of a map embed
 * on the institution's own site). They are marked "approximate"; campuses
 * without a citable point have lat/lng = null and are listed but not mapped.
 *
 * Fields of study are broad categories (from official faculty/programme pages),
 * not a list of accredited programmes. No tuition, deadlines, rankings or
 * facilities are included.
 *
 * Excluded pending manual checks (no working official website, aggregator-only
 * or low-confidence sources): Angkor Khemara University, Khemarak University,
 * KUTM, City University, Chamroeun University, SETEC Institute (recognition
 * unconfirmed), University of Kratie, Kampong Chheuteal Institute of
 * Technology, Regional Polytechnic Institute Techo Sen Kampot, and BBU's
 * Stung Treng campus (on two official BBU lists, but no contact details).
 * University of Economics and Finance was dropped from the public list because
 * it is private. See the research notes.
 */
interface CampusSeed {
  name_en: string;
  name_km: string;
  province: string;
  is_main: boolean;
  lat: number | null;
  lng: number | null;
  address_en: string | null;
  address_km: string | null;
  coord_source: string | null;
}

interface UniSeed {
  slug: string;
  name_en: string;
  /** Empty when no official Khmer name was found (UI falls back to English). */
  name_km: string;
  abbreviation: string | null;
  type: UniversityType;
  /** Supervising ministry (public institutions only); null when not sourced. */
  ministry: SupervisingMinistry | null;
  province: string;
  website: string | null;
  founded_year: number | null;
  majors: string[];
  source_url: string | null;
  featured: boolean;
  campuses: CampusSeed[];
}

const seeds: UniSeed[] = [
  {
    "slug": "acleda-university-of-business",
    "name_en": "ACLEDA University of Business",
    "name_km": "សាកលវិទ្យាល័យ ពាណិជ្ជសាស្ត្រ អេស៊ីលីដា",
    "abbreviation": "AUB",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.aub.edu.kh",
    "founded_year": 2016,
    "majors": [
      "business-administration"
    ],
    "source_url": "https://www.aub.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.6300195,
        "lng": 104.8560849,
        "address_en": "#1397, Phnom Penh-Hanoi Friendship Blvd, Phum Anlong Kngan, Sangkat Khmuonh, Khan Sen Sok, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.wikidata.org/wiki/Q108841557"
      }
    ]
  },
  {
    "slug": "american-university-of-phnom-penh",
    "name_en": "American University of Phnom Penh",
    "name_km": "សាកលវិទ្យាល័យអាមេរិកាំងភ្នំពេញ",
    "abbreviation": "AUPP",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.aupp.edu.kh",
    "founded_year": 2013,
    "majors": [
      "business-administration",
      "law",
      "computer-science",
      "information-technology"
    ],
    "source_url": "https://www.aupp.edu.kh",
    "featured": true,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.6154843,
        "lng": 104.9013996,
        "address_en": "#278H, Street 201R, Kroalkor Village, Sangkat Kilometer 6, Khan Russey Keo, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/632107004"
      }
    ]
  },
  {
    "slug": "angkor-university",
    "name_en": "Angkor University",
    "name_km": "សាកលវិទ្យាល័យអង្គរ",
    "abbreviation": "AU",
    "type": "private",
    "ministry": null,
    "province": "siem-reap",
    "website": "https://www.angkor.edu.kh",
    "founded_year": 2004,
    "majors": [
      "computer-science",
      "engineering",
      "architecture",
      "business-administration",
      "accounting-finance",
      "tourism-hospitality",
      "law",
      "english-languages",
      "agriculture"
    ],
    "source_url": "https://www.angkor.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "siem-reap",
        "is_main": true,
        "lat": 13.3507706,
        "lng": 103.8920117,
        "address_en": "Borey Seang Nam, Khnar Village, Sangkat Chreav, Siem Reap City, Siem Reap Province",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/948201546"
      }
    ]
  },
  {
    "slug": "asia-euro-university",
    "name_en": "Asia Euro University",
    "name_km": "សាកលវិទ្យាល័យអាស៊ីអឺរ៉ុប",
    "abbreviation": "AEU",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.aeu.edu.kh",
    "founded_year": 2005,
    "majors": [
      "english-languages",
      "computer-science",
      "information-technology",
      "accounting-finance",
      "law",
      "business-administration",
      "tourism-hospitality"
    ],
    "source_url": "https://www.aeu.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "#826, Kampuchea Krom Blvd, Teuk Laak I, Khan Toul Kork, Phnom Penh 12156",
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "beltei-international-university",
    "name_en": "BELTEI International University",
    "name_km": "សាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ",
    "abbreviation": "BIU",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.beltei.edu.kh/biu",
    "founded_year": null,
    "majors": [
      "business-administration",
      "accounting-finance",
      "law",
      "education",
      "tourism-hospitality",
      "information-technology",
      "engineering",
      "architecture"
    ],
    "source_url": "https://www.beltei.edu.kh/biu/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5477056,
        "lng": 104.9168465,
        "address_en": null,
        "address_km": "ទួលស្លែង (Campus 1 area only; no street address)",
        "coord_source": "https://www.openstreetmap.org/node/4905490129"
      }
    ]
  },
  {
    "slug": "battambang-teacher-education-college",
    "name_en": "Battambang Teacher Education College",
    "name_km": "វិទ្យាស្ថានគរុកោសល្យបាត់ដំបង",
    "abbreviation": "BTEC",
    "type": "public",
    "ministry": "moeys",
    "province": "battambang",
    "website": "https://btec.edu.kh",
    "founded_year": 2017,
    "majors": [
      "education"
    ],
    "source_url": "https://btec.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "battambang",
        "is_main": true,
        "lat": 13.0916789,
        "lng": 103.20727,
        "address_en": "Romchek 4 Village, Sangkat Ratanak, Battambang City, Battambang Province",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/1482132411"
      }
    ]
  },
  {
    "slug": "build-bright-university",
    "name_en": "Build Bright University",
    "name_km": "សាកលវិទ្យាល័យបៀលប្រាយ",
    "abbreviation": "BBU",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.bbu.edu.kh",
    "founded_year": 2000,
    "majors": [
      "business-administration",
      "agriculture",
      "law",
      "tourism-hospitality",
      "computer-science",
      "information-technology",
      "engineering",
      "architecture",
      "english-languages"
    ],
    "source_url": "https://www.bbu.edu.kh/locales/en/translation.json",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5532632,
        "lng": 104.9338775,
        "address_en": "Grey building, Samdech Sothearos Blvd, Sangkat Tonle Bassac, Khan Chamkarmon, near Samdech Hun Sen Park, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/node/441989715"
      },
      {
        "name_en": "Siem Reap campus",
        "name_km": "សាខាសៀមរាប",
        "province": "siem-reap",
        "is_main": false,
        "lat": 13.347909,
        "lng": 103.846221,
        "address_en": "Sangkat Svay Dangkum, Siem Reap City",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/node/568939359"
      },
      {
        "name_en": "Battambang campus",
        "name_km": "សាខាបាត់ដំបង",
        "province": "battambang",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": "Street 515, Sangkat Samrong, Battambang City",
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Banteay Meanchey campus",
        "name_km": "សាខាបន្ទាយមានជ័យ",
        "province": "banteay-meanchey",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": "Krong Serei Saophoan, on the way to Kirichum Chomkarkhnor Pagoda, Phum-Sangkat Ou Ambel",
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Preah Sihanouk campus",
        "name_km": "សាខាព្រះសីហនុ",
        "province": "preah-sihanouk",
        "is_main": false,
        "lat": 10.6174596,
        "lng": 103.5366975,
        "address_en": "Street 104, Sangkat 3, Sihanoukville",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/node/3628530902"
      },
      {
        "name_en": "Takeo campus",
        "name_km": "សាខាតាកែវ",
        "province": "takeo",
        "is_main": false,
        "lat": 10.9934423,
        "lng": 104.7839068,
        "address_en": "Sen Sok Leap Building, Sangkat Roka Knong, Doun Kaev City, Takeo",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/978318648"
      },
      {
        "name_en": "Ratanakiri campus",
        "name_km": "សាខារតនគិរី",
        "province": "ratanakiri",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": "Phum Tesh Anlong, Sangkat Boeung Kan Seng (opposite Kan Seng Lake), Krong Ban Lung, Ratanakiri",
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Tbong Khmum campus",
        "name_km": "សាខាត្បូងឃ្មុំ",
        "province": "tbong-khmum",
        "is_main": false,
        "lat": 11.9848724,
        "lng": 105.4779204,
        "address_en": "Tonle Bet Leu Village, Tboung Khmum District, Tboung Khmum Province",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/1297903280"
      }
    ]
  },
  {
    "slug": "camed-business-school",
    "name_en": "CamEd Business School",
    "name_km": "",
    "abbreviation": "CamEd",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://cam-ed.edu.kh",
    "founded_year": 2000,
    "majors": [
      "accounting-finance"
    ],
    "source_url": "https://cam-ed.edu.kh/?p=60818",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "camtech-university",
    "name_en": "CamTech University",
    "name_km": "",
    "abbreviation": "CamTech",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.camtech.edu.kh",
    "founded_year": 2021,
    "majors": [
      "computer-science",
      "information-technology",
      "engineering",
      "architecture",
      "business-administration"
    ],
    "source_url": "https://www.camtech.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.6296711,
        "lng": 104.9153205,
        "address_en": "CamTech Street, Chroy Chongvar Satellite City, Sangkat Prek Ta Sek, Khan Chroy Changvar, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/1296599313"
      }
    ]
  },
  {
    "slug": "cambodia-academy-of-digital-technology",
    "name_en": "Cambodia Academy of Digital Technology",
    "name_km": "បណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា",
    "abbreviation": "CADT",
    "type": "public",
    "ministry": "mptc",
    "province": "phnom-penh",
    "website": "https://cadt.edu.kh",
    "founded_year": 2014,
    "majors": [
      "computer-science",
      "information-technology",
      "engineering",
      "business-administration"
    ],
    "source_url": "https://cadt.edu.kh/about/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.6537486,
        "lng": 104.9116648,
        "address_en": "Bridge 2, National Road 6A, Sangkat Prek Leap, Khan Chroy Changva, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/1040539641"
      }
    ]
  },
  {
    "slug": "cambodian-mekong-university",
    "name_en": "Cambodian Mekong University",
    "name_km": "សាកលវិទ្យាល័យមេគង្គកម្ពុជា",
    "abbreviation": "CMU",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.mekong.edu.kh",
    "founded_year": 2003,
    "majors": [
      "business-administration",
      "accounting-finance",
      "tourism-hospitality",
      "law",
      "english-languages"
    ],
    "source_url": "https://www.mekong.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5576196,
        "lng": 104.886576,
        "address_en": "#9B, Street 271, Sangkat Tek Thla, Khan Sen Sok, Phnom Penh 12102",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/252226986"
      }
    ]
  },
  {
    "slug": "cambodian-university-for-specialties",
    "name_en": "Cambodian University for Specialties",
    "name_km": "សាកលវិទ្យាល័យ ឯកទេស នៃកម្ពុជា",
    "abbreviation": "CUS",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.cus.edu.kh",
    "founded_year": 2002,
    "majors": [
      "business-administration",
      "accounting-finance",
      "tourism-hospitality",
      "law",
      "english-languages",
      "computer-science",
      "information-technology",
      "engineering"
    ],
    "source_url": "https://www.cus.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5912699,
        "lng": 104.8995698,
        "address_en": null,
        "address_km": "ទីតាំងគោលរាជធានីភ្នំពេញ ទួលគោក",
        "coord_source": "https://www.openstreetmap.org/way/640462136"
      },
      {
        "name_en": "Kampong Cham campus",
        "name_km": "សាខាកំពង់ចាម",
        "province": "kampong-cham",
        "is_main": false,
        "lat": 11.9960573,
        "lng": 105.4664833,
        "address_en": "Preah Monivong Street, Kampong Cham City",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/node/6113220785"
      },
      {
        "name_en": "Kampong Thom campus",
        "name_km": "សាខាកំពង់ធំ",
        "province": "kampong-thom",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Siem Reap campus",
        "name_km": "សាខាសៀមរាប",
        "province": "siem-reap",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Battambang campus",
        "name_km": "សាខាបាត់ដំបង",
        "province": "battambang",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Banteay Meanchey campus",
        "name_km": "សាខាបន្ទាយមានជ័យ",
        "province": "banteay-meanchey",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Kampot campus",
        "name_km": "សាខាកំពត",
        "province": "kampot",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "dewey-international-university",
    "name_en": "Dewey International University",
    "name_km": "សាកលវិទ្យាល័យអន្តរជាតិឌូវី",
    "abbreviation": "DIU",
    "type": "private",
    "ministry": null,
    "province": "battambang",
    "website": "https://diu.edu.kh/diu",
    "founded_year": 2010,
    "majors": [
      "computer-science",
      "information-technology",
      "law",
      "education",
      "business-administration",
      "accounting-finance",
      "tourism-hospitality",
      "english-languages"
    ],
    "source_url": "https://diu.edu.kh/diu/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "battambang",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "Rumchek 4 Village, Sangkat Rattanak, Battambang City",
        "address_km": "ភូមិរំចេក៤ សង្កាត់រតនៈ ក្រុងបាត់ដំបង ខេត្តបាត់ដំបង",
        "coord_source": null
      }
    ]
  },
  {
    "slug": "health-science-institute-rcaf",
    "name_en": "Health Science Institute of the Royal Cambodian Armed Forces",
    "name_km": "វិទ្យាស្ថានវិទ្យាសាស្ត្រសុខាភិបាល ខ.ភ.ម",
    "abbreviation": "HSI-RCAF",
    "type": "public",
    "ministry": "mod",
    "province": "phnom-penh",
    "website": "https://www.hsi-rcaf.edu.kh",
    "founded_year": 2009,
    "majors": [
      "medicine"
    ],
    "source_url": "https://www.hsi-rcaf.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5202,
        "lng": 104.82832,
        "address_en": "National Road 3, Kraing Dauntey village, Sangkat Choam Chao, Khan Pou Senchey, Phnom Penh",
        "address_km": "ភូមិក្រាំងដូនទៃ សង្កាត់ចោមចៅ ខណ្ឌពោធិ៍សែនជ័យ ភ្នំពេញ",
        "coord_source": "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia"
      }
    ]
  },
  {
    "slug": "human-resource-university",
    "name_en": "Human Resource University",
    "name_km": "សាកលវិទ្យាល័យធនធានមនុស្ស",
    "abbreviation": "HRU",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "http://www.hru.edu.kh",
    "founded_year": 2005,
    "majors": [
      "computer-science",
      "business-administration",
      "accounting-finance",
      "law",
      "tourism-hospitality",
      "english-languages",
      "education"
    ],
    "source_url": "http://www.hru.edu.kh/en/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "Building 17, Street 163, Sangkat Olympic, Khan Boeng Keng Kang, Phnom Penh",
        "address_km": "អគារលេខ១៧ ផ្លូវ១៦៣ សង្កាត់អូឡាំពិក ខណ្ឌបឹងកេងកង រាជធានីភ្នំពេញ",
        "coord_source": null
      }
    ]
  },
  {
    "slug": "iic-university-of-technology",
    "name_en": "IIC University of Technology",
    "name_km": "សាកលវិទ្យាល័យអាយអាយស៊ីនៃបច្ចេកវិទ្យា",
    "abbreviation": "IIC",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.iic.edu.kh",
    "founded_year": 1999,
    "majors": [
      "computer-science",
      "information-technology",
      "business-administration",
      "accounting-finance",
      "law",
      "education",
      "tourism-hospitality",
      "english-languages"
    ],
    "source_url": "https://www.iic.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "Bldg No. 069, Concrete Road (Along National Road No. 1), Phum Ta Prum, Sangkat Prek Aeng, Khan Chhbar Ampov, Phnom Penh 121206",
        "address_km": "អគារលេខ 069 ផ្លូវបេតុង (តាមបណ្តោយផ្លូវជាតិលេខ 1) ភូមិតាព្រហ្ម សង្កាត់ព្រែកឯង ខណ្ឌច្បារអំពៅ រាជធានីភ្នំពេញ",
        "coord_source": null
      }
    ]
  },
  {
    "slug": "industrial-technical-institute",
    "name_en": "Industrial Technical Institute",
    "name_km": "វិទ្យាស្ថានបច្ចេកទេសឧស្សាហកម្ម",
    "abbreviation": "ITI",
    "type": "public",
    "ministry": "mlvt",
    "province": "phnom-penh",
    "website": null,
    "founded_year": null,
    "majors": [
      "information-technology",
      "engineering"
    ],
    "source_url": "https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.56678,
        "lng": 104.87785,
        "address_en": "Russian Blvd, Sangkat Teuk Thla, Khan Sen Sok, Phnom Penh",
        "address_km": "សង្កាត់ទឹកថ្លា ខណ្ឌសែនសុខ ភ្នំពេញ",
        "coord_source": "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia"
      }
    ]
  },
  {
    "slug": "institute-of-technology-of-cambodia",
    "name_en": "Institute of Technology of Cambodia",
    "name_km": "វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា",
    "abbreviation": "ITC",
    "type": "public",
    "ministry": "moeys",
    "province": "phnom-penh",
    "website": "https://itc.edu.kh",
    "founded_year": 1964,
    "majors": [
      "engineering",
      "information-technology",
      "computer-science"
    ],
    "source_url": "https://itc.edu.kh/",
    "featured": true,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5706,
        "lng": 104.898,
        "address_en": "PO Box 86, Russian Federation Blvd., Sangkat Teuklaak 1, Khan Toul Kork, 120404, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/1304727050"
      }
    ]
  },
  {
    "slug": "international-university",
    "name_en": "International University",
    "name_km": "សាកលវិទ្យាល័យអន្តរជាតិ",
    "abbreviation": "IU",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.iu.edu.kh",
    "founded_year": 2002,
    "majors": [
      "medicine",
      "agriculture"
    ],
    "source_url": "https://www.iu.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5745306,
        "lng": 104.8775196,
        "address_en": "Building 89-91-93 & 95, St. 1011-1984, Sangkat Phnom Penh Thmey, Khan Sen Sok, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/978054774"
      }
    ]
  },
  {
    "slug": "kampong-cham-national-institute-of-agriculture",
    "name_en": "Kampong Cham National Institute of Agriculture",
    "name_km": "វិទ្យាស្ថានជាតិកសិកម្មកំពង់ចាម",
    "abbreviation": "KNIA",
    "type": "public",
    "ministry": "maff",
    "province": "kampong-cham",
    "website": "https://knia.edu.kh",
    "founded_year": 1962,
    "majors": [
      "agriculture",
      "engineering"
    ],
    "source_url": "https://knia.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "kampong-cham",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "Village 6, Sangkat Veal Vong, Kampong Cham City, Kampong Cham Province",
        "address_km": "ភូមិទី៦ សង្កាត់វាលវង់ ខេត្តកំពង់ចាម",
        "coord_source": null
      }
    ]
  },
  {
    "slug": "kampong-speu-institute-of-technology",
    "name_en": "Kampong Speu Institute of Technology",
    "name_km": "វិទ្យាស្ថានបច្ចេកវិទ្យាកំពង់ស្ពឺ",
    "abbreviation": "KSIT",
    "type": "public",
    "ministry": "moeys",
    "province": "kampong-speu",
    "website": "https://ksit.edu.kh",
    "founded_year": null,
    "majors": [
      "agriculture",
      "computer-science",
      "engineering"
    ],
    "source_url": "https://ksit.edu.kh/biography/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "kampong-speu",
        "is_main": true,
        "lat": 11.8082,
        "lng": 104.28647,
        "address_en": "National Road 44, Ou Angkum village, Amleang commune, Thpong district, Kampong Speu",
        "address_km": "ផ្លូវជាតិលេខ ៤៤ ភូមិអូរអង្គំ ឃុំអមលាំង ស្រុកថ្ពង ខេត្តកំពង់ស្ពឺ",
        "coord_source": "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia"
      }
    ]
  },
  {
    "slug": "kirirom-institute-of-technology",
    "name_en": "Kirirom Institute of Technology",
    "name_km": "វិទ្យាស្ថានបច្ចេកវិទ្យាគិរីរម្យ",
    "abbreviation": "KIT",
    "type": "private",
    "ministry": null,
    "province": "kampong-speu",
    "website": "https://www.kit.edu.kh",
    "founded_year": 2014,
    "majors": [
      "computer-science",
      "tourism-hospitality",
      "architecture"
    ],
    "source_url": "https://www.kit.edu.kh/about-us",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "kampong-speu",
        "is_main": true,
        "lat": 11.31472,
        "lng": 104.06722,
        "address_en": "Kirirom National Park, Chambak Commune, Phnom Sruoch District, Kampong Speu Province",
        "address_km": null,
        "coord_source": "https://en.wikipedia.org/wiki/Kirirom_Institute_of_Technology"
      }
    ]
  },
  {
    "slug": "life-university",
    "name_en": "Life University",
    "name_km": "សាកលវិទ្យាល័យជីវិត",
    "abbreviation": null,
    "type": "private",
    "ministry": null,
    "province": "preah-sihanouk",
    "website": "https://lifeun.edu.kh",
    "founded_year": 2007,
    "majors": [
      "business-administration",
      "accounting-finance",
      "computer-science",
      "engineering",
      "english-languages"
    ],
    "source_url": "https://lu-brochure.lifeun.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "preah-sihanouk",
        "is_main": true,
        "lat": 10.6324507,
        "lng": 103.5218862,
        "address_en": "Group 11, Mondol 3, Sangkat 2, Sihanoukville, Preah Sihanouk Province",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/269852168"
      }
    ]
  },
  {
    "slug": "limkokwing-university-cambodia",
    "name_en": "Limkokwing University of Creative Technology Cambodia",
    "name_km": "",
    "abbreviation": "LUCT",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.limkokwing.net/cambodia",
    "founded_year": 2008,
    "majors": [],
    "source_url": "https://www.limkokwing.net/cambodia",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "national-institute-of-business",
    "name_en": "National Institute of Business",
    "name_km": "វិទ្យាស្ថានជាតិពាណិជ្ជសាស្រ្ដ",
    "abbreviation": "NIB",
    "type": "public",
    "ministry": "mlvt",
    "province": "phnom-penh",
    "website": "https://www.nib.edu.kh",
    "founded_year": 1979,
    "majors": [
      "business-administration",
      "accounting-finance",
      "information-technology",
      "computer-science",
      "english-languages"
    ],
    "source_url": "https://www.nib.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "national-institute-of-physical-education-and-sport",
    "name_en": "National Institute of Physical Education and Sport",
    "name_km": "វិទ្យាស្ថានជាតិអប់រំកាយនិងកីឡា",
    "abbreviation": "NIPES",
    "type": "public",
    "ministry": "moeys",
    "province": "phnom-penh",
    "website": "https://nipes.edu.kh",
    "founded_year": 1988,
    "majors": [
      "education"
    ],
    "source_url": "https://nipes.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "Street 598, Phum Lu, Sangkat Svay Pak, Khan Russey Keo, Phnom Penh",
        "address_km": "ផ្លូវ ៥៩៨ ភូមិលូ សង្កាត់ស្វាយប៉ាក ខណ្ឌឬស្សីកែវ រាជធានីភ្នំពេញ",
        "coord_source": null
      }
    ]
  },
  {
    "slug": "national-meanchey-university",
    "name_en": "National Meanchey University",
    "name_km": "សាកលវិទ្យាល័យជាតិមានជ័យ",
    "abbreviation": "NMU",
    "type": "public",
    "ministry": "moeys",
    "province": "banteay-meanchey",
    "website": "https://nmu.edu.kh",
    "founded_year": 2007,
    "majors": [
      "agriculture",
      "business-administration",
      "tourism-hospitality",
      "information-technology",
      "english-languages"
    ],
    "source_url": "https://nmu.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "banteay-meanchey",
        "is_main": true,
        "lat": 13.5807594,
        "lng": 102.9285518,
        "address_en": "National Road 5, Banoy Village, Sangkat Tuek Thla, Serei Saophoan City, Banteay Meanchey",
        "address_km": "ផ្លូវជាតិលេខ៥ ភូមិបាណយ សង្កាត់ទឹកថ្លា ក្រុងសិរីសោភ័ណ ខេត្តបន្ទាយមានជ័យ",
        "coord_source": "https://www.openstreetmap.org/way/991909153"
      }
    ]
  },
  {
    "slug": "national-polytechnic-institute-of-angkor",
    "name_en": "National Polytechnic Institute of Angkor",
    "name_km": "វិទ្យាស្ថានជាតិពហុបច្ចេកទេសអង្គរ",
    "abbreviation": "NPIA",
    "type": "public",
    "ministry": "mlvt",
    "province": "siem-reap",
    "website": "https://npia.edu.kh",
    "founded_year": 1992,
    "majors": [],
    "source_url": "https://npia.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "siem-reap",
        "is_main": true,
        "lat": 13.3748193,
        "lng": 103.9078892,
        "address_en": "Samdech Vibol Panha Sok An, 170509 Siem Reap",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/1523838323"
      }
    ]
  },
  {
    "slug": "national-polytechnic-institute-of-cambodia",
    "name_en": "National Polytechnic Institute of Cambodia",
    "name_km": "វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា",
    "abbreviation": "NPIC",
    "type": "public",
    "ministry": "mlvt",
    "province": "phnom-penh",
    "website": "https://npic.edu.kh",
    "founded_year": 2005,
    "majors": [
      "engineering",
      "information-technology"
    ],
    "source_url": "https://npic.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5981554,
        "lng": 104.8007141,
        "address_en": "Phum Prey Popel, Sangkat Samraong Kraom, Khan Por Sen Chey, Phnom Penh (near Wat Poun Phnom)",
        "address_km": "ភូមីព្រៃពពេល សង្កាត់សំរោងក្រោម ខណ្ឌពោធិ៍សែនជ័យ រាជធានីភ្នំពេញ (ក្បែរវត្តពូនភ្នំ)",
        "coord_source": "https://www.openstreetmap.org/way/256926665"
      }
    ]
  },
  {
    "slug": "national-technical-training-institute",
    "name_en": "National Technical Training Institute",
    "name_km": "វិទ្យាស្ថានជាតិបណ្តុះបណ្តាលបច្ចេកទេស",
    "abbreviation": "NTTI",
    "type": "public",
    "ministry": "mlvt",
    "province": "phnom-penh",
    "website": "https://www.ntti.edu.kh",
    "founded_year": 1963,
    "majors": [
      "engineering",
      "information-technology",
      "architecture"
    ],
    "source_url": "https://www.ntti.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "Russian Federation Blvd, Sangkat Teuk Thla, Khan Sen Sok, Phnom Penh",
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "national-university-of-battambang",
    "name_en": "National University of Battambang",
    "name_km": "សាកលវិទ្យាល័យជាតិបាត់ដំបង",
    "abbreviation": "NUBB",
    "type": "public",
    "ministry": "moeys",
    "province": "battambang",
    "website": "https://nubb.edu.kh",
    "founded_year": 2007,
    "majors": [
      "agriculture",
      "information-technology",
      "engineering",
      "education",
      "business-administration",
      "tourism-hospitality"
    ],
    "source_url": "https://nubb.edu.kh",
    "featured": true,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "battambang",
        "is_main": true,
        "lat": 13.0853985,
        "lng": 103.2200228,
        "address_en": "Street 713, Sangkat Preaek Preah Sdach, Battambang City",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/318915684"
      }
    ]
  },
  {
    "slug": "national-university-of-cheasim-kamchaymear",
    "name_en": "National University of Cheasim Kamchaymear",
    "name_km": "សាកលវិទ្យាល័យជាតិជាស៊ីមកំចាយមារ",
    "abbreviation": "NUCK",
    "type": "public",
    "ministry": "moeys",
    "province": "prey-veng",
    "website": "https://nuck.edu.kh",
    "founded_year": 1993,
    "majors": [
      "agriculture",
      "business-administration",
      "english-languages"
    ],
    "source_url": "https://nuck.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "prey-veng",
        "is_main": true,
        "lat": 11.5728893,
        "lng": 105.6558649,
        "address_en": "National Road 8, Thnal Keng Village, Smoang Cheung Commune, Kamchaymear District, Prey Veng Province",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/391142672"
      }
    ]
  },
  {
    "slug": "national-university-of-management",
    "name_en": "National University of Management",
    "name_km": "សាកលវិទ្យាល័យជាតិគ្រប់គ្រង",
    "abbreviation": "NUM",
    "type": "public",
    "ministry": "moeys",
    "province": "phnom-penh",
    "website": "https://numuniversity.com",
    "founded_year": 1983,
    "majors": [
      "business-administration",
      "accounting-finance",
      "information-technology",
      "tourism-hospitality",
      "english-languages",
      "law"
    ],
    "source_url": "https://numuniversity.com/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5748,
        "lng": 104.9185,
        "address_en": "Street 96 (Christopher Howes St), Khan Daun Penh, Phnom Penh",
        "address_km": "ផ្លូវ ៩៦ គ្រីស្តូហ្វឺ ហូវ ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ",
        "coord_source": "https://www.openstreetmap.org/way/222340961"
      },
      {
        "name_en": "Veal Sbov campus",
        "name_km": "សាខាវាលស្បូវ",
        "province": "phnom-penh",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": "Phum/Sangkat Veal Sbov, Khan Chbar Ampov, Phnom Penh",
        "address_km": "ភូមិវាលស្បូវ សង្កាត់វាលស្បូវ ខណ្ឌច្បារអំពៅ រាជធានីភ្នំពេញ",
        "coord_source": null
      }
    ]
  },
  {
    "slug": "norton-university",
    "name_en": "Norton University",
    "name_km": "សាកលវិទ្យាល័យន័រតុន",
    "abbreviation": "NU",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.norton-u.com",
    "founded_year": 1996,
    "majors": [
      "english-languages",
      "computer-science"
    ],
    "source_url": "https://www.norton-u.com",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5874318,
        "lng": 104.9298822,
        "address_en": "St. Keo Chenda, Sangkat Chroy Changvar, Khan Chroy Changvar, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/195099308"
      }
    ]
  },
  {
    "slug": "paragon-international-university",
    "name_en": "Paragon International University",
    "name_km": "សាកលវិទ្យាល័យអន្តរជាតិផារ៉ាហ្គន",
    "abbreviation": "Paragon",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.paragoniu.edu.kh",
    "founded_year": 2010,
    "majors": [
      "architecture",
      "engineering",
      "computer-science",
      "information-technology",
      "accounting-finance",
      "business-administration"
    ],
    "source_url": "https://www.paragoniu.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.58253,
        "lng": 104.89818,
        "address_en": "No. 8, St. 315, Boeng Kak 1, Tuol Kork, Phnom Penh 12151",
        "address_km": null,
        "coord_source": "https://www.wikidata.org/wiki/Q15987680"
      }
    ]
  },
  {
    "slug": "pannasastra-university-of-cambodia",
    "name_en": "Paññāsāstra University of Cambodia",
    "name_km": "សាកលវិទ្យាល័យបញ្ញាសាស្ត្រកម្ពុជា",
    "abbreviation": "PUC",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.puc.edu.kh",
    "founded_year": 1997,
    "majors": [
      "business-administration",
      "accounting-finance",
      "law",
      "computer-science",
      "information-technology",
      "english-languages",
      "education",
      "architecture",
      "engineering",
      "tourism-hospitality"
    ],
    "source_url": "https://www.puc.edu.kh/campuses/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Boeung Keng Kang campus (main)",
        "name_km": "បរិវេណបឹងកេងកង (ចម្បង)",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "No. 19E Street 380, Sangkat Boeung Keng Kang I, Khan Boeung Keng Kang, Phnom Penh",
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Toul Tumpoung campus",
        "name_km": "បរិវេណទួលទំពូង",
        "province": "phnom-penh",
        "is_main": false,
        "lat": 11.539817,
        "lng": 104.9196331,
        "address_en": "No. 42, St. 432, Toul Tumpoung I, Chamkarmon, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.puc.edu.kh/campuses/"
      },
      {
        "name_en": "Peayoap campus",
        "name_km": "បរិវេណពេទ្យយោធា",
        "province": "phnom-penh",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": "No. 21, Street 112, Phsar Depo 3, Tuol Kork, Phnom Penh",
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Toul Kork campus",
        "name_km": "បរិវេណទួលគោក",
        "province": "phnom-penh",
        "is_main": false,
        "lat": 11.5730696,
        "lng": 104.8904478,
        "address_en": "No. 89, Street 313, Boeung Kak II, Tuol Kork, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/447135704"
      },
      {
        "name_en": "Siem Reap campus",
        "name_km": "សាខាសៀមរាប",
        "province": "siem-reap",
        "is_main": false,
        "lat": 13.352723,
        "lng": 103.860328,
        "address_en": null,
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/515735970"
      },
      {
        "name_en": "Battambang campus",
        "name_km": "សាខាបាត់ដំបង",
        "province": "battambang",
        "is_main": false,
        "lat": 13.096934,
        "lng": 103.204485,
        "address_en": null,
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/510080120"
      }
    ]
  },
  {
    "slug": "phnom-penh-international-university",
    "name_en": "Phnom Penh International University",
    "name_km": "សាកលវិទ្យាល័យអន្តរជាតិភ្នំពេញ",
    "abbreviation": "PPIU",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.ppiu.edu.kh",
    "founded_year": 2002,
    "majors": [
      "business-administration",
      "accounting-finance",
      "tourism-hospitality",
      "law",
      "information-technology",
      "education"
    ],
    "source_url": "https://www.ppiu.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5635594,
        "lng": 104.911311,
        "address_en": "#56, Street 169, Sangkat Veal Vong, Khan 7 Makara, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/277760713"
      }
    ]
  },
  {
    "slug": "phnom-penh-teacher-education-college",
    "name_en": "Phnom Penh Teacher Education College",
    "name_km": "វិទ្យាស្ថានគរុកោសល្យរាជធានីភ្នំពេញ",
    "abbreviation": "PTEC",
    "type": "public",
    "ministry": "moeys",
    "province": "phnom-penh",
    "website": "https://www.ptec.edu.kh",
    "founded_year": 2017,
    "majors": [
      "education"
    ],
    "source_url": "https://www.ptec.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "St. 271, Group 19, Phum 11, Sangkat Teuk Laork 3, Khan Toul Kork, Phnom Penh",
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "preah-kossomak-polytechnic-institute",
    "name_en": "Preah Kossomak Polytechnic Institute",
    "name_km": "វិទ្យាស្ថានពហុបច្ចេកទេសព្រះកុសុមៈ",
    "abbreviation": "PPI",
    "type": "public",
    "ministry": "mlvt",
    "province": "phnom-penh",
    "website": null,
    "founded_year": 1965,
    "majors": [
      "engineering",
      "information-technology",
      "accounting-finance",
      "business-administration"
    ],
    "source_url": "https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.56586,
        "lng": 104.87848,
        "address_en": "Russian Boulevard, Phum Chong Thnal Khang Keut, Sangkat Teuk Thla, Khan Sen Sok, Phnom Penh",
        "address_km": "សង្កាត់ទឹកថ្លា ខណ្ឌសែនសុខ ភ្នំពេញ",
        "coord_source": "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia"
      }
    ]
  },
  {
    // Added 2026-11-16 from research_notes/Cambodia university directory additions/deep_research_2026-11-15.md,
    // checked against the official sites. Not the same institution as Preah Sihanouk Raja Buddhist University (below).
    "slug": "preah-sihamoniraja-buddhist-university",
    "name_en": "Preah Sihamoniraja Buddhist University",
    "name_km": "ពុទ្ធិកសាកលវិទ្យាល័យព្រះសីហមុនីរាជា",
    "abbreviation": "PSBU",
    "type": "public",
    // psbu.cloud: "ក្រសួងធម្មការនិងសាសនា ទទួលបន្ទុក…" (Ministry of Cults and Religion), which has no enum value.
    "ministry": "other",
    "province": "phnom-penh",
    "website": "https://psbu.edu.kh",
    // inter.psbu.edu.kh: "officially promulgated in July 24, 2007".
    "founded_year": 2007,
    // Bachelor programmes listed on psbu.cloud: Philosophy, Law, Computer Science, Khmer Literature,
    // Educational Science, General Management, English (TESOL). Philosophy has no matching category.
    "majors": [
      "law",
      "computer-science",
      "education",
      "business-administration",
      "english-languages"
    ],
    "source_url": "https://inter.psbu.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        // Place pin of the Google Maps link on psbu.edu.kh ("Location"); approximate.
        "lat": 11.5502349,
        "lng": 104.9313976,
        "address_en": "Sangkat Tonle Basac, Khan Chamkarmorn, Phnom Penh 12301",
        "address_km": null,
        "coord_source": "https://maps.app.goo.gl/eZ612dFja3wpiEfy9"
      }
    ]
  },
  {
    "slug": "preah-sihanouk-raja-buddhist-university",
    "name_en": "Preah Sihanouk Raja Buddhist University",
    "name_km": "ពុទ្ធិកសាកលវិទ្យាល័យព្រះសីហនុរាជ",
    "abbreviation": "SBU",
    "type": "public",
    "ministry": "other",
    "province": "phnom-penh",
    "website": "https://www.sbu.edu.kh",
    "founded_year": 1954,
    "majors": [
      "law",
      "business-administration",
      "english-languages"
    ],
    "source_url": "https://www.sbu.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.56261,
        "lng": 104.93413,
        "address_en": "#393 Preah Sisowath Quay, Sangkat Chey Chumneah, Khan Doun Penh, Phnom Penh",
        "address_km": "#393 តិរវិថីព្រះស៊ីសុវត្ថិ សង្កាត់ជ័យជំនះ ខណ្ឌដូនពេញ ភ្នំពេញ",
        "coord_source": "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia"
      }
    ]
  },
  {
    "slug": "prek-leap-national-institute-of-agriculture",
    "name_en": "Prek Leap National Institute of Agriculture",
    "name_km": "វិទ្យាស្ថានជាតិកសិកម្មព្រែកលៀប",
    "abbreviation": "NIA",
    "type": "public",
    "ministry": "maff",
    "province": "phnom-penh",
    "website": "https://nia.edu.kh",
    "founded_year": 1948,
    "majors": [
      "agriculture",
      "engineering",
      "information-technology"
    ],
    "source_url": "https://nia.edu.kh/about-us.html",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "National Road No. 6, Sangkat Prek Leap, Khan Chroy Changva, Phnom Penh",
        "address_km": "សង្កាត់ព្រែកលៀប ខ័ណ្ឌជ្រោយចង្វា រាជធានីភ្នំពេញ (តាមបណ្តោយផ្លូវជាតិលេខ៦)",
        "coord_source": null
      }
    ]
  },
  {
    "slug": "regional-polytechnic-institute-techo-sen-battambang",
    "name_en": "Regional Polytechnic Institute Techo Sen Battambang",
    "name_km": "វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនបាត់ដំបង",
    "abbreviation": "RPITSB",
    "type": "public",
    "ministry": "mlvt",
    "province": "battambang",
    "website": "https://rpitsb.edu.kh",
    "founded_year": null,
    "majors": [
      "information-technology",
      "engineering",
      "agriculture",
      "accounting-finance"
    ],
    "source_url": "https://rpitsb.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "battambang",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "Prek Mohatep village, Svay Por, Battambang town, Battambang",
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "regional-polytechnic-institute-techo-sen-siem-reap",
    "name_en": "Regional Polytechnic Institute Techo Sen Siem Reap",
    "name_km": "វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនសៀមរាប",
    "abbreviation": "RPITSSR",
    "type": "public",
    "ministry": "mlvt",
    "province": "siem-reap",
    "website": "https://www.rpitssr.edu.kh",
    "founded_year": null,
    "majors": [
      "engineering",
      "computer-science",
      "accounting-finance"
    ],
    "source_url": "https://www.rpitssr.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "siem-reap",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "Banteay Chas village, Sla Kram commune, Siem Reap town, Siem Reap",
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "regional-polytechnic-institute-techo-sen-svay-rieng",
    "name_en": "Regional Polytechnic Institute Techo Sen Svay Rieng",
    "name_km": "វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនស្វាយរៀង",
    "abbreviation": "RPITSSVR",
    "type": "public",
    "ministry": "mlvt",
    "province": "svay-rieng",
    "website": "https://www.rpisvr.edu.kh",
    "founded_year": null,
    "majors": [
      "engineering",
      "information-technology",
      "english-languages",
      "accounting-finance"
    ],
    "source_url": "https://www.rpisvr.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "svay-rieng",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "Mepleung village, Sangkat Svay Rieng, Svay Rieng town, Svay Rieng",
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "regional-polytechnic-institute-techo-sen-takeo",
    "name_en": "Regional Polytechnic Institute Techo Sen Takeo",
    "name_km": "",
    "abbreviation": "RPITST",
    "type": "public",
    "ministry": "mlvt",
    "province": "takeo",
    "website": "http://www.rpitst.com",
    "founded_year": null,
    "majors": [
      "engineering",
      "information-technology",
      "accounting-finance",
      "english-languages"
    ],
    "source_url": "http://www.rpitst.com",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "takeo",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "Village III, Roka Knong commune, Doun Kaev town, Takeo",
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "royal-university-of-agriculture",
    "name_en": "Royal University of Agriculture",
    "name_km": "សាកលវិទ្យាល័យភូមិន្ទកសិកម្ម",
    "abbreviation": "RUA",
    "type": "public",
    "ministry": "maff",
    "province": "phnom-penh",
    "website": "https://www.rua.edu.kh",
    "founded_year": 1964,
    "majors": [
      "agriculture"
    ],
    "source_url": "https://www.rua.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5118,
        "lng": 104.9004,
        "address_en": "Sangkat Dangkor, Khan Dangkor, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/44675931"
      }
    ]
  },
  {
    "slug": "royal-university-of-fine-arts",
    "name_en": "Royal University of Fine Arts",
    "name_km": "សាកលវិទ្យាល័យភូមិន្ទវិចិត្រសិល្បៈ",
    "abbreviation": "RUFA",
    "type": "public",
    "ministry": "mcfa",
    "province": "phnom-penh",
    "website": "https://www.rufa.edu.kh",
    "founded_year": 1917,
    "majors": [
      "architecture"
    ],
    "source_url": "https://www.rufa.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5651,
        "lng": 104.9282,
        "address_en": "Building No. 72, corner of Preah Ang Yukanthor St (19) and St. 178, Sangkat Chey Chumneas, Khan Daun Penh, Phnom Penh",
        "address_km": "អគារលេខ៧២ ផ្លួវកាច់ជ្រុងព្រះអង្គយុគន្ធរ (លេខ១៩) និង ផ្លូវមគ្គវ័ន (លេខ១៧៨) សង្កាត់ជ័យជំនៈ ខណ័្ឌដូនពេញ រាជធានីភ្នំពេញ",
        "coord_source": "https://www.openstreetmap.org/way/168556669"
      }
    ]
  },
  {
    "slug": "royal-university-of-law-and-economics",
    "name_en": "Royal University of Law and Economics",
    "name_km": "សាកលវិទ្យាល័យភូមិន្ទនីតិសាស្ត្រ និងវិទ្យាសាស្ត្រសេដ្ឋកិច្ច",
    "abbreviation": "RULE",
    "type": "public",
    "ministry": "moeys",
    "province": "phnom-penh",
    "website": "https://rule.edu.kh",
    "founded_year": 1949,
    "majors": [
      "law",
      "business-administration",
      "accounting-finance",
      "tourism-hospitality",
      "information-technology"
    ],
    "source_url": "https://rule.edu.kh/",
    "featured": true,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5357,
        "lng": 104.9248,
        "address_en": "Preah Monivong Blvd, Sangkat Tonle Bassac, Khan Chamkarmon, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/168544829"
      }
    ]
  },
  {
    "slug": "royal-university-of-phnom-penh",
    "name_en": "Royal University of Phnom Penh",
    "name_km": "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ",
    "abbreviation": "RUPP",
    "type": "public",
    "ministry": "moeys",
    "province": "phnom-penh",
    "website": "https://www.rupp.edu.kh",
    "founded_year": 1960,
    "majors": [
      "computer-science",
      "information-technology",
      "engineering",
      "education",
      "tourism-hospitality",
      "english-languages",
      "business-administration"
    ],
    "source_url": "https://www.rupp.edu.kh/",
    "featured": true,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5684,
        "lng": 104.8912,
        "address_en": "Russian Federation Blvd, Sangkat Teuk Laak 1, Khan Toul Kork, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/252392612"
      }
    ]
  },
  {
    "slug": "saint-paul-institute",
    "name_en": "Saint Paul Institute",
    "name_km": "",
    "abbreviation": "SPI",
    "type": "private",
    "ministry": null,
    "province": "takeo",
    "website": "https://spi.edu.kh",
    "founded_year": 2009,
    "majors": [
      "information-technology",
      "agriculture",
      "tourism-hospitality",
      "english-languages"
    ],
    "source_url": "https://spi.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "takeo",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "#3, National Road 3, Angkorki Village, Tapem Commune, Tramkok District, Takeo",
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "svay-rieng-university",
    "name_en": "Svay Rieng University",
    "name_km": "សាកលវិទ្យាល័យស្វាយរៀង",
    "abbreviation": "SRU",
    "type": "public",
    "ministry": "moeys",
    "province": "svay-rieng",
    "website": "https://www.sru.edu.kh",
    "founded_year": 2005,
    "majors": [
      "agriculture",
      "business-administration",
      "accounting-finance",
      "computer-science",
      "english-languages"
    ],
    "source_url": "https://www.sru.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "svay-rieng",
        "is_main": true,
        "lat": 11.1000688,
        "lng": 105.7669733,
        "address_en": "National Road No. 1, Phumi Chambak, Sangkat Chek, Svay Rieng City, Svay Rieng Province",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/388168084"
      }
    ]
  },
  {
    "slug": "university-of-cambodia",
    "name_en": "The University of Cambodia",
    "name_km": "សាកលវិទ្យាល័យកម្ពុជា",
    "abbreviation": "UC",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.uc.edu.kh",
    "founded_year": 2003,
    "majors": [
      "education",
      "law",
      "business-administration",
      "english-languages"
    ],
    "source_url": "https://www.uc.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5586993,
        "lng": 104.8713538,
        "address_en": "Northbridge Road, P.O. Box 917, Sangkat Toek Thla, Khan Sen Sok, Phnom Penh 12000",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/1133758081"
      }
    ]
  },
  {
    "slug": "university-of-health-sciences",
    "name_en": "University of Health Sciences",
    "name_km": "សាកលវិទ្យាល័យវិទ្យាសាស្ត្រសុខាភិបាល",
    "abbreviation": "UHS",
    "type": "public",
    "ministry": "moh",
    "province": "phnom-penh",
    "website": "https://www.uhs.edu.kh",
    "founded_year": 1946,
    "majors": [
      "medicine"
    ],
    "source_url": "https://www.uhs.edu.kh/",
    "featured": true,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5741,
        "lng": 104.917,
        "address_en": "No. 73 Preah Monivong Blvd, Sangkat Srah Chak, Khan Daun Penh, Phnom Penh",
        "address_km": "លេខ៧៣ មហាវិថីព្រះមុនីវង្ស សង្កាត់ ស្រះចក ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ",
        "coord_source": "https://www.wikidata.org/wiki/Q7895484"
      },
      {
        "name_en": "Campus 2",
        "name_km": "បរិវេណសិក្សាទី២",
        "province": "phnom-penh",
        "is_main": false,
        "lat": 11.544,
        "lng": 104.9065,
        "address_en": "No. 301, Blvd 271, Sangkat Tumnob Tuek, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/453430433"
      }
    ]
  },
  {
    "slug": "university-of-heng-samrin-thbongkhmum",
    "name_en": "University of Heng Samrin Thbongkhmum",
    "name_km": "សាកលវិទ្យាល័យហេងសំរិនត្បូងឃ្មុំ",
    "abbreviation": "UHST",
    "type": "public",
    "ministry": "moeys",
    "province": "tbong-khmum",
    "website": "https://www.uhst.edu.kh",
    "founded_year": 2016,
    "majors": [
      "business-administration",
      "accounting-finance",
      "agriculture",
      "computer-science",
      "information-technology",
      "english-languages"
    ],
    "source_url": "https://www.uhst.edu.kh/about-us/history",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "tbong-khmum",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "Nikom Leu Village, Sralab Commune, Tbong Khmum District, Tbong Khmum Province, 03311",
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "university-of-management-and-economics",
    "name_en": "University of Management and Economics",
    "name_km": "សាកលវិទ្យាល័យគ្រប់គ្រង និងសេដ្ឋកិច្ច",
    "abbreviation": "UME",
    "type": "private",
    "ministry": null,
    "province": "battambang",
    "website": "https://www.ume.edu.kh",
    "founded_year": 1998,
    "majors": [
      "business-administration",
      "accounting-finance",
      "tourism-hospitality",
      "law",
      "agriculture",
      "english-languages"
    ],
    "source_url": "https://ume.edu.kh/UME%20History.php",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "battambang",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "#74, Prek Preah Sdach, Battambang City, Battambang Province",
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Pursat campus",
        "name_km": "សាខាពោធិ៍សាត់",
        "province": "pursat",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Koh Kong campus",
        "name_km": "សាខាកោះកុង",
        "province": "koh-kong",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Kratie campus",
        "name_km": "សាខាក្រចេះ",
        "province": "kratie",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Banteay Meanchey campus",
        "name_km": "សាខាបន្ទាយមានជ័យ",
        "province": "banteay-meanchey",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Kampong Cham campus",
        "name_km": "សាខាកំពង់ចាម",
        "province": "kampong-cham",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Preah Sihanouk campus",
        "name_km": "សាខាព្រះសីហនុ",
        "province": "preah-sihanouk",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      }
    ]
  },
  {
    "slug": "university-of-puthisastra",
    "name_en": "University of Puthisastra",
    "name_km": "សាកលវិទ្យាល័យពុទ្ធិសាស្ត្រ",
    "abbreviation": "UP",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.puthisastra.edu.kh",
    "founded_year": 2007,
    "majors": [
      "medicine",
      "computer-science",
      "information-technology",
      "english-languages"
    ],
    "source_url": "https://www.puthisastra.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": 11.5625558,
        "lng": 104.9205662,
        "address_en": "#55, Street 180-184, Sangkat Boeung Raing, Khan Daun Penh, Phnom Penh",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/252393301"
      }
    ]
  },
  {
    "slug": "university-of-south-east-asia",
    "name_en": "University of South-East Asia",
    "name_km": "",
    "abbreviation": "USEA",
    "type": "private",
    "ministry": null,
    "province": "siem-reap",
    "website": "https://www.usea.edu.kh",
    "founded_year": 2006,
    "majors": [
      "information-technology",
      "engineering",
      "architecture",
      "business-administration",
      "accounting-finance",
      "law",
      "tourism-hospitality",
      "education",
      "english-languages"
    ],
    "source_url": "https://www.usea.edu.kh",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "siem-reap",
        "is_main": true,
        "lat": 13.350606,
        "lng": 103.864119,
        "address_en": "Wat Bo Village, Sangkat Salakamroeuk, Siem Reap",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/node/2542459024"
      }
    ]
  },
  {
    "slug": "vanda-university",
    "name_en": "VANDA University",
    "name_km": "",
    "abbreviation": "VANDA",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://www.vanda.edu.kh",
    "founded_year": null,
    "majors": [
      "accounting-finance",
      "business-administration",
      "law",
      "english-languages",
      "information-technology",
      "computer-science",
      "architecture",
      "engineering"
    ],
    "source_url": "https://www.vanda.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Siem Reap campus",
        "name_km": "សាខាសៀមរាប",
        "province": "siem-reap",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": "7Makara, Watbo Village, Sala Kamreuk Commune, Siem Reap",
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Battambang campus",
        "name_km": "សាខាបាត់ដំបង",
        "province": "battambang",
        "is_main": false,
        "lat": 13.1048427,
        "lng": 103.2111688,
        "address_en": "N271, St. 614, Romchek, Rattanak, Battambang",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/node/5458664922"
      }
    ]
  },
  {
    "slug": "western-university",
    "name_en": "Western University",
    "name_km": "សាកលវិទ្យាល័យវេស្ទើន",
    "abbreviation": "WU",
    "type": "private",
    "ministry": null,
    "province": "phnom-penh",
    "website": "https://westernuniversity.edu.kh",
    "founded_year": 2003,
    "majors": [
      "computer-science",
      "information-technology",
      "engineering",
      "business-administration",
      "accounting-finance",
      "law",
      "education",
      "architecture",
      "tourism-hospitality",
      "english-languages"
    ],
    "source_url": "https://westernuniversity.edu.kh/",
    "featured": false,
    "campuses": [
      {
        "name_en": "Main campus",
        "name_km": "បរិវេណសិក្សាចម្បង",
        "province": "phnom-penh",
        "is_main": true,
        "lat": null,
        "lng": null,
        "address_en": "No 145, St.608 Corner St.313, Sangkat Boeng Kork II, Khan Toul Kork, Phnom Penh, Cambodia",
        "address_km": "លេខ ១៤៥ ផ្លូវ ៦០៨ កែងផ្លូវ ៣១៣ សង្កាត់បឹងកក់ ២ ខណ្ឌទួលគោក រាជធានីភ្នំពេញ",
        "coord_source": null
      },
      {
        "name_en": "Steung Mean Chey branch",
        "name_km": "សាខាស្ទឹងមានជ័យ",
        "province": "phnom-penh",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Ta Khmau branch",
        "name_km": "សាខាតាខ្មៅ",
        "province": "kandal",
        "is_main": false,
        "lat": null,
        "lng": null,
        "address_en": null,
        "address_km": null,
        "coord_source": null
      },
      {
        "name_en": "Kampong Cham branch",
        "name_km": "សាខាកំពង់ចាម",
        "province": "kampong-cham",
        "is_main": false,
        "lat": 11.9971161,
        "lng": 105.447922,
        "address_en": "#171-173 Preah Ang Eng St, Kampong Cham",
        "address_km": null,
        "coord_source": "https://www.openstreetmap.org/way/1567211781"
      }
    ]
  }
];

const trust = (source: string | null) => ({
  source_url: source,
  verification_status: "unverified" as const,
  last_verified_at: null,
  academic_year: null,
  verified_by: null,
});

export const universities: University[] = seeds.map((u) => ({
  id: seedId(`university:${u.slug}`),
  slug: u.slug,
  name_en: u.name_en,
  name_km: u.name_km,
  abbreviation: u.abbreviation,
  type: u.type,
  supervising_ministry: u.ministry,
  province_id: provinceId(u.province),
  founded_year: u.founded_year,
  website: u.website,
  email: null,
  phone: null,
  address_en: u.campuses[0]?.address_en ?? null,
  address_km: u.campuses[0]?.address_km ?? null,
  intro_en: null,
  intro_km: null,
  history_en: null,
  history_km: null,
  logo_url: logoPath(u.slug),
  cover_url: null,
  gallery_urls: [],
  is_featured: u.featured,
  ...trust(u.source_url),
}));

export const campuses: Campus[] = seeds.flatMap((u) =>
  u.campuses.map((c, i) => ({
    id: seedId(`campus:${u.slug}:${i === 0 ? "main" : c.province + ":" + c.name_en}`),
    university_id: seedId(`university:${u.slug}`),
    name_en: c.name_en,
    name_km: c.name_km,
    is_main: c.is_main,
    province_id: provinceId(c.province),
    lat: c.lat,
    lng: c.lng,
    coordinate_accuracy: "approximate" as const,
    address_en: c.address_en,
    address_km: c.address_km,
    ...trust(c.coord_source ?? u.source_url),
  })),
);

export const programs: Program[] = seeds.flatMap((u) =>
  u.majors.map((m) => ({
    id: seedId(`program:${u.slug}:${m}`),
    university_id: seedId(`university:${u.slug}`),
    major_id: majorId(m),
    faculty_id: null,
    department_id: null,
    name_en: null,
    name_km: null,
    degree_level: "bachelor" as const,
    duration_years: null,
    description_en: null,
    description_km: null,
    ...trust(u.source_url),
  })),
);
