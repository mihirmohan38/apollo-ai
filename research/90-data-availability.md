# WS9 — Data Availability & the AI Moat (US market)
### Compiled from two research sub-agents (coding/RCM/ops cluster + registries/price cluster). 2026-07-18.

> **What this workstream settles:** design principle **P2** — Mihir's hypothesis that *there is not enough public data in this domain to build strong AI off-the-shelf, which is why a human-in-the-loop (HITL) data flywheel is the moat.* The answer is **not a flat yes** — it's a **split verdict that actually sharpens the strategy**: the data that would let AI *know medicine* or *look up a provider* is largely public/commodity; the data that would let AI *code a primary-care visit, work a denial, run a back-office, or beat a payer on rate/timeline* is copyrighted, proprietary, or tacit — and the **proprietary outcome data the flywheel generates exists in no public set.** So P2 holds where it matters for the wedge, and the moat narrows from "data in general" to **workflow + gated remainder + outcome data**.
>
> **Sourcing note:** government/academic sources (CMS, NEJM AI, PhysioNet, ACL/SIGIR, CRS, X12, FSMB, OIG) are load-bearing; vendor pages and blogs are used for pricing/staleness color and flagged non-authoritative. Vendor accuracy figures (98%+) are self-reported marketing, not independent benchmarks.

## So what for our idea (5 bullets)
- **P2 holds for the wedge, decisively.** There is **no public corpus for outpatient primary-care E/M + CPT coding** (CPT is AMA-copyrighted; the only public note→code data — MIMIC — is single-hospital *inpatient*), **no public (claim → denial reason → resolution) dataset**, and **essentially no public front-office/ops data** (tacit). You cannot buy your way to production-grade primary-care billing/RCM/ops AI. This is the strategic justification for the flywheel.
- **But the "no public data" premise is WRONG for two specific things — and honesty here makes us sharper.** Provider-*existence* verification (NPI, Medicare enrollment, OIG/SAM exclusions, license status) and **commercial negotiated rates** (via the Transparency-in-Coverage machine-readable files, public since **July 1, 2022**) are *public/commodity*. So the data moat for **rate benchmarking** and much of **credentialing verification** is thin.
- **The real moat is therefore not "data" — it's (a) workflow and (b) outcome data.** The durable, un-scrapeable asset the flywheel produces: *which payer approved this provider, at what rate, in how many days, with what denial reason, resolved how.* That appears in **no public dataset** and is exactly what P1 (HITL) captures. Registries are commodity *inputs*; our outcome layer is the *output* nobody else has.
- **For rate benchmarking specifically: buy, don't build, the data pipeline.** Medicare PFS (the denominator) is free; TiC files (the numerator) are public but are TB-scale, **>90% "ghost rates,"** NPI/TIN-only, and require an AMA CPT license. Turquoise Health and Serif Health have already commoditized the cleanup — differentiation must come from PCP-specific interpretation + our own negotiated-outcome data, not from owning the raw rates.
- **Public-data abundance is concentrated in the CLINICAL-KNOWLEDGE domain, absent in the ADMINISTRATIVE domain** — the one-line moat distinction: *public data is plentiful where the task is "know medicine" (MedQA, MIMIC ICD), and absent where the task is "run the billing/back-office of a specific practice."* We operate entirely in the second.

---

## Q1 — Is there public data to train autonomous medical coding? (the core P2 test for billing)

**No public corpus fits primary care.** The only material public note→code data is **MIMIC** (Beth Israel/BIDMC): MIMIC-IV-Note v2.2 (2023) = 331,794 de-identified discharge summaries + 2.32M radiology reports — but **single-institution, inpatient + ED only, ICD diagnosis/procedure codes only; no outpatient notes, no native CPT/E&M.** It is also *credentialed*, not open (PhysioNet DUA + CITI training required). [PhysioNet MIMIC-IV-Note v2.2, 2023; PMC9810617, 2023]
- **MDACE** (ACL 2023, arXiv:2307.03859) — first public *code-evidence* dataset linking ICD codes to text spans, but tiny: 302 inpatient + **52 professional-fee charts** from MIMIC-III. Those 52 pro-fee charts are the closest thing to public outpatient coding data — negligible scale. [github.com/3mcloud/MDACE]
- **CPT is a hard legal wall.** CPT is AMA-copyrighted (~$70M/yr licensing revenue), and the AMA now imposes explicit AI-use license terms. **You cannot legally assemble an open CPT training set.** [AMA CPT licensing FAQs, 2024–2025]
- **n2c2 / i2b2** (Harvard DBMI) clinical-NLP shared tasks are de-id/NER/relation extraction — **not billing/coding** — and several datasets show "temporarily unavailable" (2024+).

**State-of-the-art accuracy (2022+) confirms coding is irreducibly HITL — and sharpens the WS3 finding:**
- **GPT-4 exact-match: 45.9% (ICD-9-CM), 33.9% (ICD-10-CM), 49.8% (CPT)** on real Mount Sinai EHR data — **all <50%.** [Soroush et al., *"Large Language Models Are Poor Medical Coders,"* **NEJM AI, 2024**] — this replaces the earlier "<50%" WS3 figure with a named, dated primary source.
- Specialized ICD models (PLM-ICD, SOTA on MIMIC) report only **F1 ≈ 0.54–0.72** — not production-autonomous. [SIGIR 2023 replicability study, arXiv:2304.10909]
- Tool/RAG-augmented pipelines hit ~100% but **only on simplified single-term inputs, not full notes** (arXiv:2407.12849, 2024) — not evidence of autonomous coding on real documentation.

## Q2 — Denials & RCM data

- **Taxonomies are fully PUBLIC and free:** CARC (Claim Adjustment Reason Codes) + RARC (Remittance Advice Remark Codes), maintained by X12/Washington Publishing, updated 3×/yr; plus the 835 (remittance) / 837 (claim) EDI structures. [x12.org; CAQH CORE 360 rule, 2022–2024]
- **Labeled denial OUTCOME data is NOT public.** No open (claim → denial reason → resolution) dataset exists. Vendors (Experian Health, FinThrive, IKS) train denial-prediction on **proprietary historical claims + payer-contract rules**; ~87% accuracy figures come from live deployments, not public benchmarks. **NOT FOUND = the finding.**
- **CMS DE-SynPUF** (synthetic Medicare 5% sample) is free and has claims+codes, but is **synthetic, ~15 yrs old (2008–2010, FLAG), has no notes and no denial/appeal labels** — useful only for schema familiarization.
- **Emerging public *signal* (not training data):** CMS-0057-F requires impacted payers to publicly post **aggregate** prior-auth metrics (approval/denial %, appeal outcomes, decision time) starting **March 31, 2026** — aggregate only, not claim-level. [CMS-0057-F fact sheet, 2024]

## Q3 — How do the incumbent AI vendors actually source their data? (the flywheel, in the wild)

**Every autonomous-coding/RCM vendor runs a customer-proprietary deployment flywheel — which is precisely the model P2 predicts, validated by the market:**
- **CodaMetrix** — "continuously learns in real time from the coding decisions made by your team and the coding teams of top-performing health systems." Explicit customer flywheel; claims ~98% accuracy. [codametrix.com, 2024–2026]
- **Fathom** — deep learning "trained on **750M+ patient encounters**" of de-identified customer case files, "continuously updated"; 98.3% accuracy claim; took CVS Health Ventures investment (2026). [BusinessWire / HIT Consultant, 2026]
- **Nym Health** — proprietary "Clinical Language Understanding" = ML + rules-based clinical ontologies, deliberately deterministic/auditable to survive FCA/audit exposure. [nym.health, 2024]
- **Ambient scribes (DeepScribe, Abridge)** — "trained on millions of real patient visits," proprietary and deployment-sourced.

**No vendor claims to be built on public data.** The differentiator is accumulated proprietary deployment data. This is direct market confirmation that services-first / data-flywheel is how AI value gets built in this domain.

## Q4 — Credentialing / provider-verification data: public vs. gated (partially REFUTES P2)

A large share of primary-source verification **is** automatable from free public sources — so the *data* moat here is thin; the moat is the workflow and the gated remainder.

| Source | Public? | What it gives / caveat |
|---|---|---|
| **NPPES / NPI Registry** (CMS) | **PUBLIC** — free REST API, no token, daily refresh, bulk files | NPI, name, taxonomy, **self-reported license # + state**, address. BUT enumeration ≠ verification and it's **stale** (est. 15–20% addresses stale; only ~8.2% of NPIs updated in past yr; ~28% name/addr/specialty match vs. MRFs). [CMS NPPES; Provyx/ConferencePanel 2026, directional] |
| **PECOS / Medicare enrollment** | **PUBLIC (subset)** — quarterly at data.cms.gov | Verify Medicare enrollment/PAR status; adjacent Order & Referring file, Revalidation List, Care Compare. |
| **OIG LEIE exclusions** | **PUBLIC & FREE** — full DB + monthly deltas | ~80K+ excluded parties; trivially automatable screen. [oig.hhs.gov, 2026] |
| **SAM.gov exclusions** | **PUBLIC & FREE** — search + API + bulk | Standard second exclusion screen. [GSA, 2026] |
| **State medical licenses** | **PARTIAL** — free status via DocInfo.org (over FSMB PDC); paid for scale | ~70 boards; FSMB PDC is the national aggregator but **PDC Query/FCVS are paid B2B**. Existence + disciplinary flags free; bulk PSV paid. [FSMB/DocInfo, 2024–2026] |
| **CAQH (DataSpring)** | **NOT PUBLIC — CONFIRMED** | Provider-controlled, payer-gated; data exists centrally but access is authorized per-plan. No public/API bulk. |
| **DEA registration** | **NOT PUBLICLY QUERYABLE — CONFIRMED** | Restricted registrant tool / phone / **paid NTIS feed** only. |

**Net:** you can automate NPI existence + self-reported license #, Medicare status, and both exclusion screens for ~$0. The **irreducibly gated/manual remainder** = CAQH attestation (provider-controlled), DEA verification (paid), and full PSV of **license/education/board-cert/malpractice/work-history** at scale (paid FSMB/registrar) — plus the entire assemble→attest→submit→track **workflow**, which is ops, not data. *So credentialing's moat is workflow + the gated remainder + our own approval-outcome data, not the public registries.*

## Q5 — Commercial rate / price-transparency data: public, but not usable off the shelf (REFUTES "no public rate data")

- **Transparency in Coverage (TiC)** — since **July 1, 2022**, payers must post in-network negotiated rates in machine-readable files (JSON/XML, monthly, by billing code × NPI/TIN). **So the commercial rates a solo PCP wants ARE publicly downloadable.** [CMS TiC; Foley/Sequoia 2022]
- **…but the raw data is barely usable:** files up to **~1 TB each**; **>90% "ghost rates"** (provider–code pairs that would never be billed); **NPI+TIN only** (name/location must be joined from NPPES); large completeness gaps (physician-specialty rates most complete, inpatient least). The Congressional Research Service literally titled its report *"Technical Challenges with Private Health Insurance Price Transparency Data."* [CRS R48570, 2025; JMCP ghost-rates PMC12631121, 2025; AJMC 2025; Peterson-KFF 2024]
- **Aggregators exist because the raw data is unusable:** **Turquoise Health** (219 payers, 1T+ records, $30M Series B 2022) and **Serif Health** (135 payers / 400+ networks / all 50 states / ~2.5M provider entities, JSON→columnar via API) sell exactly this cleanup. [Healthcare Dive 2024; company pages 2024–2025]
- **Denominator is free:** Medicare Physician Fee Schedule (RVU/payment files) is fully public — the clean base for "% of Medicare" benchmarking. **Hospital Price Transparency** (2021) adds hospital MRFs (90.7% posted by end-2023 but only ~34.5% *fully* compliant) — less relevant to a solo PCP than TiC. [CMS; PatientRightsAdvocate Feb 2024, advocacy—flag]
- **CPT license friction:** any product displaying CPT codes needs an AMA license (royalties; ~$1,050/yr internal EULA to ~$13k/yr CPT Link). [AMA, 2026/2027]

**Net:** you *can* build a solo-PCP commercial-rate benchmark from public data alone (PFS + TiC), but the pipeline (TB ingestion, ghost-rate stripping, NPI/TIN matching, CPT licensing) is **already commoditized — license Turquoise/Serif rather than build.** The **data moat for rate benchmarking is weak**; differentiation is PCP-specific interpretation + our proprietary negotiated-outcome data.

## Q6 — Practice-ops data & the benchmark-landscape crux

- **Front-office/ops data (scheduling, staffing, complaints, prior-auth workflow) — essentially NO public datasets.** Tacit, held in EHR/PM systems and staff heads. Only public reference points are survey aggregates (AMA: ~39 prior auths/physician/week; ~13 staff-hours/week on PA) and the forthcoming *aggregate* CMS-0057-F metrics — not workflow training data. **Hypothesis CONFIRMED.**
- **Benchmarking comp is paywalled:** MGMA DataDive (the de-facto FMV provider-comp benchmark, 190+ specialties) is membership/quote-only — **CONFIRMED**; no free equivalent at its granularity. BLS OEWS (physician wages, May 2025), HRSA (HPSA/workforce), and CMS Physician & Other Practitioners PUF (Medicare allowed amounts by NPI×HCPCS, 2022 data) are free but coarser.
- **The crux (why the moat argument is real):** public healthcare-AI benchmarks — MedQA, PubMedQA, MMLU-Medical, MedMCQA, OpenAI's HealthBench (2025) — all measure **medical reasoning/knowledge, not billing/coding/denials/ops.** There is no public leaderboard for administrative/RCM tasks. *Public data is abundant where the task is "know medicine" and absent where the task is "run this practice's back-office."*

---

## The moat map: where public data is abundant vs. absent

| Domain | Public data? | Moat implication |
|---|---|---|
| Medical-knowledge QA (USMLE-style) | **Abundant** | Not our game; commodity |
| Inpatient ICD coding (research) | **Moderate** (credentialed, single-hospital) | Not primary care |
| **Outpatient primary-care E/M + CPT coding** | **Absent** (CPT copyrighted) | **Moat — flywheel required** |
| Denial taxonomies (CARC/RARC/835/837) | **Abundant** | Commodity input |
| **Denial outcomes (claim→reason→resolution)** | **Absent** (proprietary) | **Moat — flywheel required** |
| Provider existence (NPI/PECOS/LEIE/SAM) | **Abundant** | Commodity input; automate for ~$0 |
| CAQH attestation / DEA verify / full PSV | **Gated/paid** | Partial moat (gated remainder) |
| Commercial negotiated rates (TiC) | **Public but unusable raw** | Weak data moat; buy pipeline (Turquoise/Serif) |
| **Front-office ops (scheduling/staffing/PA workflow)** | **Absent** (tacit) | **Moat — flywheel required** |
| **Our own approval/rate/timeline/denial OUTCOMES** | **Absent everywhere** | **The durable moat — HITL captures it** |

The defensible data for a "GP practice in a box" sits entirely in the **Absent** rows — plus the outcome layer nobody else has.

---

## Gaps / couldn't verify
- **WebFetch was intermittently blocked**, so CRS R48570, AJMC, and some vendor pages were read via search snippets, not full PDFs — re-confirm the ">90% ghost rate" and completeness figures against primary docs before external use.
- **Exact aggregator/comp pricing** (Turquoise, Serif, MGMA DataDive) — all quote/membership-gated. **NOT FOUND.**
- **Share of credentialing fully automatable from public sources alone (a %)** — no authoritative figure; it's a judgment call (existence + exclusions + Medicare status automatable; education/board-cert/malpractice/work-history PSV generally not). **NOT FOUND.**
- **Abridge / Maverick exact training-data composition** — only general "ambient/proprietary" descriptions found.
- No **CMS/AHIMA open coding training dataset** found (AHIMA materials are licensed/educational). **NOT FOUND.**
- Vendor accuracy figures (98%+) are self-reported, not independently benchmarked.

## Key sources
Soroush et al., "LLMs Are Poor Medical Coders," **NEJM AI 2024** (ai.nejm.org/doi/full/10.1056/AIdbp2300040); MIMIC-IV-Note v2.2, **PhysioNet 2023** (physionet.org/content/mimic-iv-note/2.2/); MDACE, **ACL 2023**, arXiv:2307.03859 (github.com/3mcloud/MDACE); MIMIC-IV-ICD benchmark arXiv:2304.13998 (2023); SIGIR 2023 replicability arXiv:2304.10909; RAG-coding arXiv:2407.12849 (2024); AMA CPT licensing FAQs (2024–2025); X12 CARC/RARC (x12.org, 2024); CMS DE-SynPUF (2008–2010 synthetic); CMS-0057-F fact sheet (2024); CodaMetrix (codametrix.com, 2024–2026); Fathom/CVS Ventures (BusinessWire/HIT Consultant, 2026); Nym Health (nym.health, 2024); NPPES API (npiregistry.cms.hhs.gov, 2026); PECOS public files (data.cms.gov/public-provider-enrollment, 2026); CAQH/DataSpring (2024–2026); FSMB PDC/FCVS + DocInfo (2024–2026); OIG LEIE (oig.hhs.gov/exclusions, 2026); SAM.gov exclusions (2026); DEA/NTIS (deadiversion.usdoj.gov, 2026); TiC rule (CMS, eff. July 1 2022; Foley/Sequoia 2022); CRS R48570 (2025); JMCP ghost-rates PMC12631121 (2025); AJMC (2025); Peterson-KFF (2024); Turquoise Health / Serif Health (Healthcare Dive 2024; company pages 2024–2025); CMS Physician Fee Schedule + Physician & Other Practitioners PUF (RY24/2022 data); HPT rule (CMS 2021; PatientRightsAdvocate Feb 2024, flagged advocacy); MGMA DataDive (2026, paywalled); BLS OEWS (May 2025); HRSA (2025–2026); public LLM med benchmarks — MedQA/PubMedQA/MMLU-med/MedMCQA/HealthBench (2019–2025).
