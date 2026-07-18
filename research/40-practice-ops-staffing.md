# Workstream 4 — Practice Management & Operations / Staffing for a Small Primary Care Clinic

**Scope:** US market only. Compiled 2026-07-18. Every statistic below is tagged with the year of the underlying data; figures older than 2022 are flagged **[OLDER]**. Where a claim could not be sourced, it is marked **NOT FOUND**.

---

## So what for our idea (5-bullet summary)

- **The practice-manager role is a genuine "sponge" job** — real MGMA/PAHCOM role definitions confirm one person owns scheduling, staffing, payroll, procurement, vendor contracts, HIPAA/OSHA/CLIA compliance, patient complaints, and facilities all at once. This breadth is well-documented and is the core pain we can attack.
- **Front-office and MA turnover is real and high (40% front-office, 33% clinical support in 2022 MGMA data)**, and MAs are cited by MGMA as the single hardest non-physician role to hire. This validates the "churn" half of our thesis — but note turnover *moderated* in 2024–2025 per BLS quits data, so we should not overstate a worsening trend.
- **The "practice managers are high-churn and often filled by pre-med students" claim is NOT documented.** Office-manager/head-nurse turnover of ~31% appears in one 2019 QI study **[OLDER]**, and pre-med-student pipelines exist only for *health-coach/scribe* roles — not manager roles. We must drop or heavily caveat the pre-med-manager framing; it is currently unsupported.
- **A large share of the task bundle is already outsourceable at known price points** — virtual front desk ~$8–25/hr, Philippines-based virtual medical assistants ~$9.50/hr (Hello Rache), answering services ~$1.25–2.25/min. The competitive field is crowded; our wedge has to be integration/orchestration, not any single task.
- **Compliance is a credible fear-driver but the tail risk, not the base rate, is the story.** HIPAA fines cluster on small practices; OSHA serious-violation max is $16,131/violation (2024) and CLIA non-compliance up to $10,000/day. MSOs already bundle compliance + payroll + RCM for 10–30% of collections — that's the incumbent pricing envelope we'd be undercutting or unbundling.

---

## Q1 — Full task inventory of a small-practice practice manager

**Real job descriptions and role definitions confirm a very broad remit.** Indeed's practice-manager job description ("Updated for 2026") lists: managing day-to-day operations, hiring/training/supervising administrative staff, overseeing finances including **budgets and payroll**, establishing **work schedules and staff assignments** by workload/space/equipment, directing recruitment and performance evaluation, and ensuring **HIPAA and regulatory compliance** ([Indeed, 2026](https://www.indeed.com/hire/job-description/practice-manager)). A real posted job description (Popoff Family Health Center / Authority Health) similarly bundles operational, administrative, and clinical oversight, scheduling, financial data provision, and asset/facility maintenance ([Authority Health Clinical Practice Manager JD, 2024](https://authorityhealth.org/wp-content/uploads/2024/02/Clinical-Practice-Manager-.pdf)).

**PAHCOM role definition (the authoritative small-practice framing).** The Professional Association of Health Care Office Management's Certified Medical Manager (CMM) is "the only nationally accredited credential specifically designed for managers of **solo and small-group physician practices**." Its typical duties span managing staff schedules, billing/coding and revenue-cycle management, **regulatory compliance such as HIPAA and OSHA**, patient relations, and operational support to physicians. The credential is built on the **Nine Domains of Medical Practice Administration** (office management, healthcare law, HR law, coding analysis, financial management, etc.) and requires ≥2 years of experience plus an exam ([PAHCOM CMM, accessed 2026](https://www.my.pahcom.com/cmm); [PAHCOM Certifications, accessed 2026](https://www.my.pahcom.com/certifications)).

**Consolidated task inventory (from the above sources):**

| Domain | Tasks owned by the practice manager |
|---|---|
| Scheduling | Provider/staff work schedules; matching schedule to workload, space, equipment; monitoring clinic workflow/productivity |
| Staffing / HR | Recruiting, hiring, onboarding, training, supervision, performance evaluation, discipline, merit/promotion recommendations |
| Payroll & finance | Payroll, budgets, financial data/reporting, billing/coding/revenue-cycle oversight |
| Supply / medication procurement | Maintaining practice assets; supply chain (called out explicitly in the MSO literature as a bundled function — see Q6) |
| Vendor contracts | Vendor negotiations and contract management |
| Compliance | HIPAA, OSHA, CLIA-waived testing, HR/employment law, medical ethics (see Q5) |
| Patient complaints | Patient relations / patient confidentiality |
| Facilities | Facility management, asset maintenance, "continuous review of the operational environment" |

Sources: [Indeed 2026](https://www.indeed.com/hire/job-description/practice-manager); [PAHCOM CMM 2026](https://www.my.pahcom.com/cmm); [Authority Health JD 2024](https://authorityhealth.org/wp-content/uploads/2024/02/Clinical-Practice-Manager-.pdf).

---

## Q2 — Compensation and turnover (+ validation of the "pre-med churn" claim)

### Compensation benchmarks

- **Practice / medical office manager, government benchmark:** BLS classifies these under *Medical and Health Services Managers*, median annual wage **$110,680 (May 2023)**; lowest 10% under $67,900; occupation projected to grow **29% 2023–2033** ([BLS OOH, May 2023 data](https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm)). Note: this SOC code includes hospital/system executives, so it skews high for a *small* clinic.
- **Medical office manager, market aggregators (small-practice-relevant):** Salary.com median **$73,595 (2024)** ([Salary.com Medical Office Manager](https://www.salary.com/research/salary/recruiting/medical-office-manager-salary)); Glassdoor typical range **$62,445–$97,588** (25th–75th pct, accessed 2026) ([Glassdoor](https://www.glassdoor.com/Salaries/medical-office-manager-salary-SRCH_KO0,22.htm)). "Practice Manager" aggregate averages cluster **$70k–$75k** across ZipRecruiter/Payscale/Indeed (2024–2026).
- **MGMA management compensation:** The 2024 MGMA DataDive Management & Staff Compensation report (2023 data, 171,000+ positions) reports management positions saw a **+6.95% median total-compensation increase in 2023** ([MGMA 2024 Mgmt & Staff report](https://www.mgma.com/data-report-management-staff-2024)). Exact single-specialty primary-care practice-manager median is behind MGMA's paywall — **NOT FOUND** (free tier).
- **Medical assistant salary:** BLS median **$42,000/yr ($20.19/hr), May 2023**; 10th–90th percentile **$33,500–$56,480**; MAs in outpatient care centers had the highest median at **$46,090** ([BLS OOH Medical Assistants, May 2023](https://www.bls.gov/ooh/healthcare/medical-assistants.htm)). (Direct BLS OES page returned HTTP 403 to our fetch; figures are from the BLS OOH search summary and are consistent with the OES release.)

### Turnover — documented rates

- **Front-office support staff turnover 40%; clinical support 33%; business-operations support 33.3% — 2022 data**, from the 2023 MGMA DataDive Practice Operations report (nearly 1,000 organizations) ([MGMA Practice Operations Data Report, Aug 2023 / 2022 data](https://www.mgma.com/getkaiasset/ef6e357a-412b-41de-848f-a1b506b4261b/MGMA-PracticeOperations-DataReport-August2023-FINAL.pdf); summary via [PR Newswire, 2023](https://www.prnewswire.com/news-releases/mgma-data-reveals-medical-practices-innovation-to-overcome-staffing-challenges-301913066.html)).
- **MAs are the hardest non-physician role to hire.** 67% of medical-group leaders updated MA recruiting/retention strategies in the prior year (June 2023), and some new MA hires leave within the first 90 days ([MGMA Stat, 2023](https://www.mgma.com/mgma-stat/medical-assistants-tackling-practices-worst-hiring-problem)).
- **Turnover moderated more recently (important counter-signal).** Healthcare quits rate fell to **2.2% (2024)** and **2.0% (early 2025)** — lowest since pre-pandemic — per BLS via MGMA. In a 2025 MGMA poll (357 responses), 35% said turnover was flat vs 2024, 35% lower, 29% higher. MAs and front-office remain the "turnover hotspots" but MGMA does not publish a current per-role %. ([MGMA Stat, 2025/2026](https://www.mgma.com/mgma-stat/can-staff-turnover-continue-to-be-tamed-in-medical-practices-into-2026)).

### VALIDATION: "practice-manager roles have high churn and are often filled by pre-med students"

**Verdict: PARTIALLY supported on churn (weak/dated); NOT SUPPORTED on pre-med students.**

- *Manager churn:* The only quantified figure found is from a 2019 QI study: **31.3% of primary-care practices reported office-manager or head-nurse turnover** (and 37.7% clinician turnover) during a QI intervention period — **[OLDER, 2019]** and not specific to standalone practice managers ([Effects of Practice Turnover on Primary Care QI, PMC 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6819201/)). Private-equity acquisition is separately associated with higher primary-care workforce churn ([DocWire summary, 2024](https://www.docwirenews.com/post/private-equity-acquisitions-may-drive-workforce-turnover-in-primary-care)). No source found stating practice-*manager*-specific turnover is unusually high in a general sense.
- *Pre-med students filling manager roles:* **NOT FOUND.** Pre-medical-student clinical pipelines are documented only for **health-coach / scribe / volunteer** roles, e.g. the Pre-Medical Health Coach (PHC) program at a California safety-net hospital, 2016–2020 ([PMC, 2024](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11869730/)). No source links pre-med students to *practice-manager* staffing. **Recommend dropping this claim or reframing it as a hypothesis, not a documented fact.**

---

## Q3 — Where staff comes from today (hiring pipelines)

- **MA training pipeline / credentials.** MAs enter via community-college certificate programs (in-state tuition ~**$1,500–$10,000**, ~1 year) or associate degrees (~2 years, ~$10,000+) ([Stepful, 2024](https://www.stepful.com/post/medical-assistant-programs-cost); [OnlineDegree, 2024](https://www.onlinedegree.com/article/medical-assistant-programs-cost/)). Credentials: **CMA** (AAMA) requires graduation from an accredited program; exam ~$125. **RMA** requires either an accredited program or 5 years' experience; exam ~$120. **CCMA** (NHA) is a faster on-ramp — some accelerated programs prep students for the CCMA in ~3 months ([Stepful certification requirements, 2024/2025](https://www.stepful.com/post/medical-assistant-certification-requirements)).
- **Accelerated / school-to-clinic models exist.** CALRegional and similar run accelerated clinical MA programs designed to place graduates directly into clinics ([CALRegional, accessed 2026](https://calregional.com/program-category/medical-assistant-program/)); community-college programs (e.g. College of Southern Maryland) advertise direct entry-level placement ([CSMD, accessed 2026](https://www.csmd.edu/programs-courses/program-finder/medical-assisting.html)). These are the closest existing "school-to-clinic pipeline" models, but they are program-level, not a national orchestrated pipeline.
- **Note:** We found no evidence of a widely-adopted, branded school→small-clinic *staffing pipeline* product beyond these training-provider placement efforts and the offshore VA model (Q4). Opportunity/whitespace flag.

---

## Q4 — What's already outsourceable / automatable, and what it costs

| Service | Typical US pricing (year) | Source |
|---|---|---|
| Virtual receptionist / front desk (broad market) | $25/mo (light) up to several thousand $/mo | [golean.health, 2025](https://golean.health/hiring/virtual-medical-receptionist-cost-pricing/); [Weave](https://www.getweave.com/how-much-does-a-virtual-receptionist-cost/) |
| Remote medical receptionist, hourly | ~$8–25/hr (US-based higher; offshore lower) | [remotemedicalassistant.com, 2024/25](https://remotemedicalassistant.com/product/virtual-front-desk-receptionist-8-hr/) |
| Human answering service, per-minute | $1.25–$2.25 / minute | [golean.health, 2025](https://golean.health/hiring/virtual-medical-receptionist-cost-pricing/) |
| Packaged virtual front desk (e.g. ClinicMind) | $99 one-time setup + $300/mo for 300 min (12-mo), overage $1.25/min | [golean.health, 2025](https://golean.health/hiring/virtual-medical-receptionist-cost-pricing/) |
| Weekly staffed package (e.g. Staffingly) | $399/wk, volume discount to $299/wk (claims 65–70% savings vs in-house) | [Staffingly, 2026](https://staffingly.com/insights/blog/virtual-medical-office-receptionist/) |
| Philippines-based virtual medical assistant (Hello Rache) | **$9.50/hr flat**, no setup/contract; VAs are RNs/healthcare pros with HIPAA training | [Hello Rache pricing, 2024/25](https://hellorache.com/pricing/) |
| In-house receptionist (fully-burdened comparison) | $55,000–$75,000/yr ($4,600–$6,250/mo) | [golean.health, 2025](https://golean.health/hiring/virtual-medical-receptionist-cost-pricing/) |

**Read-through:** front desk, scheduling, insurance verification, and admin MA tasks are already heavily commoditized and offshored. Cost anchors: ~$9.50–$25/hr labor, or per-minute call handling. Inventory-management-specific pricing for small practices was **NOT FOUND** as a clean benchmark (typically bundled into EHR/practice-management software or MSO services — see Q6).

---

## Q5 — Compliance burden and consequences of getting it wrong

**What a small practice must maintain:**
- **HIPAA:** Privacy/Security Rule compliance — risk analysis, Business Associate Agreements, patient right-of-access, safeguards. OCR launched a Security Rule *risk-analysis* enforcement initiative and has an active *Right of Access* initiative ([HIPAA Journal, 2026](https://www.hipaajournal.com/hipaa-violation-fines/)).
- **OSHA:** Bloodborne Pathogens standard (1910.1030) — written exposure control plan, annual training, Hepatitis B vaccine offer, sharps disposal, PPE ([OSHA 1910.1030](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1030)).
- **CLIA:** A Certificate of Waiver (Form CMS-116) to run waived in-office tests; ~**$180** for 2 years (state-varying, e.g. VA $248); must follow manufacturer instructions, log lot numbers/results, display certificate ([CMS CLIA guidance](https://www.cms.gov/regulations-and-guidance/legislation/clia/downloads/howobtaincertificateofwaiver.pdf); [Cloud RCM, 2024/25](https://www.cloudrcmsolutions.com/clia-waivers-for-healthcare-providers/)).

**Consequences / audit data:**
- **HIPAA fines cluster on small practices.** OCR announced ~22 penalty/settlement resolutions in 2024 (16 publicly announced); since Jan 2024, 20 enforcement actions with fines **$25,000–$3M**, and solo/small clinics specifically drew **$30,000–$250,000** for missing risk assessments, BAAs, and access failures ([HIPAA Journal, 2026](https://www.hipaajournal.com/hipaa-violation-fines/); [Novrascale, 2024/25](https://novrascale.com/blog/hipaa-fines-small-practices)). In **2023**, OCR resolved 13 actions totaling **$4,176,500**; Right-of-Access was 30% of them; examples include Life Hope Labs **$16,500** ([Nixon Peabody, 2024](https://www.nixonpeabody.com/insights/alerts/2024/04/08/cmp-and-financial-settlement-are-latest-results-of-ocrs-hipaa-right-of-access-initiative-enforcement); [DMC Law year-in-review, 2024](https://dmclawllc.com/2024/02/09/hipaa-enforcement-2023-a-year-in-review/)).
  - *"55% of HIPAA fines hit small practices"* — this specific stat comes from a vendor blog (Novrascale) citing "HHS.gov compliance enforcement data" **without a stated year**. Treat as **directional/vendor-sourced, not verified**; the underlying pattern (small entities frequently penalized) is corroborated by OCR's own settlement history.
- **OSHA:** 2024 max penalty **$16,131 per serious/other-than-serious violation**; **$161,323** per willful/repeated violation ([OSHA, Jan 2024](https://www.osha.gov/news/newsreleases/trade/01112024)). Real medical-practice example: Orange Medical Care P.C. (Newburgh, NY) fined **$44,800 (2023)** for bloodborne-pathogen failures ([Healthcare Facilities Today](https://www.healthcarefacilitiestoday.com/posts/OSHA-fines-medical-practice-for-failure-to-protect-against-bloodborne-pathogens--653)).
- **CLIA:** Testing without the proper certificate → civil monetary penalties up to **$10,000/day** of non-compliance, plus possible suspension of Medicare/Medicaid payments ([Cloud RCM, 2024/25](https://www.cloudrcmsolutions.com/clia-waivers-for-healthcare-providers/)).

---

## Q6 — The MSO (Management Services Organization) model

**What MSOs bundle:** billing/RCM, HR, payroll, benefits admin, recruitment assistance, regulatory **compliance** (HIPAA, Stark, Anti-Kickback navigation), IT infrastructure, **supply chain**, vendor/contract negotiations, credentialing, marketing, and facilities management ([MGMA, MSO overview](https://www.mgma.com/articles/understanding-management-services-organizations-msos-benefits-compliance-risks-and-best-practices)).

**How they charge:**
- **Percentage of collections:** common in primary care / high-volume specialties, typically **10%–30% of net collections** depending on scope ([Permit Health, MSA fee structures](https://www.permithealth.com/post/mso-fee-structure-in-a-management-services-agreement-msa-in-healthcare)).
- **Fixed monthly fee** or **cost-plus** (actual cost + margin), with fair-market-value constraints ([MGMA MSO overview](https://www.mgma.com/articles/understanding-management-services-organizations-msos-benefits-compliance-risks-and-best-practices); [Frier Levitt](https://www.frierlevitt.com/articles/enhancing-healthcare-compliance-the-vital-role-of-compliant-mso-management-fees/)).
- **State constraint:** some states (e.g. **New York**) prohibit RCM/percentage-of-collections fee structures — a real product-design constraint if we go percentage-based ([MGMA MSO overview](https://www.mgma.com/articles/understanding-management-services-organizations-msos-benefits-compliance-risks-and-best-practices)).

**What MSOs do NOT cover:** clinical decision-making. MSOs must not "dictate medical protocols, treatment plans, or hiring/firing decisions related to clinical personnel" — the corporate-practice-of-medicine line ([MGMA MSO overview](https://www.mgma.com/articles/understanding-management-services-organizations-msos-benefits-compliance-risks-and-best-practices)). This defines the ceiling for any admin-orchestration product: we can own the back office, not the exam room.

---

## Gaps / couldn't verify

- **Exact MGMA single-specialty primary-care *practice-manager* median salary** — behind MGMA paywall. **NOT FOUND** (free tier). BLS $110,680 (2023) over-counts because the SOC code includes hospital executives; Salary.com $73,595 (2024) is the better small-practice proxy but is aggregator, not survey-grade.
- **A current (2023+) *practice-manager-specific* turnover rate** — **NOT FOUND**. Best available is 31.3% office-manager/head-nurse turnover from a 2019 QI study **[OLDER]** and the 40%/33% front-office/clinical-support figures (2022).
- **Pre-med students filling practice-manager roles** — **NOT FOUND / unsupported.** Pre-med pipelines exist only for health-coach/scribe roles. Recommend removing this from the thesis.
- **"55% of HIPAA fines hit small practices"** — vendor blog claim, undated underlying data; treat as directional, not verified.
- **Standalone inventory/medication-procurement outsourcing price benchmark for small practices** — **NOT FOUND**; appears bundled into EHR/PM software or MSO supply-chain services.
- **BLS OES pages** (oes319092 / oes119111) returned HTTP 403 to direct fetch; MA and manager wage figures were taken from the BLS *Occupational Outlook Handbook* pages and search summaries, which cite the same May 2023 data.

---

## Source list

1. Indeed — Practice Manager Job Description (2026): https://www.indeed.com/hire/job-description/practice-manager
2. PAHCOM — Certified Medical Manager (CMM) (2026): https://www.my.pahcom.com/cmm
3. PAHCOM — Certifications (2026): https://www.my.pahcom.com/certifications
4. Authority Health — Clinical Practice Manager JD (2024, PDF): https://authorityhealth.org/wp-content/uploads/2024/02/Clinical-Practice-Manager-.pdf
5. BLS OOH — Medical & Health Services Managers (May 2023 data): https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm
6. BLS OOH — Medical Assistants (May 2023 data): https://www.bls.gov/ooh/healthcare/medical-assistants.htm
7. Salary.com — Medical Office Manager (2024/2026): https://www.salary.com/research/salary/recruiting/medical-office-manager-salary
8. Glassdoor — Medical Office Manager salary (2026): https://www.glassdoor.com/Salaries/medical-office-manager-salary-SRCH_KO0,22.htm
9. MGMA — 2024 Management & Staff Compensation Data Report (2023 data): https://www.mgma.com/data-report-management-staff-2024
10. MGMA Practice Operations Data Report, Aug 2023 (2022 turnover data, PDF): https://www.mgma.com/getkaiasset/ef6e357a-412b-41de-848f-a1b506b4261b/MGMA-PracticeOperations-DataReport-August2023-FINAL.pdf
11. PR Newswire — MGMA staffing/turnover summary (2023): https://www.prnewswire.com/news-releases/mgma-data-reveals-medical-practices-innovation-to-overcome-staffing-challenges-301913066.html
12. MGMA Stat — MAs "worst hiring problem" (2023): https://www.mgma.com/mgma-stat/medical-assistants-tackling-practices-worst-hiring-problem
13. MGMA Stat — Can staff turnover be tamed into 2026 (2025/2026): https://www.mgma.com/mgma-stat/can-staff-turnover-continue-to-be-tamed-in-medical-practices-into-2026
14. Effects of Practice Turnover on Primary Care QI (PMC, 2019): https://pmc.ncbi.nlm.nih.gov/articles/PMC6819201/
15. DocWire — PE acquisitions drive primary-care churn (2024): https://www.docwirenews.com/post/private-equity-acquisitions-may-drive-workforce-turnover-in-primary-care
16. Pre-Medical Health Coach program (PMC, 2016–2020 program / 2024 pub): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11869730/
17. Stepful — MA program costs (2024): https://www.stepful.com/post/medical-assistant-programs-cost
18. Stepful — MA certification requirements (2024/2025): https://www.stepful.com/post/medical-assistant-certification-requirements
19. CALRegional — accelerated MA program (2026): https://calregional.com/program-category/medical-assistant-program/
20. College of Southern Maryland — Medical Assisting (2026): https://www.csmd.edu/programs-courses/program-finder/medical-assisting.html
21. golean.health — Virtual medical receptionist pricing (2025): https://golean.health/hiring/virtual-medical-receptionist-cost-pricing/
22. Weave — Virtual receptionist cost: https://www.getweave.com/how-much-does-a-virtual-receptionist-cost/
23. remotemedicalassistant.com — $8/hr front desk (2024/25): https://remotemedicalassistant.com/product/virtual-front-desk-receptionist-8-hr/
24. Staffingly — virtual medical office receptionist (2026): https://staffingly.com/insights/blog/virtual-medical-office-receptionist/
25. Hello Rache — pricing $9.50/hr (2024/25): https://hellorache.com/pricing/
26. HIPAA Journal — HIPAA violation fines (2026 update): https://www.hipaajournal.com/hipaa-violation-fines/
27. Novrascale — 55% of HIPAA fines hit small practices (2024/25, vendor): https://novrascale.com/blog/hipaa-fines-small-practices
28. Nixon Peabody — OCR Right of Access CMP/settlement (2024): https://www.nixonpeabody.com/insights/alerts/2024/04/08/cmp-and-financial-settlement-are-latest-results-of-ocrs-hipaa-right-of-access-initiative-enforcement
29. DMC Law — HIPAA Enforcement 2023 year in review (2024): https://dmclawllc.com/2024/02/09/hipaa-enforcement-2023-a-year-in-review/
30. OSHA — 2024 civil penalty amounts (Jan 2024): https://www.osha.gov/news/newsreleases/trade/01112024
31. OSHA — Bloodborne Pathogens standard 1910.1030: https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1030
32. Healthcare Facilities Today — Orange Medical Care $44,800 OSHA fine (2023): https://www.healthcarefacilitiestoday.com/posts/OSHA-fines-medical-practice-for-failure-to-protect-against-bloodborne-pathogens--653
33. CMS — How to obtain a CLIA Certificate of Waiver (PDF): https://www.cms.gov/regulations-and-guidance/legislation/clia/downloads/howobtaincertificateofwaiver.pdf
34. Cloud RCM — CLIA Waivers for Healthcare Providers (2024/25): https://www.cloudrcmsolutions.com/clia-waivers-for-healthcare-providers/
35. MGMA — Understanding MSOs (fee structures, scope): https://www.mgma.com/articles/understanding-management-services-organizations-msos-benefits-compliance-risks-and-best-practices
36. Permit Health — MSO fee structure in an MSA: https://www.permithealth.com/post/mso-fee-structure-in-a-management-services-agreement-msa-in-healthcare
37. Frier Levitt — Compliant MSO management fees: https://www.frierlevitt.com/articles/enhancing-healthcare-compliance-the-vital-role-of-compliant-mso-management-fees/
