# WS5 — Payer Enrollment, Credentialing & Contracting (the "coverage" problem)
### US market. Compiled from three research sub-agents. 2026-07-18.

> **Note on sourcing:** figures below are attributed inline. Peer-reviewed/government sources (CBO, RAND, GAO, CMS/eCFR, FTC, Health Affairs, MACPAC, MGMA) are load-bearing; credentialing-vendor blogs are used for process color and flagged as non-authoritative.

## So what for our idea (5 bullets)
- **Credentialing is a 90–180+ day revenue dead-zone** for a new practice, and the pain is documented as **worst for small and rural practices** (MACPAC 2026). This is a concrete, ownable wedge: compress time-to-first-in-network-dollar.
- **The market splits cleanly: vendors credential/enroll but almost none negotiate rates.** Rate negotiation is a separate, higher-touch, quote-only service. That seam is where the "biggest margin" claim lives — and where incumbents are thin.
- **The Lightspeed partner's "biggest margin driver" claim is directionally right but overstated for a *solo* practice.** A lone PCP is a structural price-taker (~110–130% of Medicare on office visits); the real rate upside comes from *joining a group/IPA/CIN*, not from negotiating alone.
- **Collective rate negotiation is legally radioactive without genuine integration.** Pure "aggregate small practices to demand higher rates" = per-se price-fixing; the FTC has repeatedly prosecuted it (San Juan IPA $263k penalty, 2022). Any aggregation play must be clinically/financially integrated or use a strict messenger model.
- **Only Medicare has a clean statutory retro-billing rule** (30 days back). Medicaid is state-by-state; commercial is usually unfavorable and must be negotiated into the contract. So the credentialing-delay loss is largely unrecoverable — raising the value of speed.

---

## Q1 — How a new clinic gets in-network, step by step

**CAQH ProView (now "CAQH Provider Data Portal" / DataSpring):** free centralized repository — enter credentialing data once, attest, authorize payers to pull it. Used by the vast majority of commercial plans; all 50 states accept the CAQH application as standard; participating orgs cover 300M+ Americans. **Critical:** maintaining a CAQH profile ≠ being credentialed. A missing attestation or expired doc in CAQH is repeatedly cited as the **#1 cause of credentialing delays**. [Relias 2023/24; MedTrainer 2024; ContractingProviders 2024/25]

**Credentialing vs. contracting vs. enrollment — three distinct steps:**
- **Credentialing = verification** (primary-source review of license, education, malpractice history).
- **Contracting = the legal/business agreement** — payer sends a participation contract, provider negotiates rates and signs. *Not automatic.*
- **Enrollment = activation** (esp. government programs). Framing: "You can't enroll without being credentialed, and you can't get paid without being enrolled." [Medwave 2025; Ensora Health 2024/25]
- **Consequence:** a provider can be fully credentialed but still unable to bill in-network until the contract is countersigned and loaded — source of "effective date" disputes.

**Medicare — PECOS.** Forms: CMS-855I (individual), 855B (group/clinic), 855A (institutional), 855O (order/refer). PECOS 2.0 launched 2023–24. Clean electronic submission averages ~7 days (Palmetto MAC); ~15 days no-site-visit (~95%); generally cited 60–90 days for clean apps. [CMS PECOS Fact Sheet Dec 2024; Neolytix 2024]

**Medicaid.** Federal rules (42 CFR Part 455 Subpart E) but 50+ separate state programs, each assigning a risk level (limited/moderate/high). Guideline 60–90 days but **actual timelines commonly 120–180+ days**; some states 6+ months. Fees vary (e.g., NC enrollment fee $709, effective Jan 1 2024). No hard federal "process-within-X-days" mandate for initial enrollment. [MACPAC Ch.7, 2026; MPEC Dec 2023]

**Commercial (BCBS-typical flow):** complete/attest CAQH → submit → application review (2–4 wk) → primary-source verification (4–8 wk) → credentialing committee (2–4 wk) → contracting (1–2 wk). [Credentialing.org 2024/25]

### Documented timelines by payer type
| Payer type | Commonly cited timeline | Source (year) |
|---|---|---|
| Overall/general | 90–120 days; government 180+ | Medwave (Jan 2026) |
| Medicare (PECOS) | ~7 days clean e-sub; ~15 days no-site-visit; 60–90 days general | Neolytix (2024); WithAssured (2024/25) |
| Medicaid | 60–90 day guideline; **120–180+ actual**; 6+ mo some states | MedBillingTech (2026); DrCredentialing (2026) |
| Commercial (general) | 90–120 days; some 150–180 | Medwave (Jan 2026) |
| BCBS | 60–120 days; range 45 days–6 mo | Credentialing.org (2024/25) |
| Hospital privileging | 90–180 days | Medwave (Jan 2026) |

MGMA's own article states processing time is **"90–180 days."** [MGMA, ~2022/23]

## Q2 — Cost of credentialing delays

- **The famous $10,122 figure is per DAY of hospital revenue a physician generates, from Merritt Hawkins 2019 — and is widely MIS-cited as a per-month credentialing loss.** Origin: physicians generate avg $2.38M/yr for affiliated hospitals ÷ 235 working days ≈ $10,122/day. Use carefully. [Merritt Hawkins 2019; PR Newswire 2019 — **FLAG: 2019 data, wrong unit in most citations**]
- **Practice-level monthly loss estimates (vendor sources, directional not authoritative):** ~$6,000–$8,000 lost income per provider per month; $100k–$200k per provider per year. PCP example: $60k–$80k lost over a 4-month delay. [MedusaRCM 2025/26]
- **Direct credentialing cost (MGMA):** ~$200 avg internal cost/provider; $250–$600 one-time outsourced enrollment fee; $66–$129/mo outsourced; $33k–$50k to hire an in-house specialist. [MGMA ~2022/23]
- **2021 MGMA Stat poll:** >half of practices reported credentialing-related denials rose in 2021. [MGMA Stat 2021 — FLAG: 2021]

**Can you see patients / bill in the meantime?** Yes but limited: cash/self-pay + superbills; see patients out-of-network (lower reimbursement, No Surprises Act limits); incident-to billing under a supervising credentialed physician's NPI (strict rules); locum tenens/reciprocal billing; non-insurance service lines (sports physicals, occ-med, workers' comp).

**Retro-billing once credentialed:**
- **Medicare (42 CFR 424.520 & 424.521):** effective date = later of application-filed date or first-service date; retrospective billing up to **30 days** before effective date (90 if presidentially-declared disaster). If the application is denied, the retro window is lost.
- **Medicaid:** many states allow retro to application-receipt date, but state-specific; no national window.
- **Commercial:** highly variable, generally less generous. Aetna & UnitedHealthcare generally auto-deny pre-effective-date claims with no retro fix. Retroactivity usually must be **negotiated into the contract** — not automatic. [Staffingly 2025; PayerReady 2026]
- **Locum tenens (Q6) / reciprocal billing (Q5):** bill under regular physician's NPI, **max 60 continuous days**. [Noridian; AAPC]

## Q3 — Rate negotiation leverage (tests the "biggest margin" claim)

**A solo/small practice is effectively a price-taker.** Insurers present initial contracts as "take it or leave it," reps will say they don't need you in-area, and contracts often bar renegotiation for ~3 years. Leverage exists only if geographically isolated, scarce specialty, or negotiating collectively via IPA. [Medical Economics; White Coat Investor — undated practitioner sources, market color not statistics]. Academic mechanism: insurers need much larger market share to extract discounts from *large* groups than small ones — small practices are structurally price-takers. [NIHCM, summarizing Baker/Bundorf/Kessler]

**Commercial reimbursement as % of Medicare — physician services:**
| Metric | Commercial as % of Medicare | Source |
|---|---|---|
| Physician services overall | 129% | CBO 2022 (data 2010–2020) |
| **Primary care / office visits** | **117%** | CBO 2022 |
| Specialty | 144% | CBO 2022 |
| Range across 7 physician studies | 118%–163% | CBO 2022 |

Facility/hospital services run far higher (RAND 2024: private plans paid hospitals **254%** of Medicare overall, 2022 data; Milliman 2025: outpatient facility 263%). A solo PCP realistically sits ~**110–130% of Medicare** on office visits; large systems and their employed physicians command 200–300% facility multiples. **No single published table gives commercial-%-of-Medicare by practice size for the same service — the gap is inferred from consolidation studies.**

**Size/market power drives rate, not quality:** office visits 8–16% higher in most-concentrated vs. least-concentrated physician markets (Baker et al. 2014); office-visit prices rose ~17% after physicians consolidated with hospitals (GAO 2025); private practice fell from 60% (2012) to **42% (2024)**, ≥47% of physicians now hospital-employed (GAO-25-107450, 2025).

**Verdict on "biggest margin driver":** directionally supported — negotiated rate is a first-order, size-correlated margin variable — but **no source ranks it above volume/payer-mix/cost**, and the realizable upside for a *solo* practice comes from joining a group/IPA, not solo negotiation. [Explicit ranking = NOT FOUND]

## Q4 — Closed panels
Closed panels ("not accepting new in-network providers") are real and recurring, applied plan-wide or by specialty/geography/plan type. **More common in saturated urban markets and high-demand specialties; less common in rural/shortage areas.** Same payer can be closed in one ZIP, open 20 miles away. Legally, most states have **no "any willing provider" mandate** for physicians; network-adequacy rules (time/distance standards) are the only lever, and they compel *adequacy*, not *openness*. From Jan 1 2026, State-Based Marketplaces must apply quantitative time/distance standards. Practical leverage for a rejected PCP: prove a network-adequacy gap. **Quantitative prevalence of closed panels and named metros/insurers = NOT FOUND.** [Medwave 2026; KFF; NY DFS Opinion 08-09-08; eCFR 42 CFR 422.116]

## Q5 — Credentialing-as-a-service vendors: pricing & the service boundary
**Vendor types:** (1) software+services CVO platforms — Medallion, Verifiable (absorbed CredSimple), symplr, MedTrainer; (2) per-plan service bureaus — nCred, Physician Practice Specialists (PPS), Supero, Thriveworks; (3) contracting/negotiation firms — PayrHealth, Healthcare Revenue Group, PayerPrice.

**Pricing:**
- Per-provider, per-payer (dominant model): **$100–$300**. nCred $275/plan; PPS ~$200/plan; Thriveworks ~$325; Supero $250 commercial / $375 Medicare-Medicaid. [Medwave 2026; PPS]
- Bundled all-payer: **$1,500–$3,500** initial per provider; full hand-off $2,500–$5,000/physician. [Medwave 2026]
- Monthly management $50–$200/provider; CAQH management $100–$300/yr; recredentialing $75–$150/payer. [Medwave 2026]
- CVO subscription (Verifiable-style): **$15–$60+/provider/month**. [Integral HS 2024–25]
- Enterprise (Medallion): quote-only; third-party median ~$45,634/yr (range $25.5k–$639k). [Vendr 2025]
- In-house benchmark: ~$1,660/provider direct, $2,000–$3,500 all-in. [PPS; Assured 2024]

**THE CRITICAL BOUNDARY:** standard credentialing/enrollment vendors get a provider **INTO** the network but do **NOT** negotiate the reimbursement rate. When vendors say enrollment "negotiates contracts," they mean administrative execution, not fee-schedule bargaining. Rate negotiation is a separate service — **$500–$2,000+ per contract or hourly, quote-based** — offered by a smaller set (PayrHealth, Healthcare Revenue Group, PayerPrice, Medwave). **This seam = the white space.**

## Q6 — How IPAs/MSOs get better rates, and the antitrust ceiling
- **IPA** = network of independent practices contracting collectively with payers. **MSO** = administrative/back-office support; an MSO *cannot* contract with payers on reimbursement — that's the IPA's function. Often paired.
- **Antitrust (load-bearing):** independent competing physicians who jointly agree on prices commit **per-se illegal price-fixing** (Sherman Act). Two safe harbors: (1) **messenger model** — neutral conduit relaying each payer's offer, no joint price agreement; (2) **genuine integration** — financial (shared risk/capitation) or clinical (shared protocols, joint UR/quality, shared IT), which moves joint negotiation to rule-of-reason.
- **2023 development:** FTC/DOJ **withdrew** the 1996 health-care antitrust policy statements (July 2023) as outdated — underlying case law still governs, but the formal safe harbors are no longer official policy. [K&L Gates 2023]
- **Enforcement is real:** San Juan IPA — **$263,000 civil penalty (Sept 2022)** for violating a 2005 order by negotiating price provisions and threatening contract termination. Also AllCare IPA, Boulder Valley IPA, Texas IPA. [FTC]
- **Does it actually raise rates?** Best evidence: Curto/Sinaiko/Rosenthal, *Health Affairs* 2022 (data 2013–17) — joint contracting/vertical integration raised negotiated commercial prices **2.1%–12.0% for PCPs**, 0.7–6.0% specialists (studies physician-hospital joint contracting, directional). The widely-cited **"15–30%" IPA uplift is unsourced vendor marketing — do NOT present as fact.**

## Gaps / couldn't verify
- Commercial-%-of-Medicare **by practice size** for the same physician service (single published table).
- Quantitative **prevalence** of closed PCP panels; named metros/insurers.
- Explicit source **ranking** rate vs. volume/payer-mix/cost as top margin driver.
- Published per-provider rate cards for Medallion, symplr, PayrHealth, HRG (all quote-only).
- Authoritative source for the "15–30%" IPA uplift (does not exist in found sources).

## Key sources
CBO 2022 (cbo.gov/publication/57778); RAND RRA1144-2 2024; GAO-25-107450 2025; Kranz et al., Health Affairs Scholar 2025; Curto/Sinaiko/Rosenthal, Health Affairs 2022 (doi 10.1377/hlthaff.2021.00727); NIHCM consolidation summary; CMS PECOS Fact Sheet Dec 2024; 42 CFR 424.520/424.521 & 422.116 (eCFR/Cornell); MACPAC Ch.7 2026; MPEC Dec 2023; MGMA credentialing article; MGMA Stat 2021; Merritt Hawkins 2019 Revenue Survey; FTC/DOJ 1996 Statements + K&L Gates 2023 withdrawal; FTC San Juan IPA 2022; KFF Network Adequacy; Medwave/Medallion/Vendr/PPS/Verifiable vendor pages (pricing, flagged non-authoritative).
