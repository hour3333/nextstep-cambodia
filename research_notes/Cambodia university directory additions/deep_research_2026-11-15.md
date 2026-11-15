# Deep research: institutions missing from the directory (2026-11-15)

Question: which degree-granting Cambodian higher-education institutions are not among the 59 in `src/lib/data/seed/universities.ts`, and what is the status of the 7 held candidates?

Method: 5 search angles, 19 sources fetched, 67 claims extracted. The top 25 were checked by 3 independent verifiers each, and a claim needed 2 of 3 refutations to be dropped (15 survived, 10 were dropped).

**Main caveat:** no current (2025–26) MoEYS or ACC list was found. Most evidence is secondary: Wikipedia (sources mostly accessed in 2015), the Open Development Cambodia dataset (2017–18 MoEYS guidebook) and uniRank (an aggregator). Nothing here meets the project's rule for marking a record verified. Every item needs a person to check it against an official source before it goes into the seed data, and it stays `unverified` after that.

> **Update 2026-11-16:** PSBU was added to the seed data as `unverified` after checking the official sites. Khmer name, faculties and the Ministry of Cults and Religion come from psbu.edu.kh and psbu.cloud; founding date ("officially promulgated in July 24, 2007") and address come from inter.psbu.edu.kh; coordinates come from the Google Maps link on psbu.edu.kh (approximate). **Rankings:** per ISEAS 2025/66, PSBU and University of Puthisastra are THE World University Rankings 2025 *reporters* (not ranked). No Cambodian university is ranked by THE or QS, so no ranking rows were added.

## Candidates by strength of evidence

| Institution | Type | Ministry | Location | What is confirmed | Gaps | Suggested action |
|---|---|---|---|---|---|---|
| **Preah Sihamoniraja Buddhist University (PSBU)** | Public | Ministry of Cult and Religion (per IAU WHED; not MoEYS) | Sangkat Tonle Basac, Khan Chamkarmorn, Phnom Penh | Founded 2004 as a college and 2007 as a university. Reported to the THE rankings in 2025; India-funded IT centre opened Oct 2025. **Not the same institution as Preah Sihanouk Raja Buddhist University (already listed).** | Khmer name; ministry and website (psbu.edu.kh) come only from WHED | Check psbu.edu.kh, then add |
| **University of Kratie** (held) | Public | Probably MoEYS (one report of a 2017 handover) | Kratie city, Kratie | Inaugurated 25 Apr 2018 (Council of Ministers press release); Phase 2 dormitory expansion broke ground Jan 2024 | Website (ukc.edu.kh was refuted), Khmer name, founding year, any 2025–26 evidence | Find an official page or Facebook; then add |
| **Kampong Chheuteal Institute of Technology (KCIT)** (held) | Public | Probably MoEYS (2020 Thai MFA–MoEYS Royal Project agreement) | Sambour commune, Prasat Sambour district, Kampong Thom | Offers certificate, diploma and bachelor's programmes (electronics, electrical power, animal and crop science, tourism). Thai Ambassador visited Aug 2022 | No website found; founding year conflicts (2005 start of operations vs 2015 upgrade to an institute); latest evidence is 2022–24 | Confirm it still operates; then add |

## Flag: not confirmed as degree-granting (do not add yet)

- **Royal School of Administration (ERA, សាលាភូមិន្ទរដ្ឋបាល).** Under the Ministry of Civil Service; still operating (AKP, Jun 2026). Its own site (hr.era.gov.kh/about) mentions only workshops and digital certifications. uniRank and 4icu say it offers bachelor's degrees, but no primary source confirms this.
- **National Institute of Diplomacy and International Relations (NIDIR).** Under the Ministry of Foreign Affairs. Its president said in May 2019 that it had offered no degree programmes, and it ran short courses through 2025. Exclude.
- **Cambodian Agricultural Research and Development Institute (CARDI).** A MAFF research institute set up in 1999; no degree programmes found. Probably exclude.

## Unverified names from secondary lists only

- Wikipedia and/or uniRank (2026 A–Z): Royal Academy of Cambodia (RAC; on both), National Institute of Education (NIE; on both), Chenla University, East Asia Management University, Economics and Finance Institute (possibly a Ministry of Economy and Finance training body), Panha Chiet University.
- ODC 2017–18 dataset: Cambodia Maritime Institute (website did not respond; possibly defunct), Institute of Electrical Science (ies.edu.kh is live; linked to EDC), University of Economics and Finance, National Institute of Posts, Telecommunications and ICT.

## Held candidates still unknown

Khemarak University, Angkor Khemara University, SETEC Institute, RPITS Kampot and BBU Stung Treng. No claim about them survived verification; claims that they appear on uniRank or on Wikipedia's ACC list were refuted 0–3. Keep them held.

## Context

The list of 59 is very likely incomplete: in 2019–20 MoEYS supervised only 80 of Cambodia's 128 HEIs (Open Development Cambodia). Every 2025 figure for the total number of HEIs was refuted, so the size of the gap is unknown.

## Next steps (need a person)

1. Get the current MoEYS Department of Higher Education list (2025–26) and the ACC list. These would settle most of the items above.
2. Check psbu.edu.kh and add PSBU if it holds up.
3. Find official pages for the University of Kratie and KCIT.
4. Check whether ERA, RAC and EFI award accredited degrees.

## Sources

- https://www.iseas.edu.sg/articles-commentaries/iseas-perspective/2025-66-cambodian-universities-need-to-increase-global-visibility-through-world-university-rankings-by-kimkong-heng/
- https://pressocm.gov.kh/en/archives/29328 (University of Kratie inauguration, 2018)
- https://phnompenh.thaiembassy.org/en/content/thai-ambassador-visit-kcit
- https://hr.era.gov.kh/about/
- https://www.cambodianess.com/article/behind-cambodias-new-educational-engine-for-diplomacy
- https://data.opendevelopmentcambodia.net/dataset/public-universities-of-cambodia
- https://opendevelopmentcambodia.net/topics/higher-education/
- https://en.wikipedia.org/wiki/List_of_universities_in_Cambodia
- https://en.wikipedia.org/wiki/Accreditation_Committee_of_Cambodia
- https://www.unirank.org/kh/a-z/
- Verifier side-checks (not fetched as primary sources): IAU WHED entry IAU-028828 (PSBU); AKP / Embassy of India, Oct 2025 (PSBU); en.people.cn/n3/2024/0131/c90000-20129273.html (University of Kratie expansion); AKP post 372452 (ERA)
