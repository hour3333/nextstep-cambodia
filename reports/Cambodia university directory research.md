# Directory audit corrects nineteen, adds thirty institutions

The 19 starter universities in the NextStep Cambodia directory are real and still operating. Their names and types mostly check out, but several facts a student would act on are out of date. **Three provincial public universities have been renamed and their old domains no longer resolve.** University of Battambang is now National University of Battambang (nubb.edu.kh). Meanchey University is now National Meanchey University (nmu.edu.kh). Chea Sim University of Kamchaymear is now National University of Cheasim Kamchaymear (nuck.edu.kh). **NUM's website has moved to numuniversity.com.** **The Khmer names held for RUA and BBU are wrong.** Most coordinates need replacing. The worst are RULE (about 2.4 km off), Svay Rieng University (about 5 km off) and NPIC, which is still unresolved because the only map feature sits about 7 km from the held point. Founding years are now sourced for 18 of the 19; Build Bright University is the exception. RUPP's and RUA's years rest on Wikidata or Wikipedia, and NUBB's rests on weak sources only. Several fields of study should be added (RULE: tourism and IT; NUM: law and English; RUPP: business). Others have no source and should be removed: AUPP architecture, Puthisastra business, NUBB law and NUCK education. The research also found 30 more main institutions that can be added with sourced facts: 11 public, 13 private in Phnom Penh and 6 private in the provinces. On top of these there are about 30 official branch campuses, most of them belonging to BBU, UME, CUS, PUC and VANDA. With these additions, 18 of Cambodia's 24 provinces have at least one listing, though two of them rest on weak evidence. Six provinces have none: Kampong Chhnang, Kandal, Mondulkiri, Oddar Meanchey, Pailin and Preah Vihear. The main limitation is that neither the official MoEYS list of higher-education institutions nor the ACC accreditation list could be retrieved. MoEYS reports 124 HEIs (48 public, 76 private), so even the enlarged directory of about 49 institutions covers only about 40% of the sector, and no entry's licensing has been checked against a government roster.

## Source tiers and confidence rules used throughout

Every fact below carries a tier tag so the directory team can tell evidence types apart at a glance. **O** means an official source: the institution's own website, or the text of a government sub-decree or royal decree. Some of those decree texts are hosted on the Open Development Cambodia (ODC) law-record pages. **OSM** means OpenStreetMap and **WD** means Wikidata. Both are crowd-maintained open data, and they are the only sources used for coordinates. For an OSM "way" (a polygon) the coordinate is the campus-outline centroid returned by Nominatim, not a gate. **ODC-GIS** is the Open Development Cambodia "Public universities of Cambodia" dataset. It is built from a 2017 MoEYS orientation guide, and its points were "extracted from Google Maps" in 2018. The researchers converted its UTM 48N points to latitude/longitude and checked one against RUPP, which landed at 11.56859, 104.89099, matching RUPP's known location ([ODC dataset page](https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia); [ODC GeoJSON](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson)). **S** means a secondary reference: Wikipedia, a news outlet, or a partner organisation's page. **W** means a weak third-party directory or aggregator, such as uniRank, uni2study, EduRank, studyabroadaide, CB Insights, Vymaps, CambodiaYP, mabumbe, GMI Post or personal blogs. W sources should never be the sole basis for a published fact.

The confidence levels for new institutions follow from these tiers. **High** means an official site confirms the name, the public or private status (or recognition) and the location, with at most the coordinates or Khmer name missing. **Medium** means the institution clearly exists and operates, but one or more core facts (address, founding year, programmes) rest on S or W sources or conflict between sources. **Low** means only W sources, or no working official website. Coordinates were never estimated: where no OSM, Wikidata or ODC-GIS point exists, the field is left empty. One gap applies to every entry. The MoEYS online directory is a JavaScript app that rejected automated fetches, and the ACC roster was not retrieved ([MoEYS directory](https://moeys.gov.kh/en/directory/)). Recognition is therefore evidenced only by the institutions' own statements of sub-decrees, Prakas or ACC accreditation. The sector total of 124 HEIs (48 public, 76 private) in 20 capital/provinces comes from a MoEYS document seen only through a search summary ([MoEYS document](https://moeys.gov.kh/storage/uploads/documents//67872083e6f02.pdf)). ODC separately counts 128 HEIs in 2020 ([ODC Higher education](https://opendevelopmentcambodia.net/topics/higher-education/)).

## Starter list: identity holds, but domains, Khmer spellings and coordinates drift

Across the 19 starter entries, no institution turned out to be closed, private-misclassified as public, or placed in the wrong province. The errors fall into four groups. The first is renames: the three provincial publics, and NUM's domain move. The second is Khmer spelling: RUA and BBU. The third is coordinates: 14 entries need a corrected point, ranging from under 200 m to about 5 km, and two more (NPIC and PUC) have no sourced point at all. The fourth is fields of study: the held lists both over-claim and under-claim. The tables below give each field's status. **Confirmed** means a source matches the held value. **Corrected** means a source gives a different value, which is shown. **Unverified** means no citable source was found. Where the held value is not known from the notes, the sourced value is shown for adoption.

### Phnom Penh public universities: RULE and NPIC carry the largest errors

The eight Phnom Penh publics are the best-documented group, because every one has a live official site. Two problems stand out. **RULE's held coordinates point to a spot about 2.4 km north of its actual Monivong Boulevard campus.** **NPIC's held point does not match the only map feature for the institute, which is about 7 km away and in a different sangkat from the official address.** NUM's website, RUA's Khmer name and the majors at RULE, NUM and RUPP also need edits.

**Royal University of Phnom Penh (RUPP)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name | Confirmed | Royal University of Phnom Penh (RUPP) | O: [RUPP home](https://www.rupp.edu.kh/) |
| Khmer name | Confirmed | សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ | O: [RUPP home](https://www.rupp.edu.kh/); WD: [Q1709572](https://www.wikidata.org/wiki/Q1709572) |
| Type / province | Confirmed | Public ("Cambodia's oldest and largest public university"), Phnom Penh | O: [RUPP About](https://www.rupp.edu.kh/about) |
| Website | Confirmed | https://www.rupp.edu.kh (HTTP 200, 13 Nov 2026) | O: [RUPP home](https://www.rupp.edu.kh/) |
| Address | Confirmed | Russian Federation Blvd, Phnom Penh. OSM adds Sangkat Teuk Laak 1, Khan Toul Kork, 120404 | O: [RUPP Contact](https://www.rupp.edu.kh/contact); OSM: [way 252392612](https://www.openstreetmap.org/way/252392612) |
| Coordinates | Confirmed | 11.5684, 104.8912 (held 11.5689, 104.8910 is within about 60 m). WD gives 11.569, 104.8914 | OSM: [way 252392612](https://www.openstreetmap.org/way/252392612); WD: [Q1709572](https://www.wikidata.org/wiki/Q1709572) |
| Founded | Confirmed (WD only) | 1960 (Royal Khmer University). The official history describes the lineage, the 1988 merger and the 1996 renaming, but does not print 1960 | WD: [Q1709572](https://www.wikidata.org/wiki/Q1709572); O: [RUPP About](https://www.rupp.edu.kh/about) |
| Fields | Corrected (add) | Add business-administration (International Business Management; Business & Supply Chain Analytics). Confirmed: computer-science, information-technology, engineering, education, tourism-hospitality, english-languages | O: [RUPP Bachelor Programs](https://www.rupp.edu.kh/academics/undergraduate_programs/bachelor_programs) |
| Other campus | Unverified | "Campus II" is mentioned; no address found | O: [RUPP home](https://www.rupp.edu.kh/) |

**Institute of Technology of Cambodia (ITC)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name | Confirmed | Institute of Technology of Cambodia (ITC) | O: [ITC home](https://itc.edu.kh/) |
| Khmer name | Confirmed | វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (site title also uses the nickname "សាលាតិចណូ") | O: [ITC home](https://itc.edu.kh/) |
| Type / province | Confirmed (S only) | Public; governing board includes the education, finance and industry ministries. No official page states "public" | S: [Wikipedia](https://en.wikipedia.org/wiki/Institute_of_Technology_of_Cambodia) |
| Website | Confirmed | https://itc.edu.kh | O: [ITC home](https://itc.edu.kh/) |
| Address | Confirmed | PO Box 86, Russian Federation Blvd, Sangkat Teuklaak 1, Khan Toul Kork, 120404, Phnom Penh. OSM's Khmer label says Kim Il Sung Blvd / Phsar Depou 1; use the official text | O: [ITC home](https://itc.edu.kh/); OSM: [way 1304727050](https://www.openstreetmap.org/way/1304727050) |
| Coordinates | Confirmed | 11.5706, 104.8980 (held 11.5706, 104.8983 is within about 30 m) | OSM: [way 1304727050](https://www.openstreetmap.org/way/1304727050) |
| Founded | Confirmed | 1964 (as ITSAKS, the Khmer-Soviet Friendship technical institute) | O: [ITC Overview](https://itc.edu.kh/about-institute-of-technology-of-cambodia); WD: [Q11812055](https://www.wikidata.org/wiki/Q11812055) |
| Fields | Confirmed / Unverified | engineering and information-technology confirmed (Information and Communication Engineering). computer-science is only inferred; there is no department of that name. Degrees are Engineering and Technician degrees | O: [ITC home](https://itc.edu.kh/); O: [ITC Overview](https://itc.edu.kh/about-institute-of-technology-of-cambodia) |
| Other sites | Unverified | The Campuses page has headings for Tbong Khmum, Kampong Cham and Kep. Type (campus or research station) and addresses are unknown | O: [ITC Campuses](https://itc.edu.kh/campuses) |

**Royal University of Law and Economics (RULE)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name | Confirmed | Royal University of Law and Economics (RULE) | O: [RULE home](https://rule.edu.kh/) |
| Khmer name | Confirmed | សាកលវិទ្យាល័យភូមិន្ទនីតិសាស្ត្រ និងវិទ្យាសាស្ត្រសេដ្ឋកិច្ច | O: [RULE home](https://rule.edu.kh/) |
| Type / province | Confirmed | Public administrative institution (Sub-decree 89 of 27 July 2007), Phnom Penh | O: [RULE History](https://rule.edu.kh/home/history) |
| Website | Confirmed (prefer no-www) | https://rule.edu.kh. The www form returned HTTP 406 to non-browser clients | O: [RULE home](https://rule.edu.kh/) |
| Address | New | Preah Monivong Blvd, Sangkat Tonle Bassac, Khan Chamkarmon. OSM places it in Boeung Trabek; use the official text | O: [RULE Contact](https://rule.edu.kh/home/contact_us); OSM: [way 168544829](https://www.openstreetmap.org/way/168544829) |
| Coordinates | **Corrected** | **11.5357, 104.9248** (held 11.5571, 104.9262 is about 2.4 km off). WD gives 11.53579, 104.92512 | OSM: [way 168544829](https://www.openstreetmap.org/way/168544829); WD: [Q7374954](https://www.wikidata.org/wiki/Q7374954) |
| Founded | New | 1949 (National Institute of Law and Economics); became RULE in 2003 | O: [RULE History](https://rule.edu.kh/home/history); WD: [Q7374954](https://www.wikidata.org/wiki/Q7374954) |
| Fields | Corrected (add) | Add tourism-hospitality and information-technology (IT, Informatic Economics). Confirmed: law, business-administration, accounting-finance | O: [RULE home](https://rule.edu.kh/) |

**University of Health Sciences (UHS)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name | Confirmed (S) | University of Health Sciences (UHS). The homepage shows mainly "UHS" and the Khmer name | O: [UHS home](https://www.uhs.edu.kh/); S: [Wikipedia](https://en.wikipedia.org/wiki/University_of_Health_Sciences_(Cambodia)) |
| Khmer name | Confirmed | សាកលវិទ្យាល័យវិទ្យាសាស្ត្រសុខាភិបាល | O: [UHS home](https://www.uhs.edu.kh/) |
| Type / province | Confirmed (S) | Public; became a public administrative institution in 2001 | S: [Wikipedia](https://en.wikipedia.org/wiki/University_of_Health_Sciences_(Cambodia)) |
| Website | Confirmed | https://www.uhs.edu.kh (slow or bot-filtered; direct curl timed out) | O: [UHS home](https://www.uhs.edu.kh/) |
| Address | Confirmed | Campus 1: No. 73 Preah Monivong Blvd, Sangkat Srah Chak, Khan Daun Penh (ទីតាំងទី១ លេខ៧៣ មហាវិថីព្រះមុនីវង្ស សង្កាត់ ស្រះចក ខណ្ឌដូនពេញ). Campus 2: No. 301 Blvd 271, Sangkat Tumnob Tuek | O: [UHS home](https://www.uhs.edu.kh/) |
| Coordinates | Corrected (low precision) | 11.5741, 104.9170 (held 11.5717, 104.9203 is about 400 m off). An OSM bus stop named after UHS is at 11.5734, 104.9178. Campus 2 OSM: 11.5440, 104.9065 | WD: [Q7895484](https://www.wikidata.org/wiki/Q7895484); OSM: [node 3147270760](https://www.openstreetmap.org/node/3147270760); OSM: [way 453430433](https://www.openstreetmap.org/way/453430433) |
| Founded | New | 1946 (Royal School for Medical Officers); the site marks its 80th anniversary, 1946–2026 | O: [UHS home](https://www.uhs.edu.kh/); WD: [Q7895484](https://www.wikidata.org/wiki/Q7895484) |
| Fields | Confirmed | medicine. Other faculties with no slug: Pharmacy, Dentistry, Public Health, Nursing & Midwifery, Allied Health | O: [UHS home](https://www.uhs.edu.kh/) |

**Royal University of Fine Arts (RUFA)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name | Confirmed | Royal University of Fine Arts (RUFA) | O: [RUFA home](https://www.rufa.edu.kh/) |
| Khmer name | Confirmed | សាកលវិទ្យាល័យភូមិន្ទវិចិត្រសិល្បៈ | O: [RUFA History](https://www.rufa.edu.kh/Kh_About/Kh_Rufa_History.html) |
| Type / province | Inferred | Public, as a royal university created by royal decree. Supervising ministry unsourced | O: [RUFA History](https://www.rufa.edu.kh/Kh_About/Kh_Rufa_History.html) |
| Website | Confirmed (dated) | https://www.rufa.edu.kh. Static HTML, legacy camnet.com.kh email, points to Facebook for news | O: [RUFA home](https://www.rufa.edu.kh/) |
| Address | Confirmed | Building 72, corner of Preah Ang Yukanthor St (19) and St 178, Sangkat Chey Chumneas, Khan Daun Penh (Khmer text on the contact page) | O: [RUFA Contact](https://www.rufa.edu.kh/kh_contact.html) |
| Coordinates | Corrected | 11.5651, 104.9282 (held 11.5665, 104.9296 is about 200 m off). WD gives 11.565119, 104.928131 | OSM: [way 168556669](https://www.openstreetmap.org/way/168556669); WD: [Q7374953](https://www.wikidata.org/wiki/Q7374953) |
| Founded | New | 1917 (arts school, royal decree); university by decree in 1965; "Royal" name in 1994. WD lists both 1917 and 1989 | O: [RUFA History](https://www.rufa.edu.kh/Kh_About/Kh_Rufa_History.html) |
| Fields | Confirmed | architecture (4-year bachelor). Other faculties: Archaeology, Plastic Arts, Music, Choreographic Arts | O: [RUFA Architecture](https://www.rufa.edu.kh/kh_faculty_architecture.html) |
| Possible site | Unverified | An OSM feature named RUFA in Prek Leap, Chroy Changvar (11.6431, 104.9160) is not mentioned officially | OSM: [way 1203006138](https://www.openstreetmap.org/way/1203006138) |

**Royal University of Agriculture (RUA)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name | Confirmed | Royal University of Agriculture (RUA) | O: [RUA home](https://www.rua.edu.kh/) |
| Khmer name | **Corrected** | **សាកលវិទ្យាល័យភូមិន្ទកសិកម្ម**. The held "…កសិកសាស្ត្រ" was found nowhere | O: [RUA home](https://www.rua.edu.kh/); WD: [Q7374951](https://www.wikidata.org/wiki/Q7374951) |
| Type / province | Confirmed (S) | Public, operated by the Ministry of Agriculture, Forestry and Fisheries (MAFF) | S: [Wikipedia](https://en.wikipedia.org/wiki/Royal_University_of_Agriculture) |
| Website | Confirmed | https://www.rua.edu.kh | O: [RUA home](https://www.rua.edu.kh/) |
| Address | Corrected | "Sangkat/Khan Dangkor, Phnom Penh". The held "Chamkar Daung" does not appear on the official pages fetched. OSM gives Phum Khva | O: [RUA home](https://www.rua.edu.kh/); OSM: [way 44675931](https://www.openstreetmap.org/way/44675931) |
| Coordinates | Corrected | 11.5118, 104.9004 (held 11.5130, 104.8985 is about 250 m off). WD gives 11.5132, 104.9017 | OSM: [way 44675931](https://www.openstreetmap.org/way/44675931); WD: [Q7374951](https://www.wikidata.org/wiki/Q7374951) |
| Founded | New (S/WD only) | 1964, as the Royal University of Agronomy Science | S: [Wikipedia](https://en.wikipedia.org/wiki/Royal_University_of_Agriculture); WD: [Q7374951](https://www.wikidata.org/wiki/Q7374951) |
| Fields | Confirmed | agriculture. Optional: engineering (Agricultural Biosystems Engineering). Other: Veterinary Medicine, Forestry, Fisheries, Agro-Industry, Land Management | O: [RUA Bachelor degree](https://www.rua.edu.kh/menus/21?pageId=26) |

**National University of Management (NUM)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name | Confirmed | National University of Management (NUM) | O: [NUM home](https://numuniversity.com/) |
| Khmer name | Confirmed | សាកលវិទ្យាល័យជាតិគ្រប់គ្រង | O: [NUM home](https://numuniversity.com/) |
| Type / province | Confirmed | Public institution (ស្ថាប័នសាធារណៈ), Phnom Penh | O: [NUM About](https://numuniversity.com/about-num/) |
| Website | **Corrected** | **https://numuniversity.com**. www.num.edu.kh returns 301 to it; email stays @num.edu.kh | O: [NUM home](https://numuniversity.com/) |
| Address | Confirmed | Main (Central/Wat Phnom) campus: Street 96 (Christopher Howes), Khan Daun Penh. Second campus: Phum/Sangkat Veal Sbov, Khan Chbar Ampov | O: [NUM Support & Contact](https://numuniversity.com/support-contact/) |
| Coordinates | Corrected | 11.5748, 104.9185 (held 11.5762, 104.9215 is about 360 m off). WD gives 11.5746, 104.919. No point for Veal Sbov | OSM: [way 222340961](https://www.openstreetmap.org/way/222340961); WD: [Q6979258](https://www.wikidata.org/wiki/Q6979258) |
| Founded | New | 1983 (Economics Institute) | O: [NUM About](https://numuniversity.com/about-num/) |
| Fields | Corrected (add) | Add law (Bachelor of Law, iLAW) and english-languages (English Literature). Confirmed: business-administration, accounting-finance, information-technology, tourism-hospitality | O: [NUM Majors & Programs](https://numuniversity.com/major-program-num/) |

**National Polytechnic Institute of Cambodia (NPIC)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name | Confirmed | National Polytechnic Institute of Cambodia (NPIC) | O: [NPIC home](https://npic.edu.kh/) |
| Khmer name | Confirmed | វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា | O: [NPIC home](https://npic.edu.kh/) |
| Type / province | Inferred | Public, supervised by the Ministry of Labour and Vocational Training (MLVT), not MoEYS. The board is chaired by an MLVT Secretary of State | O: [NPIC About](https://npic.edu.kh/corporate/about/about/) |
| Website | Confirmed (prefer no-www) | https://npic.edu.kh (www redirects) | O: [NPIC home](https://npic.edu.kh/) |
| Address | Confirmed | Phum Prey Popel, Sangkat Samraong Kraom, Khan Por Sen Chey, near Wat Poun Phnom (Khmer text on the homepage) | O: [NPIC home](https://npic.edu.kh/) |
| Coordinates | **Unverified** | Held 11.5375, 104.8335 has no source. The only OSM feature is at 11.5982, 104.8007 (about 7 km away), tagged Sangkat Kouk Roka, which conflicts with the official sangkat. WD has none | OSM: [way 256926665](https://www.openstreetmap.org/way/256926665); WD: [Q25679574](https://www.wikidata.org/wiki/Q25679574) |
| Founded | New | 2005 (homepage counter "established since") | O: [NPIC home](https://npic.edu.kh/); WD: [Q25679574](https://www.wikidata.org/wiki/Q25679574) |
| Fields | Unverified | Levels: technical bachelor, master's and PhD of technology. Department names are rendered by JavaScript and were not extracted, so engineering and information-technology remain inferred | O: [NPIC home](https://npic.edu.kh/) |

### Provincial public universities: three renames break the old domains

The four provincial public universities show the biggest drift, because three of them were upgraded to "National University" status. Their old domains (ubb.edu.kh, mcu.edu.kh and csuk.edu.kh) failed DNS lookup on 13 November 2026. **Keeping the old names and links would send students to dead websites.** NUBB is also the weakest-sourced entry in the starter list: its official site returns HTTP 403 to automated fetches. Its Khmer name, programmes and official address therefore still rest on OSM and secondary sources.

**University of Battambang → National University of Battambang (NUBB)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name | **Corrected** | **National University of Battambang (NUBB)**. Renamed in 2020 per a W source only | OSM: [way 318915684](https://www.openstreetmap.org/way/318915684); S: [ALiSEA member page](https://ali-sea.org/alisea-member/university-of-battambang-ubb); W: [uni2study](https://www.uni2study.com/universities/cambodia/national-university-of-battambang) |
| Khmer name | Unverified | Probably សាកលវិទ្យាល័យជាតិបាត់ដំបង, but no source retrieved. Do not publish | none |
| Type / province | Confirmed | Public, Battambang | W: [uni2study](https://www.uni2study.com/universities/cambodia/national-university-of-battambang) |
| Website | **Corrected** | **https://nubb.edu.kh** (exists; HTTP 403 to bots). ubb.edu.kh is dead | OSM: [way 318915684](https://www.openstreetmap.org/way/318915684); S: [IRD partner listing](https://lab.ird.fr/en/partenaire/show/bmtTZzRkJTJGRFViU3I3UjglMkJ6RGtVaXJ3SG1ncnFkUEdUNGl2MWJtZTJIdThneCUyQjlOeEJ5ZDVUYmd0bTklMkZSUlVRJTJGZ1N5Q2thRTdLQXpXenBCNDhnUk1BJTNEJTNE) |
| Address | Corrected (non-official) | Street 713, Sangkat Preaek Preah Sdach, Battambang City. The held "National Road 5" is not supported | OSM: [way 318915684](https://www.openstreetmap.org/way/318915684); W: [EduRank](https://edurank.org/uni/university-of-battambang/) |
| Coordinates | Corrected | 13.0853985, 103.2200228 | OSM: [way 318915684](https://www.openstreetmap.org/way/318915684) |
| Founded | New (W) | 2007. A blog cites Sub-decree 26 of 21 March 2007 | W: [GMI Post](https://gmipost.com/the-national-university-of-battambang-advancing-education-and-innovation); W: [blog](https://mylifeatbtb.blogspot.com/2025/12/national-university-of-battambang.html) |
| Fields | Corrected (remove law) | Areas of expertise: agriculture, information technology, electrics/electronics & automation, education. **Law is unsupported.** Business and tourism come from search-summary faculty names only | W: [GMI Post](https://gmipost.com/the-national-university-of-battambang-advancing-education-and-innovation) |

**Svay Rieng University (SRU)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name / website | Confirmed | Svay Rieng University (SRU), https://www.sru.edu.kh | O: [SRU home](https://www.sru.edu.kh) |
| Khmer name | Unverified (W matches held) | សាកលវិទ្យាល័យស្វាយរៀង; not on fetched official pages | W: [uniRank](https://www.unirank.org/kh/uni/សាកលវិទ្យាល័យស្វាយរៀង) |
| Type / province | Confirmed (implicit) | Public; founded under the provincial governor. Svay Rieng | O: [SRU history p.2](https://sru.edu.kh/wpostahs-slider-category/sru-history/page/2/) |
| Address | Confirmed | National Road No. 1, Phumi Chambak, Sangkat Chek, Svay Rieng City | O: [SRU Contact](https://www.sru.edu.kh/contact-us/) |
| Coordinates | **Corrected** | **11.1000688, 105.7669733** (held about 5 km off) | OSM: [way 388168084](https://www.openstreetmap.org/way/388168084) |
| Founded | New | 2005 (opened 27 May 2005; inaugurated 25 Jan 2006; a Wikipedia list says 2006) | O: [SRU history p.2](https://sru.edu.kh/wpostahs-slider-category/sru-history/page/2/); S: [Wikipedia list](https://en.wikipedia.org/wiki/List_of_universities_in_Cambodia) |
| Fields | Corrected | agriculture, business-administration, accounting-finance, computer-science (replace "IT"; the BSc is in Computer Science), english-languages. Engineering department announced in 2018 | O: [SRU Bachelors](https://www.sru.edu.kh/academic/university-programmes/bachelors/); O: [SRU history](https://sru.edu.kh/wpostahs-slider-category/sru-history/) |

**Meanchey University → National Meanchey University (NMU)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name | **Corrected** | **National Meanchey University (NMU)** (in the site's social URLs; not a text heading) | O: [nmu.edu.kh](https://nmu.edu.kh); W: [uniRank](https://www.unirank.org/kh/uni/national-meanchey-university/) |
| Khmer name | **Corrected** | **សាកលវិទ្យាល័យជាតិមានជ័យ** (abbreviation ស.ជ.ម) | O: [nmu.edu.kh](https://nmu.edu.kh) |
| Type / province | Confirmed | Public (sub-decree establishment), Banteay Meanchey | O: [nmu.edu.kh](https://nmu.edu.kh) |
| Website | **Corrected** | **https://nmu.edu.kh**; mcu.edu.kh is dead | O: [nmu.edu.kh](https://nmu.edu.kh) |
| Address | Confirmed | National Road 5, Banoy Village, Sangkat Tuek Thla, Serei Saophoan City (ផ្លូវជាតិលេខ៥ ភូមិបាណយ សង្កាត់ទឹកថ្លា ក្រុងសិរីសោភ័ណ ខេត្តបន្ទាយមានជ័យ) | O: [nmu.edu.kh](https://nmu.edu.kh) |
| Coordinates | Corrected | 13.5807594, 102.9285518 (the OSM feature still carries the old name) | OSM: [way 991909153](https://www.openstreetmap.org/way/991909153) |
| Founded | New | 2007 (Sub-decree 20 of 20 May 2007) | O: [nmu.edu.kh](https://nmu.edu.kh) |
| Fields | Inferred from faculties | agriculture, business-administration, tourism-hospitality, information-technology, english-languages | O: [nmu.edu.kh](https://nmu.edu.kh) |

**Chea Sim University of Kamchaymear → National University of Cheasim Kamchaymear (NUCK)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name | **Corrected** | **National University of Cheasim Kamchaymear (NUCK)** | O: [nuck.edu.kh](https://nuck.edu.kh) |
| Khmer name | **Corrected** | **សាកលវិទ្យាល័យជាតិជាស៊ីមកំចាយមារ** | O: [nuck.edu.kh](https://nuck.edu.kh) |
| Type / province | Confirmed | Public, Prey Veng. Formerly Maharishi Vedic University | O: [nuck.edu.kh](https://nuck.edu.kh); ODC-GIS: [ODC GeoJSON](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson) |
| Website | **Corrected** | **https://nuck.edu.kh**; csuk.edu.kh (still cited by WHED) is dead | O: [nuck.edu.kh](https://nuck.edu.kh); S: [WHED](https://www.whed.net/institutions/IAU-002671) |
| Address | New | National Road 8, Thnal Keng Village, Smoang Cheung Commune, Kamchaymear District | O: [nuck.edu.kh](https://nuck.edu.kh) |
| Coordinates | Corrected | 11.5728893, 105.6558649 (held 11.58, 105.67) | OSM: [way 391142672](https://www.openstreetmap.org/way/391142672) |
| Founded | New (conflict) | 1993 per the official site; directories say 1991 | O: [nuck.edu.kh](https://nuck.edu.kh) |
| Fields | Corrected (remove education) | agriculture, business-administration, english-languages. **No faculty supports "education".** Header lists "Kamchaymear, Kampong Cham, Prey Veng"; whether these are campuses is unclear | O: [nuck.edu.kh](https://nuck.edu.kh) |

### Private starter universities: two Khmer names, one address and several majors need fixing

The seven private starters are stable institutions with live sites. **PUC's main campus is at No. 19E Street 380 in Boeung Keng Kang, not on Norodom Boulevard. No source supports the held PUC coordinate.** **BBU's Khmer name is សាកលវិទ្យាល័យបៀលប្រាយ, not ប៊ីលប្រាយ.** BBU is also the only starter whose founding year could not be confirmed from an official source.

**Norton University (NU)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English / Khmer name | Confirmed | Norton University; សាកលវិទ្យាល័យន័រតុន | S: [Wikipedia](https://en.wikipedia.org/wiki/Norton_University); OSM: [way 195099308](https://www.openstreetmap.org/way/195099308) |
| Type / province / website | Confirmed | Private, Phnom Penh, https://www.norton-u.com | O: [Norton home](https://www.norton-u.com) |
| Address | Confirmed | St. Keo Chenda, Sangkat/Khan Chroy Changvar (main). A downtown campus exists; no address published | O: [Norton home](https://www.norton-u.com); O: [Norton Campus](https://www.norton-u.com/about/campus) |
| Coordinates | Corrected | 11.5874318, 104.9298822 (held 11.588, 104.933). Wikipedia gives 11.5880, 104.9301 | OSM: [way 195099308](https://www.openstreetmap.org/way/195099308) |
| Founded | New | 1996 (began); sub-decree 18 Sept 1997 | O: [Norton About](https://www.norton-u.com/about); O: [Government Recognition](https://www.norton-u.com/about/government-recognition) |
| Fields | Unverified (partly) | english-languages and computer-science fit the college names. Business and architecture are unverified. Units include a Faculty of Health Sciences | O: [Norton home](https://www.norton-u.com) |

**Paññāsāstra University of Cambodia (PUC)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English / Khmer name | Confirmed | Paññāsāstra University of Cambodia; សាកលវិទ្យាល័យបញ្ញាសាស្ត្រកម្ពុជា | S: [Wikipedia](https://en.wikipedia.org/wiki/Pa%C3%B1%C3%B1%C4%81s%C4%81stra_University_of_Cambodia); OSM: [way 447135704](https://www.openstreetmap.org/way/447135704) |
| Type / province / website | Confirmed | Private, Phnom Penh, https://www.puc.edu.kh | O: [PUC home](https://www.puc.edu.kh) |
| Address | **Corrected** | **No. 19E Street 380, Sangkat Boeung Keng Kang I** (main). Other Phnom Penh campuses: No. 42 St 432 Toul Tumpoung I; No. 21 St 112 Phsar Depo 3; No. 89 St 313 Boeung Kak II | O: [PUC Campuses](https://www.puc.edu.kh/campuses/); O: [PUC Contact](https://www.puc.edu.kh/contact-us/) |
| Coordinates | **Unverified** | Held 11.5546, 104.9286 has no source. The OSM "Paññāsāstra" node is a traffic signal. Only the Toul Kork campus is mapped: 11.5730696, 104.8904478 | OSM: [way 447135704](https://www.openstreetmap.org/way/447135704) |
| Founded | New (S) | Established 1997, opened 2000 | S: [Wikipedia](https://en.wikipedia.org/wiki/Pa%C3%B1%C3%B1%C4%81s%C4%81stra_University_of_Cambodia) |
| Fields | Confirmed | business-administration, accounting-finance, law (LL.B), computer-science, information-technology, english-languages, education, architecture, engineering (civil), tourism-hospitality | O: [PUC Majors](https://www.puc.edu.kh/majors/) |

**American University of Phnom Penh (AUPP)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English / Khmer name | Confirmed | American University of Phnom Penh; សាកលវិទ្យាល័យអាមេរិកាំងភ្នំពេញ | S: [Wikipedia](https://en.wikipedia.org/wiki/American_University_of_Phnom_Penh) |
| Type / province / website | Confirmed | Private, Phnom Penh, https://www.aupp.edu.kh | O: [AUPP home](https://www.aupp.edu.kh) |
| Address | Confirmed | #278H, Street 201R, Kroalkor Village, Sangkat Kilometer 6, Khan Russey Keo | O: [AUPP home](https://www.aupp.edu.kh) |
| Coordinates | Corrected | 11.6154843, 104.9013996. Wikipedia's 11.577139, 104.8931917 matches an older Tuol Kork site; do not use it | OSM: [way 632107004](https://www.openstreetmap.org/way/632107004); OSM: [node 4531138920](https://www.openstreetmap.org/node/4531138920) |
| Founded | Confirmed | August 2013 | S: [Wikipedia](https://en.wikipedia.org/wiki/American_University_of_Phnom_Penh) |
| Fields | Corrected (remove architecture) | business-administration, law, computer-science, information-technology. **Architecture is unsupported.** | O: [AUPP home](https://www.aupp.edu.kh); S: [Wikipedia](https://en.wikipedia.org/wiki/American_University_of_Phnom_Penh) |

**Build Bright University (BBU)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name / website | Confirmed | Build Bright University, https://www.bbu.edu.kh (JavaScript app) | O: [BBU EN locale](https://www.bbu.edu.kh/locales/en/translation.json) |
| Khmer name | **Corrected** | **សាកលវិទ្យាល័យបៀលប្រាយ** (not ប៊ីលប្រាយ) | O: [BBU Khmer locale](https://www.bbu.edu.kh/locales/kh/translation.json); S: [Wikipedia](https://en.wikipedia.org/wiki/Build_Bright_University) |
| Type / province | Confirmed | Private, Phnom Penh main campus | S: [Wikipedia](https://en.wikipedia.org/wiki/Build_Bright_University) |
| Address | Unverified (S) | Phnom Penh Center, Sothearos Blvd, Sangkat Tonle Basac, Khan Chamkar Morn (news listing, not official) | S: [Phnom Penh Post](https://www.phnompenhpost.com/post-plus/i-wantto-study-build-bright-university) |
| Coordinates | Corrected | 11.5532632, 104.9338775 (held 11.553, 104.917 is about 1.8 km west) | OSM: [node 441989715](https://www.openstreetmap.org/node/441989715) |
| Founded | **Unverified** | No official year. A Siem Reap study-centre site cites a 2002 sub-decree; an aggregator says 2000 | W: [BBU SR study center](https://fbmbbusr.yolasite.com) |
| Fields | Inferred from 7 faculties | business-administration, agriculture, law, tourism-hospitality, computer-science, information-technology, engineering, architecture, english-languages | O: [BBU EN locale](https://www.bbu.edu.kh/locales/en/translation.json) |

**University of Puthisastra (UP)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English name / website | Confirmed | University of Puthisastra, https://www.puthisastra.edu.kh | O: [UP home](https://www.puthisastra.edu.kh) |
| Khmer name | Confirmed | សាកលវិទ្យាល័យពុទ្ធិសាស្ត្រ (Wikipedia and OSM differ only in subscript order) | S: [Wikipedia](https://en.wikipedia.org/wiki/University_of_Puthisastra); OSM: [way 252393301](https://www.openstreetmap.org/way/252393301) |
| Type / province | Confirmed | Private, Phnom Penh, single campus | O: [UP About](https://www.puthisastra.edu.kh/about-us/) |
| Address | New | #55, Street 180-184, Sangkat Boeung Raing, Khan Daun Penh | O: [UP home](https://www.puthisastra.edu.kh) |
| Coordinates | Corrected | 11.5625558, 104.9205662 (held 11.5641, 104.9205) | OSM: [way 252393301](https://www.openstreetmap.org/way/252393301) |
| Founded | Confirmed | 2007 (sub-decree 15 Nov 2007 per Wikipedia) | O: [UP About](https://www.puthisastra.edu.kh/about-us/); S: [Wikipedia](https://en.wikipedia.org/wiki/University_of_Puthisastra) |
| Fields | Corrected (remove business) | medicine (plus Pharmacy, Dentistry, Nursing & Midwifery), computer-science/information-technology (Science & Technology), english-languages. **Business is unsupported.** | O: [UP home](https://www.puthisastra.edu.kh) |

**Kirirom Institute of Technology (KIT)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English / Khmer name | Confirmed | Kirirom Institute of Technology; វិទ្យាស្ថានបច្ចេកវិទ្យាគិរីរម្យ | S: [Wikipedia](https://en.wikipedia.org/wiki/Kirirom_Institute_of_Technology) |
| Type / province / website | Confirmed | Private, Kampong Speu, https://www.kit.edu.kh (kit.edu.kh redirects). New owner and chairman since 2025 | O: [KIT About](https://www.kit.edu.kh/about-us); S: [Cambodia Investment Review](https://cambodiainvestmentreview.com/2025/09/29/kirirom-institute-of-technology-welcomes-new-owner-and-chairman-kiran-reddy/) |
| Address | Confirmed | Inside Kirirom National Park; Chambak Commune, Phnom Sruoch District | O: [KIT About](https://www.kit.edu.kh/about-us); S: [Wikipedia](https://en.wikipedia.org/wiki/Kirirom_Institute_of_Technology) |
| Coordinates | Confirmed | 11.31472, 104.06722 (Wikipedia). WD gives 11.3151, 104.0675 | S: [Wikipedia](https://en.wikipedia.org/wiki/Kirirom_Institute_of_Technology); WD: [Q63348401](https://www.wikidata.org/wiki/Q63348401) |
| Founded | Confirmed | October 2014 | O: [KIT About](https://www.kit.edu.kh/about-us) |
| Fields | Confirmed | computer-science (Software Engineering), tourism-hospitality (Tourism Management, 2019), architecture (Planning & Design, 2021). information-technology is acceptable but secondary | O: [KIT Academics](https://www.kit.edu.kh/academics) |

**Angkor University (AU)**

| Field | Status | Sourced value | Source |
|---|---|---|---|
| English / Khmer name, website | Confirmed | Angkor University (A.U.); សាកលវិទ្យាល័យអង្គរ; https://www.angkor.edu.kh | O: [Angkor University](https://www.angkor.edu.kh) |
| Type / province | Confirmed | Private, Siem Reap | O: [Angkor University](https://www.angkor.edu.kh) |
| Address | New | Borey Seang Nam, Khnar Village, Sangkat Chreav, Siem Reap City | O: [Angkor University](https://www.angkor.edu.kh) |
| Coordinates | Corrected | 13.3507706, 103.8920117 (a duplicate OSM way sits at 13.3505995, 103.8923833) | OSM: [way 948201546](https://www.openstreetmap.org/way/948201546); OSM: [way 323319993](https://www.openstreetmap.org/way/323319993) |
| Founded | New | 2004 (sub-decree of 23 July 2004) | O: [Angkor University](https://www.angkor.edu.kh) |
| Fields | Corrected (broader) | computer-science, engineering, architecture, business-administration, accounting-finance, tourism-hospitality, law, english-languages, agriculture. Public health and nursing have no slug | O: [Angkor University](https://www.angkor.edu.kh) |

## Eleven public additions span four ministries, not just MoEYS

The strongest new public entries are specialist institutes that award bachelor's degrees under ministries other than MoEYS. These include MAFF for agriculture, MLVT for technical training and business, and the Ministry of Post and Telecommunications (MPTC) for CADT. That matters for the directory's data model: a single "ministry = MoEYS" assumption would be wrong for NPIC, RUA, NIA, KNIA, NTTI, NIB, NPIA and CADT. Nine of the eleven are high confidence. NPIA's majors could not be read, and Preah Kossomak Polytechnic Institute has no working website. Coordinates for these institutions come mostly from the 2018 ODC-GIS dataset. Those points were derived from Google Maps, so spot-check them before publishing.

| Institution (EN / KH) | Type, ministry, address, website, founding | Coordinates | Fields (slugs) | Confidence |
|---|---|---|---|---|
| **Prek Leap National Institute of Agriculture (NIA)** / វិទ្យាស្ថានជាតិកសិកម្មព្រែកលៀប | Public administrative establishment (Sub-decree 147, 25 Sept 2019), under MAFF. Sangkat Prek Leap, Khan Chroy Changva, along NR6. https://nia.edu.kh/ (old pnsa.edu.kh is dead). Roots 1948; agricultural training since 1951 (O: [NIA About](https://nia.edu.kh/about-us.html); O: [NIA home](https://nia.edu.kh/)) | 11.64125, 104.91911 (ODC-GIS: [GeoJSON](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson)) | agriculture, engineering, information-technology. Other: veterinary medicine, land administration, forestry, fisheries, food & nutrition (O: [NIA Academic](https://nia.edu.kh/academic.html)) | High |
| **Kampong Cham National Institute of Agriculture (KNIA)** / វិទ្យាស្ថានជាតិកសិកម្មកំពង់ចាម | Public (Sub-decree 146, 25 Sept 2019). MAFF technical and MEF financial guardianship (O: [ODC law record](https://data.opendevelopmentcambodia.net/laws_record/sub-decree-no-146-on-the-establishment-of-the-kampong-cham-national-institute-of-agriculture-is-an-)). Village 6, Sangkat Veal Vong, Kampong Cham. https://knia.edu.kh/. Roots in the University of Kampong Cham, 1962 (O: [KNIA home](https://knia.edu.kh/)) | 11.99479, 105.45335 (ODC-GIS) | agriculture, engineering (agricultural). Other: animal science & vet medicine, fisheries, agricultural economics (O: [KNIA home](https://knia.edu.kh/)) | High |
| **National Technical Training Institute (NTTI)** / វិទ្យាស្ថានជាតិបណ្តុះបណ្តាលបច្ចេកទេស | Public, MLVT. Russian Blvd, Sangkat Teuk Thla, Khan Sen Sok. https://www.ntti.edu.kh/. Founded 1963 per the director's message; ODC and Wikipedia say 1999, probably the year it became NTTI (O: [NTTI About](https://www.ntti.edu.kh/home/about); O: [NTTI home](https://www.ntti.edu.kh/)) | 11.56742, 104.87670 (ODC-GIS) | engineering, information-technology, architecture (O: [NTTI home](https://www.ntti.edu.kh/)) | High |
| **National Institute of Business (NIB)** / វិទ្យាស្ថានជាតិពាណិជ្ជសាស្រ្ដ | Public, under MLVT since Sub-decree 37 (2004). Founded 1979; HEI since 2001; ACC-accredited (O: [NIB History](https://www.nib.edu.kh/history.php)). https://www.nib.edu.kh/. The official site says only "Phnom Penh"; ODC gives Sangkat Steung Mean Chey, Khan Mean Chey | 11.53746, 104.88736 (ODC-GIS) | business-administration, accounting-finance, information-technology, computer-science, english-languages (Business English) (O: [NIB home](https://www.nib.edu.kh/)) | High (address Medium) |
| **Cambodia Academy of Digital Technology (CADT)** / បណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា | Public administrative institution under MPTC, with MEF as financial guardian (O: [Royal Decree 0121/003](https://data.opendevelopmentcambodia.net/laws_record/royal-decree-no-0121-003-on-the-establishment-of-the-cambodia-academy-of-digital-technology-as-a-pu/resource/783a4265-99d1-4952-a172-e4b3c9f63f9d)). Bridge 2, NR6A, Sangkat Prek Leap, Khan Chroy Changva. https://cadt.edu.kh/ (O: [CADT About](https://cadt.edu.kh/about/)). Founded 2014 as NIPTICT; CADT since 2021 (O: [CADT 10-year page](https://cadt.edu.kh/?p=6587)) | Not sourced (the ODC point is the old NIPTICT site) | computer-science, information-technology, engineering, business-administration (O: [CADT Admission](https://cadt.edu.kh/academic/admission/)) | High |
| **University of Heng Samrin Thbongkhmum (UHST)** / សាកលវិទ្យាល័យហេងសំរិនត្បូងឃ្មុំ (Khmer name seen only in a news hashtag) | Public, MoEYS. Sub-decree 24 of 5 Feb 2016; ODC's 2014 is overridden by the official date (O: [UHST History](https://www.uhst.edu.kh/about-us/history)). Nikom Leu Village, Sralab Commune, Tbong Khmum District. https://www.uhst.edu.kh/ (O: [UHST home](https://www.uhst.edu.kh/)) | 11.89707, 105.79993 (ODC-GIS) | business-administration, accounting-finance, agriculture, computer-science, information-technology, english-languages (2026–27 intake). Faculty pages also list civil law and engineering (O: [UHST Admission](https://www.uhst.edu.kh/study/admission); O: [Faculty 5](https://www.uhst.edu.kh/faculty/5); O: [Faculty 11](https://www.uhst.edu.kh/faculty/11)) | High |
| **National Institute of Physical Education and Sport (NIPES)** / វិទ្យាស្ថានជាតិអប់រំកាយនិងកីឡា | Public, MoEYS, founded 1988. St 598, Phum Lu, Sangkat Svay Pak, Khan Russey Keo (ផ្លូវ ៥៩៨ ភូមិលូ សង្កាត់ស្វាយប៉ាក ខណ្ឌឬស្សីកែវ). https://nipes.edu.kh/ (O: [NIPES home](https://nipes.edu.kh/)) | Not sourced | education (B.Ed. in Physical Education & Sport, 4 years) (O: [NIPES Study Program](https://nipes.edu.kh/academic/study-program/)) | High |
| **Phnom Penh Teacher Education College (PTEC)** / វិទ្យាស្ថានគរុកោសល្យរាជធានីភ្នំពេញ | Public, MoEYS; Sub-decree 73 of 22 May 2017 (O: [PTEC Background](https://www.ptec.edu.kh/ptec-background/)). St 271, Phum 11, Sangkat Teuk Laork 3, Khan Toul Kork. https://www.ptec.edu.kh/ (O: [PTEC home](https://www.ptec.edu.kh/)) | Not sourced | education (12+4 primary and lower-secondary teacher education). Entry is through MoEYS trainee recruitment | High |
| **Battambang Teacher Education College (BTEC)** / វិទ្យាស្ថានគរុកោសល្យបាត់ដំបង | Public, MoEYS (inferred). Sub-decree 72 of 2017; HEI status by Sub-decree 203 of 19 Oct 2021; roots 1979 (O: [BTEC History](https://btec.edu.kh/btec-history)). Romchek 4 Village, Sangkat Ratanak, Battambang City; Campus 2 at O'Khchay Village. https://btec.edu.kh/ (O: [BTEC home](https://btec.edu.kh/)) | Not sourced | education (B.Ed. 12+4) | High |
| **National Polytechnic Institute of Angkor (NPIA)** / វិទ្យាស្ថានជាតិពហុបច្ចេកទេសអង្គរ | Public, MLVT. Started 1992 as CEFP; NPIA since 2017 (O: [NPIA About](https://npia.edu.kh/about_us-en)). Samdech Vibol Panha Sok An road, 170509 Siem Reap. https://npia.edu.kh/ (O: [NPIA home](https://npia.edu.kh/)) | Not sourced | Not found. The programmes page returned 404; admissions mention a "Higher Diploma & Bachelor's" (O: [NPIA Admission](https://npia.edu.kh/Admission-en)) | Medium |
| **Preah Kossomak Polytechnic Institute (PPI)**, Khmer name not found | Public per ODC, founded 1965, Teuk Thla, Sen Sok. The listed site ppiedu.com did not respond. Ministry unverified (ODC-GIS: [GeoJSON](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson)) | 11.56586, 104.87848 (ODC-GIS) | Unverified: engineering, accounting-finance, business-administration, from a search snippet of a UNEVOC profile (S: [UNEVOC](https://connect.unevoc.unesco.org/home/Explore+the+UNEVOC+Network/lang=en/centre=492)) | Low |

Several public names should not be added. **The National Institute of Education** (វិទ្យាស្ថានជាតិអប់រំ, No. 123 Preah Norodom Blvd, Daun Penh) offers only BA+1/BA+2, French 12+2, master's and PhD routes, with no direct-entry bachelor's, so it fits a postgraduate or teacher-training listing at most (O: [NIE PRESET](https://nie.edu.kh/en/preset-program/)). The **Institute of Foreign Languages** is a unit of RUPP (ODC-GIS: [GeoJSON](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson)). The **Royal Academy of Cambodia** homepage mentions no bachelor's programmes (O: [RAC](https://rac.gov.kh/)). The Royal School of Administration (era.gov.kh) returned HTTP 502 and is a civil-service school. Saint Paul Institute and KIT are private, not public.

## Thirteen Phnom Penh private institutions are ready, four more are directory-only leads

The Phnom Penh private sector is the deepest pool. Eight candidates show strong recognition evidence on their own sites, either a sub-decree number or an ACC accreditation claim: CamTech, Paragon, UC, PPIU, AEU, CMU, AUB and IU (IU via Wikipedia). The other five show licensing only indirectly. The common weaknesses are coordinates and Khmer names. Only Paragon, CUS, IU and AUB have usable Wikidata points; OSM was not queried for this group. Khmer names were not found for CamTech, VANDA, AUB, CamEd or Limkokwing. No institution in this group has a Khmer-script address.

| Institution (EN / KH) | Recognition, address, website, founding | Coordinates | Fields (slugs) | Confidence |
|---|---|---|---|---|
| **CamTech University** (Cambodia University of Technology and Science), Khmer not found | Private not-for-profit; government approval March 2021 (O: [CamTech History](https://camtech.edu.kh/history/)). CamTech Street, Chroy Chongvar Satellite City, Sangkat Prek Ta Sek, Khan Chroy Changvar. https://www.camtech.edu.kh/ (O: [CamTech home](https://www.camtech.edu.kh/)) | Not sourced | computer-science, information-technology, engineering, architecture, business-administration (O: [CamTech Bachelor's](https://www.camtech.edu.kh/bp/)) | High |
| **Paragon International University** (formerly Zaman University) / សាកលវិទ្យាល័យអន្តរជាតិផារ៉ាហ្គន (S only) | ACC full accreditation claim (O: [Paragon Accreditation](https://www.paragoniu.edu.kh/accreditation/)). No. 8, St 315, Boeng Kak 1, Tuol Kork 12151. https://www.paragoniu.edu.kh/ (O: [Paragon home](https://www.paragoniu.edu.kh/)). Founded 2010; rebrand date conflicts (2018 vs 2019) (S: [Wikipedia](https://en.wikipedia.org/wiki/Paragon_International_University)) | 11.58253, 104.89818 (WD: [Q15987680](https://www.wikidata.org/wiki/Q15987680)) | architecture, engineering, computer-science, information-technology, accounting-finance, business-administration | High |
| **The University of Cambodia (UC)** / សាកលវិទ្យាល័យកម្ពុជា | Accredited (S: [Wikipedia](https://en.wikipedia.org/wiki/University_of_Cambodia)). Northbridge Road, Sangkat Toek Thla, Khan Sen Sok 12000. https://www.uc.edu.kh/ (O: [UC home](https://www.uc.edu.kh/)). Founded 2003 (WD: [Q1707654](https://www.wikidata.org/wiki/Q1707654)) | Not sourced (the WD point duplicates Norton's and conflicts with the address) | education, law, business-administration, english-languages (faculty level) | High |
| **Phnom Penh International University (PPIU)** / សាកលវិទ្យាល័យអន្តរជាតិភ្នំពេញ | ACC accreditation 2025–2030 badge; "EST. 2002". #56, Street 169, Sangkat Veal Vong, Khan 7 Makara. https://www.ppiu.edu.kh/ (O: [PPIU home](https://www.ppiu.edu.kh/)) | Not sourced | business-administration, accounting-finance, tourism-hospitality, law, information-technology, education | High |
| **Asia Euro University (AEU)** / សាកលវិទ្យាល័យ អាស៊ីអឺរ៉ុប | Accreditation Committee recognition no. គ.ទ.ក០១១២០៣២៣FA, valid 2023–2027. #826 Kampuchea Krom Blvd, Teuk Laak I, Toul Kork 12156. https://www.aeu.edu.kh/ (O: [AEU home](https://www.aeu.edu.kh/)). Sub-decree 05 of 19 Jan 2005 (S: [Wikipedia](https://en.wikipedia.org/wiki/Asia_Euro_University)) | Not sourced | english-languages, computer-science, information-technology, accounting-finance, law, business-administration, tourism-hospitality (degree level not stated per field) | High |
| **Cambodian Mekong University (CMU)** / សាកលវិទ្យាល័យមេគង្គកម្ពុជា | Sub-decree 40 of 22 May 2003. #9B Street 271, Sangkat Tek Thla, Khan Sen Sok 12102. https://www.mekong.edu.kh/ (cmu.edu.kh had an expired certificate) (O: [CMU official](https://www.mekong.edu.kh/)) | Not sourced (WD: [Q5025158](https://www.wikidata.org/wiki/Q5025158) has only 3 decimals) | business-administration, accounting-finance, tourism-hospitality, law, english-languages | High |
| **ACLEDA University of Business (AUB)**, Khmer not found | Sub-decree 13 (2016) made it AIB; Sub-decree 27 of 12 Feb 2024 made it AUB (O: [AUB profile](https://www.acleda-aib.edu.kh/tc/eng/profile)). https://www.aub.edu.kh/ (O: [AUB home](https://www.aub.edu.kh/)). #1397 Phnom Penh–Hanoi Friendship Blvd, Sangkat Khmuonh, Khan Sen Sok (S: [Wikipedia](https://en.wikipedia.org/wiki/ACLEDA_Institute_of_Business); O: [AIB Catalog 2020-21](https://acleda-aib.edu.kh/tc/assets/pdf_zip/AIB_Catalog_2020_2021_Eng.pdf)) | 11.6300195, 104.856084907 (WD: [Q108841557](https://www.wikidata.org/wiki/Q108841557)) | business-administration (specific majors not found) | Medium-High |
| **International University (IU)** / សាកលវិទ្យាល័យអន្តរជាតិ (S) | Nationally accredited, founded 2002 (S: [Wikipedia](https://en.wikipedia.org/wiki/International_University_(Cambodia))). https://www.iu.edu.kh/ (O: [IU home](https://www.iu.edu.kh/)). **Address conflict:** 35-41 St 582, Boeng Kak II, Tuol Kouk (S) vs Bldg 89-95, St 1011-1984, Phnom Penh Thmey, Sen Sok (W: [uni2study](https://www.uni2study.com/universities/cambodia/international-university-2)) | 11.57610556, 104.89698611 (WD: [Q3545832](https://www.wikidata.org/wiki/Q3545832)); fits Tuol Kork | medicine, agriculture (S). Other: nursing, dentistry, public health | Medium |
| **Cambodian University for Specialties (CUS)** / សាកលវិទ្យាល័យ ឯកទេស នៃកម្ពុជា | "Recognition" menu; ACC evaluation visit reported. Main campus in Toul Kork, no street address. https://www.cus.edu.kh/ (O: [CUS home](https://www.cus.edu.kh/)). Founded 2002 (WD only) | 11.59126, 104.899587 (WD: [Q16256278](https://www.wikidata.org/wiki/Q16256278)) | business-administration, accounting-finance, tourism-hospitality, law, english-languages, computer-science, information-technology, engineering (O: [CUS home](https://www.cus.edu.kh/)) | Medium-High |
| **BELTEI International University (BIU)** / សាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ | Links to a recognition sub-decree page (text not read). Campuses at Tuol Sleng, Chom Chao flyover and Tuol Pongro (a project); no street addresses. https://www.beltei.edu.kh/biu/ (O: [BELTEI IU](https://www.beltei.edu.kh/biu/)). Founding year conflicts: 2012 per W (W: [studyabroadaide](https://studyabroadaide.com/institutions/beltei-international-university/)) | Not sourced | business-administration, accounting-finance, law, education, tourism-hospitality, information-technology, engineering, architecture (faculty level) | Medium |
| **VANDA University** (formerly Vanda Institute), Khmer not found | ACC logo only. Main address not found (contact page 404). https://www.vanda.edu.kh/ (O: [VANDA home](https://www.vanda.edu.kh/)). Founded 2001 per W only (W: [uni2study](https://www.uni2study.com/universities/cambodia/vanda-institute)) | Not sourced | accounting-finance, business-administration, law, english-languages, information-technology, computer-science, architecture, engineering | Medium |
| **CamEd Business School**, Khmer not found | "Private institute of higher education" established 2000 (O, snippet only; the site returned 403) (O: [CamEd overview](https://cam-ed.edu.kh/?p=60818); S: [Wikipedia](https://en.wikipedia.org/wiki/CamEd_Business_School)). https://cam-ed.edu.kh/. Address 64 Street 108 (W: [CB Insights](https://www.cbinsights.com/company/camed-business-school)) | Not sourced | accounting-finance (Bachelor of Accounting & Finance) (S: [Phnom Penh Post](https://www.phnompenhpost.com/business/pursue-promising-career-path-camed-bachelor-accounting-and-finance-degree)) | Medium |
| **Limkokwing University of Creative Technology – Cambodia**, Khmer not found | Live page advertising an intake (O: [Limkokwing Cambodia](https://www.limkokwing.net/cambodia)). Founded 2008; No. 120-126 St 1986, Phnom Penh Thmei, Sen Sok (W: [uniRank](https://www.unirank.org/kh/uni/limkokwing-university-of-creative-technology-cambodia/); W: [CambodiaYP](https://www.cambodiayp.com/category/Universities)) | Not sourced | None mappable (Recording Arts only) | Medium-Low |

Four further Phnom Penh names rest on aggregators alone and should stay out of the published directory until checked by hand. They are Human Resources University (private 2005 per EduRank, but called public with a 1998 founding elsewhere; its own site had an expired certificate), Western University (15 St 528, Boeung Kak I, founded 2003), Khemarak University (Phnom Penh Center, Sothearos Blvd, founded 2004) and SETEC Institute (86A St 110, Teuk Laak I, founded 2002) (W: [EduRank HRU](https://edurank.org/uni/human-resources-university/); W: [uniRank Western](https://www.unirank.org/kh/uni/western-university-cambodia/); W: [uniRank Khemarak](https://www.unirank.org/kh/uni/khemarak-university/); W: [uni2study SETEC](https://www.uni2study.com/universities/cambodia/setec-institute); W: [Vymaps SETEC](https://vymaps.com/KH/SETEC-Institute-153899/)). **Do not use western.edu.kh for Western University.** That domain belongs to Western International School, a K–12 school (O: [western.edu.kh](https://www.western.edu.kh/)).

## Provincial private campuses: six main universities and about thirty branches

Outside Phnom Penh, private provision runs mostly through branch networks rather than standalone universities. The research found six private main campuses with usable sourcing. Four are strong: USEA in Siem Reap, UME and DIU in Battambang, and Life University in Sihanoukville. Saint Paul Institute in Takeo is medium. Angkor Khemara University in Kampot is low. USEA and DIU have the best licensing evidence. USEA cites Sub-decree 63 and MoEYS Prakas 802, and holds ACC institutional accreditation (2013, 2023). DIU cites Sub-decree 16 of 20 January 2011 and full ACC accreditation.

| Institution (EN / KH) | Recognition, address, website, founding | Coordinates | Fields (slugs) | Confidence |
|---|---|---|---|---|
| **University of South-East Asia (USEA)**, Siem Reap. Official Khmer not found | Founded 7 July 2006; Sub-decree 63; Prakas 802 (9 July 2007); ACC accreditation (O: [USEA History chunk](https://www.usea.edu.kh/assets/History-Han6x11_.js)). Wat Bo Village, Sangkat Salakamroek, opposite Angkor High School. https://www.usea.edu.kh (O: [USEA site bundle](https://www.usea.edu.kh/assets/index-B_gHyW1N.js)) | 13.350606, 103.864119 (OSM: [node 2542459024](https://www.openstreetmap.org/node/2542459024)). The official map embed is centred at 13.3505, 103.8618 (O: [Location chunk](https://www.usea.edu.kh/assets/Location-BADYNSln.js)) | information-technology, engineering, architecture, business-administration, accounting-finance, law, tourism-hospitality, education, english-languages (O: [USEA API](https://usea-api.usea.edu.kh/api/major-page)) | High |
| **University of Management and Economics (UME)** / សាកលវិទ្យាល័យគ្រប់គ្រង និងសេដ្ឋកិច្ច, Battambang | Founded 1998; MoEYS/World Bank HEIP partner (2021). #74 Prek Preah Sdach, Battambang City. https://www.ume.edu.kh (O: [UME History](https://ume.edu.kh/UME%20History.php)). UME status by sub-decree in 2006 (S: [Cisco newsroom](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2010/m08/cisco-expands-networking-academy-program-in-cambodia.html)) | Not sourced | business-administration, accounting-finance, tourism-hospitality, law, agriculture, english-languages (faculty level) | High |
| **Dewey International University (DIU)** / សាកលវិទ្យាល័យអន្តរជាតិ ឌូវី, Battambang | Sub-decree 16 of 20 Jan 2011; ACC accredited (O: [DIU home](https://diu.edu.kh/diu/)). ភូមិរំចេក៤ សង្កាត់រតនៈ ក្រុងបាត់ដំបង, about 400 m east of the Sar Kheng bridge (O: [DIU Vision/Mission](https://diu.edu.kh/diu/vision-mission-goals)). Founding: 2011 licence (O) vs 2010 (S: [Wikipedia list](https://en.wikipedia.org/wiki/List_of_universities_in_Cambodia)). Prefer 2011 | Not sourced | computer-science, information-technology, law, education, business-administration, accounting-finance, tourism-hospitality, english-languages. The list mixes associate and bachelor (O: [DIU Bachelor's](https://diu.edu.kh/diu/bachelors-degree/)) | High |
| **Life University** / សាកលវិទ្យាល័យជីវិត, Preah Sihanouk | Self-described private (O: [Life brochure](https://lu-brochure.lifeun.edu.kh)). Group 11, Mondol 3, Sangkat 2, Sihanoukville (O: [lifeun.edu.kh/?p=463](https://lifeun.edu.kh/?p=463)). https://lifeun.edu.kh. Founded 2007 per W only (W: [uniRank](https://www.unirank.org/kh/uni/life-university-cambodia/)) | 10.6324507, 103.5218862 (OSM: [way 269852168](https://www.openstreetmap.org/way/269852168)); OSM says Sangkat 4, which conflicts with the official address | business-administration, accounting-finance, computer-science, engineering, english-languages. Other: nursing, sports, theology | Medium-High |
| **Saint Paul Institute (SPI)**, Takeo. Khmer not found | Catholic HEI founded 2009. #3 NR3, Angkorki Village, Tapem Commune, Tramkok District. https://spi.edu.kh (O: [SPI home](https://spi.edu.kh/)). Private per S (S: [Wikipedia list](https://en.wikipedia.org/wiki/List_of_universities_in_Cambodia)) | Not sourced | information-technology, agriculture, tourism-hospitality, english-languages | Medium |
| **Angkor Khemara University (AKU)**, Kampot. Khmer not found | Private, 2008, 1 Usaphea Village, Sangkat Kampong Kandal, Kampot; other sites in Takeo, Kampong Speu and Pursat (W: [uniRank](https://www.unirank.org/kh/uni/angkor-khemara-university/)). No official website (aku.education belongs to an unrelated organisation) | Not sourced for Kampot. OSM Takeo node at 10.9870661, 104.7813826 (OSM: [node 1385787008](https://www.openstreetmap.org/node/1385787008)) | Not found | Low |

The branch campuses are where provincial students will find most of their options. The table below lists every branch named on an official parent-institution page. For one (PUC) the evidence is an official document seen through a search summary. Branch-specific programmes are not published by any parent, so branch entries should inherit nothing and show "programmes: see parent" rather than copy the parent's majors.

| Parent | Branch (province) | Address | Coordinates | Evidence / confidence |
|---|---|---|---|---|
| BBU | Siem Reap | Sangkat Svay Dangkum, Siem Reap City; campus year 2002 (official page snippet) | 13.3479085, 103.8462214 (OSM: [node 568939359](https://www.openstreetmap.org/node/568939359)) | O: [BBU enrollment contact](https://enrollment.bbu.edu.kh/Home/Contact); O: [BBU SR page](https://bbu.edu.kh/campus/sr/site/view_article/42). Medium (sr.bbu.edu.kh failed DNS) |
| BBU | Battambang | Street 515, Sangkat Samrong, Battambang City (snippet) | Not sourced | O: [BBU enrollment contact](https://enrollment.bbu.edu.kh/Home/Contact). Medium |
| BBU | Banteay Meanchey | Not found | Not sourced | O: [BBU enrollment contact](https://enrollment.bbu.edu.kh/Home/Contact). Medium |
| BBU | Preah Sihanouk | Street 104, Sangkat 3, Sihanoukville (per OSM) | 10.6174596, 103.5366975 (OSM: [node 3628530902](https://www.openstreetmap.org/node/3628530902)) | O: [BBU enrollment contact](https://enrollment.bbu.edu.kh/Home/Contact). Medium |
| BBU | Takeo | Sen Sok Leap Building, Sangkat Roka Knong, Doun Kaev; campus year 2005 (snippet) | 10.9934423, 104.7839068 (OSM: [way 978318648](https://www.openstreetmap.org/way/978318648)) | O: [BBU TK page](https://bbu.edu.kh/campus/tk/site/view_article/102). Medium |
| BBU | Ratanakiri | Sangkat Boeung Kan Seng, Ban Lung, opposite Kan Seng Lake | 13.7445821, 106.9850453 (OSM: [node 5570275821](https://www.openstreetmap.org/node/5570275821)) | O: [BBU RK page](https://bbu.edu.kh/campus/rk/site/view_article/102). Medium |
| BBU | Stung Treng; Tbong Khmum | Not found | Tbong Khmum: 11.9848724, 105.4779204 (OSM: [way 1297903280](https://www.openstreetmap.org/way/1297903280)) | **Conflict.** Listed in the main-site locale file (O: [BBU EN locale](https://www.bbu.edu.kh/locales/en/translation.json)) but absent from the enrollment contact page. Low until checked |
| UME | Banteay Meanchey; Kampong Cham; Pursat; Preah Sihanouk; Koh Kong; Kratie | Not found | Not sourced | O: [UME History](https://ume.edu.kh/UME%20History.php). Medium. Wikipedia adds Kampot; the official list omits it |
| CUS | Kampong Cham | Preah Monivong St, Kampong Cham City (2017 blog) | 11.9960573, 105.4664833 (OSM: [node 6113220785](https://www.openstreetmap.org/node/6113220785)) | O: [CUS home](https://www.cus.edu.kh); W: [blog](https://cusaccountingclub.blogspot.com). Medium |
| CUS | Kampong Thom; Siem Reap; Battambang; Banteay Meanchey; Kampot | Not found | Not sourced | O: [CUS home](https://www.cus.edu.kh). Medium |
| PUC | Siem Reap | Not found | 13.352723, 103.860328 (OSM: [way 515735970](https://www.openstreetmap.org/way/515735970)) | O: [PUC 2025 graduation booklet](https://www.puc.edu.kh/wp-content/uploads/2025/07/NEW-Booklet_6th_PUC_IFL_Graduation_Ceremony_2025.pdf) names campus leadership (seen via search summary). Not on the campuses page. Medium |
| PUC | Battambang | Not found | 13.096934, 103.204485 (OSM: [way 510080120](https://www.openstreetmap.org/way/510080120)) | Same booklet; W: [uniRank](https://www.unirank.org/kh/uni/pannasastra-university-of-cambodia/). Medium |
| VANDA | Siem Reap | 7Makara, Watbo Village, Sala Kamreuk Commune | Not sourced | O: [Vanda Siem Reap Branch](https://vanda.edu.kh/branch/siem-reap-branch/). High |
| VANDA | Battambang | N271, St 614, Romchek, Rattanak | 13.1048427, 103.2111688 (OSM: [node 5458664922](https://www.openstreetmap.org/node/5458664922)); OSM says St 609 | O: [Vanda Battambang Branch](https://vanda.edu.kh/branch/battambang-branch/). High (coordinates Medium) |
| Western University | Kampong Cham | National Road 7, Kampong Siem District (per OSM) | 11.9971151, 105.4481004 (OSM: [way 1567211781](https://www.openstreetmap.org/way/1567211781)) | S: [Phnom Penh Post 2015](https://m.phnompenhpost.com/post-plus/western-international-school-provides-education-kingdom-needs); W: [uniRank map](https://www.unirank.org/kh/uni/western-university-cambodia/map/). Low-Medium |
| NUM (public) | Phnom Penh, Veal Sbov | Phum/Sangkat Veal Sbov, Khan Chbar Ampov | Not sourced | O: [NUM Support & Contact](https://numuniversity.com/support-contact/). High |
| UHS (public) | Phnom Penh, Campus 2 | No. 301 Blvd 271, Sangkat Tumnob Tuek | 11.5440, 104.9065 (OSM: [way 453430433](https://www.openstreetmap.org/way/453430433)) | O: [UHS home](https://www.uhs.edu.kh/). High |
| PUC | Phnom Penh: Toul Tumpoung, Peayoap, Toul Kork | See PUC table above | Toul Kork only: 11.5730696, 104.8904478 | O: [PUC Campuses](https://www.puc.edu.kh/campuses/). High |

## Manual checks and provinces still empty

The items below are open questions that block publication or need a browser-based or phone check. They are grouped by the decision they unblock, not ranked by importance. The **first priority is the government rosters themselves**. The MoEYS HEI directory and the ACC accreditation list would settle licensing for every entry at once ([MoEYS directory](https://moeys.gov.kh/en/directory/)).

| Item | What to check | Why |
|---|---|---|
| NPIC coordinates | Pin the official "Prey Popel, Samraong Kraom, near Wat Poun Phnom" location | The held point is unsourced. OSM's only feature is about 7 km away in a different sangkat ([OSM way 256926665](https://www.openstreetmap.org/way/256926665)) |
| NPIC fields | Department list (JavaScript-rendered) | engineering and IT tags are inferred |
| NUBB | Khmer name, faculty list, official address via a browser or Facebook | The official site returns 403; current facts rest on OSM and weak sources |
| PUC main campus | Coordinates for No. 19E St 380, BKK I | No source; held value unsourced |
| BBU | Founding year; Phnom Penh street address; whether Stung Treng and Tbong Khmum campuses still operate | Two official BBU pages disagree |
| UHS | A precise Campus 1 point | Only a 3–4-decimal WD value exists |
| ITC | What the Tbong Khmum, Kampong Cham and Kep entries on the campuses page are | Possible branch campuses or research stations ([ITC Campuses](https://itc.edu.kh/campuses)) |
| RUFA | The OSM "RUFA" feature at Prek Leap | Possible second site, unconfirmed ([OSM way 1203006138](https://www.openstreetmap.org/way/1203006138)) |
| Supervising ministry | ITC, UHS (probably Ministry of Health), RUFA (probably Culture and Fine Arts), NUM, BTEC, PPI | Not stated on the official pages fetched |
| Official Khmer addresses | RUPP, ITC, RULE, RUA and all private additions | None published on fetched official pages |
| CUS naming | "Cambodian University for Specialties" vs "Cambodia University for Specialties" | The two research notes read the same site differently; Wikipedia uses "Cambodia University of Specialties" ([Wikipedia CUS](https://en.wikipedia.org/wiki/Cambodia_University_of_Specialties)) |
| IU address | Tuol Kork (St 582) vs Sen Sok (St 1011-1984) | Sources conflict |
| DIU, NTTI, NUCK, UHST founding | Choose which event "founded" means | 2010/2011, 1963/1999, 1993/1991 and 2016/2014 conflicts |
| Coordinates not sourced | CADT, NIPES, PTEC, BTEC, NPIA, CamTech, UC, PPIU, AEU, CMU, BELTEI, VANDA, CamEd, Limkokwing, UME (all campuses), DIU, SPI | No OSM, WD or ODC point found; OSM was not queried for the Phnom Penh privates |
| ODC-GIS points | NIA, KNIA, NTTI, NIB, UHST, PPI | 2018 Google-Maps-derived; spot-check them |
| Unverified public leads | University of Kratie (ODC: founded 2017, Ou Ruessei; inaugurated 2018, [pressocm.gov.kh](https://pressocm.gov.kh/en/archives/29328)); Kampong Speu Institute of Technology ([Cambodia Daily](https://english.cambodiadaily.com/news/govt-building-tech-institute-in-kompong-speu-84429/)); Kampong Chheuteal Institute of Technology (Kampong Thom); RCAF Health Science Institute; Industrial Technical Institute; Institute of Electrical Science; Cambodia Maritime Institute; Preah Sihanouk Raja Buddhist University; University of Economics and Finance (public status doubtful) | All listed in the ODC/MoEYS 2017 dataset ([ODC GeoJSON](https://data.opendevelopmentmekong.net/geoserver/ODCambodia/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=ODCambodia%3Apublic_universities&outputFormat=application%2Fjson)); websites dead or unread |
| Unverified private leads | HRU, Western University (main), Khemarak, SETEC, KUTM (Sihanoukville, [Wikipedia list](https://en.wikipedia.org/wiki/List_of_universities_in_Cambodia)), AKU and its branches | Aggregator-only |
| Unresearched leads | IIC University of Technology ([WD Q17063745](https://www.wikidata.org/wiki/Q17063745)), Phnom Penh Institute of Technology ([WD Q17064187](https://www.wikidata.org/wiki/Q17064187)), City University ([WD Q39050642](https://www.wikidata.org/wiki/Q39050642)), PSB University ([WD Q130532920](https://www.wikidata.org/wiki/Q130532920)), International Institute of Cambodia ([WD Q6051143](https://www.wikidata.org/wiki/Q6051143)), Chamroeun University of Poly-Technology ([WHED](https://www.whed.net/institutions/IAU-002632)), Raffles International College, "Institute of Banking and Finance"; OSM-only names in Siem Reap ([NIBI](https://www.openstreetmap.org/way/517570607); [Institute of management science and economics](https://www.openstreetmap.org/node/12503257101)) and Sihanoukville ([Sihanoukville Institute of Business and Technology](https://www.openstreetmap.org/way/1314180815)) | Named as leads, not researched |
| Regional polytechnics and health schools | Battambang, Takeo, Kampong Cham, Preah Sihanouk, Kampot and Pursat polytechnics; Ministry of Health schools; Police and defence academies | Mostly sub-bachelor awards; bpi.edu.kh, rppi.edu.kh, tsi.edu.kh and tsmc.edu.kh did not resolve |

Combining all the notes, **six provinces have no higher-education institution of any kind in the findings: Kampong Chhnang, Kandal, Mondulkiri, Oddar Meanchey, Pailin and Preah Vihear.** Kandal's only education hit was a Western International School K–12 campus at Takhmao, which does not count ([western.edu.kh](https://www.western.edu.kh)). Two more provinces rest on weak evidence. In Kep, the only lead is an unexplained heading on ITC's campuses page ([ITC Campuses](https://itc.edu.kh/campuses)). In Stung Treng, the only lead is a BBU campus that official BBU pages disagree about. The other 16 provinces have at least one sourced main campus or official branch. Prey Veng (NUCK), Svay Rieng (SRU) and Tbong Khmum (UHST) depend on a single public institution each. Koh Kong and Pursat depend on UME branches alone. Kratie depends on a UME branch alone, plus the unverified University of Kratie. This roughly matches MoEYS's own count of HEIs in "20 capital/provinces", which implies about five provinces with none ([MoEYS document](https://moeys.gov.kh/storage/uploads/documents//67872083e6f02.pdf)). The fit suggests the empty-province list is close to the truth rather than an artefact of incomplete searching.

## Conclusion

The audit shows that a Cambodian university directory goes stale mainly through official change rather than error: universities are upgraded to "National University" status, move to new domains, or are reorganised into new institutions with new names. The 2019 agricultural institutes, CADT in 2021 and AUB in 2024 are examples. Four of the 19 starter entries had a dead or relocated domain, and three of those four had also been renamed. A link checker would have caught every one of them, because each rename came with a new domain. **That points to a cheap maintenance rule: re-check every website and its redirect target each admissions season, and treat a DNS failure as a sign of a rename, not a closure.**

The second lesson concerns data design. Supervising ministry, campus-versus-branch and the meaning of "founded" each need their own field. One reason is that eight public institutions in this set sit outside MoEYS. Another is that founding years can differ by decades depending on whether the original school, university status or the current name is counted (RUFA 1917/1965/1994, NTTI 1963/1999, RULE 1949/2003). The directory should store the year together with its meaning, not a bare number. Finally, recognition is the one fact this research could not close. Until someone with a browser pulls the MoEYS and ACC rosters, private additions graded High are high only on the strength of their own claims. The directory should label licensing as "self-reported" until the government lists confirm it.
