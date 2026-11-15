# Public Cambodian HEIs not yet in the directory, and supervising ministries of directory institutions

Research date: 2026-11-13. Research method: web search, official sites (checked with live HTTP requests on 2026-11-13), Open Development Cambodia (ODC) datasets, and an MLVT TVET directory.

**Key base sources used throughout**
- **ODC dataset "Public universities of Cambodia"** (29 rows; built from the MoEYS 2017/2018 guidebook, institution websites and Google Maps; metadata last modified 2023-11-02). English CSV: https://data.opendevelopmentcambodia.net/en/dataset/ba29bd88-0bce-442b-89ce-d73c958c02f3/resource/2b8d5c12-4f47-4a2a-bb61-a0a7e5698acb/download/public-university-of-cambodia-english-language.csv ; Khmer CSV: https://data.opendevelopmentcambodia.net/en/dataset/ba29bd88-0bce-442b-89ce-d73c958c02f3/resource/419ae9a7-a7ba-4db7-ac83-8e9fbddee681/download/public-university-of-cambodia-khmer-language.csv ; dataset page: https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia
  - **Coordinates note:** ODC stores x/y in **UTM zone 48N (EPSG:32648)**. The GeoJSON declares `urn:ogc:def:crs:EPSG::32648`. I converted the coordinates to WGS84 lat/lng with a standard inverse transverse-Mercator formula; this is a projection, not an estimate. As a check, RUPP comes out at 11.56859, 104.89099, which matches its known location. ODC says the points came originally from Google Maps in 2018. Every coordinate below has `coord_source` = this ODC dataset.
- **MLVT "General Information of TVET Institutes 2021"** (Ministry of Labour and Vocational Training, DG-TVET; unofficial English translation hosted by ILO): https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf. It says MLVT supervises 38 public TVET institutes. Its enrolment table says that Level 6 "Bachelor of Technology/Engineering/Business Education" requires "Higher Diploma/Associate Degree/ or Grade 12 or Equivalent Certificate". In other words, Grade 12 (Bac II) holders may enter the bachelor level at MLVT institutes.
- **Supervising-ministry counts:** the Cambodian Journal of Educational Research (2023), Table 1 (source: MoEYS 2023a), counts 132 HEIs, of which 48 are public. Public HEIs by supervisor: MoEYS 13, MLVT 12, National Defence 5, Cults & Religions 3, MAFF 3, Health 2, Culture & Fine Arts 1, Interior 1, Office of the Council of Ministers 1, Public Works & Transport 1, National Bank 1, Social Affairs 1, Mines & Energy 1, Posts & Telecom 1, MEF 1, Land Management 1. https://cjerjournal.com/index.php/cjer/article/download/113/86 (the same table, with 121 HEIs, is in CDRI WP114: https://cdri.org.kh/storage/pdf/wp114e_1617248568.pdf).

---

## (A) Public institutions not yet in the directory: sourced facts

### Takeaway
Seven candidates are confirmed public, operating, and offering bachelor-level programmes with reasonable sourcing: Kampong Speu Institute of Technology, Preah Sihanouk Raja Buddhist University, Preah Kossomak Polytechnic Institute, Industrial Technical Institute, Health Science Institute of RCAF, and the five MLVT Regional Polytechnic Institutes Techo Sen (Takeo, Battambang, Svay Rieng, Siem Reap, Kampot). Two more, University of Kratie and Kampong Chheuteal Institute of Technology, are public with low confidence: their websites are dead and their ministry is not stated. **University of Economics and Finance is PRIVATE and should be excluded.** The Royal School of Administration is a civil-service training school, and I found no evidence of a Bac II bachelor intake. Cambodia Maritime Institute and Institute of Electrical Science could not be confirmed as currently offering bachelor degrees.

### Cited Findings

#### 1. University of Kratie (UKC): public, LOW confidence
- **English name:** "University of Kratie". **Khmer name:** សាកលវិទ្យាល័យក្រចេះ. Both come from the MoEYS-sourced ODC dataset (EN CSV row 17; KH CSV row 17, links above).
- **Inauguration:** opened 25 April 2018 by PM Hun Sen and the Chinese Ambassador, in Kratie city. — [OCM Press](https://pressocm.gov.kh/en/archives/29328)
- **Founding:** the ODC dataset gives an establish date of 2017 (ODC CSV). A 2025 article says it was "founded in 2015 by the government" and is "the first public general university in the northeast", with about 500 students. — [Asia Education Review](https://www.asiaeducationreview.com/management/news/cambodia-invests-in-strengthening-higher-education-in-the-northeast-nwid-3730.html). The sources conflict: 2015 (founding decision) vs 2017 (MoEYS listing) vs 2018 (inauguration).
- **Address:** Srae Sdau village, Ou Ruessei commune, Kracheh (Kratie) district, Kratie province. KH: ភូមិស្រែស្តៅ ឃុំ/សង្កាត់អូរឬស្សី ក្រុងក្រចេះ ខេត្តក្រចេះ (from ODC fields village/commune/district/province).
- **Coordinates:** 12.49498, 106.05777 (ODC dataset; UTM 614939 E, 1381518 N).
- **Faculties (2018):** Agriculture; Animal Science & Veterinary Medicine; Agro-Industry; Engineering; Business Administration; Institute of Fisheries Science; Institute of ICT; Institute of Languages (ODC CSV). The 2018 inauguration report lists agriculture (agronomy, animal science, veterinary science, aquatic science), agro-industry, foreign languages and IT. — [OCM Press (29338)](https://pressocm.gov.kh/en/archives/29338)
- **Website:** the ODC listing gives www.ukc.edu.kh. On 2026-11-13 it **did not resolve** (DNS/connection failure over both http and https). ukratie.edu.kh, uk.edu.kh and kratie.edu.kh also failed. **No official Facebook page found.**
- **Supervising ministry:** NOT FOUND in any source.

#### 2. Kampong Speu Institute of Technology (KSIT): public, MoEYS, MEDIUM-HIGH confidence
- **Khmer name:** វិទ្យាស្ថានបច្ចេកវិទ្យាកំពង់ស្ពឺ (abbreviated វ.ប.ក.ស / K.S.I.T). It is "under the management of the Ministry of Education, Youth and Sport" (នៅក្រោមការគ្រប់គ្រងរបស់ក្រសួងអប់រំ យុវជន និងកីឡា). — [KSIT history page](https://ksit.edu.kh/biography/)
- **English name:** "Kampong Speu Institute of Technology". — [ODC CSV](https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia); the official YouTube handle @kampongspeuinstituteoftech ([ksit.edu.kh](https://ksit.edu.kh)) matches.
- **Origin:** a royal project of Thai Princess Maha Chakri Sirindhorn; the ministry requested a site in Kampong Speu after 2014. — [KSIT history](https://ksit.edu.kh/biography/). **Founding year / sub-decree:** NOT FOUND. A Cambodia Daily report says a sub-decree signed on 20 May authorized the Thpong institute to offer bachelor and associate degrees, but the year is unclear. — [Cambodia Daily](https://english.cambodiadaily.com/news/govt-building-tech-institute-in-kompong-speu-84429/)
- **Address (official):** National Road 44, Ou Angkum village, Amleang commune, Thpong district, Kampong Speu. KH: ផ្លូវជាតិលេខ ៤៤ ភូមិអូរអង្គំ ឃុំអមលាំង ស្រុកថ្ពង ខេត្តកំពង់ស្ពឺ. — [KSIT About](https://ksit.edu.kh/about-ksit/)
- **Coordinates:** 11.80820, 104.28647 (ODC dataset).
- **Website:** https://ksit.edu.kh (loads, HTTP 200). **Facebook:** https://web.facebook.com/KSITCambodia (linked from the official site).
- **Programmes:** TVET (9+3), associate degree, and bachelor degree (2+2). Departments: Agriculture, Animal Science, Computer Science, Food Engineering, Electrical Engineering. A 2025–2026 scholarship call covers associate and bachelor (2+2). — [ksit.edu.kh](https://ksit.edu.kh), [KSIT history](https://ksit.edu.kh/biography/)
- **Bac II entry:** the bachelor is a "2+2" programme (associate first). I found no explicit Bac II rule.

#### 3. Kampong Chheuteal Institute of Technology (KCIT): public, LOW confidence
- **English name:** "Kampong Chheuteal Institute of Technology". **Khmer name:** វិទ្យាស្ថានបច្ចេកវិទ្យាកំពង់ឈើទាល. Both from the [ODC CSV](https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia).
- **Location:** Sambour village, Sambour commune, Prasat Sambour district, Kampong Thom. KH: ភូមិសំបូរ ឃុំសំបូរ ស្រុកប្រាសាទសំបូរ ខេត្តកំពង់ធំ (ODC). **Coordinates:** 12.88569, 105.06781 (ODC dataset).
- **Status:** "operation in 2005" under Princess Sirindhorn's education project. A 2020 Royal Project Agreement on developing KCIT was signed between Thailand's MFA and Cambodia's **MoEYS**. Programme levels: certificate, diploma and **bachelor's degree**. — [Royal Thai Embassy](https://phnompenh.thaiembassy.org/en/content/thai-ambassador-visit-kcit)
- A mirror of an EU Erasmus project page describes it as a "public higher education institution upgraded from Kampong Chheuteal High School on April 07, 2015" (seen in a search snippet; the page now returns 404). — [balance-project mirror](https://balance-project.old.ogpi.ua.es/node/53)
- **ODC skills list:** Electronics, Telecommunications, Electrical Power, Animal Science, Crop Science, Commercial Computer, Tourism & Hotel Management.
- **Website:** none listed by ODC. kcit.edu.kh does not resolve. **No official Facebook page found.**
- **Supervising ministry:** not stated explicitly by any source. MoEYS is an inference from the MoEYS development agreement and the institute's origin as a high school, so it should be verified.

#### 4. Preah Sihanouk Raja Buddhist University (SBU / PSRBU): public, Ministry of Cults and Religion, MEDIUM confidence
- **Khmer name (official site):** ពុទ្ធិកសាកលវិទ្យាល័យព្រះសីហនុរាជ; abbreviation "SBU". — [sbu.edu.kh](https://www.sbu.edu.kh). **English name:** "Preah Sihanouk Raja Buddhist University" ([ODC CSV](https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia)).
- **Ministry:** "officially recognized by the Ministry of Cults and Religion". This is an aggregator source. — [uniRank](https://www.unirank.org/kh/uni/preah-sihanouk-raja-buddhist-university/). It is consistent with CJER Table 1, which lists 3 public HEIs under Cults & Religions ([CJER](https://cjerjournal.com/index.php/cjer/article/download/113/86)).
- **Address (official):** #393 Preah Sisowath Quay, Sangkat Chey Chumneah, Khan Doun Penh, Phnom Penh. KH: #393 តិរវិថីព្រះស៊ីសុវត្ថិ សង្កាត់ជ័យជំនះ ខណ្ឌដូនពេញ ភ្នំពេញ. Tel 023 998 849. — [sbu.edu.kh](https://www.sbu.edu.kh)
- **Coordinates:** 11.56261, 104.93413 (ODC dataset).
- **Founded:** 1954 according to ODC. Wikipedia says it was founded 1 July 1954 and upgraded to a full university by sub-decree in 2006. — [Wikipedia](https://en.wikipedia.org/wiki/Preah_Sihanouk_Raja_Buddhist_University)
- **Bachelor programmes (official site):** Buddhist Philosophy, Law, Sociology (Faculty of Philosophy); Khmer Literature; General Management (Faculty of Education Science & IT); Pali Language and English Language (Faculty of Pali-Sanskrit & Foreign Languages). — [sbu.edu.kh](https://www.sbu.edu.kh)
- **Website:** https://www.sbu.edu.kh (loads). The Facebook link on the official site is https://www.facebook.com/sbuBattambang. It may be a branch page; not verified as the main page.
- **Bac II / lay admission:** NOT FOUND.
- **Separate institution:** https://psbu.edu.kh loads as "Preah Sihamoniraja Buddhist University". This is a separate Buddhist university and was not researched; it may be a candidate.

#### 5. Preah Kossomak Polytechnic Institute (PPI): public, MLVT, MEDIUM confidence
- **Khmer name:** វិទ្យាស្ថានពហុបច្ចេកទេសព្រះកុសុមៈ ([ODC KH CSV](https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia)). It is listed as MLVT public TVET institute #3 in the [MLVT 2021 directory](https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf).
- **Address (MLVT):** Russian Boulevard, Phoum Chong Thnal Khang Keut, Sangkat Teuk Thla, Khan Sen Sok, Phnom Penh. KH (from ODC fields): សង្កាត់ទឹកថ្លា ខណ្ឌសែនសុខ ភ្នំពេញ. **Coordinates:** 11.56586, 104.87848 (ODC).
- **Founded:** 1965 according to ODC. It was established as an institute by Sub-Decree No. 10 of 24 Oct 2001. — [uni2study (aggregator)](https://www.uni2study.com/universities/cambodia/preah-kossomak-polytechnic-institute)
- **Website:** www.ppiedu.com **does not resolve** (2026-11-13). ppi.edu.kh and ppiedu.edu.kh also fail. The MLVT directory names the Facebook page "Preah Kossomak Polytechnic Institute - PPI" but I could not verify its URL. Email ppi@ppiedu.com; phone 012 766 488.
- **Programmes at bachelor/associate level (MLVT 2021):** Electrical Engineering, Electronic Engineering, Civil Construction Engineering, Information Technology, Accounting and Finance, Management, Marketing.
- **Bac II:** yes, per MLVT's general entry rule for Level 6 (Grade 12 or equivalent).

#### 6. Industrial Technical Institute (ITI): public, MLVT, MEDIUM confidence
- **Khmer name:** វិទ្យាស្ថានបច្ចេកទេសឧស្សាហកម្ម ([ODC KH CSV](https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia)). It is MLVT public TVET institute #6 in the [MLVT 2021 directory](https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf).
- **Address:** Russian Blvd, Teuk Thla, Sen Sok, Phnom Penh (MLVT). **Coordinates:** 11.56678, 104.87785 (ODC).
- **Founded:** sources conflict. ODC gives 2008. [Wikipedia's list](https://en.wikipedia.org/wiki/List_of_universities_in_Cambodia) gives 1928, and the official email in the MLVT directory is "iti.1928.edu@gmail.com". 1928 is probably the original school and 2008 the upgrade.
- **Bachelor/associate programmes (MLVT 2021):** Information Technology, Electricity, Automotive Engineering, Air-Conditioning, General Automation, Metal Engineering, Electronic Business, IT Management.
- **Website:** www.iti.edu.kh **does not resolve** (2026-11-13). The Facebook page name is "វិទ្យាស្ថានបច្ចេកទេសឧស្សាហកម្ម / Industrial Technical Institute" (URL not verified).
- **Bac II:** yes, per MLVT's Level 6 rule.

#### 7. Health Science Institute of the RCAF (HSI RCAF): public, Ministry of National Defence, MEDIUM confidence
- **Official Khmer name:** វិទ្យាស្ថានវិទ្យាសាស្ត្រសុខាភិបាល ខ.ភ.ម. **Official English name:** "Health Science Institute of RCAF". Both from the official site title. — [hsi-rcaf.edu.kh](https://www.hsi-rcaf.edu.kh/)
- **Legal status:** a "public administration institution under Sub-Decree No. 97" signed 26 June 2009. Its roots are a 1979 military medical centre and a 1995 medical school. — [hsi-rcaf.edu.kh](https://www.hsi-rcaf.edu.kh/), [TUNI PDF profile](https://projects.tuni.fi/uploads/2021/04/d0bf457f-health-science-institute-of-rcaf2019.pdf)
- **Ministry:** the official site refers to the RCAF and does not name the ministry. The RCAF falls under the Ministry of National Defence. CJER Table 1 lists 5 public HEIs under National Defence ([CJER](https://cjerjournal.com/index.php/cjer/article/download/113/86)). Slug: mod, inferred from the RCAF affiliation.
- **Address (official):** National Road 3, Kraing Dauntey village, Choam Chao, Pou Senchey, Phnom Penh. KH: ភូមិក្រាំងដូនទៃ សង្កាត់ចោមចៅ ខណ្ឌពោធិ៍សែនជ័យ ភ្នំពេញ (ODC). **Coordinates:** 11.52020, 104.82832 (ODC).
- **Programmes:** Medicine (8-year MD); Pharmacy (Bachelor in Pharmacy; faculty founded 2009); Dentistry (Bachelor in Dentistry, 7 years, from 2012); Bachelor of Science in Nursing, plus associate degrees in Nursing and Midwifery. — [hsi-rcaf.edu.kh](https://www.hsi-rcaf.edu.kh/)
- **Admission:** the institute's medicine page (seen in a search snippet) requires a high-school diploma or equivalent recognised by MoEYS, with intake quotas set nationally. Whether civilians are admitted: NOT FOUND.
- **Website:** https://www.hsi-rcaf.edu.kh (loads). **Facebook:** https://www.facebook.com/profile.php?id=100064243077148 (linked from the official site).

#### 8–12. Regional Polytechnic Institutes Techo Sen (RPITS): public, MLVT, MEDIUM confidence
All five are listed as MLVT public TVET institutes in the [MLVT 2021 directory](https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf) and on the [MLVT National Skills Portal](https://skillsportal.mlvt.gov.kh/institutes). Programme lists below come from the MLVT 2021 directory (bachelor/associate column). Bac II entry: yes, per MLVT's Level 6 rule. Coordinates: **not sourced** (none are in the ODC dataset). Founding years: NOT FOUND unless stated.
- **RPITS Takeo (RPITST):** Village III, Rokakhnong commune, Doun Kaev town, Takeo. Website http://www.rpitst.com loads (title "RPITST"). Its homepage shows the MLVT Minister Heng Sour presiding over events (2026). Programmes: Electricity, Automotive, Civil Construction, Electronic Engineering, IT, Accounting & Finance, English Literature, Veterinary. Khmer name: NOT FOUND on an official page.
- **RPITS Battambang (RPITSB):** Prek Mohatep village, Svay Por, Battambang town. Website https://rpitsb.edu.kh loads; title "វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនបាត់ដំបង". Programmes: IT, Electronics, Electricity, Agronomy, Banking & Finance. A March 2026 report covers corruption allegations against the director. — [Cambodia Daily](https://english.cambodiadaily.com/2026/03/12/cambodian-polytechnic-director-accused-of-four-million-dollar-corruption-scheme/)
- **RPITS Svay Rieng:** Mepleung village, Sangkat Svay Rieng, Svay Rieng town. Website https://www.rpisvr.edu.kh loads; title "វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនស្វាយរៀង". Programmes: Electricity, Electronics, IT, Automatic Systems, Civil Construction, English Literature, Banking & Finance.
- **RPITS Siem Reap (RPITSSR):** Banteay Chas village, Sla Kram, Siem Reap town. Website https://www.rpitssr.edu.kh loads; title "វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនសៀមរាប - RPITSSR | Regional Polytechnic Institute Techo Sen Siem Reap". The site says it was recognised by sub-decree No. 117 and is under MLVT. Programmes: Electricity, Air-Conditioning, Civil Construction, Computer Science, Accounting.
- **RPITS Kampot (RPITSK):** 1 Ousaphea village, Sangkat Kampong Kandal, Kampot town (behind the post office). No website; Facebook page by Khmer name only (URL not verified). The directory says it trains "from the certificate level to Bachelor's Degree of technology or engineering". Programmes: Accounting & Finance, Banking & Finance, Business Management, Marketing, English, Information Management, Tourism & Hospitality, Electricity, Electronics, Automotive, Civil Construction, IT. Khmer name: NOT FOUND.

#### Other MLVT public institutes listed with a bachelor tier in the 2021 directory (not researched in depth)
These come from the [MLVT 2021 directory](https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf). The directory prints the same level ladder (including "Bachelor's Degree") for every institute, so actual bachelor offerings need checking:
- Polytechnic Institute of Kampong Cham Province (Old National Road 7, Village 7, Sangkat Kampong Cham; no website)
- Battambang Institute of Technology (BIT)
- National Vocational Institute of Battambang
- Polytechnic Institute of Preah Sihanouk (pip.edu.kh does not resolve)
- Preah Sihanouk Cambodia-China Friendship Polytechnic Institute
- Polytechnic Institute of Pursat
- Polytechnic Institute of Banteay Meanchey
- Polytechnic Institute of Kampong Thom
- National Institute of Entrepreneurship and Innovation (niei-tvet.com loads)
- Cambodian-Thai Skills Development Institute (ctsdi.edu.kh loads)

#### Excluded / not confirmed
- **University of Economics and Finance (UEF): PRIVATE.** Its own site says it is "ជាគ្រឹះស្ថានឧត្តមសិក្សាឯកជន" (a private HEI) under Sub-decree No. 121 of 14 Sep 2015, supervised by MoEYS. — [uef.edu.kh](https://uef.edu.kh). It appears in the ODC "public universities" dataset, which is an ODC error.
- **Royal School of Administration (ERA/RSA; Khmer សាលាភូមិន្ទរដ្ឋបាល):** described as "The official public service training institution under the Ministry of Civil Service". It recruits and trains civil servants. — [hr.era.gov.kh/about](https://hr.era.gov.kh/about/). I found no evidence of a bachelor programme open to Bac II graduates; aggregator claims of a "Bachelor of Administration" ([free-apply](https://free-apply.com/fr/university/1011600010)) are unverified. era.gov.kh returned HTTP 502. **Recommendation: exclude.**
- **Cambodia Maritime Institute (CMI; Khmer វិទ្យាស្ថាននាវាចរណ៍កម្ពុជា per ODC):** ODC lists a 2008 founding, Sras Chak, Doun Penh, Faculty of Marine Navigation, and director Hei Bavy (then director of Phnom Penh Autonomous Port). In 2009 it was planned under the Ministry of Public Works and Transport with bachelor (40) and associate (20) tracks. — [Phnom Penh Post](https://www.phnompenhpost.com/national/maritime-institute-track-open). cmi.edu.kh **does not resolve**. A separate "Techo Sen Institute of Public Works and Transport" now runs a bachelor in navigation. — [Cambodianess](https://cambodianess.com/article/navigation-careers-open-for-cambodian-students). **Current status unconfirmed; may be closed or merged.**
- **Institute of Electrical Science (IES; Khmer វិទ្យាស្ថានវិទ្យាសាស្រ្តអគ្គិសនី per ODC):** in Dangkao, Phnom Penh, at 11.51171, 104.88939 (ODC). A JICA report calls it the "EDC Institute of Electrical Science" ([JICA](https://openjicareport.jica.go.jp/pdf/12086328_01.pdf)), so it likely sits under Électricité du Cambodge / Ministry of Mines and Energy (CJER lists 1 public HEI under Mines & Energy). ies.edu.kh loads but shows only "under maintenance". **Degree level unconfirmed.**
- **Note:** CJER/MoEYS counts imply other ministry-run public HEIs not covered here: Interior (likely the Police Academy), National Bank, MEF, Social Affairs, Land Management, and Defence (4 more). These are mostly closed-entry or specialised.

### Inferences
- MLVT institutes are formally allowed to take Grade 12 holders straight into Level 6 (bachelor), but many run "2+2" or associate-first pathways in practice. A directory should label them "Bachelor of Technology/Engineering (MLVT)".
- KSIT and KCIT are sister Thai royal-project institutes; KSIT is confirmed under MoEYS, so KCIT is probably also under MoEYS.
- The ODC "public universities" dataset is from 2018 and contains at least one error (UEF), so it should not be used alone for public/private status.

### Gaps
- Kratie: no working website or Facebook found, and the ministry is unsourced.
- KCIT: no website or Facebook found.
- PPI and ITI: official Facebook URLs not verified.
- Founding years for the RPITS institutes, and Khmer names for RPITS Takeo and Kampot, were not found.
- HSI-RCAF: ministry not stated on the official site.
- Bac II admission rules for SBU, KSIT and KCIT were not found.
- Preah Sihamoniraja Buddhist University (psbu.edu.kh) was not researched.

---

## (B) Supervising ministry of directory institutions

### Takeaway
All 22 directory institutions have a supervising ministry identified: 12 MoEYS, 5 MLVT, 3 MAFF, and one each for MoH, MCFA and MPTC. Public administrative institutions (PAIs) usually have **joint supervision**: technical oversight by the line ministry and financial oversight by MEF. MEF co-supervision is explicitly documented for NPIC, RUA, Prek Leap NIA, Kampong Cham NIA, UHS and CADT. Sources for ITC and NUBB are weaker (secondary).

### Cited Findings
- **Royal University of Phnom Penh: moeys.** RUPP, NUM, RULE and NIE are "operating equally under the supervision of the MoEYS". — [Springer chapter, Higher Education in South-East Asia (2009)](https://link.springer.com/chapter/10.1007/978-1-4020-9377-7_10). RUPP's own site says only "Cambodia's oldest and largest public university" ([rupp.edu.kh/about](https://www.rupp.edu.kh/about)).
- **Institute of Technology of Cambodia: moeys.** Listed under MoEYS in the [Wikipedia State institutions list](https://en.wikipedia.org/wiki/State_institutions_of_Cambodia). This is a weak source: the same page wrongly puts RUA and UHS under MoEYS. It is consistent with ITC being one of the MoEYS-led HEIP2 project HEIs ([World Bank P180664](https://documents1.worldbank.org/curated/en/099061224070035220/pdf/P18066413bf88f0e1a39d11b3b628f7fe9.pdf)). No ITC-official statement was found.
- **Royal University of Law and Economics: moeys.** — [Springer chapter](https://link.springer.com/chapter/10.1007/978-1-4020-9377-7_10). rule.edu.kh returned 406 to automated requests.
- **University of Health Sciences: moh, joint with mef.** Sub-Decree No. 127 (2001) made it a PAI under the technical governance of the Minister of Health, with MEF on the board. — [ODC](https://data.opendevelopmentcambodia.net/dataset/sub-decree-on-the-establishment-of-the-university-of-health-sciences-as-public-administrative-insti), [NCDD PDF](https://lib.ncdd.gov.kh/storage/app/public/library_backend/CAT_16415_1/2001-127-University%20of%20Health%20Science-en.pdf)
- **Royal University of Fine Arts: mcfa.** — [Wikipedia](https://en.wikipedia.org/wiki/Royal_University_of_Fine_Arts); [MCFA site](https://mcfa.gov.kh/cooperation-type/mou/universities/). RUFA's own site mentions MCFA leadership at its events ([rufa.edu.kh](https://www.rufa.edu.kh)).
- **Royal University of Agriculture: maff, financial supervision mef.** The 1999 sub-decree (No. 115) makes it a PAI "under the technical supervision of the Ministry of Agriculture, Forestry and Fisheries". — [NCDD PDF](https://lib.ncdd.gov.kh/storage/app/public/library_backend/CAT_16197_1/1999-sub115-University-Agri-en.pdf)
- **National University of Management: moeys.** — [Springer chapter](https://link.springer.com/chapter/10.1007/978-1-4020-9377-7_10). Note: www.num.edu.kh now 301-redirects to numuniversity.com, and nothing on that page confirms it is NUM's official site.
- **National Polytechnic Institute of Cambodia: mlvt technical, mef financial.** "ជាគ្រឹះស្ថានសាធារណៈរដ្ឋបាល ស្ថិតក្រោមអាណាព្យាបាលផ្នែកបច្ចេកទេសរបស់ក្រសួងការងារ និងបណ្តុះបណ្តាលវិជ្ជាជីវៈ (MoLVT) និងក្រោមអាណាព្យាបាលហិរញ្ញវត្ថុរបស់ក្រសួងសេដ្ឋកិច្ច និងហិរញ្ញវត្ថុ" — a PAI under MLVT technical tutelage and MEF financial tutelage. — [npic.edu.kh](https://npic.edu.kh)
- **National University of Battambang: moeys.** One of nine public HEIs supported under the MoEYS-led HEIP. — [World Bank feature 2025](https://www.worldbank.org/en/news/feature/2025/08/29/investment-powers-cambodia-s-next-generation-of-innovators-and-job-creators); [World Bank P180664](https://documents1.worldbank.org/curated/en/099061224070035220/pdf/P18066413bf88f0e1a39d11b3b628f7fe9.pdf). nubb.edu.kh returned 403. Medium confidence.
- **Svay Rieng University: moeys.** The official About page says MoEYS selected SRU and "regularly assesses the quality of curriculum and the institution overall"; founded 2005. — [sru.edu.kh/about-sru](https://sru.edu.kh/about-sru/)
- **National Meanchey University: moeys.** A state public institution. It was renamed from Meanchey University by Sub-decree No. 207 of 15 Dec 2020 under a reform approved by the MoEYS Minister, and its board is chaired by a MoEYS Secretary of State. It was originally authorised by Sub-decree No. 20 of 20 May 2007. — [nmu.edu.kh/aboutuniversity](https://nmu.edu.kh/aboutuniversity/)
- **National University of Cheasim Kamchaymear: moeys.** Established in 1993 through MoEYS and Australian aid. A MoEYS Secretary of State is chair of the university's board (2026 news). — [nuck.edu.kh](https://www.nuck.edu.kh/)
- **Prek Leap National Institute of Agriculture: maff technical, mef financial.** Sub-decree No. 147 of 25 Sep 2019. — [ODC laws record](https://data.opendevelopmentcambodia.net/laws_record/sub-decree-no-147-on-the-establishment-of-the-prek-leap-national-institute-of-agriculture-is-a-publ)
- **Kampong Cham National Institute of Agriculture: maff technical, financial supervision by another ministry (MEF per the PAI pattern).** Sub-decree No. 146. — [ODC laws record](https://data.opendevelopmentcambodia.net/laws_record/sub-decree-no-146-on-the-establishment-of-the-kampong-cham-national-institute-of-agriculture-is-an-)
- **National Technical Training Institute: mlvt.** It trains instructors "for all the TVET institutions under the umbrella of the Ministry of Labor and Vocational Training". — [ntti.edu.kh](https://www.ntti.edu.kh). It is MLVT institute #2 in the [MLVT 2021 directory](https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf).
- **National Institute of Business: mlvt.** Sub-decree No. 108 (24 Oct 2001) made it a HEI. Sub-decree No. 37 (2004) placed it under MLVT; it was under MoEYS 1994–2004 and the Ministry of Commerce in 1979. — [nib.edu.kh/history.php](https://www.nib.edu.kh/history.php)
- **Cambodia Academy of Digital Technology: mptc, joint with mef.** Royal Decree No. 0121/003 (Jan 2021) established it as a PAI under MPTC and MEF. — [ODC laws record](https://data.opendevelopmentmekong.net/my/laws_record/royal-decree-no-0121-003-on-the-establishment-of-the-cambodia-academy-of-digital-technology-as-a-pu)
- **University of Heng Samrin Thbongkhmum: moeys.** "a national public university under the supervision of the Ministry of Education, Youth and Sport (MoEYS)"; Sub-Decree No. 24 of 5 Feb 2016. — [uhst.edu.kh history](https://www.uhst.edu.kh/about-us/history)
- **National Institute of Physical Education and Sport: moeys.** Japanese project documents describe MoEYS shifting NIPES to a 4-year bachelor programme. — [Sport for Tomorrow](https://www.sport4tomorrow.jpnsport.go.jp/?p=16332). MoEYS recruits NIPES students. — [Phnom Penh Post](https://www.phnompenhpost.com/national/tall-teachers-wanted-pe-positions-scholarships). The official site shows MoEYS leadership presiding ([nipes.edu.kh](https://nipes.edu.kh/)). Medium confidence.
- **Phnom Penh Teacher Education College: moeys.** Established by Sub-decree No. 73 of 22 May 2017 ([ptec library about](https://library.ptec.edu.kh/about)). Its staff are appointed by MoEYS ([ptec.edu.kh/about-ptec](https://www.ptec.edu.kh/about-ptec/)). The JICA project for PTEC and BTEC was requested by MoEYS ([JICA](https://www.jica.go.jp/english/activities/issues/education/activity_02.html)).
- **Battambang Teacher Education College: moeys.** The JICA MoEYS project is the same source ([JICA](https://www.jica.go.jp/english/activities/issues/education/activity_02.html)). BTEC's site references the MoEYS strategic plan and minister ([btec.edu.kh](https://btec.edu.kh/)). Medium confidence.
- **National Polytechnic Institute of Angkor: mlvt.** Formerly CEFP, "transferred to the Ministry of Labour and Vocational Training in 2005". — [npia.edu.kh](https://www.npia.edu.kh/). It is MLVT institute #17 in the [MLVT 2021 directory](https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf).

### Inferences
- The PAI model gives MEF financial supervision across many institutions. If the directory shows one ministry, use the technical supervisor; add `"joint": "mef (financial)"` where documented.

### Gaps
- No primary statement was found for ITC (the site has no ministry statement) or RUPP (the Springer chapter is from 2009). Both are almost certainly MoEYS, but a sub-decree citation would be stronger.
- The NUBB site blocked automated access (403).

---

## JSON 1: new public institutions

```json
[
  {
    "name_en": "Kampong Speu Institute of Technology",
    "name_km": "វិទ្យាស្ថានបច្ចេកវិទ្យាកំពង់ស្ពឺ",
    "abbreviation": "KSIT",
    "type": "public",
    "supervising_ministry": "moeys",
    "province": "Kampong Speu",
    "website": "https://ksit.edu.kh",
    "address_en": "National Road 44, Ou Angkum village, Amleang commune, Thpong district, Kampong Speu",
    "address_km": "ផ្លូវជាតិលេខ ៤៤ ភូមិអូរអង្គំ ឃុំអមលាំង ស្រុកថ្ពង ខេត្តកំពង់ស្ពឺ",
    "lat": 11.80820,
    "lng": 104.28647,
    "coord_source": "Open Development Cambodia 'Public universities of Cambodia' dataset (UTM 48N 422269E 1305444N converted to WGS84)",
    "founded_year": null,
    "majors": ["agriculture", "computer-science", "engineering"],
    "other_fields": ["animal science", "food engineering"],
    "admits_bac_ii": null,
    "confidence": "medium",
    "sources": ["https://ksit.edu.kh/biography/", "https://ksit.edu.kh/about-ksit/", "https://ksit.edu.kh", "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia"]
  },
  {
    "name_en": "Preah Sihanouk Raja Buddhist University",
    "name_km": "ពុទ្ធិកសាកលវិទ្យាល័យព្រះសីហនុរាជ",
    "abbreviation": "SBU",
    "type": "public",
    "supervising_ministry": "other: Ministry of Cults and Religion",
    "province": "Phnom Penh",
    "website": "https://www.sbu.edu.kh",
    "address_en": "#393 Preah Sisowath Quay, Sangkat Chey Chumneah, Khan Doun Penh, Phnom Penh",
    "address_km": "#393 តិរវិថីព្រះស៊ីសុវត្ថិ សង្កាត់ជ័យជំនះ ខណ្ឌដូនពេញ ភ្នំពេញ",
    "lat": 11.56261,
    "lng": 104.93413,
    "coord_source": "Open Development Cambodia 'Public universities of Cambodia' dataset (UTM 48N 492818E 1278189N converted to WGS84)",
    "founded_year": 1954,
    "majors": ["law", "business-administration", "english-languages"],
    "other_fields": ["Buddhist philosophy", "sociology", "Khmer literature", "Pali language"],
    "admits_bac_ii": null,
    "confidence": "medium",
    "sources": ["https://www.sbu.edu.kh", "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia", "https://www.unirank.org/kh/uni/preah-sihanouk-raja-buddhist-university/", "https://en.wikipedia.org/wiki/Preah_Sihanouk_Raja_Buddhist_University", "https://cjerjournal.com/index.php/cjer/article/download/113/86"]
  },
  {
    "name_en": "Preah Kossomak Polytechnic Institute",
    "name_km": "វិទ្យាស្ថានពហុបច្ចេកទេសព្រះកុសុមៈ",
    "abbreviation": "PPI",
    "type": "public",
    "supervising_ministry": "mlvt",
    "province": "Phnom Penh",
    "website": null,
    "address_en": "Russian Boulevard, Phum Chong Thnal Khang Keut, Sangkat Teuk Thla, Khan Sen Sok, Phnom Penh",
    "address_km": "សង្កាត់ទឹកថ្លា ខណ្ឌសែនសុខ ភ្នំពេញ",
    "lat": 11.56586,
    "lng": 104.87848,
    "coord_source": "Open Development Cambodia 'Public universities of Cambodia' dataset (UTM 48N 486751E 1278551N converted to WGS84)",
    "founded_year": 1965,
    "majors": ["engineering", "information-technology", "accounting-finance", "business-administration"],
    "other_fields": ["marketing", "electronic engineering", "civil construction"],
    "admits_bac_ii": true,
    "confidence": "medium",
    "sources": ["https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf", "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia", "https://www.uni2study.com/universities/cambodia/preah-kossomak-polytechnic-institute"]
  },
  {
    "name_en": "Industrial Technical Institute",
    "name_km": "វិទ្យាស្ថានបច្ចេកទេសឧស្សាហកម្ម",
    "abbreviation": "ITI",
    "type": "public",
    "supervising_ministry": "mlvt",
    "province": "Phnom Penh",
    "website": null,
    "address_en": "Russian Blvd, Sangkat Teuk Thla, Khan Sen Sok, Phnom Penh",
    "address_km": "សង្កាត់ទឹកថ្លា ខណ្ឌសែនសុខ ភ្នំពេញ",
    "lat": 11.56678,
    "lng": 104.87785,
    "coord_source": "Open Development Cambodia 'Public universities of Cambodia' dataset (UTM 48N 486682E 1278653N converted to WGS84)",
    "founded_year": null,
    "majors": ["information-technology", "engineering"],
    "other_fields": ["automotive engineering", "air-conditioning", "metal engineering", "electronic business"],
    "admits_bac_ii": true,
    "confidence": "medium",
    "sources": ["https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf", "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia", "https://en.wikipedia.org/wiki/List_of_universities_in_Cambodia"]
  },
  {
    "name_en": "Health Science Institute of the Royal Cambodian Armed Forces",
    "name_km": "វិទ្យាស្ថានវិទ្យាសាស្ត្រសុខាភិបាល ខ.ភ.ម",
    "abbreviation": "HSI RCAF",
    "type": "public",
    "supervising_ministry": "mod",
    "province": "Phnom Penh",
    "website": "https://www.hsi-rcaf.edu.kh",
    "address_en": "National Road 3, Kraing Dauntey village, Sangkat Choam Chao, Khan Pou Senchey, Phnom Penh",
    "address_km": "ភូមិក្រាំងដូនទៃ សង្កាត់ចោមចៅ ខណ្ឌពោធិ៍សែនជ័យ ភ្នំពេញ",
    "lat": 11.52020,
    "lng": 104.82832,
    "coord_source": "Open Development Cambodia 'Public universities of Cambodia' dataset (UTM 48N 481279E 1273505N converted to WGS84)",
    "founded_year": 2009,
    "majors": ["medicine"],
    "other_fields": ["pharmacy", "dentistry", "nursing", "midwifery (associate)"],
    "admits_bac_ii": true,
    "confidence": "medium",
    "sources": ["https://www.hsi-rcaf.edu.kh/", "https://projects.tuni.fi/uploads/2021/04/d0bf457f-health-science-institute-of-rcaf2019.pdf", "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia", "https://cjerjournal.com/index.php/cjer/article/download/113/86"]
  },
  {
    "name_en": "Regional Polytechnic Institute Techo Sen Takeo",
    "name_km": null,
    "abbreviation": "RPITST",
    "type": "public",
    "supervising_ministry": "mlvt",
    "province": "Takeo",
    "website": "http://www.rpitst.com",
    "address_en": "Village III, Roka Knong commune, Doun Kaev town, Takeo",
    "address_km": null,
    "lat": null,
    "lng": null,
    "coord_source": "not sourced",
    "founded_year": null,
    "majors": ["engineering", "information-technology", "accounting-finance", "english-languages"],
    "other_fields": ["veterinary", "automotive", "civil construction"],
    "admits_bac_ii": true,
    "confidence": "medium",
    "sources": ["https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf", "https://skillsportal.mlvt.gov.kh/institutes", "http://www.rpitst.com"]
  },
  {
    "name_en": "Regional Polytechnic Institute Techo Sen Battambang",
    "name_km": "វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនបាត់ដំបង",
    "abbreviation": "RPITSB",
    "type": "public",
    "supervising_ministry": "mlvt",
    "province": "Battambang",
    "website": "https://rpitsb.edu.kh",
    "address_en": "Prek Mohatep village, Svay Por, Battambang town, Battambang",
    "address_km": null,
    "lat": null,
    "lng": null,
    "coord_source": "not sourced",
    "founded_year": null,
    "majors": ["information-technology", "engineering", "agriculture", "accounting-finance"],
    "other_fields": ["electronics", "banking and finance"],
    "admits_bac_ii": true,
    "confidence": "medium",
    "sources": ["https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf", "https://rpitsb.edu.kh", "https://skillsportal.mlvt.gov.kh/institutes"]
  },
  {
    "name_en": "Regional Polytechnic Institute Techo Sen Svay Rieng",
    "name_km": "វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនស្វាយរៀង",
    "abbreviation": null,
    "type": "public",
    "supervising_ministry": "mlvt",
    "province": "Svay Rieng",
    "website": "https://www.rpisvr.edu.kh",
    "address_en": "Mepleung village, Sangkat Svay Rieng, Svay Rieng town, Svay Rieng",
    "address_km": null,
    "lat": null,
    "lng": null,
    "coord_source": "not sourced",
    "founded_year": null,
    "majors": ["engineering", "information-technology", "english-languages", "accounting-finance"],
    "other_fields": ["electronics", "automatic systems", "civil construction", "banking and finance"],
    "admits_bac_ii": true,
    "confidence": "medium",
    "sources": ["https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf", "https://www.rpisvr.edu.kh", "https://skillsportal.mlvt.gov.kh/institutes"]
  },
  {
    "name_en": "Regional Polytechnic Institute Techo Sen Siem Reap",
    "name_km": "វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនសៀមរាប",
    "abbreviation": "RPITSSR",
    "type": "public",
    "supervising_ministry": "mlvt",
    "province": "Siem Reap",
    "website": "https://www.rpitssr.edu.kh",
    "address_en": "Banteay Chas village, Sla Kram commune, Siem Reap town, Siem Reap",
    "address_km": null,
    "lat": null,
    "lng": null,
    "coord_source": "not sourced",
    "founded_year": null,
    "majors": ["engineering", "computer-science", "accounting-finance"],
    "other_fields": ["air-conditioning", "civil construction"],
    "admits_bac_ii": true,
    "confidence": "medium",
    "sources": ["https://www.rpitssr.edu.kh/", "https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf", "https://skillsportal.mlvt.gov.kh/institutes"]
  },
  {
    "name_en": "Regional Polytechnic Institute Techo Sen Kampot",
    "name_km": null,
    "abbreviation": "RPITSK",
    "type": "public",
    "supervising_ministry": "mlvt",
    "province": "Kampot",
    "website": null,
    "address_en": "1 Ousaphea village, Sangkat Kampong Kandal, Kampot town, Kampot (behind Kampot post office)",
    "address_km": null,
    "lat": null,
    "lng": null,
    "coord_source": "not sourced",
    "founded_year": null,
    "majors": ["engineering", "information-technology", "accounting-finance", "business-administration", "english-languages", "tourism-hospitality"],
    "other_fields": ["electronics", "automotive", "civil construction", "marketing", "banking and finance"],
    "admits_bac_ii": true,
    "confidence": "low",
    "sources": ["https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@asia/@ro-bangkok/documents/publication/wcms_821919.pdf", "https://skillsportal.mlvt.gov.kh/institutes"]
  },
  {
    "name_en": "University of Kratie",
    "name_km": "សាកលវិទ្យាល័យក្រចេះ",
    "abbreviation": "UKC",
    "type": "public",
    "supervising_ministry": null,
    "province": "Kratie",
    "website": null,
    "address_en": "Srae Sdau village, Ou Ruessei, Kratie town, Kratie",
    "address_km": "ភូមិស្រែស្តៅ អូរឬស្សី ក្រចេះ ខេត្តក្រចេះ",
    "lat": 12.49498,
    "lng": 106.05777,
    "coord_source": "Open Development Cambodia 'Public universities of Cambodia' dataset (UTM 48N 614939E 1381518N converted to WGS84)",
    "founded_year": 2017,
    "majors": ["agriculture", "engineering", "business-administration", "information-technology", "english-languages"],
    "other_fields": ["animal science & veterinary medicine", "agro-industry", "fisheries science"],
    "admits_bac_ii": null,
    "confidence": "low",
    "sources": ["https://pressocm.gov.kh/en/archives/29328", "https://pressocm.gov.kh/en/archives/29338", "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia", "https://www.asiaeducationreview.com/management/news/cambodia-invests-in-strengthening-higher-education-in-the-northeast-nwid-3730.html"]
  },
  {
    "name_en": "Kampong Chheuteal Institute of Technology",
    "name_km": "វិទ្យាស្ថានបច្ចេកវិទ្យាកំពង់ឈើទាល",
    "abbreviation": "KCIT",
    "type": "public",
    "supervising_ministry": "moeys",
    "province": "Kampong Thom",
    "website": null,
    "address_en": "Sambour village, Sambour commune, Prasat Sambour district, Kampong Thom",
    "address_km": "ភូមិសំបូរ ឃុំសំបូរ ស្រុកប្រាសាទសំបូរ ខេត្តកំពង់ធំ",
    "lat": 12.88569,
    "lng": 105.06781,
    "coord_source": "Open Development Cambodia 'Public universities of Cambodia' dataset (UTM 48N 507357E 1424496N converted to WGS84)",
    "founded_year": 2015,
    "majors": ["agriculture", "tourism-hospitality", "information-technology"],
    "other_fields": ["electronics", "telecommunications", "electrical power", "animal science"],
    "admits_bac_ii": null,
    "confidence": "low",
    "sources": ["https://phnompenh.thaiembassy.org/en/content/thai-ambassador-visit-kcit", "https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia", "https://balance-project.old.ogpi.ua.es/node/53"]
  }
]
```
Field notes:
- KCIT `supervising_ministry` "moeys" is an inference: the 2020 development agreement was with MoEYS, and the institute was upgraded from a high school. Its `founded_year` 2015 is the upgrade date; it operated from 2005.
- HSI RCAF `founded_year` 2009 is the date of the PAI sub-decree; its roots go back to 1979/1995. The `mod` slug is inferred from the RCAF affiliation.
- PPI `founded_year` 1965 is from ODC; the 2001 sub-decree created the institute.
- `admits_bac_ii` true for MLVT institutes reflects MLVT's Level 6 entry rule (Grade 12 or equivalent).
- For University of Kratie, `website` is null because ukc.edu.kh did not resolve on 2026-11-13.

## JSON 2: supervising ministries of directory institutions

```json
{
  "Royal University of Phnom Penh": {"ministry": "moeys", "source": "https://link.springer.com/chapter/10.1007/978-1-4020-9377-7_10"},
  "Institute of Technology of Cambodia": {"ministry": "moeys", "source": "https://en.wikipedia.org/wiki/State_institutions_of_Cambodia", "note": "weak secondary source; no ITC-official statement found"},
  "Royal University of Law and Economics": {"ministry": "moeys", "source": "https://link.springer.com/chapter/10.1007/978-1-4020-9377-7_10"},
  "University of Health Sciences": {"ministry": "moh", "joint": "mef (financial/board)", "source": "https://data.opendevelopmentcambodia.net/dataset/sub-decree-on-the-establishment-of-the-university-of-health-sciences-as-public-administrative-insti"},
  "Royal University of Fine Arts": {"ministry": "mcfa", "source": "https://en.wikipedia.org/wiki/Royal_University_of_Fine_Arts"},
  "Royal University of Agriculture": {"ministry": "maff", "joint": "mef (financial)", "source": "https://lib.ncdd.gov.kh/storage/app/public/library_backend/CAT_16197_1/1999-sub115-University-Agri-en.pdf"},
  "National University of Management": {"ministry": "moeys", "source": "https://link.springer.com/chapter/10.1007/978-1-4020-9377-7_10"},
  "National Polytechnic Institute of Cambodia": {"ministry": "mlvt", "joint": "mef (financial)", "source": "https://npic.edu.kh"},
  "National University of Battambang": {"ministry": "moeys", "source": "https://www.worldbank.org/en/news/feature/2025/08/29/investment-powers-cambodia-s-next-generation-of-innovators-and-job-creators", "note": "medium confidence; official site blocked"},
  "Svay Rieng University": {"ministry": "moeys", "source": "https://sru.edu.kh/about-sru/"},
  "National Meanchey University": {"ministry": "moeys", "source": "https://nmu.edu.kh/aboutuniversity/"},
  "National University of Cheasim Kamchaymear": {"ministry": "moeys", "source": "https://www.nuck.edu.kh/"},
  "Prek Leap National Institute of Agriculture": {"ministry": "maff", "joint": "mef (financial)", "source": "https://data.opendevelopmentcambodia.net/laws_record/sub-decree-no-147-on-the-establishment-of-the-prek-leap-national-institute-of-agriculture-is-a-publ"},
  "Kampong Cham National Institute of Agriculture": {"ministry": "maff", "joint": "financial tutelage (MEF per PAI model)", "source": "https://data.opendevelopmentcambodia.net/laws_record/sub-decree-no-146-on-the-establishment-of-the-kampong-cham-national-institute-of-agriculture-is-an-"},
  "National Technical Training Institute": {"ministry": "mlvt", "source": "https://www.ntti.edu.kh"},
  "National Institute of Business": {"ministry": "mlvt", "source": "https://www.nib.edu.kh/history.php"},
  "Cambodia Academy of Digital Technology": {"ministry": "mptc", "joint": "mef (financial)", "source": "https://data.opendevelopmentmekong.net/my/laws_record/royal-decree-no-0121-003-on-the-establishment-of-the-cambodia-academy-of-digital-technology-as-a-pu"},
  "University of Heng Samrin Thbongkhmum": {"ministry": "moeys", "source": "https://www.uhst.edu.kh/about-us/history"},
  "National Institute of Physical Education and Sport": {"ministry": "moeys", "source": "https://www.sport4tomorrow.jpnsport.go.jp/?p=16332", "note": "medium confidence"},
  "Phnom Penh Teacher Education College": {"ministry": "moeys", "source": "https://www.jica.go.jp/english/activities/issues/education/activity_02.html"},
  "Battambang Teacher Education College": {"ministry": "moeys", "source": "https://www.jica.go.jp/english/activities/issues/education/activity_02.html", "note": "medium confidence"},
  "National Polytechnic Institute of Angkor": {"ministry": "mlvt", "source": "https://www.npia.edu.kh/"}
}
```
