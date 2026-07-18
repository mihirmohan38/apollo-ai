# Workstream 2 — Cost Structure & Process of Starting a US Primary Care Practice

*Research report. US market only. Compiled 2026-07-18. Every statistic is tagged with its source year; figures older than 2022 are flagged `[OLD]`.*

---

## So what for our idea (5-bullet summary)

- **Money is not the wall; time and credentialing are.** A solo primary care practice can be capitalized for roughly **$70k–$150k** ([DoctorsManagement 2026](https://www.doctorsmanagement.com/blog/medical-practice-startup-costs-in-2026-what-to-budget-what-to-expect-and-how-to-secure-funding/)), but an **insurance-based** practice takes **6–12 months** to open, with **payer credentialing (90–150 days commercial) as the long pole** ([Openwell 2025](https://openwellhealth.com/resources/start-medical-practice-from-scratch/)). Any product that compresses credentialing/enrollment attacks the real bottleneck.
- **Overhead is brutal and dominated by labor.** A typical family-medicine practice runs **~60% overhead**, with **staff being the single largest line (~22–32% of revenue)** ([AAFP FPM 2010 `[OLD]`](https://www.aafp.org/pubs/fpm/issues/2010/0300/p38.html)). MGMA pegs **median total operating cost per FTE physician at $329,395** and **support staff cost per FTE at $164,649** for single-specialty primary care (2023 data) ([RTA CPA, citing MGMA 2023](https://www.rtacpa.com/stagnant-margins-for-physician-primary-care-medical-groups/)). Anything that reduces headcount per provider is directly margin-accretive.
- **The revenue-lag problem is under-appreciated.** Even after opening, **5–7 months typically pass before meaningful revenue** because of credentialing plus 30–60 day claims cycles ([JMCO 2024/25](https://www.jmco.com/articles/healthcare/healthcare-practice-cash-flow-how-to-calculate-runway-before-you-open/)); **breakeven is ~6–12 months for primary care** ([Physician Side Gigs 2024/25](https://www.physiciansidegigs.com/how-long-until-a-new-private-practice-is-profitable)). Working capital (6–12 months of opex) is the most-underestimated cost.
- **The DPC / cash-pay model is a shortcut around the whole apparatus.** It skips credentialing (open in **4–6 weeks**), needs **~$5k–$100k** to start, and runs at **~25% overhead** in a documented case vs. 40–60% typical ([AAFP FPM 2007 `[OLD]`](https://www.aafp.org/pubs/fpm/issues/2007/0600/p19.html); [Openwell 2025](https://openwellhealth.com/resources/start-medical-practice-from-scratch/)). If our idea targets DPC, the cost/process math is fundamentally friendlier.
- **Financing is standardized and accessible.** SBA 7(a) and bank "practice solutions" lending (Bank of America, Wells Fargo) offer **up to 100% project financing / ~10% down**, up to $5M, ~10-yr terms, at roughly **prime + 2.25–4.75% (≈9–12% in 2025)** for 680+ credit ([SBA](https://www.sba.gov/funding-programs/loans/7a-loans); [BofA Practice Solutions](https://www.bankofamerica.com/smallbusiness/business-financing/practice-solutions/); [Wells Fargo Practice Finance](https://practicefinance.wellsfargo.com/)). Capital availability is not a differentiator we can win on.

---

## Q1. End-to-end checklist: order & dependencies

The consensus sequence (from Openwell's practice-launch guides and JMCO's licensing checklist) is a **decision → entity → federal IDs → insurance → facility/EHR → credentialing → staffing → patients** flow, with several steps parallelizable.

| # | Step | Depends on | Typical duration | Parallelizable? |
|---|------|-----------|------------------|-----------------|
| 0 | **Decide payment model** (cash-pay/DPC vs. insurance) | — | A decision | Precedes all — the single biggest timeline driver |
| 1 | **Form legal entity** (PC / PLLC / LLP; check state corporate-practice-of-medicine rules) | State CPOM rules | Days–few weeks | Start first |
| 2 | **Obtain EIN + NPIs** (individual Type 1 already held; **Type 2 organizational NPI** for the entity via NPPES — free, often days, up to 20 business days) | Entity + EIN (Type 2 NPI cannot be filed until entity/EIN exist) | Days | Yes (with 3–4) |
| 3 | **State medical license** (must be active; separate from DEA) | — (often already held) | Weeks–months if new state | Runs alongside 1–2 |
| 4 | **DEA registration + state controlled-substance license** (needed to prescribe) | Practice address, state license | Weeks | Yes |
| 5 | **Malpractice insurance** | Model decided | Days–weeks | Yes |
| 6 | **Business banking & payments** | EIN | Days | Yes |
| 7 | **Real estate / lease + build-out** | Model, capital | Build-out weeks–months | Parallel with credentialing |
| 8 | **Equipment purchase** | Space | Weeks | Yes |
| 9 | **EHR selection & implementation** | Model | 1–3 weeks to configure | Parallel with 10 |
| 10 | **HIPAA compliance & consents** | EHR/vendor choices | 1–2 weeks | Parallel with 9 |
| 11 | **Payer enrollment / credentialing** — *the long pole* (Medicare via PECOS ~15–90 days; Medicaid ~60–120 days; commercial ~90–150 days) | Entity, NPIs, license, malpractice | **90–150 days commercial** | Start ASAP; runs in background |
| 12 | **Staff hiring & training** | Space, model | 1–2 months | Yes |
| 13 | **Brand + enroll patients / marketing** | Model, booking system | 1–3 weeks site; ongoing | Begins during 9–10 |

**Key dependency note:** Credentialing (Step 11) cannot begin until entity, both NPIs, active license, and malpractice are in place — so front-loading Steps 1–5 is what unlocks the critical path.

Sources: [Openwell — "How to Start Your Own Medical Practice From Scratch: The Complete Sequence" (2025)](https://openwellhealth.com/resources/start-medical-practice-from-scratch/); [JMCO — Healthcare Licensing Checklist (2024/25)](https://www.jmco.com/articles/healthcare/healthcare-licensing-checklist-for-starting-a-medical-practice/); [Tebra — Medical Practice Startup Checklist](https://www.tebra.com/ehr-software/new-medical-practice-checklist-heres-how-to-get-started).

---

## Q2. Startup capital required

### Headline ranges

| Practice type | Startup cost | Source (year) |
|---|---|---|
| **Solo primary care** | **$70,000 – $150,000** | [DoctorsManagement (2026)](https://www.doctorsmanagement.com/blog/medical-practice-startup-costs-in-2026-what-to-budget-what-to-expect-and-how-to-secure-funding/) |
| Overall medical practice (all types) | $70,000 – $500,000+ | [DoctorsManagement (2026)](https://www.doctorsmanagement.com/blog/medical-practice-startup-costs-in-2026-what-to-budget-what-to-expect-and-how-to-secure-funding/) |
| Direct primary care / telehealth | $5,000 (low-overhead) – $100,000 (traditional office); DoctorsManagement cites $30,000–$75,000 | [AAFP DPC FAQ](https://www.aafp.org/practice-operations/practice-and-payment-models/direct-primary-care); [DoctorsManagement (2026)](https://www.doctorsmanagement.com/blog/medical-practice-startup-costs-in-2026-what-to-budget-what-to-expect-and-how-to-secure-funding/) |
| Small primary care (consultants' estimate incl. rent/payroll/insurance/living costs, first months) | **$70,000 – $100,000+** | Medical Economics "Going Solo," widely cited (article year **NOT FOUND** — page returned HTTP 403; figure appears in [DoctorsManagement 2026](https://www.doctorsmanagement.com/blog/medical-practice-startup-costs-in-2026-what-to-budget-what-to-expect-and-how-to-secure-funding/) and other secondaries) |

**The often-quoted "$70k–$500k" range is real and traces to DoctorsManagement (2026)**, which resolves it by practice type as above. The classic **"$70k–$100k for a small primary care practice"** figure originates in Medical Economics' "Going Solo: Start-up basics" but I could not directly verify the original article (403 error — see Gaps).

### Line-item breakdown for solo primary care (DoctorsManagement 2026 unless noted)

- **Leasehold improvements / build-out:** $20,000–$60,000 (primary care). Rent $2,000–$8,000/mo.
- **Medical equipment:** $15,000–$50,000 (primary care).
- **EHR / technology:** $1,000–$5,000 setup; $200–$800/provider/month subscription; ~$15,000–$30,000 total initial tech setup.
- **Professional/legal fees:** $10,000–$60,000+ (attorney $3k–$10k; accountant $2k–$5k; credentialing $3k–$5k; consultant $30k–$60k).
- **Insurance (annual):** $15,000–$65,000 total business insurance; **primary care malpractice $7,500–$15,000/yr**.
- **Working capital:** 6–12 months of operating expenses — flagged as "the most underestimated" category. For a solo practice at $15k–$20k/mo opex, that's **$90k–$240k** in working capital ([multiple secondaries; see also patientnotes.ai 2026](https://patientnotes.ai/resources/medical-practice-startup-costs)).
- **Pre-revenue payroll:** budget 3–6 months.

---

## Q3. Timeline: decision to first patient; the long pole

| Model | Time to open / first patient | Source |
|---|---|---|
| **Cash-pay / DPC** (skips credentialing) | **4–6 weeks** | [Openwell (2025)](https://openwellhealth.com/resources/start-medical-practice-from-scratch/) |
| **Insurance-based** | **6–12 months** | [Openwell (2025)](https://openwellhealth.com/resources/start-medical-practice-from-scratch/) |

**The long pole is payer credentialing / enrollment** for insurance-based practices:
- Commercial payers: **90–150 days** from application to approval.
- Medicare (PECOS): **~15–90 days.**
- Medicaid: **~60–120 days** (varies by state).

([Openwell 2025](https://openwellhealth.com/resources/start-medical-practice-from-scratch/); [JMCO 2024/25](https://www.jmco.com/articles/healthcare/healthcare-licensing-checklist-for-starting-a-medical-practice/))

**Revenue lag beyond opening:** Even after doors open, **5–7 months is realistic before meaningful revenue** hits the account — 90–120 days credentialing + 30–60 days for claims to process/pay. The gap between signing a lease and first revenue "can stretch six months or longer." ([JMCO 2024/25](https://www.jmco.com/articles/healthcare/healthcare-practice-cash-flow-how-to-calculate-runway-before-you-open/))

The recommended tactic (Openwell) is to **run steps in parallel**: form entity → then license/facility approvals + NPI/DEA/credentialing simultaneously, shaving weeks off the total.

---

## Q4. Ongoing operating cost structure (% of revenue)

### Overall overhead

- **Typical family-medicine practice overhead: ~60% of revenue**, staffing being the largest expense. More recent commentary puts overhead at **60–70%**. ([AAFP FPM, "12-Step Way to Reduce Practice Expenses," 2010 `[OLD]`](https://www.aafp.org/pubs/fpm/issues/2010/0300/p38.html); secondary commentary [Physicians Practice](https://www.physicianspractice.com/view/keeping-medical-practice-overhead-down))

### Cost breakdown as % of revenue (family medicine)

| Category | % of revenue | Source (year) |
|---|---|---|
| **Support-staff salaries + benefits** | **~32%** of total costs (largest); payroll alone ~22–26% of revenue; staff health/retirement +3–6% | [AAFP FPM 2010 `[OLD]`](https://www.aafp.org/pubs/fpm/issues/2010/0300/p38.html) |
| **Medical/drug/lab/office supplies** | **8–10%** of revenue | [AAFP FPM 2010 `[OLD]`](https://www.aafp.org/pubs/fpm/issues/2010/0300/p38.html) |
| **Rent** | **~6.8%** of collections (national median) | [AAFP FPM 2010 `[OLD]`](https://www.aafp.org/pubs/fpm/issues/2010/0300/p38.html) |
| **Malpractice** | Primary care $7,500–$15,000/yr (absolute) | [DoctorsManagement 2026](https://www.doctorsmanagement.com/blog/medical-practice-startup-costs-in-2026-what-to-budget-what-to-expect-and-how-to-secure-funding/) |
| **EHR/IT** | $200–$800/provider/mo (~$2,400–$9,600/yr); avg ~$1,200/yr per user | [DoctorsManagement 2026](https://www.doctorsmanagement.com/blog/medical-practice-startup-costs-in-2026-what-to-budget-what-to-expect-and-how-to-secure-funding/); [HIPAA Journal](https://www.hipaajournal.com/how-much-does-emr-small-practice-cost/) |

### MGMA benchmark data (single-specialty primary care, 2023 data year)

- **Median total operating cost per FTE physician: $329,395** (+5.7% YoY).
- **Median total support-staff cost per FTE physician: $164,649** (+4.6% YoY) — i.e., staff ≈ half of total operating cost.
- Median support staff in physician-owned primary care practices **dropped >3 FTE roles** since the start of COVID-19.

Sources: [RTA CPA, "Stagnant Margins for Physician Primary Care Medical Groups," citing MGMA DataDive 2023](https://www.rtacpa.com/stagnant-margins-for-physician-primary-care-medical-groups/); [MGMA DataDive Cost & Revenue 2023 (landing page; full figures paywalled)](https://www.mgma.com/data-report-cost-and-revenue-2023). Operating-expense pressure context: **92% of medical groups reported higher operating costs in 2024** vs. 2023 (89% in 2023 vs. 2022), driven mainly by salaries/wages ([MGMA-Stat, 2024](https://www.mgma.com/mgma-stat/nearly-all-medical-groups-still-feeling-the-squeeze-of-rising-operating-expenses)).

---

## Q5. Revenue benchmarks & breakeven

### Panel size, productivity, revenue

| Metric | Value | Source (year) |
|---|---|---|
| **Panel size (insurance-based PCP)** | **1,200–2,000 patients / 1.0 FTE** | [MGMA article, 2023](https://www.mgma.com/articles/foundational-benchmarks-and-kpis-for-medical-practice-operations-in-2023) |
| **DPC panel size** | 600–800 typical; **average 402** per AAFP data brief | [AAFP DPC resources](https://www.aafp.org/practice-operations/practice-and-payment-models/direct-primary-care) |
| **DPC monthly membership fee** | **$50–$100 / patient / month** | [AAFP DPC FAQ / DPC PDF](https://www.aafp.org/dam/AAFP/documents/practice_management/payment/DirectPrimaryCare.pdf) |
| **Family medicine wRVU (median)** | ~5,200/yr (range 4,200–7,800) | [FastRVU 2026 (secondary)](https://fastrvu.com/specialties/family-medicine) |
| **Collections ratio (collected vs. billed)** | ~92% for family medicine | [Secondary aggregator; corroborate before citing](https://worldmetrics.org/family-medicine-practice-industry-statistics/) |
| **Avg revenue per family medicine practice** | ~$1.2M/yr | [Secondary aggregator — LOW confidence](https://worldmetrics.org/family-medicine-practice-industry-statistics/) |
| **Total medical revenue per FTE physician** | MGMA DataDive tracks this, but exact PCP figure is **paywalled — NOT FOUND** in free sources | [MGMA](https://www.mgma.com/data-report-cost-and-revenue-2023) |

**Payer mix:** A specific national primary-care payer-mix breakdown (% Medicare / Medicaid / commercial / self-pay) was **NOT FOUND** in an authoritative free source — see Gaps.

### Visits/day & breakeven

- **Insurance-based benchmark:** commonly cited ~20 visits/day for a full-time PCP, but I could not pin this to a single authoritative 2022+ source (see Gaps). MGMA tracks "encounters per FTE physician" but figures are paywalled.
- **DPC low-overhead benchmark (documented case):** With overhead at **25% of revenue** (vs. 40–60% typical) and avg **$82/visit charge → $62 net profit/visit**, the practice **broke even at just 4 patients/day (~$328/day; ~$80,360/yr covering ~$78,400 annual overhead)**, at a **0.5 staff-per-provider ratio** vs. the national average of 3.9. ([AAFP FPM, Brian R. Forrest MD, "Breaking Even on Four Visits Per Day," June 2007 `[OLD]`](https://www.aafp.org/pubs/fpm/issues/2007/0600/p19.html))

### Breakeven timeline

- **Primary care: ~6–12 months** to breakeven (lower overhead than specialties). Specialty/equipment-heavy: 18–36 months. ([Physician Side Gigs 2024/25](https://www.physiciansidegigs.com/how-long-until-a-new-private-practice-is-profitable))
- Most consultants: "at least 6 months, more likely ~1 year." Note: breakeven ≠ profitability — profitability additionally requires recouping upfront capital.

---

## Q6. Financing options doctors actually use & terms

### SBA 7(a) loans

- **Amounts:** $30,000–$5,000,000. Real estate up to 25-yr term; equipment/working capital up to 10 yr.
- **Rates:** typically **prime + 2.25%–4.75%** → roughly **9–12% (2025 environment)**.
- **Down payment (startups):** ~**10%** (up to 10–20%); collateral required above $50k; **SBA guarantee fees ~2–3.75%**.
- **Credit:** lenders generally want **680+**.

Sources: [SBA — 7(a) loans (official)](https://www.sba.gov/funding-programs/loans/7a-loans); [Lendio — SBA loans for medical practices](https://www.lendio.com/blog/sba-loans-for-medical-practices); [DoctorsManagement 2026](https://www.doctorsmanagement.com/blog/medical-practice-startup-costs-in-2026-what-to-budget-what-to-expect-and-how-to-secure-funding/).

### Bank "practice solutions" specialty lenders

**Bank of America Practice Solutions:**
- Loans **up to $5M**; **up to 100% project financing** (design, construction, equipment, working capital) for new-office startups.
- **No traditional origination fee**, but a **$600 administration fee** on most loans (sometimes waived for members of select professional orgs).
- Most rate/term detail is not published online — requires direct contact.

Sources: [Bank of America — Practice Solutions / Physician Loans](https://www.bankofamerica.com/smallbusiness/business-financing/practice-solutions/); [BofA business banking page](https://business.bofa.com/en-us/content/business-banking/practice-solutions-loans.html); rate/fee detail via [NerdWallet](https://www.nerdwallet.com/business/loans/best/medical-practice).

**Wells Fargo Practice Finance:**
- Startup, acquisition, equipment, expansion, and CRE financing; **up to $5M**; **minimum ~$100k** (some programs $300k min).
- **Up to 100% financing** for established-practice acquisitions with strong credit; **"no money down" programs** for new-grad buyers in specific cases.
- **Fixed-rate**, terms up to **10 years**; illustrative starting rate **~8.75% APR** for established practices with 680+ credit (dental-loan data point; range 8.75–11%).

Sources: [Wells Fargo Practice Finance (official)](https://practicefinance.wellsfargo.com/); [Startup financing program](https://practicefinance.wellsfargo.com/physicians/practice-financing-programs/practice-start-up-financing.html); rate data point via [Student Loan Planner](https://www.studentloanplanner.com/wells-fargo-practice-finance/).

### Other sources doctors use
- Personal savings, 401(k) from a former employer, friends/family investors, and seller-financing (for acquisitions) are commonly cited alongside SBA and bank loans ([Lendio](https://www.lendio.com/blog/sba-loans-for-medical-practices); [SBDC Tampa Bay](https://sbdctampabay.com/medical-practice-loans-for-physicians-part-two/)).

---

## Gaps / couldn't verify

1. **Medical Economics "Going Solo: Start-up basics" original article** — page returns HTTP 403; the "$70k–$100k small primary care" figure is only verifiable via secondary citations. **Original article year NOT FOUND.**
2. **MGMA exact "total medical revenue per FTE physician" and "encounters per FTE" for primary care** — paywalled (member-only DataDive). Only the *cost* figures ($329,395 opex, $164,649 staff per FTE) leaked into a free secondary (RTA CPA). Confirm all MGMA numbers against the primary DataDive if membership is available.
3. **National primary-care payer mix (% Medicare/Medicaid/commercial/self-pay)** — NOT FOUND in an authoritative free 2022+ source. Would need MGMA, MedPAC, or a KFF/AMA data set.
4. **"~20 visits/day" insurance-based PCP benchmark** — widely repeated but not tied to a single authoritative 2022+ source here; MGMA encounters-per-FTE is paywalled.
5. **AAFP overhead breakdown figures are from a 2010 FPM article `[OLD]`.** The 60% overhead / staff ~32% / rent 6.8% / supplies 8–10% splits should be treated as directional; 2023 MGMA per-FTE cost data is the fresher anchor.
6. **DPC breakeven case (AAFP 2007) is 19 years old `[OLD]`** — the *structure* (low staff ratio, low overhead, cash-pay) is still valid, but the dollar figures ($82/visit, $31,500 MA salary) are dated.
7. **Bank of America / Wells Fargo precise APRs and terms** — banks do not publish full rate cards online; only illustrative data points (often from dental-loan reviews) are available. Verify by contacting lenders directly.

---

## Source list

**Primary / authoritative**
- [SBA — 7(a) loans (official)](https://www.sba.gov/funding-programs/loans/7a-loans)
- [Bank of America — Practice Solutions physician loans (official)](https://www.bankofamerica.com/smallbusiness/business-financing/practice-solutions/) · [BofA business banking page](https://business.bofa.com/en-us/content/business-banking/practice-solutions-loans.html)
- [Wells Fargo Practice Finance (official)](https://practicefinance.wellsfargo.com/) · [Startup financing program](https://practicefinance.wellsfargo.com/physicians/practice-financing-programs/practice-start-up-financing.html)
- [AAFP FPM — "Breaking Even on Four Visits Per Day," Forrest, June 2007 `[OLD]`](https://www.aafp.org/pubs/fpm/issues/2007/0600/p19.html)
- [AAFP FPM — "12-Step Way to Reduce Practice Expenses, Part 1: Staffing," 2010 `[OLD]`](https://www.aafp.org/pubs/fpm/issues/2010/0300/p38.html)
- [AAFP — Direct Primary Care resources](https://www.aafp.org/practice-operations/practice-and-payment-models/direct-primary-care) · [AAFP DPC PDF](https://www.aafp.org/dam/AAFP/documents/practice_management/payment/DirectPrimaryCare.pdf)
- [MGMA DataDive Cost & Revenue 2023 (landing; full report paywalled)](https://www.mgma.com/data-report-cost-and-revenue-2023)
- [MGMA-Stat — rising operating expenses (2024)](https://www.mgma.com/mgma-stat/nearly-all-medical-groups-still-feeling-the-squeeze-of-rising-operating-expenses)
- [MGMA — Foundational benchmarks & KPIs (2023)](https://www.mgma.com/articles/foundational-benchmarks-and-kpis-for-medical-practice-operations-in-2023)

**Secondary / practitioner sources**
- [DoctorsManagement — Medical Practice Startup Costs in 2026](https://www.doctorsmanagement.com/blog/medical-practice-startup-costs-in-2026-what-to-budget-what-to-expect-and-how-to-secure-funding/)
- [Openwell — Start a Medical Practice From Scratch: The Complete Sequence (2025)](https://openwellhealth.com/resources/start-medical-practice-from-scratch/)
- [JMCO — Healthcare Licensing Checklist (2024/25)](https://www.jmco.com/articles/healthcare/healthcare-licensing-checklist-for-starting-a-medical-practice/) · [JMCO — Cash-flow / runway before you open](https://www.jmco.com/articles/healthcare/healthcare-practice-cash-flow-how-to-calculate-runway-before-you-open/)
- [RTA CPA — Stagnant Margins for Primary Care Medical Groups (cites MGMA 2023)](https://www.rtacpa.com/stagnant-margins-for-physician-primary-care-medical-groups/)
- [Physician Side Gigs — How Long Until a New Practice Is Profitable (2024/25)](https://www.physiciansidegigs.com/how-long-until-a-new-private-practice-is-profitable)
- [Tebra — New Medical Practice Checklist](https://www.tebra.com/ehr-software/new-medical-practice-checklist-heres-how-to-get-started)
- [HIPAA Journal — EMR cost for a small practice](https://www.hipaajournal.com/how-much-does-emr-small-practice-cost/)
- [Lendio — SBA loans for medical practices](https://www.lendio.com/blog/sba-loans-for-medical-practices)
- [NerdWallet — Medical practice loans](https://www.nerdwallet.com/business/loans/best/medical-practice)
- [patientnotes.ai — Medical Practice Startup Costs 2026](https://patientnotes.ai/resources/medical-practice-startup-costs)
- [FastRVU — Family Medicine RVU/productivity (2026)](https://fastrvu.com/specialties/family-medicine)
