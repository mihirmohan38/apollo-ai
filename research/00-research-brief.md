# Research Brief: "GP Practice in a Box"
### Entropic × Lightspeed × Abridge Healthcare Hackathon — 2026-07-18

## Working hypothesis (to be validated, not assumed)

> Making it cheaper, faster, and more efficient for GPs to open and run independent private practices increases the supply of primary care, and thereby the quality and accessibility of healthcare — more effectively than improving existing hospitals/systems.

**Ground rules for all research agents:**
- **Cite everything.** Every claim needs a named, checkable source: government data (CMS, MedPAC, HRSA, BLS), industry surveys (MGMA, AMA, AAFP, Medscape), consulting reports (McKinsey, Deloitte, Bain, Advisory Board), academic/policy work (Health Affairs, KFF, Commonwealth Fund, NBER), or company filings/pricing pages.
- **No made-up numbers.** If a number can't be sourced, report "not found" — that is itself a finding.
- **Note the year of every statistic.** Prefer 2022+; flag anything older.
- **Geography: assume US** unless stated otherwise (billing/insurance framing implies US). Flag if a source is UK/other (e.g., "GP" is a UK term; US equivalent is PCP/family medicine).
- **Deliverable per workstream:** a markdown file in `research/` following the naming below, with (a) findings organized by question, (b) source list with links, (c) an explicit "gaps / couldn't verify" section, (d) a 5-bullet "so what for our idea" summary.

---

## WS1 — Thesis validation: does more independent primary care = better healthcare?
**File:** `10-thesis-validation.md`

1. What share of US physicians / PCPs are independent vs. hospital- or corporate-employed, and what is the trend? (AMA Physician Practice Benchmark Survey, Avalere/PAI studies)
2. What does the evidence say about independent vs. hospital-owned practices on: cost of care, patient outcomes, patient satisfaction, physician burnout? (Health Affairs, JAMA, MedPAC reports on site-of-service payment differentials)
3. Why are physicians leaving independence — documented drivers (admin burden, capital, payer leverage, lifestyle)? Why do some go independent anyway?
4. Primary care shortage: how big, where (HRSA HPSA data), and does opening more small practices actually address it vs. other levers?
5. The counter-case: arguments that consolidation is fine/better, and evidence that small practices struggle on quality, coverage, or viability. Steel-man the opposite.
6. Are there natural experiments or countries/regions where enabling small practices improved access?

## WS2 — Cost structure & process of starting a practice
**File:** `20-startup-costs-process.md`

1. End-to-end checklist of opening a primary care practice: entity formation, state medical license, DEA, NPI, malpractice insurance, real estate/build-out, equipment, EHR, staff hiring, payer enrollment. What's the documented order and dependencies?
2. Startup capital required: published estimates and ranges ($70k–$500k figures float around — find real sources: AAFP, Medical Economics, bank lending guides like Bank of America Practice Solutions).
3. Timeline: how many months from decision to first patient? Which step is the long pole?
4. Ongoing operating cost structure of a solo/small primary care practice: staff, rent, malpractice, EHR/IT, billing, supplies — as % of revenue (MGMA cost & revenue data if accessible, AAFP practice management resources).
5. Revenue benchmarks: typical collections per FTE PCP, panel size, visits/day, payer mix. Breakeven math — how long until profitable?
6. Financing options doctors actually use (practice loans, SBA, personal) and their terms.

## WS3 — Billing / revenue cycle management (RCM)
**File:** `30-billing-rcm.md`

1. Map the full revenue cycle for an outpatient visit: eligibility check → visit documentation → coding (CPT/ICD-10, E/M levels) → claim submission (clearinghouse) → adjudication → denial/appeal → patient billing → collections. Who touches each step today?
2. Outsourced billing market: how it's priced (typically % of collections — what %?), major vendors, market size, and satisfaction data.
3. **What distinguishes a high-quality billing operation?** Find the actual metrics: clean claim rate, first-pass resolution, denial rate, days in A/R, net collection rate — and their benchmark values (MGMA, HFMA).
4. Documented pain points: denial rates by payer, cost of reworking a claim, revenue leakage estimates from bad billing, fraud/audit exposure (upcoding risk).
5. What has AI/automation already eaten here? Existing players (e.g., autonomous coding, denial management startups) and what remains manual.
6. Small-practice specifics: is a solo GP's billing simple enough to automate end-to-end, or are there irreducible judgment calls?

## WS4 — Practice management & operations
**File:** `40-practice-ops-staffing.md`

1. Full task inventory of a practice manager at a small primary care clinic: scheduling, staffing, payroll, supply/medication procurement, vendor contracts, compliance (HIPAA, OSHA, CLIA waivers), patient complaints, facility. Find job descriptions, MGMA/PAHCOM role definitions.
2. Compensation and turnover: practice manager and medical assistant salary benchmarks, documented turnover rates in outpatient settings (MGMA staffing surveys, healthcare turnover reports). Validate the "high churn, often pre-med students" claim — is that documented anywhere?
3. Where does staff come from today — hiring pipelines, MA certification programs, community colleges. Any existing school-to-clinic pipeline models?
4. Which operational tasks are already outsourceable/automatable (virtual front desk, remote MA, answering services, inventory) and what do those services cost?
5. Compliance burden specifically: what does a small practice have to maintain, and what happens when they get it wrong (fines, audit data)?
6. The MSO (management services organization) model: how existing MSOs charge for exactly this bundle, and what they do/don't cover.

## WS5 — Payer enrollment, credentialing & contracting (the "coverage" problem)
**File:** `50-payer-credentialing-contracting.md`

1. **How does a new clinic actually get in-network?** Step-by-step: CAQH ProView, credentialing vs. contracting, Medicare (PECOS) and Medicaid enrollment, commercial payer applications. Documented timelines per payer type (the 90–180+ day figures — source them).
2. Cost of credentialing delays: revenue lost per month waiting; can you see patients out-of-network or retro-bill in the meantime?
3. Rate negotiation: does a solo GP have any leverage? Typical commercial rates as % of Medicare for small vs. large groups — this is the Lightspeed partner's "biggest margin" claim; validate it.
4. Closed panels: how often do payers refuse new PCPs entirely, by market?
5. Existing credentialing-as-a-service vendors and what they charge; where they stop (they credential but don't negotiate?).
6. How do IPAs/MSOs/aggregators get small practices better rates — the mechanics of collective contracting and what's legally allowed (antitrust limits on independent practices negotiating jointly).

## WS6 — Patient acquisition & panel building
**File:** `60-patient-acquisition.md`

1. How does a new primary care practice acquire its first 1,000 patients? Documented channels: payer directories, health system referral leakage, Zocdoc-type marketplaces, local SEO/Google, employer contracts, insurance steering.
2. How much does insurance-directory presence actually drive volume? Evidence on how patients choose a PCP.
3. CAC benchmarks for primary care / healthcare clinics; time to a full panel for a new PCP.
4. What do DPC (direct primary care) and concierge practices teach about patient acquisition without insurance?
5. Do payers ever actively steer members to new practices (e.g., Medicare Advantage attribution, assignment of unassigned members)? This could be a growth wedge — find how it works.

## WS7 — Value-based care & risk aggregation
**File:** `70-value-based-risk.md`

1. Plain-English map of VBC models available to a small PCP: MSSP/ACO REACH, Medicare Advantage capitation, shared savings vs. full risk, quality bonus programs.
2. The specific structure described ("insurer covers to $X, beyond that risk is on you") — identify what this is (capitation with stop-loss / risk corridors) and how stop-loss works for small practices.
3. Companies aggregating independent PCPs to carry risk: Aledade, Agilon, Privia, Pearl Health, VillageMD — business model, economics per practice, what they charge, outcomes. Which are winning/struggling and why (Agilon and VillageMD have had public trouble — get the details).
4. Can a brand-new solo practice even participate in VBC, or does it require panel scale/history?
5. Is VBC a distraction for our idea or the eventual margin engine? What do the aggregators' economics say?

## WS8 — Competitive landscape & prior attempts
**File:** `80-competitive-landscape.md`

1. Who already sells "practice in a box" or practice enablement: Privia, Aledade, athenahealth, Tebra/Kareo, startup MSOs, DPC enablement (Hint Health), specialty-specific platforms (e.g., derm/psych roll-ups). Feature-by-feature: what each covers (billing? credentialing? staffing? patients? capital?) and pricing.
2. Failed or pivoted attempts at this and why (post-mortems, news coverage).
3. Adjacent models: dental (DSOs), vet (roll-ups), franchise medicine (e.g., urgent care franchises) — what those markets teach about enabling vs. rolling up small practices.
4. Where's the white space: which of the four pain areas (billing, ops/staffing, payer contracting, patient acquisition) is least served for a *new* solo GP specifically (most incumbents serve *existing* practices)?
5. Market size: number of US PCPs, how many start independent practices per year, realistic serviceable market.

---

## Sequencing & orchestration notes

- **WS1 and WS2 first** — they decide whether the thesis survives. WS3–WS6 are the four operational pillars (billing, ops, coverage, patients) and can run in parallel. WS7–WS8 shape the business model.
- Each workstream → one research agent (Opus/Sonnet), each producing its own file.
- After all files land: synthesis pass (Fable) → operational flow map of "day 0 to profitable practice" + pressure-tested business-in-a-box concept, or an honest "this doesn't hold" memo.

## Open questions for Mihir (don't block research on these)
- US-only, or is a non-US market (UK/India?) in scope? Research assumes US.
- Are we enabling *new* practices only, or also converting employed physicians / supporting existing independents? (Affects WS8 white-space framing.)
- Hackathon deliverable: pitch + prototype? That determines how deep WS7 needs to go.
