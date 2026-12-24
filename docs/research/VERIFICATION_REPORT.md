# NRI Settle Easy — Research data verification and backend handoff

**Prepared for:** Hasnain / Research support  
**Review date:** 24 December 2026  
**Status:** Structured staging data; publication and database schema approval pending.

## 1. Input reconciliation

All 175 research/service records were preserved, with 15 separate housing reference rows included in the link audit. The customer-register workbook explicitly states that its entries are illustrative service examples, not actual customer profiles.

| Workbook | Research/service records | Reference records |
|---|---:|---:|
| NRI LIST.xlsx | 90 | 15 |
| NRI_Settle_Easy_Education_and_Transportation-v5.xlsx | 60 | 0 |
| NRI_Customer_Register_25_Rows.xlsx | 25 | 0 |
| **Total** | **175** | **15** |

| Output file | Records | Breakdown |
|---|---:|---|
| housing.json | 92 | 25 localities; 25 rental estimates; 25 purchase estimates; 10 property management services; 5 home setup services; 2 property purchase/sale guidance records |
| education.json | 30 | 10 records each for Hyderabad, Vijayawada and Bengaluru |
| transportation.json | 30 | 10 records each for Hyderabad, Vijayawada and Bengaluru |
| banking.json | 15 | Illustrative banking services |
| documentation.json | 8 | 5 documentation services plus property registration, power of attorney and property loan documentation |
| **Total** | **175** | No records omitted or duplicated by ID |

The three documentation-oriented property entries were mapped to documentation; purchase and sale guidance was mapped to housing. This is a provisional classification for backend review. The workbook-stated category is retained in provenance.

## 2. URL and information review

Each of the **122 unique original HTTPS URLs** was submitted for exact URL web retrieval. The audit preserves URL, source workbook/sheet/row, field, status, any reported redirect and page title. Two school fee PDFs were additionally inspected visually. Targeted official-source searches were used for important discrepancies, regulatory guidance, selected inaccessible school sites and transport sources.

| Original URL result | Count |
|---|---:|
| Page content retrieved or PDF visually inspected | 60 |
| Limited / metadata-only content | 8 |
| Not retrieved | 53 |
| Unexpected redirect | 1 |
| **Total** | **122** |

A successful retrieval is not a certification of the owner, information or current validity of every linked page. Retrieval failure is not a definitive broken-link result; some websites block automated retrieval or require JavaScript. Some additional official alternatives were found in targeted searches, but not all original URLs or all source claims could be independently confirmed. See `link_audit.json` for the exact original-URL results and each category file for field-specific evidence and suggested replacements.

**67 records** have at least one targeted evidence note and **46 records** contain at least one field correction or replacement. This is not a count of wholly verified records. All 175 remain non-publishable until team approval (174 pending review, 1 hold).

## 3. Important corrections and risks

| Record(s) | Finding / action |
|---|---|
| BUY-004, BUY-005, BUY-023 | Maharashtra authority URL updated to the domain listed in the [MoHUA state RERA directory](https://www.mohua.gov.in/documents/acts-and-policies/rera-YDM4EzMtQWa). Other state URLs were aligned to the same directory where listed; actual accessibility and projects must be verified separately. |
| BUY-018 | Chandigarh (UT) row pointed to Punjab's authority. Direct Chandigarh portal was not confirmed; the field was cleared and the [Chandigarh Administration directory](https://chandigarh.gov.in/whos-who) supplied as a referral. |
| BUY-025 | Uttarakhand URL redirected to an unrelated inb.link address; direct portal withheld. Start with the [Uttarakhand government housing authority](https://uhuda.uk.gov.in/) and verify its RERA destination before use. |
| All rental/purchase estimates | Housing source URLs generally lead to area searches, not individual listings. Several rental rows use buy-page links and several purchase rows use rent-page links. Keep figures as indicative research estimates only; no real-time property availability or price is confirmed. |
| EDU-001 | [Oakridge's 2026–27 published range](https://www.nordangliaeducation.com/oakridge-gachibowli/admissions/tuition-fees) matches ₹338,000–₹1,200,000, depending on grade/curriculum. |
| EDU-002 | [CHIREC site](https://www.chirec.ac.in/fee-schedule/) distinguishes Kondapur CBSE and Serilingampally Cambridge/IBDP campuses. Resolve combined campus/curriculum row and grade-wise fees. |
| EDU-012 | Official [2026–27 fee PDF](https://www.nsmpublicschoolvijayawada.org/wp-content/uploads/2026/06/Fee-Structure-2026-27.pdf) shows ₹60,000–₹63,300 yearly for classes 1–10. Corrected workbook range and grade-level figures. |
| EDU-013, EDU-014, EDU-015, EDU-017, EDU-023 | Matching school/campus pages located; revised website links with evidence retained. For St. John's, the Gunadala postal code was corrected using official school/CBSE information. |
| EDU-016 | The Gollapudi address is associated with [Atkinson High School](https://saras.cbse.gov.in/SARAS/AffiliatedList/AfflicationDetails/130170%20); [Atkinson Senior Secondary School](https://atkinsonvijayawada.edu.in/mandatory-public-disclosure/) is listed at Tarapet. Clarify intended school before choosing a public URL. |
| EDU-022 | The supplied [official NPS Indiranagar fee PDF](https://npsinr.com/Fee-Structure-of-the-school.pdf) is for 2025–26, listing ₹241,875 for primary/middle/secondary and ₹226,078 for senior secondary. It contradicts the workbook's range and does not establish 2026–27 cost. Current fee set to null. |
| TRN-001 | The [operator's 2025 fare-revision notice](https://ltmetro.com/wp-content/uploads/2025/05/15-05-2025-Press-Release-Hyderabad-Metro-Rail-Fare-Revision-Effective-from-17th-May-2025-Final.pdf) contradicts the original ₹10–60 range. The current fare is left null; use the [fare calculator](https://ltmetro.com/fare-ticketing/) for the relevant trip. |
| TRN-003, TRN-004 | Replaced legacy Hyderabad airport transport source with the [current official airport transport page](https://www.hyderabad.aero/to-and-from-airport), which identifies Pushpak bus and prepaid taxi options. Prices still require confirmation. |
| TRN-021 | Current Bengaluru Metro fare range and discounts not established; use [BMRCL](https://english.bmrc.co.in/) and current fare notices. |
| TRN-029 | **Hold.** [Reported suspension and insolvency](https://www.reuters.com/world/india/indian-e-cab-provider-blusmart-enters-insolvency-amid-corporate-governance-2025-07-29/) mean BluSmart must not appear as an available booking option without evidence of resumed operations. |
| Banking and documentation | General account framework corroborated against [RBI non-resident accounts FAQ](https://www.rbi.org.in/commonperson/Upload/English/FAQs/PDFs/Accountresidents16012025.pdf); banking products and eligibility, documents, charges, and processing must be checked for the individual institution. RBI/MEA are reference sources, not application portals for every service. |
| C016, C017, C018, C019, C020, C021, C023, C024 | More specific official service URLs or observed redirects included. Verify actual application workflow and country/state-specific legal requirements. |
| C022 | The [Telangana Registration & Stamps Department](https://registration.telangana.gov.in/) is confirmed as Telangana-specific. Do not use as an all-India property registration link. |

Record-level evidence is in the JSON file. Links to institutional or regulator guidance confirm only the stated finding, not every detail in the associated workbook row. No financial, property, admissions or transport advice should be published as personalised or guaranteed.

## 4. JSON contract for backend/database team

Each category file contains a top-level JSON array. The same envelope is used for every record:

- `id`: original workbook ID; stable and unique across all categories.
- `category`: housing, education, transportation, banking or documentation.
- `record_type`: subtype (e.g. locality, rental_estimate, school, transport_service, banking_service).
- `name`: display name from the source; housing rental/purchase names are derived from property type and locality.
- `city`: city where supplied, otherwise null.
- `details`: snake_case research fields, retaining original types where possible. Field corrections are applied where justified, and the original values are preserved in `review.corrections`. Null indicates unknown, unconfirmed or intentionally withheld; never interpret as zero.
- `provenance`: input workbook, sheet, Excel row, workbook category and any workbook-declared date. A workbook date is not an independent source verification.
- `original_links`: original URL and retrieval status for traceability.
- `review`: check date, status, publishable flag, issues, targeted evidence and corrections.

Housing estimate rows link to a locality via `details.locality_id`. Housing price/rent values are in INR. Keep school fee and transportation fare ranges as strings unless the backend agrees to structured numeric minimum/maximum fields; ranges, time units and exceptions vary.

The housing reference rows and the service catalogue are not actual customer profiles. Reference rows are included in the link audit, not treated as extra services.

## 5. Backend/database handoff checklist

1. Agree on the JSON field mapping with Kusumanjali, Rajesh, Fareed and Kumbhani before merging.
2. Import into a staging table or development database only, using stable `id` for deduplication/upsert. Do not overwrite existing production data.
3. Preserve source URLs and review flags. Do not automatically publish records where `review.publishable` is false.
4. Ask the research owners to recheck inaccessible URLs, missing grade/route detail, outdated fees, bank procedures and incomplete official citations.
5. Verify each row and only then set its publication approval. Keep the BluSmart record on hold until service operation is demonstrated.
6. Check with Shani for the final Compose configuration, actual frontend/API host ports and environment variables. Test README commands against the real repository.
7. Submit a small PR on a feature branch for Kusumanjali's review. Do not push or merge directly into main.

## 6. What was and was not validated

- All five JSON files parse as valid JSON; all 175 research IDs are unique; the 15 reference rows are preserved in the audit.
- Rental and purchase estimates remain indicative. The numeric purchase estimates fell within each supplied area × rate range; this only demonstrates arithmetic consistency, not market accuracy.
- No database insertion, public release, repository modification, code push or Docker execution was performed.
- The actual repository, its schemas and Compose configuration were not supplied, so compatibility beyond the proposed JSON contract and the README instructions could not be tested.
