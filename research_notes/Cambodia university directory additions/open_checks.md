# Open checks: Cambodian university directory (resolved 2026-11-13)

Method note: OSM objects were found with Nominatim and Overpass, then their tags and address were confirmed with Nominatim `lookup`. Wikidata was checked with the wbsearchentities and wbgetentities APIs. Where an official site carried a Google Maps embed, the `!3d` (lat) and `!2d` (lng) values were read straight from the iframe `src`. Those values are the **viewport centre the site owner chose**. They are usually, but not always, the pin. nubb.edu.kh returns HTTP 403 to automated fetches (it uses a Cloudflare challenge), so NUBB facts come from search-engine extracts of nubb.edu.kh pages. They are marked as such.

## 1. NPIC main-campus location

### Takeaway
OSM way 256926665 matches the official address. The earlier "~7 km away, different district" finding is incorrect. OSM's admin boundaries put the way inside **Khan Por Sen Chey**. OSM's own `ភូមិព្រៃពពេល` (Phum Prey Popel) hamlet node is about 1.4 km from it. Nominatim's "Sangkat Kouk Roka" label is only the nearest place node, because OSM has no sangkat polygons here.

### Cited Findings
- Official address on the NPIC homepage reads "ភូមីព្រៃពពេល សង្កាត់សំរោងក្រោម ខណ្ឌពោធិ៍សែនជ័យ រាជធានីភ្នំពេញ (ក្បែរវត្តពូនភ្នំ)". The page has no map embed, and its "established" counter shows a placeholder "0". — [NPIC homepage](https://npic.edu.kh/)
- OSM way 256926665: name / name:km `វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា`, name:en "National Polytechnic Institute of Cambodia", centroid 11.5981554, 104.8007141, on Tomnop Kop Srov Road. — [OSM way 256926665](https://www.openstreetmap.org/way/256926665)
- Overpass `is_in` for that point returns these admin areas: Cambodia (level 2), Phnom Penh (level 4), **ខណ្ឌពោធិ៍សែនជ័យ / Khan Pou Senchey (level 6)**. No sangkat-level boundary exists. — [Overpass API](https://overpass-api.de/) (query `is_in(11.5981554,104.8007141)`)
- OSM hamlet node "ភូមិព្រៃពពេល" (Phum Prey Popel) is at 11.6000854, 104.7880709, about 1.4 km west of the NPIC way. — [OSM node 4724304151](https://www.openstreetmap.org/node/4724304151)
- OSM place node "សង្កាត់សំរោងក្រោម" (Sangkat Samraong Kraom) is at 11.5751626, 104.8086026, about 2.7 km south. — [OSM node 4712668574](https://www.openstreetmap.org/node/4712668574)
- Wikidata Q25679574 (NPIC) has a Khmer label `វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា` and inception 2005, but **no coordinates**. — [Wikidata Q25679574](https://www.wikidata.org/wiki/Q25679574)
- An NPIC presentation says NPIC was set up by a sub-decree dated 3 May 2005. — [UNESA-hosted NPIC profile PDF](https://statik.unesa.ac.id/profileunesa_konten_statik/uploads/new-webprofile-oia/file/402f240e-d9bb-47d3-a162-ebac7c075054.pdf) (search extract)

### Inferences
- Recommend storing NPIC at **11.5982, 104.8007** with source OSM way 256926665. It matches on Khmer name, khan and village vicinity.
- Wat Poun Phnom is not in OSM under any spelling tried (វត្តពូនភ្នំ, Poun Phnom, Pun Phnom), so it cannot be used as a cross-check.

### Gaps
- No official NPIC map embed or Wikidata coordinate exists, so OSM is the only citable point.

## 2. National University of Battambang (NUBB)

### Takeaway
- **Khmer name:** សាកលវិទ្យាល័យជាតិបាត់ដំបង.
- **Founded:** as the University of Battambang by Sub-Decree No. 26 ANKr.BK of 21 March 2007.
- **Renamed:** to NUBB by Sub-Decree No. 206 ANKr.BK of 15 December 2020.
- **Structure:** a Graduate School, five faculties, the Institute of Foreign Languages and a Confucius Institute.

### Cited Findings
- The page title of NUBB's own Khmer history page is "ប្រវត្តិសាកលវិទ្យាល័យជាតិបាត់ដំបង". That gives the official Khmer name សាកលវិទ្យាល័យជាតិបាត់ដំបង. — [nubb.edu.kh Khmer history page](https://nubb.edu.kh/%E1%9E%94%E1%9F%92%E1%9E%9A%E1%9E%9C%E1%9E%8F%E1%9F%92%E1%9E%8F%E1%9E%B7-nubb/) (search-indexed; direct fetch 403). Wikidata Q132803482 has the same Khmer label. — [Wikidata Q132803482](https://www.wikidata.org/wiki/Q132803482)
- The NUBB English history page says UBB was renamed NUBB by Sub-Decree 206 ANKr.BK dated 15 December 2020. — [NUBB History](https://nubb.edu.kh/en/nubb-history-2/) (search extract; direct fetch 403)
- NUBB faculty pages cite Sub-Decree No. 26 of 21 March 2007 on the Establishment of the University of Battambang. — [NUBB Faculty of Arts, Humanities and Education](https://nubb.edu.kh/en/study-with-us/art-and-humanities/) (search extract)
- Faculties per NUBB's study pages: Business Administration and Tourism; Sociology and Community Development; Science and Technology; Agriculture and Food Processing; Arts, Humanities and Education. Also a Graduate School, the Institute of Foreign Languages and the Confucius Institute. — [NUBB FBAT](https://nubb.edu.kh/en/study-with-us/fbat/), [NUBB FST](https://nubb.edu.kh/en/study-with-us/fit/) (search extracts)
- The Khmer history page traces the site to the Royal University of Battambang (1965; building completed 31 Oct 1968). Before 2007 the institution was the NUM Battambang branch (1998–2007). The campus covers 11 ha. — [nubb.edu.kh Khmer history](https://nubb.edu.kh/%E1%9E%94%E1%9F%92%E1%9E%9A%E1%9E%9C%E1%9E%8F%E1%9F%92%E1%9E%8F%E1%9E%B7-nubb/) (search extract), [uni2study](https://www.uni2study.com/universities/cambodia/national-university-of-battambang)
- Address: "National Road 5, Sangkat Preaek Preah Sdach, Battambang City, Battambang Province", tel. +855 53 952 905. — [uniRank](https://www.unirank.org/kh/uni/national-university-of-battambang/) (third-party)
- OSM way 318915684 "National University of Battambang" (website nubb.edu.kh, email info@nubb.edu.kh) is at 13.0853985, 103.2200228 in Sangkat Preaek Preah Sdach. — [OSM way 318915684](https://www.openstreetmap.org/way/318915684)

### Inferences
- Founding year 2007 and rename year 2020 are both confirmed.
- "University of Battambang (ubb.edu.kh)" is the pre-2020 name of the same institution, not a separate one.

### Gaps
- A full list of bachelor majors per faculty could not be read, because nubb.edu.kh blocks automated fetches (403). It needs a manual browser check of nubb.edu.kh/en/study-with-us/.
- The official street address was not readable on nubb.edu.kh. "National Road 5" comes from uniRank only.

## 3. Build Bright University (BBU) branches, founding and main campus

### Takeaway
BBU's official pages disagree on branches:
- **Stung Treng:** listed on the main-site campuses page and on the enrollment "About" page.
- **Tboung Khmum:** appears only on the main-site campuses page. It also has its own BBU Facebook page and an OSM object.
- **Contact page:** lists seven campuses with phone numbers and includes neither Stung Treng nor Tboung Khmum.

BBU began in 2000 as the Faculty of Management and Law (FML). The official main campus is the Grey Building on Samdech Sothearos Blvd, Sangkat Tonle Bassac, Khan Chamkarmon.

### Cited Findings
- bbu.edu.kh/campuses (search extract; the page is JS-rendered and returned no text to the fetcher) gives these addresses:
  - Stung Treng: "Thmorleat Village, Sangkat Srasrussie, Krong Stung Treng, Stung Treng Province, next to School of Khmer-Chinese Association".
  - Tboung Khmum: "Tonle Bet Leu Village, Tboung Khmum District, Tboung Khmum Province".
  - Ratanakiri: "Phum Tesh Anlong, Sangkat Boeung Kan Seng (Opposite Kan Seng Lake), Krong Ban Lung".
  - Banteay Meanchey: "Krong Serei Saophoan, on the way to Kirichum Chomkarkhnor Pagoda, Phum-Sangkat Ou Ambel".
  - Source: [BBU Campuses](https://bbu.edu.kh/campuses)
- The enrollment "About" page says BBU has eight campuses: Phnom Penh, Siem Reap, Battambang, Banteay Meanchey, Preah Sihanouk, Takeo, Rattanakiri and Stung Treng. It has no Tboung Khmum. It says BBU began in **2000** as the Faculty of Management and Law (FML). Main campus: "Grey building, Samdech Sothearos blvd, Sangkat Tonle basac, Khan Chankarmon, near Samdech Hunsen Park, Phnom Penh". — [BBU enrollment: About](https://enrollment.bbu.edu.kh/Home/About)
- The enrollment "Contact" page lists phone numbers for 7 campuses only: Phnom Penh, Siem Reap, Battambang, Banteay Meanchey, Preah Sihanouk, Ratanakiri and Takeo. No Stung Treng, no Tboung Khmum. — [BBU enrollment: Contact](https://enrollment.bbu.edu.kh/Home/Contact)
- A Facebook page "Build Bright University, Tboung Khmum Campus" exists, with the same Tonle Bet Leu address. — [facebook.com/tb.bbu.edu.kh](https://www.facebook.com/tb.bbu.edu.kh/) (search extract)
- OSM way 1297903280 "Build Bright University" is at 11.9848724, 105.4779204 on National Highway 7, Tonle Bet Leu, Tboung Khmum. That matches the official address. — [OSM way 1297903280](https://www.openstreetmap.org/way/1297903280)
- OSM node 441989715 "BBU University" (amenity=school) is at 11.5532632, 104.9338775 in Sangkat Tonle Bassac, Khan Chamkar Mon, near Hun Sen Park. That is consistent with the official main-campus address. — [OSM node 441989715](https://www.openstreetmap.org/node/441989715)
- No OSM or Wikidata object was found for the BBU Stung Treng, Battambang, Banteay Meanchey or Ratanakiri campuses. — Overpass name search (Build Bright|BBU|បៀលប្រាយ) across Cambodia.

### Inferences
- **Tboung Khmum:** treat as **current** (newest list, own Facebook page, mapped building). Coordinates: OSM way 1297903280.
- **Stung Treng:** treat as **listed but unverified**. It is on two official lists but has no contact numbers, and no Facebook page or map object was found. Flag as "status unconfirmed" rather than delete.
- **Founding year:** use 2000 (as FML) from the official source. The "BBU" name came later; Wikipedia says 2002, but this was not verified officially.

### Gaps
- No dated official statement on whether the Stung Treng campus still operates.
- No citable coordinates for the Stung Treng, Battambang, Banteay Meanchey or Ratanakiri campuses.

## 4. International University (IU) current main campus

### Takeaway
The current address is the **Sen Sok** one: Building 89-91-93 & 95, St. 1011-1984, Sangkat Phnom Penh Thmey, Khan Sen Sok. It appears on IU's official Facebook page and matches an OSM object. "35-41 St. 582, Boeng Kak II, Tuol Kork" appears only in Wikipedia and directory listings and looks out of date. Confidence: medium. iu.edu.kh shows no address at all.

### Cited Findings
- The IU official Facebook page (linked from the iu.edu.kh footer) lists "Building 89-91-93 & 95, St.1011-1984, Sangkat Phnom Penh Thmey, Khan Sen Sok, Phnom Penh", +855 16 423 666, info@iu.edu.kh. — [facebook.com/iu.edu.kh](https://www.facebook.com/iu.edu.kh/) (search extract)
- The iu.edu.kh homepage carries no address, map or Khmer name. It links only to Facebook, YouTube, Telegram and TikTok. — [iu.edu.kh](https://www.iu.edu.kh/)
- Wikipedia lists "35-41 St. 582, Sangkat Boengkak II, Khan Tuol Kouk". — [Wikipedia: International University (Cambodia)](https://en.wikipedia.org/wiki/International_University_(Cambodia))
- OSM way 978054774 "International University" (building) is at 11.5745306, 104.8775196 on Street 1984, Sangkat Phnom Penh Thmei, Khan Sen Sok. — [OSM way 978054774](https://www.openstreetmap.org/way/978054774)

### Inferences
- Use the Sen Sok address and OSM way 978054774 for the main campus. Keep St. 582 only as a historical or secondary address if it is kept at all.

### Gaps
- No dated official statement of the move. The Facebook page could not be fetched directly.

## 5. Cambodian University for Specialties (CUS)

### Takeaway
The official English spelling is **"Cambodian University for Specialties"** (official site title and text). "Cambodia University of/for Specialties" (Wikipedia, uniRank) is not the official form. The official Khmer name is **សាកលវិទ្យាល័យ ឯកទេស នៃកម្ពុជា**. The official site calls the main campus only the "Tuol Kork site". The best street-level address is "Building F, Toul Kork Village, Sangkat Toul Sangke, Khan Russey Keo, Phnom Penh", and it matches the OSM object.

### Cited Findings
- The cus.edu.kh page title is "Cambodian University for Specialties". The Khmer name "សាកលវិទ្យាល័យ ឯកទេស នៃកម្ពុជា" is used throughout, and the main site is called "ទីតាំងគោលរាជធានីភ្នំពេញ" / "ទីតាំងទួលគោក". Branches listed: Phnom Penh (Stueng Meanchey, Tuol Tumpung), Kampong Cham, Kampong Thom, Siem Reap, Battambang, Banteay Meanchey, Kampot. — [cus.edu.kh](https://www.cus.edu.kh/)
- The cus.edu.kh homepage has a Google Maps embed (viewport centre 11.6101962, 104.8767981; label garbled), but it is not stated which campus it shows. — [cus.edu.kh](https://www.cus.edu.kh/)
- The CAMHR employer profile gives "Building F, Toul Kork Village, Sangkat Toul Sangke, Khan Russey Keo, Phnom Penh", +855 23 5000 085, info@cus.edu.kh. — [CAMHR CUS profile](https://www.camhr.com/pages/organization/organization.jsp?id=8) (search extract, third-party)
- Older directories give "43, St. 231, Khan Toul Kork" (uniRank) and "N° 43 Street 231 Psar Doum Kor" (WHED). — [uniRank](https://www.unirank.org/kh/uni/cambodia-university-for-specialties/), [WHED](https://whed.net/institutions/IAU-001934)
- OSM way 640462136: name:km "សកលវិទ្យាល័យ ឯកទេសនៃកម្ពុជា", name:en "Cambodian University for Specialties", wikidata Q16256278. It is at 11.5912699, 104.8995698 on Street 590, Phum Tuol Thngan, Sangkat Tuol Sangkae 2, Khan Russey Keo. — [OSM way 640462136](https://www.openstreetmap.org/way/640462136)
- OSM node 6113220785 "CUS Cambodian University for Specialties" is at 11.9960573, 105.4664833 in Kampong Cham city. That is the Kampong Cham branch, which was not in the requested list. — [OSM node 6113220785](https://www.openstreetmap.org/node/6113220785)

### Inferences
- The "Tuol Kork site" is in Phum Tuol Kork, Sangkat Tuol Sangkae, **Khan Russey Keo**. It is not in Khan Tuol Kork. That explains the conflicting district names. The 43 St. 231 address is probably an older office.

### Gaps
- No street address for the main campus was found on cus.edu.kh itself (the /contact page returned 404).
- No citable coordinates for the Kampong Thom, Siem Reap, Battambang, Banteay Meanchey or Kampot branches.

## 6. Official Khmer names

### Takeaway
Confirmed from official sources:
- National University of Battambang
- ACLEDA University of Business
- Life University
- Dewey International University

Probable but weaker:
- Saint Paul Institute: label of the map embed on the official site.

Not found from any official source:
- CamTech University
- VANDA University
- CamEd Business School
- Limkokwing University of Creative Technology Cambodia
- University of South-East Asia

### Cited Findings
- **NUBB:** សាកលវិទ្យាល័យជាតិបាត់ដំបង. — [nubb.edu.kh history page title](https://nubb.edu.kh/%E1%9E%94%E1%9F%92%E1%9E%9A%E1%9E%9C%E1%9E%8F%E1%9F%92%E1%9E%8F%E1%9E%B7-nubb/)
- **ACLEDA University of Business:** សាកលវិទ្យាល័យ ពាណិជ្ជសាស្ត្រ អេស៊ីលីដា. The page also spells it ពាណិជ្ជសាស្រ្ត, and the former name វិទ្យាស្ថាន ពាណិជ្ជសាស្ត្រ អេស៊ីលីដា (ACLEDA Institute of Business) appears too. — [AUB Khmer profile page](https://acleda-aib.edu.kh/tc/khm/profile)
- **Life University:** សាកលវិទ្យាល័យជីវិត (confirmed). — [Life University Digital Brochure 2025–2026](https://lu-brochure.lifeun.edu.kh/)
- **Dewey International University:** សាកលវិទ្យាល័យអន្តរជាតិឌូវី. It is also written with a space, សាកលវិទ្យាល័យអន្តរជាតិ ឌូវី. The page also gives the official address ភូមិរំចេក៤ សង្កាត់រតនៈ ក្រុងបាត់ដំបង ខេត្តបាត់ដំបង and recognition by sub-decree No. 16 អនក្រ.បក (20 January 201x; year truncated). — [diu.edu.kh](https://www.diu.edu.kh/); Wikidata Q141194888 has the same label.
- **Saint Paul Institute:** វិទ្យាស្ថានសន្តប៉ូល. This is the Google Maps place label decoded from the embed on the official SPI page: "វិទ្យាស្ថានសន្តប៉ូល Saint Paul Institute". — [SPI General Information](https://spi.edu.kh/general-information-about-spi/)
- **CamTech:** no Khmer name on camtech.edu.kh (the /km/ path returns 404). An OSM node for its Confucius Institute uses "…នៃសាកលវិទ្យាល័យបច្ចេកវិទ្យានិងវិទ្យាសាស្ត្រកម្ពុជា", which is not an official source. — [camtech.edu.kh](https://camtech.edu.kh/), [OSM node 10594156318](https://www.openstreetmap.org/node/10594156318)
- **VANDA University:** no Khmer name on vanda.edu.kh. uniRank still uses the old institute name វិទ្យាស្ថាន វ៉ាន់ដា. — [vanda.edu.kh](https://vanda.edu.kh/), [uniRank](https://www.unirank.org/kh/uni/vanda-institute/)
- **CamEd:** cam-ed.edu.kh returned 403. Wikidata Q67807829 has a km label "វិទ្យាស្ថានខេមអេដ", which is not an official source. — [Wikidata Q67807829](https://www.wikidata.org/wiki/Q67807829)
- **Limkokwing Cambodia:** no Khmer name on limkokwing.net/cambodia. uniRank uses the URL slug "សាកល​វិទ្យាល័យ-លឹមកុកវីង". — [uniRank](https://www.unirank.org/kh/uni/សាកល​វិទ្យាល័យ-លឹមកុកវីង/)
- **USEA:** usea.edu.kh rendered no text. uniRank's phonetic slug "សាកលវិទ្យាល័យ សៅស៏អ៊ីសថ៏អេសៀ" is not reliable. — [uniRank](https://www.unirank.org/kh/uni/university-of-southeast-asia/)
- **Bonus, official:** UME is សាកលវិទ្យាល័យគ្រប់គ្រង និងសេដ្ឋកិច្ច ([ume.edu.kh](https://www.ume.edu.kh/)). AEU is សាកលវិទ្យាល័យអាស៊ីអឺរ៉ុប (page title of [aeu.edu.kh](https://www.aeu.edu.kh/)).

### Inferences
- For SPI, the embed label is set by whoever created the Google place, so treat it as probable rather than certain.

### Gaps
- No official Khmer name could be found for CamTech, VANDA, CamEd, Limkokwing or USEA. These need a manual check of logos or official Facebook pages.

## 7. Coordinates for campuses without a map location

### Takeaway
14 campuses have a citable point that matches the institution and its address area. Four come from official map embeds and should be treated as lower confidence. All others are "not sourced".

### Cited Findings
- **CamTech (Chroy Changvar):** OSM way 1296599313 "CamTech" (building, 6 levels, start_date 2021), 11.6296711, 104.9153205. It is on OCIC Boulevard, Khan Chroy Changvar. The official address is "CamTech Street, Chroy Chongvar Satellite City, Sangkat Prektasek, Khan Chroy Chongvar". — [OSM way 1296599313](https://www.openstreetmap.org/way/1296599313), [camtech.edu.kh](https://camtech.edu.kh/history/)
- **The University of Cambodia:** OSM way 1133758081 "University of Cambodia" (website uc.edu.kh), 11.5586993, 104.8713538, Northbridge Road (St 1019), Sangkat Teuk Thla, Khan Sen Sok. Wikidata Q1707654's point (11.5547, 104.928) is rejected as instructed. — [OSM way 1133758081](https://www.openstreetmap.org/way/1133758081)
- **Phnom Penh International University:** OSM way 277760713 "សាកលវិទ្យាល័យភ្នំពេញអន្តរជាតិ (PPIU)", 11.5635594, 104.9113110, Czech Republic Blvd (Street 169), Khan 7 Makara. Nominatim gives the sangkat as Orussey 2; the official sangkat is Veal Vong, which is an adjacent sangkat on the same street. — [OSM way 277760713](https://www.openstreetmap.org/way/277760713)
- **Cambodian Mekong University:** OSM way 252226986 "សាកលវិទ្យាល័យមេគង្គកម្ពុជា", 11.5576196, 104.8865760, Street 271, Sangkat Teuk Thla, Khan Sen Sok. — [OSM way 252226986](https://www.openstreetmap.org/way/252226986)
- **BELTEI International University:** OSM node 4905490129 "សាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ" (website beltei.edu.kh/biue), 11.5477056, 104.9168465, #21 Street 360, BKK III. — [OSM node 4905490129](https://www.openstreetmap.org/node/4905490129)
- **Cambodia Academy of Digital Technology (Prek Leap):** OSM way 1040539641 (name:km បណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា, website cadt.edu.kh), 11.6537486, 104.9116648, National Highway 6, Sangkat Prek Liep, Khan Chroy Changvar. — [OSM way 1040539641](https://www.openstreetmap.org/way/1040539641)
- **Battambang Teacher Education College:** OSM way 1482132411 (name:en "Battambang Teacher Education College"), 13.0916789, 103.2072700, Street 211, Battambang. — [OSM way 1482132411](https://www.openstreetmap.org/way/1482132411)
- **National Polytechnic Institute of Angkor:** OSM way 1523838323 (name:en "National Polytechnic Institute of Angkor", website npia.edu.kh), 13.3748193, 103.9078892, Samdech Vibol Panha Sok An Street, Siem Reap. — [OSM way 1523838323](https://www.openstreetmap.org/way/1523838323)
- **BBU main campus (Phnom Penh):** OSM node 441989715 "BBU University", 11.5532632, 104.9338775, Tonle Bassac, Chamkar Mon (see item 3). — [OSM node 441989715](https://www.openstreetmap.org/node/441989715)
- **BBU Tboung Khmum:** OSM way 1297903280, 11.9848724, 105.4779204. — [OSM way 1297903280](https://www.openstreetmap.org/way/1297903280)
- **IU main (Sen Sok):** OSM way 978054774, 11.5745306, 104.8775196. — [OSM way 978054774](https://www.openstreetmap.org/way/978054774)
- **CUS main (Tuol Kork site, Russey Keo):** OSM way 640462136, 11.5912699, 104.8995698. — [OSM way 640462136](https://www.openstreetmap.org/way/640462136)
- **NPIC:** OSM way 256926665, 11.5981554, 104.8007141 (see item 1).
- **PUC Toul Tumpoung campus:** official Google Maps embed on the PUC Campuses page, labelled "Paññāsāstra University of Cambodia - Toul Tompong", viewport centre 11.5398170, 104.9196331. The official address is No. 42 St 432, Toul Tumpoung I, Khan Chamkarmon. — [PUC Campuses](https://www.puc.edu.kh/campuses/)
- **Saint Paul Institute (Takeo):** official Google Maps embed labelled "វិទ្យាស្ថានសន្តប៉ូល Saint Paul Institute", viewport centre 11.0532914, 104.6813184. This embed is zoomed out to about 75 km, so the centre is less certain to be the pin. The official address is "#3, Angkorki, Tapem, Tramkok, Takeo". — [SPI General Information](https://spi.edu.kh/general-information-about-spi/)
- **PUC official campus list:**
  - PSIS Boeung Keng Kang Main Campus: No. 19E Street 380, BKK I.
  - Toul Tumpoung: No. 42 St 432.
  - Peayoap: No. 21, Street 112, Sangkat Phsar Depo 3, Tuol Kork.
  - Toul Kork: No. 89, Street 313, Boeung Kak II.
  - The Toul Kork campus matches OSM way 447135704 at 11.5730696, 104.8904478 on Street 313, Boeung Kak II.
  - Source: [PUC Campuses](https://www.puc.edu.kh/campuses/), [OSM way 447135704](https://www.openstreetmap.org/way/447135704)
- **Asia Euro University:** the official address is confirmed as "#826, Kampuchea Krom Blvd, Teuk Laak I, Khan Toul Kok, Phnom Penh, 12156", but no OSM or Wikidata point exists (Wikidata Q16834536 has no P625). — [aeu.edu.kh](https://www.aeu.edu.kh/)
- **Rejected candidates:**
  - CamEd: Wikidata Q67807829 (11.569, 104.8914) has only 3 decimals.
  - ACLEDA AUB: Wikidata Q108841557 (11.6300195, 104.8560849) is not in the requested list and is unverified.
  - VANDA: OSM node 5458664922 "VANDA Institute" is in **Battambang** (13.1048427, 103.2111688), so it is VANDA's Battambang branch, not Phnom Penh. Phnom Penh has only bus stops named "Vanda Institute".
  - Life University: OSM way 269852168 has mixed tags (name "Life University", name:en "Life International School", school website).
  - Phnom Penh Teacher Education College: the only candidate is OSM way 450538011 "Phnom Penh Regional Teacher Training Center" (Street 269, Teuk L'ak 3). Its name does not match, so it is not used.
  - "Dewey Childcare House" nodes are not the university.
  - OSM node 325865406 "Paññāsāstra" is a highway feature, not a campus.

### Inferences
- PUC Toul Kork (OSM way 447135704) and CUS Kampong Cham (OSM node 6113220785, 11.9960573, 105.4664833) can be added if those campuses are in the database.

### Gaps
Not sourced (no matching OSM, Wikidata or official-embed point found):
- Asia Euro University
- VANDA University (Phnom Penh)
- CamEd Business School
- Limkokwing Cambodia
- University of Management and Economics (#74 Prek Preah Sdach) and all UME branches
- Dewey International University (Rumchek 4)
- National Institute of Physical Education and Sport
- Phnom Penh Teacher Education College
- Paññāsāstra main campus (19E St 380) and the Peayoap campus
- NUM Veal Sbov campus
- BBU Battambang, Banteay Meanchey, Ratanakiri and Stung Treng campuses
- CUS Kampong Thom, Siem Reap, Battambang, Banteay Meanchey and Kampot campuses

```json
{
  "npic_location": {
    "verdict": "OSM way 256926665 matches official address (Khan Por Sen Chey; ~1.4 km from OSM Phum Prey Popel node). Prior '7 km / different district' finding is incorrect.",
    "official_address_km": "ភូមិព្រៃពពេល សង្កាត់សំរោងក្រោម ខណ្ឌពោធិ៍សែនជ័យ រាជធានីភ្នំពេញ (ក្បែរវត្តពូនភ្នំ)",
    "lat": 11.5981554, "lng": 104.8007141,
    "source": "https://www.openstreetmap.org/way/256926665",
    "supporting": ["https://npic.edu.kh/", "https://www.openstreetmap.org/node/4724304151", "https://www.wikidata.org/wiki/Q25679574"],
    "founded": "2005 (sub-decree 3 May 2005)"
  },
  "nubb": {
    "name_en": "National University of Battambang",
    "name_km": "សាកលវិទ្យាល័យជាតិបាត់ដំបង",
    "name_km_source": "https://nubb.edu.kh/%E1%9E%94%E1%9F%92%E1%9E%9A%E1%9E%9C%E1%9E%8F%E1%9F%92%E1%9E%8F%E1%9E%B7-nubb/",
    "address": "National Road 5, Sangkat Preaek Preah Sdach, Battambang City, Battambang Province",
    "address_source": "https://www.unirank.org/kh/uni/national-university-of-battambang/ (third-party; official page blocked)",
    "founded_year": 2007,
    "founded_basis": "Sub-Decree No. 26 ANKr.BK, 21 March 2007 (as University of Battambang)",
    "renamed_year": 2020,
    "renamed_basis": "Sub-Decree No. 206 ANKr.BK, 15 December 2020",
    "history_source": "https://nubb.edu.kh/en/nubb-history-2/",
    "faculties": ["Faculty of Business Administration and Tourism", "Faculty of Sociology and Community Development", "Faculty of Science and Technology", "Faculty of Agriculture and Food Processing", "Faculty of Arts, Humanities and Education", "Graduate School", "Institute of Foreign Languages", "Confucius Institute"],
    "faculties_source": "https://nubb.edu.kh/en/study-with-us/fbat/",
    "bachelor_majors": "NOT FOUND (nubb.edu.kh returns 403 to automated access)",
    "coordinates": {"lat": 13.0853985, "lng": 103.2200228, "source": "https://www.openstreetmap.org/way/318915684"}
  },
  "bbu_branches": {
    "founded_year": 2000,
    "founded_note": "began as Faculty of Management and Law (FML) in 2000",
    "founded_source": "https://enrollment.bbu.edu.kh/Home/About",
    "main_campus_address": "Grey building, Samdech Sothearos Blvd, Sangkat Tonle Bassac, Khan Chamkarmon, near Samdech Hun Sen Park, Phnom Penh",
    "main_campus_source": "https://enrollment.bbu.edu.kh/Home/About",
    "stung_treng": {
      "status": "listed on 2 official pages (bbu.edu.kh/campuses, enrollment About) but absent from enrollment Contact; no FB page or map object found: UNCONFIRMED",
      "address": "Thmorleat Village, Sangkat Srasrussie, Krong Stung Treng, Stung Treng Province (next to School of Khmer-Chinese Association)",
      "source": "https://bbu.edu.kh/campuses",
      "coordinates": "NOT FOUND"
    },
    "tboung_khmum": {
      "status": "CURRENT (official campuses page + own Facebook page + OSM object); absent from older enrollment pages",
      "address": "Tonle Bet Leu Village, Tboung Khmum District, Tboung Khmum Province",
      "source": "https://bbu.edu.kh/campuses",
      "facebook": "https://www.facebook.com/tb.bbu.edu.kh/",
      "lat": 11.9848724, "lng": 105.4779204,
      "coord_source": "https://www.openstreetmap.org/way/1297903280"
    },
    "ratanakiri_address": "Phum Tesh Anlong, Sangkat Boeung Kan Seng (opposite Kan Seng Lake), Krong Ban Lung, Ratanakiri",
    "banteay_meanchey_address": "Krong Serei Saophoan, on the way to Kirichum Chomkarkhnor Pagoda, Phum-Sangkat Ou Ambel",
    "branch_addresses_source": "https://bbu.edu.kh/campuses"
  },
  "iu_address": {
    "current_main_campus": "Building 89-91-93 & 95, St. 1011-1984, Sangkat Phnom Penh Thmey, Khan Sen Sok, Phnom Penh",
    "source": "https://www.facebook.com/iu.edu.kh/",
    "confidence": "medium (official FB + matching OSM; iu.edu.kh shows no address)",
    "superseded": "35-41 St. 582, Sangkat Boeng Kak II, Khan Tuol Kouk (Wikipedia/directories)",
    "lat": 11.5745306, "lng": 104.8775196,
    "coord_source": "https://www.openstreetmap.org/way/978054774"
  },
  "cus_name": {
    "official_name_en": "Cambodian University for Specialties",
    "official_name_km": "សាកលវិទ្យាល័យ ឯកទេស នៃកម្ពុជា",
    "source": "https://www.cus.edu.kh/",
    "main_campus_address": "Building F, Toul Kork Village, Sangkat Toul Sangke, Khan Russey Keo, Phnom Penh",
    "main_campus_address_source": "https://www.camhr.com/pages/organization/organization.jsp?id=8 (third-party; official site gives only 'Tuol Kork site')",
    "lat": 11.5912699, "lng": 104.8995698,
    "coord_source": "https://www.openstreetmap.org/way/640462136"
  },
  "khmer_names": {
    "National University of Battambang": {"name_km": "សាកលវិទ្យាល័យជាតិបាត់ដំបង", "source": "https://nubb.edu.kh/%E1%9E%94%E1%9F%92%E1%9E%9A%E1%9E%9C%E1%9E%8F%E1%9F%92%E1%9E%8F%E1%9E%B7-nubb/"},
    "CamTech University": {"name_km": "NOT FOUND", "source": "https://camtech.edu.kh/ (no Khmer name on official site)"},
    "VANDA University": {"name_km": "NOT FOUND", "source": "https://vanda.edu.kh/ (no Khmer name; old name 'វិទ្យាស្ថាន វ៉ាន់ដា' on uniRank only)"},
    "ACLEDA University of Business": {"name_km": "សាកលវិទ្យាល័យ ពាណិជ្ជសាស្ត្រ អេស៊ីលីដា", "source": "https://acleda-aib.edu.kh/tc/khm/profile"},
    "CamEd Business School": {"name_km": "NOT FOUND", "source": "official site 403; Wikidata Q67807829 km label 'វិទ្យាស្ថានខេមអេដ' unverified"},
    "Limkokwing University of Creative Technology Cambodia": {"name_km": "NOT FOUND", "source": "https://limkokwing.net/cambodia/ (none); uniRank slug 'សាកល​វិទ្យាល័យ-លឹមកុកវីង' unverified"},
    "University of South-East Asia": {"name_km": "NOT FOUND", "source": "https://usea.edu.kh/ (no text rendered)"},
    "Saint Paul Institute": {"name_km": "វិទ្យាស្ថានសន្តប៉ូល", "source": "https://spi.edu.kh/general-information-about-spi/ (Google Maps embed label; probable)"},
    "Life University": {"name_km": "សាកលវិទ្យាល័យជីវិត", "source": "https://lu-brochure.lifeun.edu.kh/"},
    "Dewey International University": {"name_km": "សាកលវិទ្យាល័យអន្តរជាតិឌូវី", "source": "https://www.diu.edu.kh/"},
    "University of Management and Economics": {"name_km": "សាកលវិទ្យាល័យគ្រប់គ្រង និងសេដ្ឋកិច្ច", "source": "https://www.ume.edu.kh/"},
    "Asia Euro University": {"name_km": "សាកលវិទ្យាល័យអាស៊ីអឺរ៉ុប", "source": "https://www.aeu.edu.kh/"}
  },
  "coordinates": {
    "National Polytechnic Institute of Cambodia — Main campus": {"lat": 11.5981554, "lng": 104.8007141, "source": "https://www.openstreetmap.org/way/256926665"},
    "National University of Battambang — Main campus": {"lat": 13.0853985, "lng": 103.2200228, "source": "https://www.openstreetmap.org/way/318915684"},
    "CamTech University — Chroy Changvar": {"lat": 11.6296711, "lng": 104.9153205, "source": "https://www.openstreetmap.org/way/1296599313"},
    "The University of Cambodia — Northbridge Rd, Sen Sok": {"lat": 11.5586993, "lng": 104.8713538, "source": "https://www.openstreetmap.org/way/1133758081"},
    "Phnom Penh International University — St 169": {"lat": 11.5635594, "lng": 104.9113110, "source": "https://www.openstreetmap.org/way/277760713"},
    "Cambodian Mekong University — St 271, Sen Sok": {"lat": 11.5576196, "lng": 104.8865760, "source": "https://www.openstreetmap.org/way/252226986"},
    "BELTEI International University — #21 St 360": {"lat": 11.5477056, "lng": 104.9168465, "source": "https://www.openstreetmap.org/node/4905490129"},
    "Cambodia Academy of Digital Technology — Prek Leap": {"lat": 11.6537486, "lng": 104.9116648, "source": "https://www.openstreetmap.org/way/1040539641"},
    "Battambang Teacher Education College — Main campus": {"lat": 13.0916789, "lng": 103.2072700, "source": "https://www.openstreetmap.org/way/1482132411"},
    "National Polytechnic Institute of Angkor — Main campus": {"lat": 13.3748193, "lng": 103.9078892, "source": "https://www.openstreetmap.org/way/1523838323"},
    "Build Bright University — Phnom Penh main campus": {"lat": 11.5532632, "lng": 104.9338775, "source": "https://www.openstreetmap.org/node/441989715"},
    "Build Bright University — Tboung Khmum": {"lat": 11.9848724, "lng": 105.4779204, "source": "https://www.openstreetmap.org/way/1297903280"},
    "International University — Sen Sok main campus": {"lat": 11.5745306, "lng": 104.8775196, "source": "https://www.openstreetmap.org/way/978054774"},
    "Cambodian University for Specialties — Phnom Penh (Tuol Kork site)": {"lat": 11.5912699, "lng": 104.8995698, "source": "https://www.openstreetmap.org/way/640462136"},
    "Cambodian University for Specialties — Kampong Cham (extra)": {"lat": 11.9960573, "lng": 105.4664833, "source": "https://www.openstreetmap.org/node/6113220785"},
    "Paññāsāstra University of Cambodia — Toul Tumpoung": {"lat": 11.5398170, "lng": 104.9196331, "source": "https://www.puc.edu.kh/campuses/ (official Google Maps embed, labelled 'Paññāsāstra University of Cambodia - Toul Tompong')"},
    "Paññāsāstra University of Cambodia — Toul Kork, St 313 (extra)": {"lat": 11.5730696, "lng": 104.8904478, "source": "https://www.openstreetmap.org/way/447135704"},
    "Saint Paul Institute — Takeo": {"lat": 11.0532914, "lng": 104.6813184, "source": "https://spi.edu.kh/general-information-about-spi/ (official Google Maps embed viewport centre; lower confidence)"},
    "Asia Euro University — #826 Kampuchea Krom Blvd": "NOT SOURCED",
    "VANDA University — Phnom Penh": "NOT SOURCED",
    "CamEd Business School": "NOT SOURCED",
    "Limkokwing Cambodia": "NOT SOURCED",
    "University of Management and Economics — #74 Prek Preah Sdach, Battambang": "NOT SOURCED",
    "University of Management and Economics — branch campuses": "NOT SOURCED",
    "Dewey International University — Rumchek 4, Battambang": "NOT SOURCED",
    "National Institute of Physical Education and Sport": "NOT SOURCED",
    "Phnom Penh Teacher Education College": "NOT SOURCED",
    "Paññāsāstra University of Cambodia — Main campus No. 19E St 380": "NOT SOURCED",
    "Paññāsāstra University of Cambodia — Peayoap": "NOT SOURCED",
    "National University of Management — Veal Sbov": "NOT SOURCED",
    "Build Bright University — Battambang": "NOT SOURCED",
    "Build Bright University — Banteay Meanchey": "NOT SOURCED",
    "Build Bright University — Ratanakiri": "NOT SOURCED",
    "Build Bright University — Stung Treng": "NOT SOURCED",
    "Cambodian University for Specialties — Kampong Thom": "NOT SOURCED",
    "Cambodian University for Specialties — Siem Reap": "NOT SOURCED",
    "Cambodian University for Specialties — Battambang": "NOT SOURCED",
    "Cambodian University for Specialties — Banteay Meanchey": "NOT SOURCED",
    "Cambodian University for Specialties — Kampot": "NOT SOURCED"
  }
}
```
