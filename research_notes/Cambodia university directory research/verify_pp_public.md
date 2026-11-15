# Verification of 8 public higher-education institutions in Phnom Penh (as of 13 Nov 2026)

Method notes (read first):
- Official sites were fetched live on 2026-11-13. Coordinates come from OpenStreetMap (OSM) via Nominatim search results, and from Wikidata (P625). Coordinates were never estimated.
- Status labels: **CONFIRMED** means the source matches what we hold. **CORRECTED** means the source gives a different value, which is shown. **NOT FOUND** means no citable source was found.
- An OSM "way" is a polygon. Its listed lat/lng is the Nominatim centroid of the campus outline, not a gate.
- "Majors" slugs only use the 12 categories from the brief. Other fields are listed separately.

## 1. Royal University of Phnom Penh (RUPP)

### Takeaway
Nearly all held facts are confirmed. Add `business-administration` (International Business Management, Business & Supply Chain Analytics). The 1960 founding year is sourced from Wikidata only; the official About page tells the history but the fetched text does not state 1960. RUPP has a Campus II, but its address was not found.

### Cited Findings
- English name "Royal University of Phnom Penh", abbreviation "RUPP": **CONFIRMED** — [RUPP home](https://www.rupp.edu.kh/)
- Khmer name សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ: **CONFIRMED** (appears on the official homepage) — [RUPP home](https://www.rupp.edu.kh/); same on [Wikidata Q1709572](https://www.wikidata.org/wiki/Q1709572)
- Type: public. The site says "Cambodia's oldest and largest public university": **CONFIRMED** — [RUPP About](https://www.rupp.edu.kh/about)
- Supervising ministry: Ministry of Education, Youth and Sport (MoEYS) per Wikipedia ("support of ... MOEYS, is critical to the life of RUPP"). Secondary source only — [Wikipedia](https://en.wikipedia.org/wiki/Royal_University_of_Phnom_Penh)
- Website https://www.rupp.edu.kh: **CONFIRMED** (HTTP 200, no redirect, checked 2026-11-13) — [RUPP home](https://www.rupp.edu.kh/)
- Address: "Russian Federation Blvd, Phnom Penh, Cambodia": **CONFIRMED** — [RUPP Contact](https://www.rupp.edu.kh/contact). The OSM record gives the district as Sangkat Teuk Laak 1, Khan Toul Kork, 120404, which matches our "Toul Kork" — [OSM way 252392612](https://www.openstreetmap.org/way/252392612)
- Other campus: the homepage mentions "Campus II" / "RUPP Campus 2 Main Building", but no address was found — [RUPP home](https://www.rupp.edu.kh/)
- Coordinates: OSM way centroid 11.5684, 104.8912 — [OSM way 252392612](https://www.openstreetmap.org/way/252392612). Wikidata gives 11.569, 104.8914 — [Wikidata Q1709572](https://www.wikidata.org/wiki/Q1709572). Our 11.5689, 104.8910 is **CONFIRMED** (within about 60 m).
- Founded 1960 (Wikidata inception, refers to the original Royal Khmer University): **CONFIRMED (secondary)** — [Wikidata Q1709572](https://www.wikidata.org/wiki/Q1709572). The official About page describes the Royal Khmer University → Phnom Penh University (Khmer Republic) → 1988 merger of the École Normale Supérieure and the Institute of Foreign Languages (IFL) into Phnom Penh University → renamed Royal University of Phnom Penh in 1996 — [RUPP About](https://www.rupp.edu.kh/about)
- Faculties/institutes: Faculty of Engineering, Faculty of Science, Faculty of Development Studies, Faculty of Education, Faculty of Social Science and Humanities, Institute of Foreign Languages, Institute for International Studies and Public Policy, Graduate School of Science — [RUPP Faculties](https://www.rupp.edu.kh/academics/faculties_and_institutes)
- Bachelor programmes listed. Source for all of the following: [RUPP Bachelor Programs](https://www.rupp.edu.kh/academics/undergraduate_programs/bachelor_programs)
  - computer-science: Computer Science Bachelor Program (Dept. of Computer Science). **CONFIRMED.**
  - information-technology: Information Technology Engineering Bachelor Degree; Data Science and Engineering. **CONFIRMED.**
  - engineering: Artificial Intelligence Engineering; Telecommunication & Electronics Engineering; Environmental Engineering; Bioengineering; Food Technology Engineering; Mechanical Engineering; Automation & Supply Chain Systems Engineering. **CONFIRMED.**
  - education: B.Ed. in TEFL; Educational Studies; Lifelong Learning; Higher Education Development and Management. **CONFIRMED.**
  - tourism-hospitality: Department of Tourism. **CONFIRMED.**
  - english-languages: Department of English (IFL); also Chinese, Japanese, Korean, Thai, French, Vietnamese Studies. **CONFIRMED.**
  - business-administration: Department of International Business Management; Business & Supply Chain Analytics. **CORRECTED (add).**
  - Other (no slug): Mathematics, Physics, Chemistry, Biology, Environmental Science, Khmer Literature, Linguistics, History, Philosophy, Sociology, Psychology, Social Work, Media and Communication / Media Management, Geography and Land Management, Sustainable Urban Planning, International Relations, Political Science and Public Policy, International Economics, Economic Development, Community Development, Natural Resource Management.
- Contact: info@rupp.edu.kh; (+855) 23 724 370 — [RUPP home](https://www.rupp.edu.kh/)

### Inferences
- Wikidata (1960) and the official history are consistent. The official About text fetched did not print the year, so 1960 relies on Wikidata.

### Gaps
- No Khmer address was found on the official site.
- No address was found for Campus II.

## 2. Institute of Technology of Cambodia (ITC)

### Takeaway
The name, Khmer name, website, location, coordinates and the 1964 founding year are all confirmed. The site's own Khmer header nickname is "សាលាតិចណូ" (Techno school). Degrees are Engineering and Technician degrees, not "bachelor" in name. Programmes are engineering-led; ICT is the IT/CS component.

### Cited Findings
- English name "Institute of Technology of Cambodia", abbreviation "ITC": **CONFIRMED** — [ITC home](https://itc.edu.kh/)
- Khmer name វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា: **CONFIRMED** (official homepage; the site title also uses "សាលាតិចណូ") — [ITC home](https://itc.edu.kh/)
- Website https://itc.edu.kh: **CONFIRMED** (HTTP 200) — [ITC home](https://itc.edu.kh/)
- Address: "PO Box 86, Russian Federation Blvd., Sangkat Teuklaak 1, Khan Toul Kork, 120404, Phnom Penh, Cambodia": **CONFIRMED** (adds sangkat/khan/postcode) — [ITC home](https://itc.edu.kh/)
- Khmer address from OSM: មហាវិថី គីមអ៊ីលស៊ុង (២៨៩), សង្កាត់ផ្សារដេប៉ូទី ១, ខណ្ឌទួលគោក. The road is named Kim Il Sung Blvd (289) and the sangkat is Phsar Depou 1. This conflicts with the official "Russian Federation Blvd / Teuk Laak 1". Use the official version. — [OSM way 1304727050](https://www.openstreetmap.org/way/1304727050)
- Coordinates: OSM centroid 11.5706, 104.8980 — [OSM way 1304727050](https://www.openstreetmap.org/way/1304727050). Our 11.5706, 104.8983 is **CONFIRMED** (within about 30 m). Wikidata has no coordinates — [Wikidata Q11812055](https://www.wikidata.org/wiki/Q11812055)
- Founded 1964: **CONFIRMED**. The official timeline names "Institut Technique Superieur de l'Amitié Khméro-Sovietique (ITSAKS)" and says "Opening training to students began in 1964" — [ITC Overview](https://itc.edu.kh/about-institute-of-technology-of-cambodia); also [Wikidata Q11812055](https://www.wikidata.org/wiki/Q11812055). The year refers to the original ITSAKS.
- Other campuses: the official Campuses page lists headings for ខេត្តត្បូងឃ្មុំ (Tbong Khmum), ខេត្តកំពង់ចាម (Kampong Cham) and ខេត្តកែប (Kep). The fetched text did not show what kind of sites these are (campus or research station) or their addresses — [ITC Campuses](https://itc.edu.kh/campuses)
- Faculties/departments — [ITC home](https://itc.edu.kh/):
  - Faculty of Electrical Engineering: Electrical and Energy Eng.; Industrial and Mechanical Eng.; Information and Communication Engineering (ICT); Telecommunication and Network Eng.
  - Faculty of Civil Engineering: Civil Eng.; Architectural Engineering; Infrastructure and Transportation.
  - Faculty of Hydrology and Water Resources Engineering.
  - Faculty of Geo-resources and Geotechnical Engineering.
  - Faculty of Chemical and Food Engineering.
  - Department of Applied Mathematics and Statistics.
  - Foundation Year.
  - Degree types: Technician Degree; Engineering Degree; International Engineering Program — [ITC Overview](https://itc.edu.kh/about-institute-of-technology-of-cambodia)
  - Mapping:
    - engineering: **CONFIRMED**
    - information-technology: **CONFIRMED** (Information and Communication Engineering)
    - computer-science: inferred from the ICT department only, as there is no department titled "Computer Science"
- Contact: info@itc.edu.kh; Tel 855 23 880 370 / 982 404 — [ITC home](https://itc.edu.kh/)

### Inferences
- Type is public. The governing board includes the Ministry of Education, Ministry of Finance and Ministry of Industry — [Wikipedia](https://en.wikipedia.org/wiki/Institute_of_Technology_of_Cambodia). No official page fetched states "public" or names the supervising ministry; MoEYS is likely but unsourced.
- "Architectural Engineering" is an engineering programme. Tag `architecture` only if the site wants to surface it under architecture.

### Gaps
- No supervising ministry is stated on the official pages fetched.
- Provincial campus details and addresses were not found.

## 3. Royal University of Law and Economics (RULE)

### Takeaway
Our coordinates are wrong by about 2.4 km. The main campus is on Preah Monivong Blvd in Tonle Bassac, Chamkarmon (11.5357, 104.9248), not near 11.5571. The founding year is 1949, and RULE got its current name and university status in 2003. Add majors `tourism-hospitality` and `information-technology`.

### Cited Findings
- English name "Royal University of Law and Economics", abbreviation "RULE": **CONFIRMED** — [RULE home](https://rule.edu.kh/)
- Khmer name សាកលវិទ្យាល័យភូមិន្ទនីតិសាស្ត្រ និងវិទ្យាសាស្ត្រសេដ្ឋកិច្ច: **CONFIRMED** (official homepage text). The site also uses a spelling variant "នីតិសាស្រ្តនិង..." — [RULE home](https://rule.edu.kh/)
- Type: public. "RULE became a public administrative institution by Sub-decree No. 89 ANK/BK dated July 27, 2007" — [RULE History](https://rule.edu.kh/home/history)
- Supervising ministry: the history page says that from 1994 it was "under the control of the Ministry of Education, Youth and Sport". Current supervision is not restated — [RULE History](https://rule.edu.kh/home/history)
- Website: https://www.rule.edu.kh returned HTTP 406 to a non-browser client. https://rule.edu.kh (no www) serves pages normally, and internal links use that form. **CONFIRMED (prefer https://rule.edu.kh)** — [RULE home](https://rule.edu.kh/)
- Address: "Preah Monivong Blvd, Sangkat Tonle Bassac, Khan Chamkarmon, Phnom Penh." This is new, as we had no address — [RULE Contact](https://rule.edu.kh/home/contact_us). The OSM Khmer label places it on មហាវិថី ព្រះមុនីវង្ស (៩៣), សង្កាត់បឹងត្របែក, ខណ្ឌចំការមន, i.e. Boeung Trabek. That sangkat conflicts with the official Tonle Bassac — [OSM way 168544829](https://www.openstreetmap.org/way/168544829)
- Coordinates: OSM centroid 11.5357, 104.9248 — [OSM way 168544829](https://www.openstreetmap.org/way/168544829). Wikidata gives 11.53579, 104.92512 — [Wikidata Q7374954](https://www.wikidata.org/wiki/Q7374954). Our 11.5571, 104.9262 is **CORRECTED → 11.5357, 104.9248.**
- Founding year: 1949, the original National Institute of Law and Economics. It was the Faculty of Law and Economic Sciences of the University of Phnom Penh from 1957, reopened in 1982 as the Administrative and Judicial School, became the Faculty of Law in 1992 and the Faculty of Law and Economics in 1994. It was reorganised as RULE in 2003 — [RULE History](https://rule.edu.kh/home/history). **New.** Wikidata also has 1949 — [Wikidata Q7374954](https://www.wikidata.org/wiki/Q7374954)
- Faculties: Law; Public Administration; Economics and Management; Informatic Economics; plus an English Language Institute — [RULE History](https://rule.edu.kh/home/history)
- Bachelor programmes (Khmer menu) — [RULE home](https://rule.edu.kh/):
  - Law (បរិញ្ញាបត្រ នីតិសាស្ត្រ): `law`. **CONFIRMED.**
  - Business Management: `business-administration`. **CONFIRMED.**
  - Accounting; Banking and Finance: `accounting-finance`. **CONFIRMED.**
  - Tourism and Hospitality Management: `tourism-hospitality`. **CORRECTED (add).**
  - Information Technology (បរិញ្ញាបត្រព័ត៌មានវិទ្យា) and Informatic Economics: `information-technology`. **CORRECTED (add).**
  - Other (no slug): Public Administration, International Relations, Development Economics.
- Contact: Phone 023 215 703; international office email iroffice@rule.edu.kh. No general info@ address was published — [RULE Contact](https://rule.edu.kh/home/contact_us)

### Inferences
- The OSM and official sangkat names differ (Boeung Trabek vs Tonle Bassac), probably because the campus sits near a sangkat boundary. Use the official text for the address and OSM for the coordinates.

### Gaps
- No Khmer address was found on the official site.
- No branch campuses were found.

## 4. University of Health Sciences (UHS)

### Takeaway
UHS has two Phnom Penh campuses. Campus 1 is at No. 73 Preah Monivong Blvd (Srah Chak, Daun Penh) and Campus 2 is at No. 301 Blvd 271. The founding year 1946 is confirmed by the official 80th-anniversary notice (1946–2026). The fields of study cover more than medicine: medicine, pharmacy, dentistry, public health, nursing/midwifery and allied health. The coordinates are only sourced at low precision.

### Cited Findings
- English name "University of Health Sciences", abbreviation "UHS" (French: Université des Sciences de la Santé, USS): **CONFIRMED**. The homepage mainly shows "UHS" and the Khmer name; the full English name is confirmed via [Wikipedia](https://en.wikipedia.org/wiki/University_of_Health_Sciences_(Cambodia)) — [UHS home](https://www.uhs.edu.kh/)
- Khmer name សាកលវិទ្យាល័យវិទ្យាសាស្ត្រសុខាភិបាល: **CONFIRMED** (official footer) — [UHS home](https://www.uhs.edu.kh/). Wikipedia uses the spelling variant វិទ្យាសាស្រ្ត.
- Type: public. Wikipedia says "public university", and that the university "became a public administrative institution" in late 2001 — [Wikipedia](https://en.wikipedia.org/wiki/University_of_Health_Sciences_(Cambodia))
- Website https://www.uhs.edu.kh: **CONFIRMED**. It loaded via the web fetcher, but direct curl from our environment timed out, so the site may be slow or bot-filtered — [UHS home](https://www.uhs.edu.kh/)
- Campus 1 address (KH, verbatim): ទីតាំងទី១ លេខ៧៣ មហាវិថីព្រះមុនីវង្ស សង្កាត់ ស្រះចក ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ. Translation: No. 73 Preah Monivong Blvd, Sangkat Srah Chak, Khan Daun Penh. **CONFIRMED** (Monivong Blvd) — [UHS home](https://www.uhs.edu.kh/)
- Campus 2 address (KH, verbatim): ទីតាំងទី២ លេខ៣០១ មហាវិថីយោធពលខេមរៈភូមិន្ទ(២៧១) សង្កាត់ ទំនប់ទឹក រាជធានីភ្នំពេញ. Translation: No. 301 Yothapol Khemarak Phoumin Blvd (271), Sangkat Tumnob Tuek — [UHS home](https://www.uhs.edu.kh/)
  - OSM has Campus 2 as "(ទីតាំងទី ២)" at 11.5440, 104.9065 — [OSM way 453430433](https://www.openstreetmap.org/way/453430433)
- Main-campus coordinates: Wikidata gives 11.5741, 104.917 (only 3–4 decimals) — [Wikidata Q7895484](https://www.wikidata.org/wiki/Q7895484). OSM has only a bus stop named "University of Health Sciences" on Monivong Blvd at 11.5734, 104.9178 — [OSM node 3147270760](https://www.openstreetmap.org/node/3147270760). Our 11.5717, 104.9203 is **CORRECTED → 11.5741, 104.9170 (Wikidata, low precision)**, about 400 m from ours.
- Founded 1946 as the Royal School for Medical Officers (June 1946). It became the Cambodian Royal School for Medicine in 1953 and the Faculty of Medicine and Pharmacy in 1962 — [Wikipedia](https://en.wikipedia.org/wiki/University_of_Health_Sciences_(Cambodia)). The official homepage marks the "80th anniversary of the founding of UHS, 1946–2026" — [UHS home](https://www.uhs.edu.kh/). Wikidata also has 1946 — [Wikidata Q7895484](https://www.wikidata.org/wiki/Q7895484)
- Faculties (Khmer menu; English names are translations) — [UHS home](https://www.uhs.edu.kh/):
  - Medicine (`medicine`, **CONFIRMED**)
  - Pharmacy
  - Dentistry
  - Public Health
  - Nursing and Midwifery
  - Allied Health
  - Degrees mentioned include Doctor of Medicine, Doctor of Dental Surgery, Pharmacist, Bachelor (e.g. Bachelor of Pharmacy, Bachelor of Ophthalmic Nursing), associate degrees and specialist doctorates (DES).
- Contact: (855) 23 430 559; info@uhs.edu.kh — [UHS home](https://www.uhs.edu.kh/)

### Inferences
- The supervising ministry is very likely the Ministry of Health, but this was not stated on any page fetched, so it is not sourced.
- Pharmacy, dentistry, nursing and similar programmes have no slug. Consider whether `medicine` should cover them in the UI.

### Gaps
- No English address was published on the site; the English text above is our translation.
- No precise (4+ decimal) campus polygon was found in OSM for Campus 1.

## 5. Royal University of Fine Arts (RUFA)

### Takeaway
The name, Khmer name and Daun Penh location are confirmed. The coordinates need a small correction (about 200 m). The founding history is layered: 1917 school, 1965 university decree, 1988 re-established as a university and "Royal" name in 1994. Faculties are Archaeology, Architecture & Urbanism, Fine (Plastic) Arts, Music and Choreographic Arts. The official site looks old (static HTML, @camnet.com.kh email).

### Cited Findings
- English name "Royal University of Fine Arts", abbreviation "RUFA" (Khmer abbreviation ស.ភ.វ.ស): **CONFIRMED** — [RUFA home](https://www.rufa.edu.kh/); Khmer abbreviation from [RUFA History](https://www.rufa.edu.kh/Kh_About/Kh_Rufa_History.html)
- Khmer name សាកលវិទ្យាល័យភូមិន្ទវិចិត្រសិល្បៈ: **CONFIRMED** — [RUFA History](https://www.rufa.edu.kh/Kh_About/Kh_Rufa_History.html)
- Website https://www.rufa.edu.kh: **CONFIRMED** (HTTP 200). It appears outdated: static .html pages and a contact email on the legacy ISP domain camnet.com.kh. The site points to Facebook for current admissions news (facebook.com/rufa.edu.kh) — [RUFA home](https://www.rufa.edu.kh/)
- Address (KH, verbatim from the contact page): អគារលេខ៧២ ផ្លួវកាច់ជ្រុងព្រះអង្គយុគន្ធរ (លេខ១៩) និង ផ្លូវមគ្គវ័ន (លេខ១៧៨) សង្កាត់ជ័យជំនៈ ខណ័្ឌដូនពេញ រាជធានីភ្នំពេញ. Translation: Building No. 72, corner of Preah Ang Yukanthor St (St. 19) and St. 178, Sangkat Chey Chumneas, Khan Daun Penh. **CONFIRMED** (Daun Penh) — [RUFA Contact](https://www.rufa.edu.kh/kh_contact.html). OSM labels it "72, វិថី ព្រះអង្គយុគន្ធរ (១៩), សង្កាត់ផ្សារកណ្ដាលទី ២, ខណ្ឌដូនពេញ"; OSM puts it in Phsar Kandal 2 rather than Chey Chumneas — [OSM way 168556669](https://www.openstreetmap.org/way/168556669)
- Coordinates: OSM centroid 11.5651, 104.9282 — [OSM way 168556669](https://www.openstreetmap.org/way/168556669). Wikidata gives 11.565119, 104.928131 — [Wikidata Q7374953](https://www.wikidata.org/wiki/Q7374953). Our 11.5665, 104.9296 is **CORRECTED → 11.5651, 104.9282** (about 200 m).
- Possible other site: OSM has a separate feature named "Royal University of Fine Arts" (landuse=meadow) in Sangkat Prek Leap, Khan Chroy Changvar, at 11.6431, 104.9160 — [OSM way 1203006138](https://www.openstreetmap.org/way/1203006138). It is unverified, and no official page mentions it.
- Founding — [RUFA History](https://www.rufa.edu.kh/Kh_About/Kh_Rufa_History.html):
  - 14 Dec 1917: the arts school is created by royal decree of King Sisowath, organised by George Groslier.
  - 18 Jan 1965: Royal Decree No. 226-ប.រ makes it the Royal University of Fine Arts.
  - 1975–79: closed.
  - 27 Jan 1981: reopened as the School of Fine Arts.
  - 5 Oct 1988: sub-decree makes it the University of Fine Arts.
  - 1994: renamed Royal University of Fine Arts.
  - Wikidata lists both 1917 and 1989 — [Wikidata Q7374953](https://www.wikidata.org/wiki/Q7374953)
  - We held no founding year. Recommend 1917 (original school) and note 1965 (university status).
- Faculties (navigation links): Archaeology; Architecture (and Urbanism); Fine Arts (Plastic Arts); Music; Choreographic Arts; plus Foundation Year and a Research Centre — [RUFA home](https://www.rufa.edu.kh/)
  - architecture: the Faculty of Architecture and Urbanism runs a 4-year bachelor in architecture after the foundation year, and added a master's programme in 2020. **CONFIRMED** — [RUFA Faculty of Architecture](https://www.rufa.edu.kh/kh_faculty_architecture.html)
  - Other (no slug): Archaeology, Fine/Plastic Arts, Music, Choreographic (Performing) Arts.
- Contact: rufa@camnet.com.kh (likely outdated) — [RUFA Contact](https://www.rufa.edu.kh/kh_contact.html)

### Inferences
- RUFA is public, as a royal university created by royal decree — [RUFA History](https://www.rufa.edu.kh/Kh_About/Kh_Rufa_History.html). Its supervising ministry is commonly the Ministry of Culture and Fine Arts, but that was not sourced. The history page mentions the Ministry of Propaganda and Culture only in a historical context.

### Gaps
- No official phone number was found.
- No English address was found.
- The current supervising ministry is not sourced.

## 6. Royal University of Agriculture (RUA)

### Takeaway
The Khmer name needs correcting to សាកលវិទ្យាល័យភូមិន្ទកសិកម្ម, not "…កសិកសាស្ត្រ". The official address is just "Sangkat/Khan Dangkor". The coordinates are close but should be updated to OSM. The founding year 1964 comes from secondary sources only. RUA is supervised by the Ministry of Agriculture, Forestry and Fisheries (MAFF), per Wikipedia.

### Cited Findings
- English name "Royal University of Agriculture", abbreviation "RUA": **CONFIRMED** — [RUA home](https://www.rua.edu.kh/)
- Khmer name: **CORRECTED → សាកលវិទ្យាល័យភូមិន្ទកសិកម្ម**. This appears in official homepage text, e.g. in a graduation ceremony news item — [RUA home](https://www.rua.edu.kh/). Wikidata matches — [Wikidata Q7374951](https://www.wikidata.org/wiki/Q7374951). Our held value "សាកលវិទ្យាល័យភូមិន្ទកសិកសាស្ត្រ" was not found anywhere.
- Type and ministry: "public agricultural university ... operated by the Ministry of Agriculture, Forestry and Fisheries" — [Wikipedia](https://en.wikipedia.org/wiki/Royal_University_of_Agriculture). Secondary source.
- Website https://www.rua.edu.kh: **CONFIRMED** (HTTP 200) — [RUA home](https://www.rua.edu.kh/)
- Address: "Royal University of Agriculture, Sangkat/Khan Dangkor, Phnom Penh, Cambodia." **CONFIRMED** for Dangkor — [RUA home](https://www.rua.edu.kh/). "Chamkar Daung" was **NOT FOUND** on the official pages fetched. OSM gives the village as ភូមិខ្វា (Phum Khva), សង្កាត់ដង្កោ, ខណ្ឌដង្កោ — [OSM way 44675931](https://www.openstreetmap.org/way/44675931)
- Coordinates: OSM centroid 11.5118, 104.9004 — [OSM way 44675931](https://www.openstreetmap.org/way/44675931). Wikidata gives 11.5132, 104.9017 — [Wikidata Q7374951](https://www.wikidata.org/wiki/Q7374951). Our 11.5130, 104.8985 is **CORRECTED → 11.5118, 104.9004** (about 250 m).
- Founded 1964 by Prince Norodom Sihanouk, as the Royal University of Agronomy Science (សាកលវិទ្យាល័យភូមិន្ទវិទ្យាសាស្ត្រកសិកម្ម) — [Wikipedia](https://en.wikipedia.org/wiki/Royal_University_of_Agriculture); [Wikidata Q7374951](https://www.wikidata.org/wiki/Q7374951). We held no year. The official RUA "History" menu item fetched is the Library history, so no official confirmation was found.
- Faculties — [RUA home](https://www.rua.edu.kh/):
  - Agronomy
  - Animal Science
  - Veterinary Medicine
  - Forestry
  - Fisheries and Aquaculture
  - Agricultural Biosystems Engineering
  - Agricultural Economics and Rural Development
  - Agro-Industry
  - Land Management and Land Administration
  - Agricultural Education and Communications
  - School of Agricultural Vocational Education and Training (associate degrees)
- Bachelor degrees include a BSc in Veterinary Medicine and a BSc in Agricultural Biosystems Engineering — [RUA Bachelor degree](https://www.rua.edu.kh/menus/21?pageId=26)
  - agriculture: **CONFIRMED**
  - engineering: optional (Agricultural Biosystems Engineering)
  - Other (no slug): Veterinary Medicine, Forestry, Fisheries, Agro-Industry, Agricultural Economics, Land Management.
- Contact: info@rua.edu.kh. The phone number shows only "Tel: (855)" on the homepage — [RUA home](https://www.rua.edu.kh/); a separate [RUA Contact page](https://www.rua.edu.kh/menus/20) exists but was not parsed.

### Inferences
- OSM tags the polygon with an older faculty-style Khmer label ("មហាវិទ្យាល័យ​វិទ្យាសាស្ត្រកសិកម្ម (RUA)"). Do not use it as the official name.

### Gaps
- There is no official founding year or full phone number from RUA's own pages.

## 7. National University of Management (NUM)

### Takeaway
The website has moved: https://www.num.edu.kh now 301-redirects to **https://numuniversity.com/**. Emails remain @num.edu.kh. The main campus is on Street 96 (Christopher Howes), Daun Penh, and there is a second Veal Sbov campus in Chbar Ampov. The coordinates need a correction of about 360 m. Add majors `law` and `english-languages`. Founded 1983.

### Cited Findings
- English name "National University of Management", abbreviation "NUM" (Khmer abbreviation ស.ជ.គ): **CONFIRMED** (page title) — [NUM home](https://numuniversity.com/)
- Khmer name សាកលវិទ្យាល័យជាតិគ្រប់គ្រង: **CONFIRMED** (page title) — [NUM home](https://numuniversity.com/)
- Type: public. It is described as Cambodia's leading "ស្ថាប័នសាធារណៈ" (public institution) for management, economics and law — [NUM About](https://numuniversity.com/about-num/)
- Website: **CORRECTED**. https://www.num.edu.kh returns HTTP 301 to https://numuniversity.com/ (checked 2026-11-13) — [NUM home](https://numuniversity.com/)
- Main campus ("សាខាកណ្ដាល", Central branch, also called the Wat Phnom branch on the FAQ). KH: ផ្លូវ ៩៦ គ្រីស្តូហ្វឺ ហូវ ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ. Translation: Street 96 (Christopher Howes St), Khan Daun Penh. **CONFIRMED** (Daun Penh) — [NUM Support & Contact](https://numuniversity.com/support-contact/)
- Second campus ("សាខាវាលស្បូវ", Veal Sbov branch). KH: ភូមិវាលស្បូវ សង្កាត់វាលស្បូវ ខណ្ឌច្បារអំពៅ រាជធានីភ្នំពេញ. Translation: Phum Veal Sbov, Sangkat Veal Sbov, Khan Chbar Ampov — [NUM Support & Contact](https://numuniversity.com/support-contact/)
- Coordinates: OSM centroid 11.5748, 104.9185 — [OSM way 222340961](https://www.openstreetmap.org/way/222340961). Wikidata gives 11.5746, 104.919 — [Wikidata Q6979258](https://www.wikidata.org/wiki/Q6979258). Our 11.5762, 104.9215 is **CORRECTED → 11.5748, 104.9185.**
- Founded 1983 as the Economics Institute, renamed the Institute of Economic Sciences (IES) in 1989 — [NUM About](https://numuniversity.com/about-num/). Wikipedia calls it the Economics Science Institute and says it took the NUM name later — [Wikipedia](https://en.wikipedia.org/wiki/National_University_of_Management). We held no year.
- National bachelor faculties and majors — [NUM Majors & Programs](https://numuniversity.com/major-program-num/):
  - Faculty of Management: Management, Marketing → `business-administration` **CONFIRMED**
  - Faculty of Finance and Accounting: Accounting; Accounting & Auditing; Accounting & Taxation; Finance & Insurance; Finance & Security Market; Finance & Banking → `accounting-finance` **CONFIRMED**
  - Faculty of Information Technology: Information Technology → `information-technology` **CONFIRMED**
  - Faculty of Tourism and Hospitality: Tourism; Hospitality → `tourism-hospitality` **CONFIRMED**
  - Faculty of Foreign Languages: English Literature → `english-languages` **CORRECTED (add)**
  - Faculty of Law: Bachelor of Law; Public Administration Management → `law` **CORRECTED (add)**
  - Faculty of Economics: Business Economics; Economics for Development → other
  - International bachelors, including the Faculty of Digital Economy:
    - Digital Economy (other)
    - Smart City Planning Management (other)
    - International Bachelor of Laws (iLAW) → `law`
    - International Business (`business-administration`)
    - International Finance (`accounting-finance`)
    - Supply Chain Management (`business-administration`)
  - School of Public Policy: International Relations; Public Policy → other
- Contact: info@num.edu.kh; iro@num.edu.kh (decoded from the site's obfuscated email links); Telegram t.me/numtelegram — [NUM Support & Contact](https://numuniversity.com/support-contact/)

### Inferences
- numuniversity.com is the current canonical domain, because the official .edu.kh domain redirects to it server-side. Store https://numuniversity.com as the website and keep num.edu.kh for email.

### Gaps
- No supervising ministry is stated on the pages fetched. The FAQ mentions MoEYS scholarships, but that is not supervision.
- No phone number was found.
- No coordinates were found for the Veal Sbov campus.

## 8. National Polytechnic Institute of Cambodia (NPIC)

### Takeaway
NPIC's official address is Prey Popel village, Sangkat Samraong Kraom, Khan Por Sen Chey (near Wat Poun Phnom), and the institute was founded in 2005. NPIC is under the Ministry of Labour and Vocational Training (MLVT), not MoEYS. Our coordinates (11.5375, 104.8335) do not match the only OSM feature for NPIC (11.5982, 104.8007, about 7 km away). Treat the coordinates as unresolved until checked manually. The programme list could not be extracted because the site renders it with JavaScript.

### Cited Findings
- English name "National Polytechnic Institute of Cambodia", abbreviation "NPIC": **CONFIRMED** (page title "NPIC – វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា") — [NPIC home](https://npic.edu.kh/)
- Khmer name វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា: **CONFIRMED** — [NPIC home](https://npic.edu.kh/)
- Supervision: the About page lists the Minister of Labour and Vocational Training, and an MLVT Secretary of State who chairs NPIC's Board of Directors — [NPIC About](https://npic.edu.kh/corporate/about/about/). This points to MLVT, not MoEYS.
- Website: https://www.npic.edu.kh redirects to https://npic.edu.kh/. **CONFIRMED (prefer the no-www form)** — [NPIC home](https://npic.edu.kh/)
- Address (KH, verbatim): ភូមីព្រៃពពេល សង្កាត់សំរោងក្រោម ខណ្ឌពោធិ៍សែនជ័យ រាជធានីភ្នំពេញ (ក្បែរវត្តពូនភ្នំ). Translation: Phum Prey Popel, Sangkat Samraong Kraom, Khan Por Sen Chey, Phnom Penh (near Wat Poun Phnom). **CONFIRMED** (Por Sen Chey) — [NPIC home](https://npic.edu.kh/)
- Coordinates: the only OSM feature is "វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា" (amenity=school) at 11.5982, 104.8007. OSM's address for it is ផ្លូវ ទំនប់កប់ស្រូវ, សង្កាត់គោករកា, ខណ្ឌពោធិ៍សែនជ័យ (Kouk Roka), which differs from the official Samraong Kraom — [OSM way 256926665](https://www.openstreetmap.org/way/256926665). Wikidata has no coordinates — [Wikidata Q25679574](https://www.wikidata.org/wiki/Q25679574). Our 11.5375, 104.8335 is **NOT CONFIRMED**. The only sourced candidate is OSM's 11.5982, 104.8007, which is low confidence because its sangkat does not match.
- Founded 2005: the homepage counter "បង្កើតឡើងតាំងពីឆ្នាំ" (established since year) = 2005 (data-counter-value="2005") — [NPIC home](https://npic.edu.kh/). Wikidata also gives 2005 — [Wikidata Q25679574](https://www.wikidata.org/wiki/Q25679574). We held no year.
- Programme levels on the homepage menu: Technical Bachelor (ថ្នាក់បរិញ្ញាបត្របច្ចេកទេស), Bachelor continuation, Master of Technology, PhD of Technology, and a Technology Research & Development Centre — [NPIC home](https://npic.edu.kh/). Department and field names were **NOT FOUND**, so the engineering and IT tags remain unverified.
- Contact: the homepage lists several phone numbers, e.g. 081-733-377 / 097-3733377, 011-769003 / 087-506680, 016-645601 / 015-979353. It does not say which is the main switchboard, and no email was found — [NPIC home](https://npic.edu.kh/)

### Inferences
- NPIC is a public institute under MLVT. This is inferred from the ministry-led governance on the About page; the page does not say "public" in so many words.
- NPIC is a polytechnic, so engineering and IT are very likely. Keep the tags but mark them unverified until a department page is checked.

### Gaps
- The department/major list was not found.
- The main-campus coordinates conflict between sources. Recommend checking manually against the official "near Wat Poun Phnom" description, or the site's own map embed.
- No official email was found.

## Consolidated database records (all facts above carry sources; summary below)

### Takeaway
There are 8 records below. The main changes:
- **RULE**: coordinates are about 2.4 km off.
- **NPIC**: coordinates are about 7 km off from the OSM feature; unresolved.
- **RUA**: Khmer name corrected.
- **NUM**: website moved to numuniversity.com.
- **Majors**: RULE adds tourism and IT; NUM adds law and English; RUPP adds business.
- **Coordinates**: small corrections for UHS, RUFA, RUA and NUM.

### Cited Findings
Each `sources` field lists the URLs cited in the sections above.

```json
[
 {"name_en":"Royal University of Phnom Penh","name_km":"សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ","abbreviation":"RUPP","type":"public","province":"Phnom Penh","website":"https://www.rupp.edu.kh","address_en":"Russian Federation Blvd, Sangkat Teuk Laak 1, Khan Toul Kork, Phnom Penh","address_km":null,"lat":11.5684,"lng":104.8912,"coord_source":"https://www.openstreetmap.org/way/252392612","founded_year":1960,"majors":["computer-science","information-technology","engineering","education","tourism-hospitality","english-languages","business-administration"],"other_campuses":["Campus II (address not found)"],"sources":["https://www.rupp.edu.kh/","https://www.rupp.edu.kh/about","https://www.rupp.edu.kh/contact","https://www.rupp.edu.kh/academics/undergraduate_programs/bachelor_programs","https://www.wikidata.org/wiki/Q1709572"]},
 {"name_en":"Institute of Technology of Cambodia","name_km":"វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា","abbreviation":"ITC","type":"public (inferred)","province":"Phnom Penh","website":"https://itc.edu.kh","address_en":"PO Box 86, Russian Federation Blvd., Sangkat Teuklaak 1, Khan Toul Kork, 120404, Phnom Penh","address_km":null,"lat":11.5706,"lng":104.8980,"coord_source":"https://www.openstreetmap.org/way/1304727050","founded_year":1964,"majors":["engineering","information-technology","computer-science"],"other_campuses":["Provincial sites listed on campuses page: Tbong Khmum, Kampong Cham, Kep (type/address not verified)"],"sources":["https://itc.edu.kh/","https://itc.edu.kh/about-institute-of-technology-of-cambodia","https://itc.edu.kh/campuses","https://www.wikidata.org/wiki/Q11812055"]},
 {"name_en":"Royal University of Law and Economics","name_km":"សាកលវិទ្យាល័យភូមិន្ទនីតិសាស្ត្រ និងវិទ្យាសាស្ត្រសេដ្ឋកិច្ច","abbreviation":"RULE","type":"public","province":"Phnom Penh","website":"https://rule.edu.kh","address_en":"Preah Monivong Blvd, Sangkat Tonle Bassac, Khan Chamkarmon, Phnom Penh","address_km":null,"lat":11.5357,"lng":104.9248,"coord_source":"https://www.openstreetmap.org/way/168544829","founded_year":1949,"majors":["law","business-administration","accounting-finance","tourism-hospitality","information-technology"],"other_campuses":[],"sources":["https://rule.edu.kh/","https://rule.edu.kh/home/history","https://rule.edu.kh/home/contact_us","https://www.wikidata.org/wiki/Q7374954"]},
 {"name_en":"University of Health Sciences","name_km":"សាកលវិទ្យាល័យវិទ្យាសាស្ត្រសុខាភិបាល","abbreviation":"UHS","type":"public","province":"Phnom Penh","website":"https://www.uhs.edu.kh","address_en":"No. 73 Preah Monivong Blvd, Sangkat Srah Chak, Khan Daun Penh, Phnom Penh (translated)","address_km":"លេខ៧៣ មហាវិថីព្រះមុនីវង្ស សង្កាត់ ស្រះចក ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ","lat":11.5741,"lng":104.9170,"coord_source":"https://www.wikidata.org/wiki/Q7895484 (low precision)","founded_year":1946,"majors":["medicine"],"other_campuses":["Campus 2: No. 301 Yothapol Khemarak Phoumin Blvd (271), Sangkat Tumnob Tuek, Phnom Penh — OSM 11.5440,104.9065 https://www.openstreetmap.org/way/453430433"],"sources":["https://www.uhs.edu.kh/","https://en.wikipedia.org/wiki/University_of_Health_Sciences_(Cambodia)","https://www.wikidata.org/wiki/Q7895484"]},
 {"name_en":"Royal University of Fine Arts","name_km":"សាកលវិទ្យាល័យភូមិន្ទវិចិត្រសិល្បៈ","abbreviation":"RUFA","type":"public (inferred)","province":"Phnom Penh","website":"https://www.rufa.edu.kh","address_en":"Building No. 72, corner of Preah Ang Yukanthor St (19) and St. 178, Sangkat Chey Chumneas, Khan Daun Penh, Phnom Penh (translated)","address_km":"អគារលេខ៧២ ផ្លួវកាច់ជ្រុងព្រះអង្គយុគន្ធរ (លេខ១៩) និង ផ្លូវមគ្គវ័ន (លេខ១៧៨) សង្កាត់ជ័យជំនៈ ខណ័្ឌដូនពេញ រាជធានីភ្នំពេញ","lat":11.5651,"lng":104.9282,"coord_source":"https://www.openstreetmap.org/way/168556669","founded_year":1917,"majors":["architecture"],"other_campuses":[],"sources":["https://www.rufa.edu.kh/","https://www.rufa.edu.kh/Kh_About/Kh_Rufa_History.html","https://www.rufa.edu.kh/kh_contact.html","https://www.rufa.edu.kh/kh_faculty_architecture.html","https://www.wikidata.org/wiki/Q7374953"]},
 {"name_en":"Royal University of Agriculture","name_km":"សាកលវិទ្យាល័យភូមិន្ទកសិកម្ម","abbreviation":"RUA","type":"public","province":"Phnom Penh","website":"https://www.rua.edu.kh","address_en":"Sangkat Dangkor, Khan Dangkor, Phnom Penh","address_km":null,"lat":11.5118,"lng":104.9004,"coord_source":"https://www.openstreetmap.org/way/44675931","founded_year":1964,"majors":["agriculture"],"other_campuses":[],"sources":["https://www.rua.edu.kh/","https://www.rua.edu.kh/menus/21?pageId=26","https://en.wikipedia.org/wiki/Royal_University_of_Agriculture","https://www.wikidata.org/wiki/Q7374951"]},
 {"name_en":"National University of Management","name_km":"សាកលវិទ្យាល័យជាតិគ្រប់គ្រង","abbreviation":"NUM","type":"public","province":"Phnom Penh","website":"https://numuniversity.com","address_en":"Street 96 (Christopher Howes St), Khan Daun Penh, Phnom Penh (translated)","address_km":"ផ្លូវ ៩៦ គ្រីស្តូហ្វឺ ហូវ ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ","lat":11.5748,"lng":104.9185,"coord_source":"https://www.openstreetmap.org/way/222340961","founded_year":1983,"majors":["business-administration","accounting-finance","information-technology","tourism-hospitality","english-languages","law"],"other_campuses":["Veal Sbov branch: ភូមិវាលស្បូវ សង្កាត់វាលស្បូវ ខណ្ឌច្បារអំពៅ រាជធានីភ្នំពេញ (Phum/Sangkat Veal Sbov, Khan Chbar Ampov)"],"sources":["https://numuniversity.com/","https://numuniversity.com/about-num/","https://numuniversity.com/major-program-num/","https://numuniversity.com/support-contact/","https://www.wikidata.org/wiki/Q6979258"]},
 {"name_en":"National Polytechnic Institute of Cambodia","name_km":"វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា","abbreviation":"NPIC","type":"public (inferred; under MLVT)","province":"Phnom Penh","website":"https://npic.edu.kh","address_en":"Phum Prey Popel, Sangkat Samraong Kraom, Khan Por Sen Chey, Phnom Penh (near Wat Poun Phnom) (translated)","address_km":"ភូមីព្រៃពពេល សង្កាត់សំរោងក្រោម ខណ្ឌពោធិ៍សែនជ័យ រាជធានីភ្នំពេញ (ក្បែរវត្តពូនភ្នំ)","lat":null,"lng":null,"coord_source":"not sourced reliably — only candidate OSM way 256926665 at 11.5982,104.8007 conflicts with official sangkat; verify manually","founded_year":2005,"majors":["engineering","information-technology"],"other_campuses":[],"sources":["https://npic.edu.kh/","https://npic.edu.kh/corporate/about/about/","https://www.openstreetmap.org/way/256926665","https://www.wikidata.org/wiki/Q25679574"]}
]
```

Founded-year meanings:
- RUPP 1960: Royal Khmer University; current name 1996.
- ITC 1964: as ITSAKS.
- RULE 1949: National Institute of Law and Economics; RULE name 2003.
- UHS 1946: Royal School for Medical Officers.
- RUFA 1917: arts school; university decree 1965; "Royal" name 1994.
- RUA 1964: Royal University of Agronomy Science; secondary source only.
- NUM 1983: Economics Institute.
- NPIC 2005.

Contacts:
- RUPP: info@rupp.edu.kh, +855 23 724 370
- ITC: info@itc.edu.kh, +855 23 880 370
- RULE: 023 215 703, iroffice@rule.edu.kh
- UHS: info@uhs.edu.kh, +855 23 430 559
- RUFA: rufa@camnet.com.kh (likely outdated)
- RUA: info@rua.edu.kh
- NUM: info@num.edu.kh
- NPIC: 081-733-377 (one of several numbers)

### Inferences
- Majors are mapped only where the official programme lists support them. NPIC's tags and ITC's `computer-science` remain inferred.
- `public (inferred)` marks institutions whose public status is clear from context but not stated in a fetched source.

### Gaps
- NPIC coordinates and major list are unresolved.
- UHS main-campus coordinates have only 3–4 decimal precision (Wikidata).
- The supervising ministry is unsourced for ITC, UHS, RUFA and NUM.
- MoEYS and ACC (Accreditation Committee of Cambodia) institutional lists were not consulted because of tool-call limits. The facts above rest on official sites, OSM, Wikidata and Wikipedia.
- No official Khmer address was found for RUPP, ITC, RULE or RUA.
