# Workstream 3 — Billing / Revenue Cycle Management for a Small Primary Care Practice

**Scope:** US market only. Research date: 2026-07-18.
**Method:** Web research across MGMA, HFMA, CAQH, Premier Inc., OIG/HHS, and industry/vendor sources. Every statistic is dated; figures older than 2022 are flagged.

---

## So What For Our Idea (5-bullet summary)

- **The metrics that define "good" billing are well-established and quantifiable**, so an AI product can be sold against hard benchmarks: clean claim rate ≥95% (98%+ excellent), first-pass resolution ≥90% (high-performer), net collection rate ≥95% (97–99% optimal), days in A/R <35 (high performers <30), initial denial rate <5%. These are the numbers a practice owner will judge us by. (Sources: MGMA, HFMA MAP Keys.)
- **The pain is real and rising:** ~8% single-specialty first-pass denial rate (MGMA 2023), 60% of practice leaders reported denials *rising* in 2024, and rework costs $25–$181 per claim ($57.23 average admin cost per denied claim in 2023, up from $43.84 in 2022). Denials are the wedge.
- **Outsourcing is the incumbent alternative and it is expensive:** 4–10% of collections (5–8% most common; solo practices often 6–9%). A solo GP collecting $500K pays ~$30–45K/year for billing. That is the budget an AI product competes for.
- **AI has already eaten a slice — but mostly at health-system scale, not solo primary care.** CodaMetrix, Fathom, Nym are funded and deployed, but focused on high-volume specialty/ED/radiology coding at large systems. Small primary care is comparatively underserved — an opening, but also a signal that the economics at that scale are harder.
- **End-to-end automation of a solo GP is NOT fully achievable today.** E/M level selection requires clinical judgment (LLMs scored <50% exact-match on ICD/CPT in 2024 testing), and mis-coding carries False Claims Act / OIG upcoding exposure. The defensible product is a **confidence-scored hybrid** (auto-accept high-confidence, human-review low-confidence), not lights-out autonomy.

---

## Q1. The full revenue cycle for an outpatient visit — steps and who touches each

The standard outpatient revenue cycle, in order, with the party responsible today:

| Step | What happens | Who touches it today |
|---|---|---|
| **1. Pre-registration / eligibility check** | Capture demographics + insurance; verify coverage and benefits in real time via a clearinghouse | Front-desk / administrative staff |
| **2. Visit / clinical documentation** | Provider documents the encounter (history, exam, medical decision-making) | Physician / clinician |
| **3. Coding (CPT / ICD-10 / HCPCS, E/M level)** | Translate documentation into billing codes; select E/M level from documentation + medical decision-making | Certified medical coder (or the physician self-codes in small practices) |
| **4. Charge capture + claim scrubbing** | Generate the electronic claim; run through a scrubbing engine that checks for errors before transmission | Billing staff / billing software |
| **5. Claim submission via clearinghouse** | Claim transmitted to payer through a clearinghouse (quality gate: validates structure, flags rejected fields, standardizes across payers) | Billing staff + clearinghouse |
| **6. Adjudication** | Payer evaluates eligibility, medical necessity, coding accuracy, policy compliance, contracted rate → approve / deny / pend | Insurance payer |
| **7. Remittance / EOB posting** | Post payments and adjustments from the remittance advice | Billing / posting staff |
| **8. Denial management + appeal** | Investigate denial root cause, gather documentation, correct, resubmit / appeal | Billing / denial-management staff |
| **9. Patient billing** | Bill patient for remaining balance (copay, deductible, coinsurance) | Billing staff |
| **10. Collections** | Follow up on unpaid patient balances | Billing staff / collections |

In a **small primary care practice**, these roles collapse: front-desk staff handle registration/eligibility; the physician often documents *and* self-codes; one or two billing staff (or an outsourced vendor) handle scrubbing, submission, posting, denials, patient billing, and collections. The payer owns adjudication regardless.
Sources: [MBW RCM — Claims Submission Process](https://www.mbwrcm.com/the-revenue-cycle-blog/claims-submission-process); [ClaimMax — 13 Steps of RCM](https://claimmaxrcm.com/13-steps-of-revenue-cycle-management/); [MedEvolve — Adjudication & Payment](https://medevolve.com/revenue-cycle-101/adjudication-payment-rcm-process/). (All accessed 2026; guides describe standard current-practice workflow.)

**Per-transaction cost anchors (CAQH 2023 Index, published 2024):**
- Manual eligibility & benefit verification: **$4.05/transaction for generalists** (vs ~$2.00 electronic).
- Manual claim submission: **$5.72/transaction for generalists** (vs $2.59–$3.42 electronic).
- CAQH estimated **$18.3 billion/year** in combined medical + dental savings still available through further automation.
Source: [2023 CAQH Index Report](https://caqh.org/hubfs/43908627/drupal/2024-01/2023_CAQH_Index_Report.pdf) and [CAQH 2023 Provider Specialty Issue Brief](https://www.caqh.org/hubfs/CAQH%20Insights_2023%20Index%20Report_Provider%20Specialty%20Issue%20Brief_Final.pdf).

---

## Q2. Outsourced billing market — pricing, vendors, size, satisfaction

**Pricing model — % of collections is the norm:**
- Typical range **4%–10% of collections**; **5%–8% is the most common bracket**; nearly a quarter of billing companies charge 6%–7%. (2024–2025 industry data.)
- **Solo / very small practices often pay 6%–9%** because claim volume is lower (smaller practices pay a premium on the percentage). (2025–2026 data.)
- Additional fees: one-time setup **$500–$1,500**; annual administrative fees commonly **$3,000–$6,800**. (2024 data.)
Sources: [Medical Billing Service Review — Going Rate 2024](https://medicalbillingservicereview.com/what-is-the-going-rate-for-medical-billing-services/); [AMS Solutions — Pricing Guide 2026](https://ams-solutions.com/how-much-do-medical-billing-companies-charge/); [Neolytix — Billing for Small Practices](https://neolytix.com/articles/medical-billing-services-for-small-practices/).

**In-house cost comparison (for the outsource decision):**
- In-house billing commonly costs **$85,000–$250,000+/year** all-in (biller salary $55K–$75K each, +20–30% benefits, software $6K–$18K/yr, clearinghouse fees, training).
- Consensus guidance: for **solo practices under ~$1M in annual collections, outsourcing almost always produces net savings** because fixed in-house overhead is a disproportionate share of revenue. (2026 data.)
Sources: [GetPracticeHelp — Outsource vs In-House 2026](https://www.getpracticehelp.com/blog/outsource-vs-inhouse-billing/); [DrChrono — Pros/Cons In-House vs Outsourced](https://www.drchrono.com/blog/the-pros-and-cons-of-in-house-vs-outsourced-medical-billing-for-healthcare-practices/); [Tebra/The Intake — In-house vs Outsourced](https://www.tebra.com/theintake/getting-paid/medical-billing-in-house-vs-outsourced).

**Market size:**
- US RCM market (broad): **~$54–57 billion in 2024** across mainstream estimates (Mordor: $54.24B; Grand View: $56.82B). Note: some outlier reports cite far higher figures (~$172B) — treat with caution; definitions vary. FLAG: wide dispersion across market-research vendors.
- **Healthcare RCM outsourcing segment: ~$30.5 billion in 2024** (one estimate).
- **In-house still dominates: 62.1% of the US RCM market in 2024**; outsourced segment growing ~11.7% CAGR.
Sources: [Grand View Research — US RCM Market](https://www.grandviewresearch.com/industry-analysis/us-revenue-cycle-management-rcm-market); [Mordor Intelligence — US RCM Market](https://www.mordorintelligence.com/industry-reports/united-states-revenue-cycle-management-market); [Allied Market Research — Healthcare RCM Outsourcing](https://www.alliedmarketresearch.com/healthcare-rcm-outsourcing-market-A324432).

**Major vendors:** R1 RCM, Optum, Conifer Health Solutions, Athenahealth, eClinicalWorks, Veradigm, GeBBS, McKesson, Cerner/Epic (embedded). **R1 RCM (the largest pure-play) was taken private by TowerBrook and CD&R for $8.9 billion in August 2024** — a signal of the sector's scale and PE interest.
Source: [Mordor Intelligence — RCM Market](https://www.mordorintelligence.com/industry-reports/revenue-cycle-management-market).

**Satisfaction data:** NOT FOUND — no rigorous, citable satisfaction survey (e.g., KLAS/net-promoter) for small-practice outsourced billing was located in this pass. The strongest proxy is that 60% of practice leaders reported *rising* denials in 2024 (see Q4), indicating widespread dissatisfaction with current billing outcomes regardless of who performs them.

---

## Q3. What distinguishes a HIGH-QUALITY billing operation — the metrics + benchmark values

These are the load-bearing KPIs and their benchmark values:

| Metric | Benchmark ("good") | High-performer / best-practice | Source | Year |
|---|---|---|---|---|
| **Clean claim rate** | ≥95% | 98%+ excellent | MGMA-aligned industry guidance | 2023–2025 |
| **First-pass resolution rate (FPRR)** | Median ~80–85%; below 80% = systematic front-end problems; below 75% = immediate review | **≥90% = HFMA MAP Keys high-performer** | HFMA MAP Keys | 2024–2025 |
| **Net collection rate (NCR)** | ≥95% minimum (HFMA) | **97%–99% optimal**; MGMA: 96–97% = collecting effectively | HFMA guidelines / MGMA DataDive | 2023–2025 |
| **Days in A/R** | <35 days healthy (MGMA & HFMA); >50 days = real problem | **High performers <30 days**; 31–40 acceptable | MGMA / HFMA / AAFP | 2023–2025 |
| **A/R over 90 days** | 12%–15% benchmark range | Lower is better | MGMA | 2023 |
| **Initial denial rate** | **<5% healthy**; ~8% single-specialty aggregate actual (2023) | Denial write-offs <2% of net patient revenue | HFMA MAP Keys / MGMA DataDive | 2023 |

Key takeaways for product positioning:
- **FPRR is the leading indicator** — it's both a predictor of NCR and a direct measure of billing productivity. An AI product that lifts FPRR from median (~80%) to high-performer (≥90%) has a clean, defensible pitch.
- **NCR is the headline financial KPI** — the gap between 95% (minimum) and 99% (optimal) on a $500K practice is ~$20K/year of recovered revenue.

Sources: [MGMA — Foundational Benchmarks & KPIs 2023](https://www.mgma.com/articles/foundational-benchmarks-and-kpis-for-medical-practice-operations-in-2023); [HFMA — 7 KPIs Providers Should Be Tracking](https://www.hfma.org/revenue-cycle/kpis/7-kpis-providers-should-be-tracking/); [Sorso — First Pass Resolution Rate glossary](https://www.thesorso.com/glossary/first-pass-resolution-rate); [Medical Billers & Coders — NCR Benchmarks](https://www.medicalbillersandcoders.com/blog/net-collection-ratio-benchmarks-multi-specialty-groups/).

> Caveat: Several benchmark figures above are cited in secondary RCM-vendor summaries of MGMA DataDive / HFMA MAP Keys rather than the paywalled primary datasets. The direction and magnitude are consistent across multiple independent sources, but exact MGMA DataDive percentile cuts should be verified against a purchased MGMA DataDive subscription before use in investor materials.

---

## Q4. Documented pain points — denials, rework cost, revenue leakage, audit exposure

**Denial rates (by payer / trend):**
- Single-specialty aggregate first-pass denial rate: **8% (2023)** — unchanged from 2019. Source: [MGMA Stat](https://www.mgma.com/mgma-stat/strategic-improvements-in-your-rcm-to-reduce-your-practices-claim-denials) (poll of 235 leaders, March 2024).
- **60% of medical group leaders reported denials INCREASING in 2024** vs early 2023; 29% "about the same"; only 11% decreasing. Source: same MGMA Stat poll.
- By payer type (higher-end estimates): **Medicare Advantage denied ~15.7%** of initial claims; **Medicaid ~16.7%**; **private-payer denials rose from 8% to 11% between 2021 and 2023.** Source: [Aptarro — Denial Rates & Reimbursement Statistics](https://www.aptarro.com/insights/us-healthcare-denial-rates-reimbursement-statistics). FLAG: these payer-specific figures come from an aggregator; primary payer-level sources vary.
- Premier Inc. (hospital/health-system data): **denial rates "remained consistent at nearly 15%"** in 2023, reaching as high as 49% in some circumstances. Source: [Premier Inc.](https://premierinc.com/newsroom/policy/claims-adjudication-costs-providers-257-billion-18-billion-is-potentially-unnecessary-expense). (Note: health-system figure, higher than the outpatient-practice 8%.)

**Cost of reworking a denied claim:**
- **$25–$181 per denied claim** depending on complexity (simple admin fix at the low end; medical-necessity/clinical-documentation appeals at the high end). Source: AHIMA range cited in [Aptarro](https://www.aptarro.com/insights/us-healthcare-denial-rates-reimbursement-statistics).
- **$57.23 average administrative cost per denied claim in 2023, up from $43.84 in 2022** (~30% YoY increase). Source: [Premier Inc. 2023](https://premierinc.com/newsroom/policy/claims-adjudication-costs-providers-257-billion-18-billion-is-potentially-unnecessary-expense).
- Historical anchor: Change Healthcare's 2020 Revenue Cycle Denials Index put rework at **~$118/claim**, with ~**85% of denials preventable** but ~24% unrecoverable. FLAG: 2020 data — older; directional only. Source: [Becker's Hospital Review](https://www.beckershospitalreview.com/finance/denial-rework-costs-providers-roughly-118-per-claim-4-takeaways/).

**System-level leakage:**
- Claims adjudication cost providers **>$25.7 billion in 2023** (+23% YoY); ~70% of denials were ultimately overturned/paid, implying **~$18 billion of potentially unnecessary rework expense**. Source: [Premier Inc. 2023](https://premierinc.com/newsroom/policy/claims-adjudication-costs-providers-257-billion-18-billion-is-potentially-unnecessary-expense).

**Fraud / audit exposure (upcoding risk):**
- CMS CERT program: **$28.83 billion in Medicare FFS improper payments in FY2025, a 6.55% error rate**; coding issues a major contributor. Source: cited via [SRM Tech summary](https://www.srmtech.com/knowledge-base/blogs/specialty-coding-complexity-em-inpatient-vs-outpatient-coding-and-the-audit-framework-for-medical-coding-compliance/). FLAG: verify against the primary CMS CERT report before publishing.
- **False Claims Act exposure:** knowingly submitting incorrect (upcoded) codes carries civil penalties per claim + treble damages on the overpayment. Source: [Medical Billers & Coders — Under- vs Over-Coding](https://www.medicalbillersandcoders.com/blog/under-coding-vs-over-coding/).
- Historical OIG anchor: Medicare inappropriately paid **$6.7 billion for E/M services in 2010** that were incorrectly coded and/or lacking documentation — **21% of Medicare E/M payments that year**. FLAG: 2010 data (very old) — illustrates that E/M is a perennial OIG target, not a current rate. Source: [HHS OIG report OEI-04-10-00181](https://oig.hhs.gov/oei/reports/oei-04-10-00181.pdf).
- Estimate that **5%–12% of practice revenue is exposed** to upcoding/unbundling/modifier-error categories. Source: [Medical Billers & Coders](https://www.medicalbillersandcoders.com/blog/under-coding-vs-over-coding/). FLAG: vendor estimate, not a peer-reviewed figure.

**Takeaway:** upcoding is a two-sided risk — automation that *maximizes* revenue without documentation support creates FCA/OIG liability. The product must be *audit-defensible*, not just revenue-optimizing.

---

## Q5. What AI/automation has already eaten — and what remains manual

**Funded, deployed players (autonomous coding):**
- **CodaMetrix** — raised **$40M Series B (March 2024)** from Transformation Capital, ~$220M valuation; Mass General Brigham origin; Epic-integrated; contextual AI. Reported results at health systems: **60% reduction in coding-related denials, 70% reduction in manual coding workflows, ~98% coding accuracy.** OHSU radiology: ~70% drop in coding-related denials on autonomously coded cases. Source: [MedCity News](https://medcitynews.com/2024/10/automation-medical-coding-healthcare/); [CodaMetrix](https://www.codametrix.com/).
- **Fathom Health** — founded 2015, SF; automates **up to 90% of coding volumes**; high-volume outpatient focus. Source: [Fathom](https://fathomhealth.com/).
- **Nym Health** — **raised $47M (Oct 2024)**; emergency-department focus; claims **>95% accuracy with zero human intervention** and fully traceable audit trails. Geisinger drove coding-related denials **below 0.1%** on encounters routed through Nym. Source: [MedCity News](https://medcitynews.com/2024/10/automation-medical-coding-healthcare/).
- Also active: denial-management / claims-scrubbing startups and newer LLM-coding entrants (e.g., RapidClaims). Source: [RapidClaims — Top 10 Coding Automation Tools 2026](https://www.rapidclaims.ai/blogs/top-10-software-to-automate-medical-coding-2026-updated-list).

**What has been automated:** electronic eligibility checks (clearinghouse), claim scrubbing, electronic submission, high-volume/structured-specialty coding (radiology, ED, pathology), and increasingly first-pass denial triage.

**What remains manual:** ambiguous-documentation coding, E/M level selection requiring clinical judgment, complex/clinical denials and appeals, medical-necessity determinations, and payer-specific policy edge cases. The industry-standard architecture in 2025–2026 is a **confidence-scored hybrid**: auto-accept high-confidence codes, route low-confidence to human coders. Source: [RapidClaims](https://www.rapidclaims.ai/blogs/ai-medical-coder-accuracy-roi); [BillingParadise — Hybrid Model](https://www.billingparadise.com/blog/medical-ai-coding-hybrid-model-q3-2025/).

**Important gap for us:** the funded players target **health-system / high-volume specialty scale**, not solo primary care. Small primary care is comparatively underserved — an opening, but the coding-volume economics that make CodaMetrix/Nym work at a hospital are weaker for a solo GP.

---

## Q6. Small-practice specifics — is a solo GP's billing simple enough to automate end-to-end?

**Short answer: mostly, but not fully — there are irreducible judgment calls.**

Arguments that solo GP billing is *relatively* automatable:
- Primary care claims are lower-complexity and more repetitive than surgical/inpatient/multi-specialty claims.
- Eligibility, scrubbing, and submission are already automatable and largely commoditized.
- For solo practices under ~$1M collections, the current alternative (outsourcing at 6–9%) is expensive — a strong willingness-to-pay signal.

Irreducible judgment / hard limits:
- **E/M level selection requires clinical reasoning**, interpretation of ambiguous documentation, and payer-policy knowledge. The *same* encounter can be coded to different levels depending on documentation interpretation. Source: [RapidClaims — AI Medical Coder](https://www.rapidclaims.ai/blogs/ai-medical-coder-accuracy-roi).
- **LLM accuracy limits:** 2024 testing of LLMs for ICD/CPT prediction achieved **<50% exact-match accuracy**, underscoring the need for human oversight. Source: [RapidClaims](https://www.rapidclaims.ai/blogs/ai-medical-coder-accuracy-roi) (citing 2024 research).
- **Compliance/audit exposure:** coding without documentation supporting medical necessity + MDM creates upcoding liability (FCA/OIG) — see Q4. Full autonomy without audit defensibility is a legal risk, not just a technical one.
- **Complex denials and appeals** still require human clinical/documentation judgment.

**Conclusion for product design:** A solo GP's *routine* claims can plausibly be automated to a high degree, but a fully lights-out, human-out-of-the-loop system is neither technically reliable (accuracy) nor legally safe (audit exposure) today. The defensible design is a **confidence-scored hybrid with a human-in-the-loop escape hatch for low-confidence coding and clinical denials** — which is exactly the architecture the market has converged on at larger scale.

---

## Source List

1. MGMA — Strategic improvements in RCM to reduce denials (MGMA Stat, poll Mar 2024): https://www.mgma.com/mgma-stat/strategic-improvements-in-your-rcm-to-reduce-your-practices-claim-denials
2. MGMA — Foundational benchmarks and KPIs for 2023: https://www.mgma.com/articles/foundational-benchmarks-and-kpis-for-medical-practice-operations-in-2023
3. HFMA — 7 KPIs Providers Should Be Tracking: https://www.hfma.org/revenue-cycle/kpis/7-kpis-providers-should-be-tracking/
4. Sorso — First Pass Resolution Rate glossary: https://www.thesorso.com/glossary/first-pass-resolution-rate
5. Medical Billers & Coders — Net Collection Ratio benchmarks: https://www.medicalbillersandcoders.com/blog/net-collection-ratio-benchmarks-multi-specialty-groups/
6. Premier Inc. — Claims adjudication costs providers $25.7B (2023 data): https://premierinc.com/newsroom/policy/claims-adjudication-costs-providers-257-billion-18-billion-is-potentially-unnecessary-expense
7. Aptarro — 50+ US Healthcare Denial Rates & Reimbursement Statistics: https://www.aptarro.com/insights/us-healthcare-denial-rates-reimbursement-statistics
8. Becker's Hospital Review — Denial rework ~$118/claim (Change Healthcare 2020 Index): https://www.beckershospitalreview.com/finance/denial-rework-costs-providers-roughly-118-per-claim-4-takeaways/
9. 2023 CAQH Index Report (published 2024): https://caqh.org/hubfs/43908627/drupal/2024-01/2023_CAQH_Index_Report.pdf
10. CAQH 2023 Provider Specialty Issue Brief: https://www.caqh.org/hubfs/CAQH%20Insights_2023%20Index%20Report_Provider%20Specialty%20Issue%20Brief_Final.pdf
11. Grand View Research — US RCM Market: https://www.grandviewresearch.com/industry-analysis/us-revenue-cycle-management-rcm-market
12. Mordor Intelligence — US RCM Market: https://www.mordorintelligence.com/industry-reports/united-states-revenue-cycle-management-market
13. Mordor Intelligence — Global RCM Market (R1 acquisition): https://www.mordorintelligence.com/industry-reports/revenue-cycle-management-market
14. Allied Market Research — Healthcare RCM Outsourcing Market: https://www.alliedmarketresearch.com/healthcare-rcm-outsourcing-market-A324432
15. Medical Billing Service Review — Going Rate 2024: https://medicalbillingservicereview.com/what-is-the-going-rate-for-medical-billing-services/
16. AMS Solutions — Medical billing pricing 2026: https://ams-solutions.com/how-much-do-medical-billing-companies-charge/
17. Neolytix — Medical billing for small practices: https://neolytix.com/articles/medical-billing-services-for-small-practices/
18. GetPracticeHelp — Outsource vs In-House 2026: https://www.getpracticehelp.com/blog/outsource-vs-inhouse-billing/
19. DrChrono — Pros/Cons In-House vs Outsourced Billing: https://www.drchrono.com/blog/the-pros-and-cons-of-in-house-vs-outsourced-medical-billing-for-healthcare-practices/
20. Tebra/The Intake — In-house vs Outsourced billing: https://www.tebra.com/theintake/getting-paid/medical-billing-in-house-vs-outsourced
21. MBW RCM — Claims Submission Process: https://www.mbwrcm.com/the-revenue-cycle-blog/claims-submission-process
22. ClaimMax — 13 Steps of RCM: https://claimmaxrcm.com/13-steps-of-revenue-cycle-management/
23. MedEvolve — Adjudication & Payment: https://medevolve.com/revenue-cycle-101/adjudication-payment-rcm-process/
24. MedCity News — Nym $47M / autonomous coding landscape: https://medcitynews.com/2024/10/automation-medical-coding-healthcare/
25. CodaMetrix (company site): https://www.codametrix.com/
26. Fathom Health (company site): https://fathomhealth.com/
27. RapidClaims — AI Medical Coder accuracy/ROI: https://www.rapidclaims.ai/blogs/ai-medical-coder-accuracy-roi
28. RapidClaims — Top 10 Coding Automation Tools 2026: https://www.rapidclaims.ai/blogs/top-10-software-to-automate-medical-coding-2026-updated-list
29. BillingParadise — AI + Human Hybrid Coding: https://www.billingparadise.com/blog/medical-ai-coding-hybrid-model-q3-2025/
30. Medical Billers & Coders — Under-Coding vs Over-Coding: https://www.medicalbillersandcoders.com/blog/under-coding-vs-over-coding/
31. SRM Tech — E/M coding complexity & audit framework (CMS CERT FY2025 figure): https://www.srmtech.com/knowledge-base/blogs/specialty-coding-complexity-em-inpatient-vs-outpatient-coding-and-the-audit-framework-for-medical-coding-compliance/
32. HHS OIG — Improper Payments for E/M Services (OEI-04-10-00181, 2010 data): https://oig.hhs.gov/oei/reports/oei-04-10-00181.pdf

---

## Gaps / Couldn't Verify

- **Small-practice outsourced-billing satisfaction data:** NOT FOUND. No citable KLAS/NPS/survey on satisfaction with outsourced billing for small primary care. Proxy only: 60% of leaders reported rising denials (2024).
- **RCM market-size figures diverge widely** across research vendors ($54B vs $57B vs an outlier $172B; outsourcing segment ~$30.5B). Definitions (technology-only vs services vs in-house labor) differ. Treat any single number cautiously; buy one primary report before quoting.
- **MGMA DataDive / HFMA MAP Keys exact percentile cuts** are behind paywalls; benchmark values here are from consistent secondary summaries. Verify against purchased primary datasets before investor use.
- **Payer-specific denial rates** (Medicare Advantage 15.7%, Medicaid 16.7%) come from an aggregator (Aptarro), not the underlying payer/CMS primary tables. Directionally supported but should be primary-sourced.
- **CMS CERT FY2025 improper-payment figure ($28.83B, 6.55%)** was found via a secondary summary; confirm against the primary CMS CERT report.
- **"5–12% of revenue exposed to upcoding/unbundling"** is a vendor estimate, not peer-reviewed.
- **OIG E/M figure is 2010 data** — retained only to show E/M is a perennial audit target, not a current rate. A current OIG/CMS E/M-specific improper-payment rate was NOT located in this pass.
- **First-pass resolution rate primary benchmark:** HFMA MAP Keys ≥90% high-performer is widely cited but the exact current-year MAP Keys median was not obtained from HFMA directly.
