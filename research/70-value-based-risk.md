# Workstream 7 — Value-Based Care & Risk Aggregation for Small PCPs

**Scope:** US market only. Research date: 2026-07-18. All statistics are dated; prefer 2022+, older figures flagged.

---

## So what for our idea (5-bullet summary)

- **VBC is real money for small PCPs, but it is a shared-savings program before it is a capitation business.** In the 2024 Medicare Shared Savings Program (MSSP), 75% of ACOs earned performance payments totaling $4.1B and saved Medicare $2.4B — a program record — and ACOs made up predominantly of primary care physicians earned **$401 net per capita savings vs. $219** for specialist-heavy ACOs ([CMS via Advisory Board, Sep 2025](https://www.advisory.com/daily-briefing/2025/09/09/aco-savings)). Primary care is structurally advantaged in VBC.
- **A brand-new solo practice essentially cannot do VBC alone.** MSSP requires an ACO to have ≥5,000 assigned FFS beneficiaries; a solo PCP has a few hundred. The only realistic path is to **join an aggregator's ACO** (Aledade, Pearl, Privia, etc.) that pools panels and carries the compliance/claims infrastructure ([HK Law MSSP FAQ](https://www.hklaw.com/files/Uploads/Documents/HealthcareReformCenter/MedicareSharedSavingsFAQs.pdf); [Aledade MSSP vs REACH](https://aledade.com/value-based-care-resources/guides/compare-aco-reach-mssp/)).
- **The "insurer covers up to $X, beyond that it's on you" structure is capitation with stop-loss / reinsurance and risk corridors.** These are the standard tools that make downside risk survivable for a small group; a small practice should never take full capitation without stop-loss ([Provider Risk glossary](https://www.providerrisk.com/glossary.php); [HCP National](https://hcpnational.com/why-do-capitated-providers-and-facilities-need-provider-stop-loss-reinsurance-today-aka-provider-excess/)).
- **The winners are asset-light enablers (Aledade, Privia, Pearl); the losers took on unhedged full risk or bought clinics (Agilon, VillageMD).** VillageMD triggered a **$12.4B goodwill impairment and ~$5.8B loss at Walgreens in 2024** and closed 160 clinics; Agilon cut its 2024 medical-margin guidance from ~$400–450M to ~$210–240M and posted a **$296M adjusted-EBITDA loss in 2025** ([Fierce Healthcare, 2024](https://www.fiercehealthcare.com/retail/walgreens-takes-6b-hit-q2-villagemd-investment); [Investing.com, 2025](https://www.investing.com/news/company-news/agilon-health-q4-2025-slides-path-to-breakeven-after-296m-loss-93CH-4526128)).
- **VBC is the eventual margin engine, not a distraction — but the safe on-ramp is shared savings, not full risk.** The aggregators that survived monetize via a **share of savings (Aledade ~40–50% of shared savings) or a percentage of collections (Privia ~management fee on collections)** rather than by warehousing catastrophic actuarial risk. For a "practice in a box," VBC should be architected as an eventual layer that plugs into an existing ACO, not a day-one risk position.

---

## Q1. Plain-English map of VBC models available to a small PCP

VBC models sit on a spectrum from "no downside" to "full risk." From lowest to highest risk:

| Model | Who runs it | Risk to PCP | Payment mechanic | 2024 note |
|---|---|---|---|---|
| **MSSP — one-sided (upside only)** | CMS (Traditional Medicare) | None (savings only) | Keep a % of savings vs. a spending benchmark if quality thresholds met | Being phased down; CMS pushes ACOs toward two-sided risk |
| **MSSP — two-sided (Level E / Enhanced)** | CMS | Downside if over benchmark | Higher shared-savings rate (**40%–75% for PY2024**) in exchange for owing money on losses | Two-sided ACOs (Level E + Enhanced) generated **$5.4B of the $6.6B** gross 2024 savings ([Accountable for Health, 2024 results](https://accountableforhealth.org/accountability-delivered-in-medicare-shared-savings-program-results-from-2024/)) |
| **ACO REACH — Professional** | CMS Innovation Center | 50% shared savings/losses | **50/50** risk; includes Primary Care Capitation Payment (monthly, risk-adjusted). **No discount** on benchmark | Model scheduled to **end 12/31/2026** ([McDermott+](https://www.mcdermottplus.com/blog/regs-eggs/aco-reach-what-recent-performance-results-could-mean-for-future-models/)) |
| **ACO REACH — Global** | CMS Innovation Center | 100% shared savings/losses | **Full risk**; Primary Care Capitation or Total Care Capitation. Benchmark **discount 3% in 2024–2025, 3.5% in 2026** ([Milliman](https://www.milliman.com/en/insight/aco-reach-py2026-what-is-changing)) | Highest risk/reward |
| **Medicare Advantage (MA) capitation** | Private MA plans | Up to full risk (delegated) | Plan receives PMPM from CMS; delegates a PMPM (often % of premium) to provider group taking risk | Star Ratings drive plan bonuses that fund provider incentives |
| **Quality bonus programs** | CMS (MA Star Ratings; MSSP quality gate) | None directly | MA plans rated on up to **40 measures (MA-PD)**; ~42% of MA-PDs earned ≥4 stars for 2024; bonuses flow to plans and partly to providers ([CMS 2024 Star Ratings](https://www.cms.gov/newsroom/fact-sheets/2024-medicare-advantage-part-d-star-ratings)) | MSSP shared savings is **gated on hitting quality standards** |

**Shared savings vs. full risk, plainly:**
- **Shared savings** = you get paid a slice of what you save Medicare below a benchmark; in one-sided arrangements you owe nothing if you overspend. Low risk, capped upside.
- **Full risk (capitation)** = you receive a fixed PMPM and keep the difference between that and actual cost — but eat 100% of overruns. High risk, uncapped upside/downside.

Sources: [CMS PY24 SSP fact sheet](https://www.cms.gov/files/document/fact-sheet-ssp-py24-financial-quality-results.pdf); [ACO REACH Model | CMS](https://www.cms.gov/priorities/innovation/innovation-models/aco-reach); [TMA: MSSP & ACO REACH](https://www.texmed.org/Template.aspx?id=65998); [Aledade: MSSP vs REACH](https://aledade.com/value-based-care-resources/guides/compare-aco-reach-mssp/).

---

## Q2. "Insurer covers up to $X, beyond that the risk is on you" — what this is

This describes **capitation combined with stop-loss (reinsurance) and, at the contract level, risk corridors.** It is the standard risk-transfer architecture in delegated/capitated care.

- **Capitation:** a fixed dollar amount PMPM paid regardless of utilization; it "shifts the catastrophic financial risk from the insurance company to the physician and/or hospital" ([HCP National](https://hcpnational.com/why-do-capitated-providers-and-facilities-need-provider-stop-loss-reinsurance-today-aka-provider-excess/)).
- **Stop-loss / provider excess / reinsurance:** insurance the provider group buys so that once an individual patient's costs exceed an attachment point (e.g. $X per member per year), the reinsurer pays above that. "Providers buy stop-loss insurance to make a risky business less risky" and it is "often made part-and-parcel of the capitation arrangement — a deduction against the PMPM payment" ([Provider Risk glossary](https://www.providerrisk.com/glossary.php); [Managed Care Mag](https://www.managedcaremag.com/archives/1998/2/reinsurance-and-stop-loss-coverage-are-you-firm-footing/) — *note: 1998, foundational/older*).
- **Risk corridors:** a band around the expected cost where gains/losses are shared or capped between payer and provider, protecting against capitation-rate mis-estimation. "Risk corridors protect the MCO from the uncertainty around the capitation rates, and mitigate the impact of significant gains and losses" ([BCBS MA Foundation Medicaid capitation primer, 2020](https://www.bluecrossmafoundation.org/sites/g/files/csphws2101/files/2020-10/MMPI%20Primer%20on%20MCO%20Capitation%20Rates.pdf)).
- **CMS requirement:** under Physician Incentive Plan (PIP) regulations, providers put at "substantial financial risk" must carry stop-loss protection — it is not optional at certain risk thresholds ([FRG Systems on CMS PIP](https://frgsystems.com/healthcare-finance-news/cms-pip-regulations-stop-loss-reinsurance-requirements)).

**For a small practice:** taking capitation without stop-loss is how small groups get wiped out by one or two catastrophic patients. Stop-loss caps per-patient exposure; risk corridors cap aggregate exposure. A "practice in a box" contemplating risk must either buy reinsurance or ride inside an aggregator that carries it centrally. Industry note: "More providers should have stop-loss insurance than actually do" ([Provider Risk services](https://www.providerrisk.com/services.php)).

---

## Q3. Companies aggregating independent PCPs to carry risk

### Aledade — asset-light shared-savings enabler (WINNING)
- **Model:** partners with independent PCPs, runs MSSP ACOs (increasingly also MA/commercial and Global Risk). Practices stay independent and keep ownership.
- **Economics / what they charge:** **No upfront fee to practices.** Aledade is paid primarily by taking a share of shared savings — reported at **~40–50% of shared savings retained by Aledade, ~50–60% to the practice.** "~90% of Aledade's revenue comes from helping you achieve shared savings — so it only wins when you do" ([Ohio AFP / Aledade "The Aledade ACO Difference"](https://www.ohioafp.org/wp-content/uploads/Aledade_The-Aledade-ACO-Difference.pdf); [Business Model Canvas profile](https://businessmodelcanvastemplate.com/blogs/how-it-works/aledade-how-it-works)). *Flag: the 40–50% split is from secondary/analyst sources, not an Aledade disclosure — see Gaps.*
- **Outcomes (2024):** Aledade ACOs earned **>$775M in shared savings, averaging ~$390K per practice; 93% of Aledade ACOs earned shared savings vs. 73% of non-Aledade ACOs** ([Aledade newsroom, 2024 results](https://aledade.com/newsroom/aledade-news/aledade-acos-save-over-1-billion-in-2024)). Raised a **$500M credit facility from Ares** to fund growth ([Aledade](https://aledade.com/newsroom/aledade-news/500-million-ares)).
- **Verdict:** winning. Structurally aligned, low capital intensity, private and growing.

### Privia Health — asset-light physician enablement / practice management (WINNING)
- **Model:** physicians join Privia's single-TIN medical group per market, **retain ownership of their legacy practice**, and get tech, RCM, payer contracting, and VBC infrastructure. Does **not buy practices or build de-novo clinics** — explicitly asset-light ([Umbrex profile](https://umbrex.com/resources/company-profiles/privia-health/)).
- **Economics / what they charge:** **~60% of revenue** from Care Management & Management Service Fees, **charged as a percentage of a practice's collections** (sticky, recurring); **~30%** from shared savings / VBC incentives ([Hospitalogy, Mar 2025](https://hospitalogy.com/articles/2025-03-11/privia-health-q4-24-analysis-outlook/); [Business Model Canvas profile](https://businessmodelcanvastemplate.com/blogs/how-it-works/privia-health-how-it-works)). *Flag: exact % of collections NOT disclosed publicly — see Gaps.*
- **Outcomes (2024):** MSSP shared savings **$176.6M for PY2023**; ACOs delivered **>$150M shared savings for PY2024**; **Adjusted EBITDA +25.2% vs 2023**; operating cash flow **$109.3M (2024) vs $80.8M (2023)** with de minimis capex ([Privia Q4/FY2024 results](https://ir.priviahealth.com/news-releases/news-release-details/privia-health-reports-fourth-quarter-and-full-year-2024/)).
- **Verdict:** winning. Profitable, cash-generative, capital-light.

### Pearl Health — VBC tech/enablement for ACO REACH (EARLY / GROWING)
- **Model:** technology + services company enabling independent PCPs in **ACO REACH**. Uses data science to focus PCPs on highest-need patients; offers **individualized risk pools** so a performant group captures its own economics "without the overhead of running their own ACO" ([Pearl Health](https://www.pearlhealth.com/ppcn); [Pearl blog: MSSP/REACH evolution](https://www.pearlhealth.com/blog/the-evolution-of-value-based-care-mssp-aco-reach-and-beyond)).
- **Economics:** VC-backed (**$75M round led by a16z**, [Fierce Healthcare](https://www.fiercehealthcare.com/health-tech/andreessen-horowitz-backs-pearl-healths-75m-round-scale-value-based-care-tech)). Uses Primary Care Capitation to convert PCPs to stable monthly payments. *Flag: per-practice economics / fee split NOT publicly disclosed — see Gaps.* Notably, **Walgreens partnered with Pearl** to push into value-based primary care after its VillageMD retrenchment ([Fierce Healthcare](https://www.fiercehealthcare.com/providers/walgreens-taps-startup-pearl-health-expand-value-based-primary-care)).
- **Verdict:** promising but early; exposure risk is that ACO REACH is **scheduled to sunset 12/31/2026** (successor model expected but unconfirmed).

### Agilon Health — full-risk MA enabler (STRUGGLING)
- **Model:** partners with physician groups to move them into **full-risk Medicare Advantage** ("Total Care Model"), taking global capitation risk; grew MA membership aggressively.
- **What went wrong:** medical costs ran far above expectations. In **2023**, revised medical-margin guidance dropped ~$110M below prior guidance on higher specialist visits, Part B drugs, outpatient surgery, supplemental benefits. In **Q3 2024**, shares fell **~34%** in premarket; net loss **$118M** (vs. ~$41M expected); full-year 2024 medical-margin guidance cut from **$400–450M to $210–240M**, driven by lower risk-adjustment revenue and negative prior-year Part D adjustments ([iTiger/Stock Track, Nov 2024](https://www.itiger.com/news/1169860749); [Agilon 8-K, Jan 2024](https://www.sec.gov/Archives/edgar/data/1831097/000162828024000516/agl-8kx01052024xex991.htm)).
- **2025 retrenchment:** exited unprofitable partnerships and **~10% of payer contracts**, cutting membership 45K–75K and revenue $470M–$785M; ended 2025 with **511,000 members** and a **$296M adjusted-EBITDA loss**, guiding 2026 toward roughly breakeven; trimmed Part D exposure below 15% of membership; announced a leadership transition ([Hospice News, 2024](https://hospicenews.com/2024/11/08/agilon-health-to-exit-payer-provider-agreements-to-bolster-long-term-financial-outlook/); [Investing.com Q4 2025](https://www.investing.com/news/company-news/agilon-health-q4-2025-slides-path-to-breakeven-after-296m-loss-93CH-4526128); [Agilon leadership transition, Aug 2025](https://www.businesswire.com/news/home/20250804510913/en/agilon-health-Announces-Leadership-Transition)).
- **Why it struggled:** it took **full downside actuarial risk** and got squeezed by post-COVID MA utilization spikes and CMS risk-adjustment/rate headwinds — the exact catastrophic exposure that stop-loss and shared-savings structures exist to avoid.

### VillageMD — clinic-owning full-risk model (STRUGGLING / RETRENCHED)
- **Model:** owned/operated primary care clinics (many co-located with Walgreens), pursuing full-risk primary care. Walgreens invested **$1B (2020) + $5.2B (2021)** for a ~63% stake — **capital-heavy, the opposite of asset-light**.
- **What went wrong:** In **Q2 FY2024 Walgreens took a $12.4B goodwill impairment and ~$5.8B loss tied to VillageMD**; the health division had **$1.73B operating losses in 2023** ([Fierce Healthcare, 2024](https://www.fiercehealthcare.com/retail/walgreens-takes-6b-hit-q2-villagemd-investment); [AHA Market Scan, Apr 2024](https://www.aha.org/aha-center-health-innovation-market-scan/2024-04-09-walgreens-shutters-160-villagemd-clinics-after-6-billion-loss)).
- **Retrenchment:** VillageMD planned to **close 160 clinics in 2024** and exited Florida, Indiana, Chicago, Boston, Rhode Island, and Las Vegas; Walgreens moved to cut its majority stake ([Healthcare Dive](https://www.healthcaredive.com/news/walgreens-2024-outlook-villagemd-closures/696386/); [Fierce Healthcare: FL exit](https://www.fiercehealthcare.com/retail/villagemd-exits-florida-market-shutters-primary-care-clinics)).
- **Why it struggled:** heavy fixed costs (real estate, employed physicians, de-novo builds) plus full risk before achieving density — a capital structure that couldn't absorb VBC ramp losses.

**Winners vs. losers — the pattern:** The survivors (Aledade, Privia, Pearl) are **asset-light enablers** monetizing via a **share of savings or a fee on collections**, keeping practices independent and largely avoiding warehoused catastrophic risk. The strugglers (Agilon, VillageMD) took **full downside capitation risk** and/or **owned expensive clinic assets**, and were caught by MA utilization/rate shocks in 2023–2024.

---

## Q4. Can a brand-new solo practice even participate in VBC?

**Not meaningfully on its own — it needs panel scale, and usually claims history.**

- **MSSP requires an ACO to have ≥5,000 assigned Medicare FFS beneficiaries** ([HK Law MSSP FAQ](https://www.hklaw.com/files/Uploads/Documents/HealthcareReformCenter/MedicareSharedSavingsFAQs.pdf)). A solo PCP has, at most, a few hundred Medicare patients — nowhere near the threshold. A solo practice *can* legally be an ACO participant, but cannot alone meet the beneficiary minimum ([McGuireWoods, participation requirements — *note: 2011, older, foundational*](https://www.mcguirewoods.com/client-resources/alerts/2011/4/participation-requirements-for-medicare-acos/)).
- **Two ways in for a new/solo practice:**
  1. **Join an aggregator's existing ACO** (Aledade, Privia, Pearl, etc.), which pools panels to clear the 5,000 threshold and provides the claims/analytics/compliance stack. This is the standard on-ramp.
  2. **ACO REACH "New Entrant" ACOs** have lower thresholds — **4,000 beneficiaries in 2025, rising to 5,000 in 2026** — designed for orgs without established Medicare relationships ([Aledade: MSSP vs REACH](https://aledade.com/value-based-care-resources/guides/compare-aco-reach-mssp/)). But REACH is slated to end 12/31/2026.
- **Coming flexibility:** For MSSP agreement periods **starting in 2027**, CMS will let ACOs meet the 5,000-beneficiary threshold **only by Benchmark Year 3** rather than at entry — easing new-ACO formation ([MDinteractive on 2026 MSSP updates](https://mdinteractive.com/mips-blog/cms-finalizes-2026-updates-medicare-shared-savings-program)).
- **Claims history:** benchmarks are set from historical spending, so risk-scoring and benchmarking practically favor practices/ACOs with an established Medicare claims base. A brand-new practice with no history is disadvantaged in benchmark accuracy and typically leans on the aggregator's pooled/historical data.

**Bottom line:** a day-one solo "practice in a box" participates in VBC by **plugging into someone else's ACO**, not by standing up its own.

---

## Q5. Is VBC a distraction for a "practice in a box," or the eventual margin engine?

**It is the eventual margin engine — but only if entered as shared savings first, not full risk.** The aggregators' economics say three things:

1. **Primary care is the structurally advantaged node in VBC.** In 2024, primary-care-heavy ACOs earned **$401 net per capita savings vs. $219** for specialist-heavy, and **low-revenue (independent) ACOs earned $316 vs. $175** for high-revenue systems ([CMS via Advisory Board, 2025](https://www.advisory.com/daily-briefing/2025/09/09/aco-savings)). A PCP-centric model is on the right side of this.
2. **The durable business models monetize savings/enablement, not warehoused risk.** Aledade (~40–50% of shared savings), Privia (% of collections + ~30% VBC upside), and Pearl (REACH enablement) are **profitable or well-capitalized and capital-light.** The two that chased **full capitation risk and/or owned clinics — Agilon and VillageMD — burned billions.** For a young company, the lesson is to **capture VBC upside without owning catastrophic downside** until scale and reinsurance are in place.
3. **VBC upside is meaningful but lumpy.** ~$390K average shared-savings per Aledade practice (2024) is real margin, but it arrives annually, is quality-gated, and depends on benchmark dynamics — it is a **layer on top of fee-for-service, not a replacement for it on day one.**

**Recommendation for our idea:** Treat VBC as a **roadmap layer, not a launch requirement.** Day one, run FFS + tech/ops efficiency. As panels scale, **plug into an existing ACO / aggregator** (or ACO REACH-style vehicle) to capture shared savings with minimal downside. Only consider capitation/full risk once there is panel density and **stop-loss/reinsurance** in place. Ignoring VBC entirely leaves the largest long-run margin pool on the table; leading with full risk is how VillageMD and Agilon got hurt.

---

## Source list

**Regulatory / program data (primary):**
- [CMS — PY2024 Shared Savings Program Financial & Quality Results fact sheet](https://www.cms.gov/files/document/fact-sheet-ssp-py24-financial-quality-results.pdf) (2025)
- [CMS — ACO REACH Model](https://www.cms.gov/priorities/innovation/innovation-models/aco-reach)
- [CMS — 2024 Medicare Advantage & Part D Star Ratings fact sheet](https://www.cms.gov/newsroom/fact-sheets/2024-medicare-advantage-part-d-star-ratings) (2023, for PY2024)
- [Advisory Board — ACOs saved Medicare $2.4B in 2024](https://www.advisory.com/daily-briefing/2025/09/09/aco-savings) (2025)
- [Accountable for Health — 2024 MSSP results summary](https://accountableforhealth.org/accountability-delivered-in-medicare-shared-savings-program-results-from-2024/) (2025)
- [MDinteractive — CMS 2026 MSSP updates (2027 5,000-beneficiary flexibility)](https://mdinteractive.com/mips-blog/cms-finalizes-2026-updates-medicare-shared-savings-program)
- [Milliman — ACO REACH PY2026 changes (discount/withhold)](https://www.milliman.com/en/insight/aco-reach-py2026-what-is-changing)
- [McDermott+ — ACO REACH future / results](https://www.mcdermottplus.com/blog/regs-eggs/aco-reach-what-recent-performance-results-could-mean-for-future-models/)

**Models / eligibility:**
- [Aledade — MSSP vs. ACO REACH comparison](https://aledade.com/value-based-care-resources/guides/compare-aco-reach-mssp/)
- [Texas Medical Association — MSSP & ACO REACH](https://www.texmed.org/Template.aspx?id=65998)
- [Holland & Knight — MSSP FAQs (5,000-beneficiary rule)](https://www.hklaw.com/files/Uploads/Documents/HealthcareReformCenter/MedicareSharedSavingsFAQs.pdf)
- [McGuireWoods — ACO participation requirements](https://www.mcguirewoods.com/client-resources/alerts/2011/4/participation-requirements-for-medicare-acos/) *(2011, older)*

**Stop-loss / capitation / risk corridors:**
- [Provider Risk — reinsurance glossary](https://www.providerrisk.com/glossary.php) and [services](https://www.providerrisk.com/services.php)
- [HCP National — why capitated providers need stop-loss](https://hcpnational.com/why-do-capitated-providers-and-facilities-need-provider-stop-loss-reinsurance-today-aka-provider-excess/)
- [FRG Systems — CMS PIP stop-loss requirements](https://frgsystems.com/healthcare-finance-news/cms-pip-regulations-stop-loss-reinsurance-requirements)
- [BCBS MA Foundation — Medicaid managed care capitation primer](https://www.bluecrossmafoundation.org/sites/g/files/csphws2101/files/2020-10/MMPI%20Primer%20on%20MCO%20Capitation%20Rates.pdf) (2020)
- [Managed Care Mag — reinsurance & stop-loss](https://www.managedcaremag.com/archives/1998/2/reinsurance-and-stop-loss-coverage-are-you-firm-footing/) *(1998, older/foundational)*

**Companies:**
- Aledade: [2024 shared savings results](https://aledade.com/newsroom/aledade-news/aledade-acos-save-over-1-billion-in-2024); [$500M Ares facility](https://aledade.com/newsroom/aledade-news/500-million-ares); [Ohio AFP "Aledade ACO Difference"](https://www.ohioafp.org/wp-content/uploads/Aledade_The-Aledade-ACO-Difference.pdf); [Business Model Canvas: how Aledade works](https://businessmodelcanvastemplate.com/blogs/how-it-works/aledade-how-it-works)
- Privia: [Q4/FY2024 results](https://ir.priviahealth.com/news-releases/news-release-details/privia-health-reports-fourth-quarter-and-full-year-2024/); [Hospitalogy Q4 2024 analysis](https://hospitalogy.com/articles/2025-03-11/privia-health-q4-24-analysis-outlook/); [Umbrex profile](https://umbrex.com/resources/company-profiles/privia-health/); [Business Model Canvas: how Privia works](https://businessmodelcanvastemplate.com/blogs/how-it-works/privia-health-how-it-works)
- Pearl Health: [PPCN network](https://www.pearlhealth.com/ppcn); [MSSP/REACH evolution blog](https://www.pearlhealth.com/blog/the-evolution-of-value-based-care-mssp-aco-reach-and-beyond); [a16z $75M round](https://www.fiercehealthcare.com/health-tech/andreessen-horowitz-backs-pearl-healths-75m-round-scale-value-based-care-tech); [Walgreens–Pearl partnership](https://www.fiercehealthcare.com/providers/walgreens-taps-startup-pearl-health-expand-value-based-primary-care)
- Agilon: [8-K guidance update Jan 2024](https://www.sec.gov/Archives/edgar/data/1831097/000162828024000516/agl-8kx01052024xex991.htm); [iTiger Q3 2024 plunge](https://www.itiger.com/news/1169860749); [Hospice News: contract exits 2024](https://hospicenews.com/2024/11/08/agilon-health-to-exit-payer-provider-agreements-to-bolster-long-term-financial-outlook/); [Investing.com Q4 2025 ($296M loss)](https://www.investing.com/news/company-news/agilon-health-q4-2025-slides-path-to-breakeven-after-296m-loss-93CH-4526128); [Aug 2025 leadership transition](https://www.businesswire.com/news/home/20250804510913/en/agilon-health-Announces-Leadership-Transition)
- VillageMD/Walgreens: [Fierce: $6B hit Q2 2024](https://www.fiercehealthcare.com/retail/walgreens-takes-6b-hit-q2-villagemd-investment); [Healthcare Dive: 60 closures](https://www.healthcaredive.com/news/walgreens-2024-outlook-villagemd-closures/696386/); [AHA: 160 clinics after $6B loss](https://www.aha.org/aha-center-health-innovation-market-scan/2024-04-09-walgreens-shutters-160-villagemd-clinics-after-6-billion-loss); [Fierce: Florida exit](https://www.fiercehealthcare.com/retail/villagemd-exits-florida-market-shutters-primary-care-clinics)

---

## Gaps / couldn't verify

- **Aledade's exact revenue split (40–50% retained).** Sourced only from secondary/analyst descriptions (Business Model Canvas profile) and Aledade's "~90% of revenue from shared savings" statement — **not a first-party disclosure of the precise split.** Treat 40–50% as an estimate. NOT FOUND: an official Aledade schedule of its share percentage.
- **Privia's exact % of collections management fee.** Confirmed as "percentage of collections" but the **specific percentage is not publicly disclosed.** NOT FOUND.
- **Pearl Health per-practice economics / fee split.** Business model and REACH mechanics are documented, but **per-practice dollar economics and what Pearl charges/keeps are NOT publicly disclosed.**
- **Agilon per-member equity/compensation mechanics.** Medical margin and PMPM concepts confirmed via SEC filings, but the **specific physician-partner equity/comp structure was not fully retrievable** in this pass (would require reading the full 10-K).
- **Aledade 2024 headline "$1B" vs. "$775M" figures.** The Aledade newsroom headline references ">$1 billion saved" while the ~$775M figure is shared-savings *payments to practices*; the page could not be fetched directly (HTTP 403) to reconcile exact definitions — figures are from the search snippet of that page. Recommend re-fetching the Aledade newsroom page and 2024 Public Benefit Report to confirm gross-savings vs. payment-to-practice definitions.
- **MA capitation PMPM dollar figures for a small PCP taking risk.** General mechanics confirmed; **specific PMPM benchmark dollars delegated to small primary care groups were NOT FOUND** (highly contract/market specific).
- **Some foundational stop-loss/risk-corridor sources are older** (Managed Care Mag 1998; McGuireWoods 2011) — used for durable concepts, not current figures. Concepts remain valid; dollar thresholds would be dated.
