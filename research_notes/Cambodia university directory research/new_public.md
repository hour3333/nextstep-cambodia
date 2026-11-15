# Additional public (state) higher-education institutions in Cambodia offering bachelor's degrees (not already in directory)

Research date: 2026-11-13. Scope: public HEIs not in the existing directory list (RUPP, ITC, RULE, UHS, RUFA, RUA, NUM, NPIC, UBB, SRU, Meanchey Univ., Chea Sim Univ. of Kamchaymear).

Method note: Facts were taken from official institution websites, which I fetched and read directly on 2026-11-13, wherever those sites loaded. The main secondary source is the Open Development Cambodia (ODC) GIS dataset "Public universities of Cambodia". It is CC-BY-SA, with MoEYS listed as the responsible party. Its non-spatial data comes from a MoEYS orientation guide (reference "MOEYS_KH__15.08.2017.pdf") and its spatial data was "extracted from Google Maps". The reference date is 2018-02-22 and it was last modified 2023-11-02 ([ODC dataset page](https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia); [GeoJSON WFS](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson)). The ODC points are stored in UTM zone 48N (EPSG:32648). I converted them to WGS84 lat/lng myself with a standard UTM inverse formula. As a check, RUPP converts to 11.56859, 104.89099, which matches its known location. **Caveat:** ODC is not an official map page, OSM or Wikidata. Its points come from Google Maps and are dated 2018. Treat them as "citable but secondary" and spot-check them before publishing. I did not use ODC coordinates where the institution has since moved (CADT).

---

## Q1. Which public institutions qualify, and what are their core facts (names, ministry, address, website, founding)?

### Takeaway
I found 11 additional public institutions that are confirmed or strongly indicated to award bachelor's degrees. They are spread across 5 provinces: Phnom Penh, Tbong Khmum, Kampong Cham, Battambang and Siem Reap. They fall under four ministries: MoEYS, the Ministry of Agriculture, Forestry and Fisheries (MAFF), the Ministry of Labour and Vocational Training (MLVT) and the Ministry of Post and Telecommunications (MPTC). One more institution, NIE, is public but appears to offer no direct-entry bachelor's (see Q3). Several further public institutions in other provinces (Kratie, Kampong Speu, Kampong Thom) appear in the MoEYS-derived list but could not be verified (see Gaps).

### Cited Findings

**1. Prek Leap National Institute of Agriculture (NIA / PNIA; Khmer abbreviation ក.ព.ល) — Phnom Penh**
- Khmer name: វិទ្យាស្ថានជាតិកសិកម្មព្រែកលៀប. Location: Sangkat Prek Leap, Khan Chroy Changva, Phnom Penh, on more than 8 ha. The campus is bounded by the Mekong to the east and National Road 6 to the west, about 7 km from the Chroy Changva bridge — [NIA About](https://nia.edu.kh/about-us.html)
- History: founded in 1948 as a corn research station and began agricultural training in 1951. It closed in 1975 and reopened in 1984. It was renamed the Prek Leap National School of Agriculture in 2002. Sub-decree No. 147 ANKr.BK of 25 Sept 2019 made it the "Prek Leap National Institute of Agriculture" as a **public administrative establishment** (គ្រឹះស្ថានសាធារណៈរដ្ឋបាល) — [NIA About](https://nia.edu.kh/about-us.html)
- Supervising ministry: MAFF. The NIA site reports MAFF organizing graduation ceremonies for "3 HEIs" (RUA, NIA and KNIA) and joint activities "under the leadership of MAFF" — [NIA home](https://nia.edu.kh/). The companion sub-decree No. 146 of the same date gives the sister institute KNIA MAFF technical guardianship and MEF financial guardianship — [ODC law record](https://data.opendevelopmentcambodia.net/laws_record/sub-decree-no-146-on-the-establishment-of-the-kampong-cham-national-institute-of-agriculture-is-an-)
- The website https://nia.edu.kh/ loads (HTTP 200, checked 2026-11-13). The old domain pnsa.edu.kh listed in the ODC dataset no longer resolves.
- Bachelor majors: 6 faculties and 13 majors — [NIA Academic](https://nia.edu.kh/academic.html):
  - Veterinary Medicine; Animal Production & Health
  - Cadastre & Land Administration; Civil Engineering & Rural Infrastructure; IT & Digital Agriculture
  - Agronomy & Soil Science; Horticulture & Biotechnology
  - Fisheries Science & Aquaculture; Forestry Science & Environment
  - Food Processing; Nutrition & Health
  - Agricultural Economics & Agribusiness; Agricultural Policy Economics & Rural Development
  - The institute also has a "Foundation Year" department and a Technical Training & Foreign Languages school.
- Enrolment counters on the site: Bachelor 4,927, Master 3,343, Associate 1,031 — [NIA Academic](https://nia.edu.kh/academic.html)
- Founded year: 1948 (origin). Institute status dates from 2019.

**2. Kampong Cham National Institute of Agriculture (KNIA) — Kampong Cham**
- Khmer name: វិទ្យាស្ថានជាតិកសិកម្មកំពង់ចាម. Address: ភូមិទី៦ សង្កាត់វាលវង់ ខេត្តកំពង់ចាម (Village 6, Sangkat Veal Vong, Kampong Cham). Tel +855 10 447 026, info@knia.edu.kh — [KNIA home](https://knia.edu.kh/)
- Origin: KNIA traces its roots to the University of Kampong Cham, founded by King Norodom Sihanouk in **1962** — [KNIA home](https://knia.edu.kh/)
- Established as a public administrative institute by **Sub-decree No. 146 of 25 Sept 2019**. MAFF holds technical guardianship and MEF financial guardianship — [ODC law record](https://data.opendevelopmentcambodia.net/laws_record/sub-decree-no-146-on-the-establishment-of-the-kampong-cham-national-institute-of-agriculture-is-an-)
- Faculties and departments listed on the official site: Agricultural Science; Animal Science & Veterinary Medicine; Fisheries Science; Agricultural Economics & Rural Development; Agricultural Engineering. The site menu has both "Associate" and "Bachelor" program sections — [KNIA home](https://knia.edu.kh/)
- Website https://knia.edu.kh/ loads (HTTP 200). It carries a 15/11/2025 news item about registration.

**3. National Technical Training Institute (NTTI) — Phnom Penh**
- Khmer name: វិទ្យាស្ថានជាតិបណ្តុះបណ្តាលបច្ចេកទេស — [NTTI home](https://www.ntti.edu.kh/)
- Public and under MLVT: "providing Technical Vocational Education and Training under the umbrella of the Ministry of Labor and Vocational Training" — [NTTI About](https://www.ntti.edu.kh/home/about)
- Address: Russian Blvd, Sangkat Teuk Thla, Khan Sen Sok, Phnom Penh, on a 10 ha campus about 6 km from Wat Phnom. Tel 023 883 039 — [NTTI About](https://www.ntti.edu.kh/home/about); [How to Apply](https://www.ntti.edu.kh/home/school_apply)
- Founding: the director's message says it was "first established in 1963 as a technical training centre for electrical technicians" — [NTTI home](https://www.ntti.edu.kh/). **Conflict:** the ODC/MoEYS dataset and Wikipedia give 1999, which is probably when it became NTTI.
- Bachelor majors: Civil Engineering, Information Technology, Electronic Engineering, Architecture, Electrical Engineering — [NTTI home](https://www.ntti.edu.kh/)

**4. National Institute of Business (NIB) — Phnom Penh**
- Khmer name: វិទ្យាស្ថានជាតិពាណិជ្ជសាស្រ្ដ — [NIB home](https://www.nib.edu.kh/)
- History: founded in **1979** under the Ministry of Commerce as the "Central Commercial Technical School". It was transferred to MoEYS in 1994. Sub-decree 108 ANKr.BK of 24 Oct 2001 upgraded it to an HEI named "National Institute of Business". Sub-decree 37 ANKr.BK of 16 Aug 2004 **transferred it to MLVT** — [NIB History](https://www.nib.edu.kh/history.php)
- Accredited by the ACC and certified to ISO 9001 — [NIB History](https://www.nib.edu.kh/history.php)
- Address: the official site says only "Phnom Penh". The ODC/MoEYS dataset lists Sangkat Steung Mean Chey, Khan Mean Chey — [ODC GeoJSON](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson)
- Bachelor majors: Business Accounting, Digital Marketing, Business Management, Digital Commerce Management, Banking & Microfinance, Business IT, Computer Programming Engineering, Business English — [NIB home](https://www.nib.edu.kh/)

**5. Cambodia Academy of Digital Technology (CADT) — Phnom Penh**
- Khmer name: បណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា — [CADT Admission](https://cadt.edu.kh/academic/admission/)
- Address: Bridge 2, National Road 6A, Sangkat Prek Leap, Khan Chroy Changva, Phnom Penh — [CADT About](https://cadt.edu.kh/about/)
- Describes itself as "the flagship public education and research institution" — [CADT About](https://cadt.edu.kh/about/)
- Royal Decree No. 0121/003 establishes CADT as a public administrative institution under the **Ministry of Post and Telecommunications**, with MEF as financial guardian — [ODC law record](https://data.opendevelopmentcambodia.net/laws_record/royal-decree-no-0121-003-on-the-establishment-of-the-cambodia-academy-of-digital-technology-as-a-pu/resource/783a4265-99d1-4952-a172-e4b3c9f63f9d)
- It was transformed from NIPTICT (founded 2014) in early 2021 — [CADT 10-year page](https://cadt.edu.kh/?p=6587)
- Bachelor programs: Telecoms & Networking (specializations: Telecom & Networking Engineering incl. Satellite; Cybersecurity); Computer Science (Software Engineering; Data Science); Digital Business (e-Commerce) — [CADT Admission](https://cadt.edu.kh/academic/admission/)

**6. University of Heng Samrin Thbongkhmum (UHST) — Tbong Khmum**
- Khmer name: សាកលវិទ្យាល័យហេងសំរិនត្បូងឃ្មុំ. On the official site it appears only in a news hashtag — [UHST home](https://www.uhst.edu.kh/)
- Established by **Sub-decree No. 24 of 5 Feb 2016** and inaugurated on 11 Feb 2016. It is "a national public university under the supervision of the Ministry of Education, Youth and Sport" and offers 17 disciplines through 3 faculties and 3 institutes — [UHST History](https://www.uhst.edu.kh/about-us/history). The ODC dataset gives 2014 (conflict; the official site wins).
- Address: Nikom Leu Village, Sralab Commune, Tbong Khmum District, Tbong Khmum Province, 03311 — [UHST home](https://www.uhst.edu.kh/)
- Bachelor majors offered in 2026–27: Khmer Literature, History, Philosophy, Public Administration, Agronomy, Agricultural Economics, Management, Accounting & Finance, Banking & Finance, English, Computer Science, Computer Programming, Business IT — [UHST Admission](https://www.uhst.edu.kh/study/admission)
- Faculty pages also list:
  - Civil Law — [Faculty 5](https://www.uhst.edu.kh/faculty/5)
  - Korean and Chinese — [Faculty 3](https://www.uhst.edu.kh/faculty/3)
  - Animal Science and Forestry — [Faculty 10](https://www.uhst.edu.kh/faculty/10)
  - Engineering majors (Foodstuff Chemical, Agricultural, Mechanics & Industrial, Civil Construction) — [Faculty 11](https://www.uhst.edu.kh/faculty/11)
  - Entrepreneurship and Agricultural Entrepreneurship — [Faculty 1](https://www.uhst.edu.kh/faculty/1)
  - None of these appear on the 2026–27 bachelor intake list.

**7. National Institute of Physical Education and Sport (NIPES; Khmer abbreviation វជអក) — Phnom Penh**
- Khmer name: វិទ្យាស្ថានជាតិអប់រំកាយនិងកីឡា. Founded in **1988** ("បង្កើតឡើងនៅឆ្នាំ:១៩៨៨"). Under MoEYS. Trains PE and sport staff at higher-education and postgraduate levels — [NIPES home](https://nipes.edu.kh/)
- Address: ផ្លូវ ៥៩៨ ភូមិលូ សង្កាត់ស្វាយប៉ាក ខណ្ឌឬស្សីកែវ រាជធានីភ្នំពេញ (St. 598, Phum Lu, Sangkat Svay Pak, Khan Russey Keo, Phnom Penh) — [NIPES home](https://nipes.edu.kh/)
- Program: Bachelor of Education, specialization in Physical Education & Sport (កម្មវិធីបរិញ្ញាបត្រអប់រំ ឯកទេសអប់រំកាយនិងកីឡា). It runs 4 years and 130 credits, for lower- and upper-secondary PE teaching — [NIPES Admission](https://nipes.edu.kh/admission/); [NIPES Study Program](https://nipes.edu.kh/academic/study-program/)

**8. Phnom Penh Teacher Education College (PTEC) — Phnom Penh**
- Khmer name: វិទ្យាស្ថានគរុកោសល្យរាជធានីភ្នំពេញ — [PTEC home](https://www.ptec.edu.kh/)
- Established by **Sub-decree No. 73 of 22 May 2017**, merging the Phnom Penh Regional TTC and the Municipal TTC. First academic year 2018–19. Supported by JICA's E-TEC project with MoEYS — [PTEC Background](https://www.ptec.edu.kh/ptec-background/)
- Address: St. 271, Group 19, Phum 11, Sangkat Teuk Laork 3, Khan Toul Kork, Phnom Penh — [PTEC home](https://www.ptec.edu.kh/)
- Programs: bachelor-level Primary Teacher Education (12+4, 125 credits) and Lower Secondary Teacher Education (12+4, 120 credits), plus BA+1 programs — [PTEC home](https://www.ptec.edu.kh/)

**9. Battambang Teacher Education College (BTEC) — Battambang**
- Khmer name: វិទ្យាស្ថានគរុកោសល្យបាត់ដំបង. Used in the site's Khmer announcements but not labelled as the official name — [BTEC home](https://btec.edu.kh/)
- History:
  - Began in 1979 as the Provincial Teacher Training Center.
  - Established as BTEC by **Sub-decree No. 72 of 22 May 2017**, merging the Regional and Provincial TTCs.
  - **Promoted to HEI (general-department) status by Sub-decree No. 203 of 19 Oct 2021.**
  - Campus 2 is in O'Khchay Village, Prek Preah Sdach Commune.
  - Source: [BTEC History](https://btec.edu.kh/btec-history)
- Address: Romchek 4 Village, Sangkat Ratanak, Battambang City — [BTEC home](https://btec.edu.kh/)
- Programs: Bachelor of Education (B.Ed.) 12+4 in Primary Education and in Lower Secondary Education; Bachelor+1 — [BTEC home](https://btec.edu.kh/)
- MoEYS link: the Minister of Education inaugurated a hall at BTEC on 18 Mar 2024, and the college follows MoEYS strategy — [BTEC home](https://btec.edu.kh/)

**10. National Polytechnic Institute of Angkor (NPIA) — Siem Reap**
- Khmer name: វិទ្យាស្ថានជាតិពហុបច្ចេកទេសអង្គរ (the site spells it "វិទ្យស្ថាន…", a typo) — [NPIA home](https://npia.edu.kh/)
- History and status: established in 1992 as CEFP (Centres-Écoles de Formation Professionnelle). Transferred to MLVT in 2005. Upgraded and renamed NPIA in 2017. "A public vocational training centre under the Ministry of Labour and Vocational Training" — [NPIA About](https://npia.edu.kh/about_us-en); [NPIA home](https://npia.edu.kh/)
- Address: Samdech Vibol Panha Sok An (road), 170509 Siem Reap. Tel +855 87 527 876 — [NPIA home](https://npia.edu.kh/)
- Its admissions page covers "Higher Diploma & Bachelor's" with a placement test — [NPIA Admission](https://npia.edu.kh/Admission-en). The programs page (/programs-en) returned 404, so bachelor majors are NOT FOUND.

**11. Preah Kossomak Polytechnic Institute (PPI) — Phnom Penh** (thinly sourced)
- The ODC/MoEYS dataset lists it as public, founded 1965, at Teuk Thla, Sen Sok, with "Department of Technology; Department of Business" and website ppiedu.com — [ODC GeoJSON](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson)
- **Website ppiedu.com did not respond on 2026-11-13.**
- A search snippet attributed to the UNESCO-UNEVOC network profile mentions bachelor's degrees in Civil Construction, Electronics, Electricity, Accounting, Marketing and Management. I did not open that page, so treat this as unverified — [UNEVOC profile](https://connect.unevoc.unesco.org/home/Explore+the+UNEVOC+Network/lang=en/centre=492)
- Supervising ministry is NOT VERIFIED from an official source. It is probably MLVT, as it is a TVET polytechnic.

### Inferences
- The MoEYS-derived ODC list (29 records, 2017/18) is the best available "official-ish" roster. It shows that public HEIs sit under several ministries (MoEYS, MLVT, MAFF, MPTC, defence, health), which matches the brief's expectation.
- Teacher Education Colleges (PTEC, BTEC) are a distinct public bachelor-granting category under MoEYS ("12+4" = 12 years of school + a 4-year B.Ed.). Other provincial Teacher Training Centres were not checked.

### Gaps
- PPI: no live official website; ministry and program list unverified.
- NPIA: bachelor majors not found (programs page 404).
- NIB: street address not on the official site (ODC sangkat/khan only).
- KNIA: the bachelor program detail page was not opened; the faculty list comes from the site menu.
- Official Khmer address strings: available only for NIPES, KNIA and NIA (partial). English-only for NTTI, PTEC, BTEC, CADT and UHST.
- I could not find a current (2024–2026) MoEYS PDF list of HEIs. The ODC dataset is from 2017/18.

---

## Q2. Bachelor fields mapped to directory categories

### Takeaway
Agriculture, IT/CS, engineering, business/accounting and education dominate. No new public institution found here offers medicine or law as a dedicated bachelor, apart from UHST's "Civil Law" on a faculty page.

### Cited Findings (mapping is mine; source programs cited above)
- NIA: agriculture, engineering (civil/rural infrastructure), information-technology (IT & digital agriculture). Other: veterinary medicine, land administration, food science/nutrition, forestry, fisheries, agricultural economics — [NIA Academic](https://nia.edu.kh/academic.html)
- KNIA: agriculture, engineering (agricultural engineering). Other: veterinary medicine/animal science, fisheries, agricultural economics/rural development — [KNIA](https://knia.edu.kh/)
- NTTI: engineering, information-technology, architecture — [NTTI](https://www.ntti.edu.kh/)
- NIB: business-administration, accounting-finance, information-technology, computer-science (programming/software engineering), english-languages (Business English). Other: digital marketing, banking & microfinance, digital commerce — [NIB](https://www.nib.edu.kh/)
- CADT: computer-science, information-technology (telecoms & networking, cybersecurity), engineering (telecom engineering), business-administration (digital business/e-commerce) — [CADT Admission](https://cadt.edu.kh/academic/admission/)
- UHST: business-administration, accounting-finance, agriculture, computer-science, information-technology (Business IT), english-languages. Other: Khmer literature, history, philosophy, public administration — [UHST Admission](https://www.uhst.edu.kh/study/admission). Faculty pages add engineering, law (civil law), Korean and Chinese.
- NIPES: education. Other: physical education & sport — [NIPES](https://nipes.edu.kh/admission/)
- PTEC and BTEC: education. Other: primary and lower-secondary teacher education — [PTEC](https://www.ptec.edu.kh/); [BTEC](https://btec.edu.kh/)
- NPIA: NOT FOUND.
- PPI: unverified (engineering, accounting-finance, business-administration per a UNEVOC search snippet; page not opened).

### Inferences
- For the directory's "english-languages" category, only NIB (Business English) and UHST (English, Korean, Chinese) qualify among the new entries.

### Gaps
- Program lists change yearly. UHST's faculty pages and admission page differ, and I used the 2026–27 admission page as the authority.

---

## Q3. Direct admission after Bac II at bachelor level

### Takeaway
Direct Bac II entry is explicitly stated for NTTI, NIB and CADT. It is strongly implied for UHST (fees banded by Bac II grade) and for the 12+4 teacher colleges. For NIA, KNIA, NIPES and NPIA it is unclear. NIE does **not** appear to offer a direct-entry bachelor's.

### Cited Findings
- NTTI: "Engineering Degree or Bachelor Degree: Candidates can apply … [if] they hold high diploma … or associate degree or Bac II certificate" — [NTTI How to Apply](https://www.ntti.edu.kh/home/school_apply) → **yes**
- NIB: a technical bachelor's requires an upper-secondary diploma (Bac II) or equivalent. A 2026 notice invites recent Grade 12 exam takers to register, with classes starting 28 Sept 2026 — [NIB home](https://www.nib.edu.kh/) → **yes**
- CADT: candidates must hold the upper-secondary certificate (any grade, science or social-science track) from 2021–2026 and pass a computer-based test in math, logic and English — [CADT Admission](https://cadt.edu.kh/academic/admission/) → **yes**
- UHST: the 2026–27 bachelor fee table is banded by Bac II grade, with grade A free and grades B–F paying — [UHST Admission](https://www.uhst.edu.kh/study/admission) → **yes (inferred from grade-banded intake; no explicit sentence)**
- PTEC/BTEC: programs are "12+4" (four years after grade 12) — [PTEC](https://www.ptec.edu.kh/ptec-background/); [BTEC](https://btec.edu.kh/) → **yes (inferred). Entry is by MoEYS teacher-trainee recruitment, not open enrolment. I found no recruitment notice.**
- NIA: there is a "Foundation Year" department and first-year scholarship forms — [NIA Academic](https://nia.edu.kh/academic.html) → **unclear (likely yes)**
- KNIA, NIPES (recruitment exam notice exists, criteria not visible — [NIPES Admission](https://nipes.edu.kh/admission/)), NPIA (placement test for "Higher Diploma & Bachelor's" — [NPIA Admission](https://npia.edu.kh/Admission-en)) → **unclear**
- **NIE (National Institute of Education, វិទ្យាស្ថានជាតិអប់រំ, No. 123 Preah Norodom Blvd, Sangkat Chaktomuk, Daun Penh, Phnom Penh):** the study courses listed are PRESET BA+1, BA+2, French (12+2), MA and PhD. There is no 12+4 bachelor intake — [NIE home](https://nie.edu.kh/en/); [NIE PRESET](https://nie.edu.kh/en/preset-program/) → **no direct-entry bachelor found; recommend excluding from a bachelor directory or listing it as postgraduate/teacher-training.** Founding year for NIE is NOT FOUND on the official site. Wikipedia gives 1991 and some mirrors give 1914 (conflict).

### Inferences
- Agricultural institutes under MAFF typically recruit Bac II holders into a foundation year, but I found no explicit statement.

### Gaps
- Explicit Bac II rules for NIA, KNIA, NIPES, NPIA, PTEC and BTEC were not found on the official pages I fetched.

---

## Q4. Excluded, duplicate, unverified and merged institutions

### Takeaway
Several candidates are duplicates, non-bachelor, private or not verifiable online. They are listed here so the directory team does not re-check them.

### Cited Findings
- **Duplicates of existing entries:**
  - "National University of Battambang" (nubb.edu.kh, per Wikipedia) is the existing University of Battambang. The ODC/MoEYS list has "University of Battambang, ubb.edu.kh" — [Wikipedia list](https://en.wikipedia.org/wiki/List_of_universities_in_Cambodia); [ODC](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson)
  - "National University of Cheasim Kamchaymear" is the existing Chea Sim University of Kamchaymear, formerly Maharishi Vedic University — [ODC](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson)
  - "Mean Chey University" (mcu.edu.kh) in ODC is the existing Meanchey University.
- **Institute of Foreign Languages (IFL):** a unit of RUPP. ODC lists RUPP faculties as "…Faculty of Education, Institute of Foreign Languages" — [ODC](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson). Do not list it separately.
- **Royal Academy of Cambodia:** rac.gov.kh loads, but its homepage has no bachelor/master mentions ("បរិញ្ញាបត្រ" appears 0 times) — [RAC](https://rac.gov.kh/). Exclude: no bachelor intake found.
- **Royal School of Administration (ERA):** era.gov.kh returned HTTP 502 on 2026-11-13. It is a civil-service training school, with no bachelor intake evidence found. Exclude.
- **Private (not public), excluded:**
  - Saint Paul Institute (Takeo): "the only Catholic Higher Education Institution in Cambodia, founded in 2009" — [SPI](https://spi.edu.kh/)
  - Kirirom Institute of Technology (Kampong Speu): private, not the government "Kampong Speu Institute of Technology" — [Wikipedia](https://www.wikipedia.org/wiki/Kirirom_Institute_of_Technology)
- **Public per the MoEYS-derived ODC list but NOT verifiable online (candidates for later work; not included in the JSON):**
  - **University of Kratie** (Kratie). Founded 2017 per ODC, at Srae Sdau, Ou Ruessei, Kratie. Faculties include Agriculture, Animal Science & Vet. Med., Agro-Industry, Engineering, Business Administration, plus an Institute of Foreign Languages. Its website ukc.edu.kh did not resolve. It was inaugurated by PM Hun Sen in 2018 — [ODC](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson); [pressocm.gov.kh](https://pressocm.gov.kh/en/archives/29328). **This is the strongest next candidate, as it adds a new province.**
  - **Kampong Speu Institute of Technology** (Ou Angkum, Amleang, Thpong, Kampong Speu; departments Agronomy, Animal Science, Business Computer). ksit.edu.kh returned HTTP 406 — [ODC](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson); [Cambodia Daily on construction](https://english.cambodiadaily.com/news/govt-building-tech-institute-in-kompong-speu-84429/)
  - **Kampong Chheuteal Institute of Technology** (Sambour, Prasat Sambour, Kampong Thom). No website — [ODC](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson)
  - **Health Science Institute of the RCAF** (defence; Por Sen Chey, Phnom Penh; founded 2009 per ODC). insti-sante.edu.kh did not respond.
  - **Industrial Technical Institute** (Sen Sok; iti.edu.kh down). **Institute of Electrical Science** (Dangkao; ies.edu.kh returned 406). **Cambodia Maritime Institute** (cmi.edu.kh down). All per [ODC](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson).
  - **Preah Sihanouk Raja Buddhist University** (sbu.edu.kh loads; founded 1954 per ODC) and **University of Economics and Finance** (uef.edu.kh loads). ODC lists both as public, but I did not verify public status or bachelor intake on their official sites. UEF's public status in particular should be double-checked.
- **Renamed/merged (not closed):**
  - NIPTICT became CADT in 2021 — [CADT](https://cadt.edu.kh/?p=6587)
  - CEFP became NPIA in 2017 — [NPIA About](https://npia.edu.kh/about_us-en)
  - The Phnom Penh RTTC and Municipal TTC merged into PTEC in 2017 — [PTEC Background](https://www.ptec.edu.kh/ptec-background/)
  - The Battambang Regional and Provincial TTCs merged into BTEC in 2017 — [BTEC History](https://btec.edu.kh/btec-history)
  - The Prek Leap National School of Agriculture became NIA in 2019 — [NIA About](https://nia.edu.kh/about-us.html)

### Inferences
- Regional MLVT polytechnics (Battambang, Takeo, Kampong Cham, Preah Sihanouk) mostly award C1–C3 or Higher Diplomas. Apart from NPIA, I found none with a working official site advertising a bachelor's.

### Gaps
- No regional polytechnic besides NPIA could be confirmed online. bpi.edu.kh, rppi.edu.kh and tsi.edu.kh did not resolve.
- I did not check Ministry of Health schools (e.g., Technical School for Medical Care, Regional Training Centres) beyond tsmc.edu.kh, which did not resolve.
- I did not check the Police Academy (Interior) or other defence academies.

---

## Q5. Coordinates

### Takeaway
I found no official map pages, OSM element URLs or Wikidata coordinates during this pass. The only citable coordinates are the ODC/MoEYS 2018 GIS points, which come from Google Maps. I converted them from UTM 48N. They are given for 6 institutions, and the rest are "not sourced".

### Cited Findings (WGS84, converted from the ODC GeoJSON UTM 48N x/y — [ODC GeoJSON](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson))

| Institution | ODC map_id | UTM x, y | lat, lng |
|---|---|---|---|
| NIA (listed as "Prek Leap National College of Agriculture") | 4 | 491183, 1286886 | 11.64125, 104.91911 |
| KNIA (listed as "Kampong Cham National School of Agriculture") | 23 | 549353, 1326018 | 11.99479, 105.45335 |
| NTTI | 27 | 486557, 1278723 | 11.56742, 104.87670 |
| NIB | 25 | 487718, 1275410 | 11.53746, 104.88736 |
| UHST | 16 | 587115, 1315297 | 11.89707, 105.79993 |
| PPI | 28 | 486751, 1278551 | 11.56586, 104.87848 |

- CADT: the ODC point (map_id 13, NIPTICT) is at the old 7 Makara site and does not match CADT's current Prek Leap address, so it is "not sourced".

### Gaps
- NIPES, PTEC, BTEC and NPIA: not sourced. The PTEC site has a "View on Google Maps" link, but I did not extract coordinates from it.

---

## JSON

```json
[
  {
    "name_en": "Prek Leap National Institute of Agriculture",
    "name_km": "វិទ្យាស្ថានជាតិកសិកម្មព្រែកលៀប",
    "abbreviation": "NIA (also PNIA; Khmer ក.ព.ល)",
    "type": "public",
    "supervising_ministry": "Ministry of Agriculture, Forestry and Fisheries (inferred from NIA site and companion Sub-decree 146; Sub-decree 147 text not opened)",
    "province": "Phnom Penh",
    "website": "https://nia.edu.kh/",
    "address_en": "National Road No. 6, Sangkat Prek Leap, Khan Chroy Changva, Phnom Penh (no street number published)",
    "address_km": "សង្កាត់ព្រែកលៀប ខ័ណ្ឌជ្រោយចង្វា រាជធានីភ្នំពេញ (តាមបណ្តោយផ្លូវជាតិលេខ៦)",
    "lat": 11.64125,
    "lng": 104.91911,
    "coord_source": "Open Development Cambodia 'Public universities of Cambodia' GeoJSON (map_id 4, UTM48N 491183,1286886, Google-Maps-derived, 2018) https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson",
    "founded_year": 1948,
    "majors": ["agriculture", "engineering", "information-technology"],
    "other_fields": ["veterinary medicine", "animal production & health", "cadastre & land administration", "horticulture & biotechnology", "fisheries & aquaculture", "forestry & environment", "food processing", "nutrition & health", "agricultural economics & agribusiness", "rural development"],
    "admits_bac_ii": "unclear (Foundation Year department exists; no explicit Bac II statement found)",
    "sources": ["https://nia.edu.kh/about-us.html", "https://nia.edu.kh/academic.html", "https://nia.edu.kh/", "https://data.opendevelopmentcambodia.net/laws_record/sub-decree-no-146-on-the-establishment-of-the-kampong-cham-national-institute-of-agriculture-is-an-"]
  },
  {
    "name_en": "Kampong Cham National Institute of Agriculture",
    "name_km": "វិទ្យាស្ថានជាតិកសិកម្មកំពង់ចាម",
    "abbreviation": "KNIA",
    "type": "public",
    "supervising_ministry": "Ministry of Agriculture, Forestry and Fisheries (technical); Ministry of Economy and Finance (financial)",
    "province": "Kampong Cham",
    "website": "https://knia.edu.kh/",
    "address_en": "Village 6, Sangkat Veal Vong, Kampong Cham City, Kampong Cham Province",
    "address_km": "ភូមិទី៦ សង្កាត់វាលវង់ ខេត្តកំពង់ចាម",
    "lat": 11.99479,
    "lng": 105.45335,
    "coord_source": "Open Development Cambodia GeoJSON (map_id 23 'Kampong Cham National School of Agriculture', UTM48N 549353,1326018, Google-Maps-derived, 2018) https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson",
    "founded_year": 1962,
    "majors": ["agriculture", "engineering"],
    "other_fields": ["animal science & veterinary medicine", "fisheries science", "agricultural economics & rural development"],
    "admits_bac_ii": "unclear",
    "sources": ["https://knia.edu.kh/", "https://data.opendevelopmentcambodia.net/laws_record/sub-decree-no-146-on-the-establishment-of-the-kampong-cham-national-institute-of-agriculture-is-an-"]
  },
  {
    "name_en": "National Technical Training Institute",
    "name_km": "វិទ្យាស្ថានជាតិបណ្តុះបណ្តាលបច្ចេកទេស",
    "abbreviation": "NTTI",
    "type": "public",
    "supervising_ministry": "Ministry of Labour and Vocational Training",
    "province": "Phnom Penh",
    "website": "https://www.ntti.edu.kh/",
    "address_en": "Russian Federation Blvd, Sangkat Teuk Thla, Khan Sen Sok, Phnom Penh",
    "address_km": "NOT FOUND",
    "lat": 11.56742,
    "lng": 104.87670,
    "coord_source": "Open Development Cambodia GeoJSON (map_id 27, UTM48N 486557,1278723, Google-Maps-derived, 2018) https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson",
    "founded_year": 1963,
    "majors": ["engineering", "information-technology", "architecture"],
    "other_fields": ["civil engineering", "electrical engineering", "electronic engineering", "TVET teacher training"],
    "admits_bac_ii": "yes",
    "sources": ["https://www.ntti.edu.kh/", "https://www.ntti.edu.kh/home/about", "https://www.ntti.edu.kh/home/school_apply"]
  },
  {
    "name_en": "National Institute of Business",
    "name_km": "វិទ្យាស្ថានជាតិពាណិជ្ជសាស្រ្ដ",
    "abbreviation": "NIB",
    "type": "public",
    "supervising_ministry": "Ministry of Labour and Vocational Training (since Sub-decree 37, 16 Aug 2004)",
    "province": "Phnom Penh",
    "website": "https://www.nib.edu.kh/",
    "address_en": "NOT FOUND on official site (ODC/MoEYS: Sangkat Steung Mean Chey, Khan Mean Chey, Phnom Penh)",
    "address_km": "NOT FOUND",
    "lat": 11.53746,
    "lng": 104.88736,
    "coord_source": "Open Development Cambodia GeoJSON (map_id 25, UTM48N 487718,1275410, Google-Maps-derived, 2018) https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson",
    "founded_year": 1979,
    "majors": ["business-administration", "accounting-finance", "information-technology", "computer-science", "english-languages"],
    "other_fields": ["digital marketing", "banking & microfinance", "digital commerce management"],
    "admits_bac_ii": "yes",
    "sources": ["https://www.nib.edu.kh/", "https://www.nib.edu.kh/history.php"]
  },
  {
    "name_en": "Cambodia Academy of Digital Technology",
    "name_km": "បណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា",
    "abbreviation": "CADT",
    "type": "public",
    "supervising_ministry": "Ministry of Post and Telecommunications (technical); Ministry of Economy and Finance (financial)",
    "province": "Phnom Penh",
    "website": "https://cadt.edu.kh/",
    "address_en": "Bridge 2, National Road 6A, Sangkat Prek Leap, Khan Chroy Changva, Phnom Penh",
    "address_km": "NOT FOUND",
    "lat": null,
    "lng": null,
    "coord_source": "not sourced",
    "founded_year": 2014,
    "majors": ["computer-science", "information-technology", "engineering", "business-administration"],
    "other_fields": ["telecommunications & networking", "cybersecurity", "data science", "e-commerce / digital business"],
    "admits_bac_ii": "yes",
    "sources": ["https://cadt.edu.kh/about/", "https://cadt.edu.kh/academic/admission/", "https://cadt.edu.kh/?p=6587", "https://data.opendevelopmentcambodia.net/laws_record/royal-decree-no-0121-003-on-the-establishment-of-the-cambodia-academy-of-digital-technology-as-a-pu/resource/783a4265-99d1-4952-a172-e4b3c9f63f9d"]
  },
  {
    "name_en": "University of Heng Samrin Thbongkhmum",
    "name_km": "សាកលវិទ្យាល័យហេងសំរិនត្បូងឃ្មុំ",
    "abbreviation": "UHST",
    "type": "public",
    "supervising_ministry": "Ministry of Education, Youth and Sport",
    "province": "Tbong Khmum",
    "website": "https://www.uhst.edu.kh/",
    "address_en": "Nikom Leu Village, Sralab Commune, Tbong Khmum District, Tbong Khmum Province, 03311",
    "address_km": "NOT FOUND",
    "lat": 11.89707,
    "lng": 105.79993,
    "coord_source": "Open Development Cambodia GeoJSON (map_id 16, UTM48N 587115,1315297, Google-Maps-derived, 2018) https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson",
    "founded_year": 2016,
    "majors": ["business-administration", "accounting-finance", "agriculture", "computer-science", "information-technology", "english-languages"],
    "other_fields": ["Khmer literature", "history", "philosophy", "public administration", "agricultural economics", "banking & finance"],
    "admits_bac_ii": "yes (inferred: 2026-27 bachelor fees banded by Bac II grade A-F)",
    "sources": ["https://www.uhst.edu.kh/about-us/history", "https://www.uhst.edu.kh/study/admission", "https://www.uhst.edu.kh/"]
  },
  {
    "name_en": "National Institute of Physical Education and Sport",
    "name_km": "វិទ្យាស្ថានជាតិអប់រំកាយនិងកីឡា",
    "abbreviation": "NIPES (Khmer វជអក)",
    "type": "public",
    "supervising_ministry": "Ministry of Education, Youth and Sport",
    "province": "Phnom Penh",
    "website": "https://nipes.edu.kh/",
    "address_en": "Street 598, Phum Lu, Sangkat Svay Pak, Khan Russey Keo, Phnom Penh",
    "address_km": "ផ្លូវ ៥៩៨ ភូមិលូ សង្កាត់ស្វាយប៉ាក ខណ្ឌឬស្សីកែវ រាជធានីភ្នំពេញ",
    "lat": null,
    "lng": null,
    "coord_source": "not sourced",
    "founded_year": 1988,
    "majors": ["education"],
    "other_fields": ["physical education & sport"],
    "admits_bac_ii": "unclear (recruitment exam notice; criteria not visible)",
    "sources": ["https://nipes.edu.kh/", "https://nipes.edu.kh/admission/", "https://nipes.edu.kh/academic/study-program/"]
  },
  {
    "name_en": "Phnom Penh Teacher Education College",
    "name_km": "វិទ្យាស្ថានគរុកោសល្យរាជធានីភ្នំពេញ",
    "abbreviation": "PTEC",
    "type": "public",
    "supervising_ministry": "Ministry of Education, Youth and Sport",
    "province": "Phnom Penh",
    "website": "https://www.ptec.edu.kh/",
    "address_en": "St. 271, Group 19, Phum 11, Sangkat Teuk Laork 3, Khan Toul Kork, Phnom Penh",
    "address_km": "NOT FOUND",
    "lat": null,
    "lng": null,
    "coord_source": "not sourced",
    "founded_year": 2017,
    "majors": ["education"],
    "other_fields": ["primary teacher education (12+4)", "lower secondary teacher education (12+4)"],
    "admits_bac_ii": "yes (inferred from 12+4 formula; entry via MoEYS teacher-trainee recruitment)",
    "sources": ["https://www.ptec.edu.kh/", "https://www.ptec.edu.kh/ptec-background/"]
  },
  {
    "name_en": "Battambang Teacher Education College",
    "name_km": "វិទ្យាស្ថានគរុកោសល្យបាត់ដំបង",
    "abbreviation": "BTEC",
    "type": "public",
    "supervising_ministry": "Ministry of Education, Youth and Sport (inferred; not stated explicitly on site)",
    "province": "Battambang",
    "website": "https://btec.edu.kh/",
    "address_en": "Romchek 4 Village, Sangkat Ratanak, Battambang City, Battambang Province",
    "address_km": "NOT FOUND",
    "lat": null,
    "lng": null,
    "coord_source": "not sourced",
    "founded_year": 2017,
    "majors": ["education"],
    "other_fields": ["primary education B.Ed. (12+4)", "lower secondary education B.Ed. (12+4)"],
    "admits_bac_ii": "yes (inferred from 12+4 formula; entry via MoEYS teacher-trainee recruitment)",
    "sources": ["https://btec.edu.kh/", "https://btec.edu.kh/btec-history"]
  },
  {
    "name_en": "National Polytechnic Institute of Angkor",
    "name_km": "វិទ្យាស្ថានជាតិពហុបច្ចេកទេសអង្គរ",
    "abbreviation": "NPIA",
    "type": "public",
    "supervising_ministry": "Ministry of Labour and Vocational Training",
    "province": "Siem Reap",
    "website": "https://npia.edu.kh/",
    "address_en": "Samdech Vibol Panha Sok An, 170509 Siem Reap",
    "address_km": "NOT FOUND",
    "lat": null,
    "lng": null,
    "coord_source": "not sourced",
    "founded_year": 1992,
    "majors": [],
    "other_fields": ["NOT FOUND (programs page returned 404)"],
    "admits_bac_ii": "unclear (placement test for Higher Diploma & Bachelor's)",
    "sources": ["https://npia.edu.kh/", "https://npia.edu.kh/about_us-en", "https://npia.edu.kh/Admission-en"]
  },
  {
    "name_en": "Preah Kossomak Polytechnic Institute",
    "name_km": "NOT FOUND",
    "abbreviation": "PPI",
    "type": "public",
    "supervising_ministry": "NOT VERIFIED (likely Ministry of Labour and Vocational Training)",
    "province": "Phnom Penh",
    "website": "NOT FOUND (ppiedu.com listed by ODC did not respond 2026-11-13)",
    "address_en": "Sangkat Teuk Thla, Khan Sen Sok, Phnom Penh (ODC/MoEYS)",
    "address_km": "NOT FOUND",
    "lat": 11.56586,
    "lng": 104.87848,
    "coord_source": "Open Development Cambodia GeoJSON (map_id 28, UTM48N 486751,1278551, Google-Maps-derived, 2018) https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson",
    "founded_year": 1965,
    "majors": ["engineering", "accounting-finance", "business-administration"],
    "other_fields": ["civil construction, electronics, electricity, marketing (unverified: from a search snippet of the UNEVOC profile, page not opened)"],
    "admits_bac_ii": "unclear",
    "sources": ["https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson", "https://connect.unevoc.unesco.org/home/Explore+the+UNEVOC+Network/lang=en/centre=492"]
  }
]
```

(NIE is deliberately left out of the JSON because no direct-entry bachelor program was found. See Q3. Its facts if needed: name_km វិទ្យាស្ថានជាតិអប់រំ, MoEYS, No. 123 Preah Norodom Blvd, Sangkat Chaktomuk, Khan Daun Penh, Phnom Penh, https://nie.edu.kh/en/, founded_year NOT FOUND on official site.)
