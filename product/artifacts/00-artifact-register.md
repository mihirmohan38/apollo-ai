# Apollo AI — Artifact Register (master index)
### The concrete final documents, submission endpoints, and "done" states across the entire product surface · Arizona-anchored · 2026-07-18

*Purpose: for every agent/workflow in the product (both journeys), the actual artifact that gets produced, exactly who it goes to, and what "done" looks like — with real specimen files pulled into `specimens/`. Endpoints are anchored to the locked AZ demo (Phoenix metro; payers: Medicare/Noridian, Mercy Care/AHCCCS, BCBSAZ, UHC, Aetna). Sourced by three cluster agents; every entry cites the cluster register, which cites primary sources. No fabrication: gated/proprietary artifacts are marked, not invented.*

**Cluster registers (depth):** [A — Setup/Financing](A-setup-register.md) · [B — Coverage/Credentialing](B-coverage-register.md) · [C — Ongoing ops](C-ongoing-register.md). **Specimens:** `specimens/setup/`, `specimens/coverage/`, `specimens/ongoing/`.

---

## The two endpoint distinctions that define the architecture

1. **Credentialing/enrollment ≠ claims.** They go to *different places*. Getting **in-network** routes to **payer portals / CAQH / PECOS / AHCCCS** (and, for Medicare, the MAC). Getting **paid** routes to a **clearinghouse**, which scrubs and forwards to the payer. The product must model these as two distinct endpoint families.
2. **Credentialing ≠ contracting.** Being verified/approved (credentialing) does **not** let you bill — only a **countersigned participation agreement + fee schedule** (contracting) does. The gap between them is a real, separately-tracked state.

**One-line answer to "what's the document submitted to insurance companies?"** There isn't one. In-network = an *attested CAQH profile* (payers pull it) + *payer-specific applications* + a *signed contract*; Medicare = CMS-855 forms via PECOS to Noridian; AZ Medicaid = AHCCCS enrollment via APEP. Paid = an **837P claim to a clearinghouse (Availity)** → payer → **835 remittance** back.

---

## Journey A · Phase 0 — Setup  →  [A-setup-register.md](A-setup-register.md)

| # | Workflow | Final artifact (form) | AZ endpoint — who/how | "Done" state | Specimen |
|---|---|---|---|---|---|
| 1 | Entity formation | Articles of Organization (**AZCC Form L010**, PLLC) + Operating Agreement; **EIN via IRS Form SS-4** | **Arizona Business Center** portal (replaced eCorp, Jan 2026); IRS online | Entity file # ($50/$85 exp.); **CP-575** EIN letter | `setup/azcc-l010-articles-of-organization.pdf`, `setup/irs-ss4.pdf` |
| 2 | NPI | **CMS-10114** (Type 1 individual + Type 2 org) | **CMS NPPES** | NPI confirmation ($0, ~10–20 d). *Type 2 needs EIN first* | `setup/cms-10114-npi-application.pdf` |
| 3 | DEA registration | **DEA Form 224** (online-only) | apps.deadiversion.usdoj.gov; **+ AZ CSPMP** acct (AZ Bd Pharmacy, A.R.S. §36-2606) | DEA certificate ($888/3yr) | `setup/dea-form-224.pdf` (CSPMP link-only) |
| 4 | State license | MD: **Universal Recognition App** ($500) / DO: **DO License App** ($450) | **AZ Medical Board** / **AZ Board of Osteopathic Examiners**; IMLC path faster | Active license # (IMLC ~4–6 wk vs 6–12 wk) | `setup/az-medical-board-md-universal-recognition-application.pdf`, `setup/az-osteopathic-board-do-license-application.pdf` (+instructions) |
| 5 | Malpractice | Carrier application → **Certificate of Insurance (COI)** | Carrier (MICA = AZ anchor) | Bound COI ($7.5k–15k/yr; **AZ has no damage caps** → stable ≠ cheap) | *description-only (proprietary)* |
| 6 | Financing | Business plan + ramp projections + **SBA Form 1919 / 159 / 413** | Partner lender (Panacea; Fifth Third/Provide) or SBA 7(a) | Commitment + funding. **Form 159 = where Apollo's referral fee is disclosed** (92) | `setup/sba-form-1919.pdf`, `setup/sba-form-159.pdf`, `setup/sba-form-413.pdf` |

## Journey A · Phase 1 — Coverage / Credentialing  →  [B-coverage-register.md](B-coverage-register.md)

| # | Workflow | Final artifact (form) | AZ endpoint — who/how | "Done" state | Specimen |
|---|---|---|---|---|---|
| 7 | CAQH | Attested **CAQH Provider Data Portal** profile + payer authorization | CAQH — payers **pull** (not submitted); re-attest every 120 d | "Complete + Attested" | `coverage/caqh-provider-data-portal-user-guide.pdf` (profile itself **GATED**) |
| 8 | Medicare | **CMS-855I** (now includes reassignment), **855B** (PLLC), **588** (EFT), **460** (PAR) | **Internet PECOS** → **Noridian, A/B MAC Jurisdiction F** (AZ) | Approval letter + **PTAN** + effective date (30-d retro, 42 CFR 424.521) | `coverage/cms-855i.pdf`, `cms-855b.pdf`, `cms-588.pdf`, `cms-460.pdf`, `cms-855r.pdf` (legacy) |
| 9 | AZ Medicaid | AHCCCS enrollment (individual + group) | **APEP portal** (apep.azahcccs.gov) | **AHCCCS Provider ID** (~60 d, no fee for individuals) — *prerequisite to Mercy Care* | `coverage/ahcccs-apep-*-tutorial.pdf` (×4 guides; app **GATED**) |
| 10 | Commercial | CAQH-fed credentialing + payer participation request | **AZ Blue** "Contract With Blue" · **UHC** Onboard Pro · **Aetna** Join the Network · **Mercy Care** (after AHCCCS) | Committee approval + in-network effective date; **SB 1291 caps 60+30 d from *complete* app** (eff 4/1/2026) | *apps GATED/proprietary* |
| 11 | Contracting / rate | Countersigned **Participation Agreement + CPT-coded fee-schedule exhibit** (usually % of Medicare PFS) | Payer network/contracting | Countersigned + loaded → *now billable in-network* | *GATED; CPT is AMA-licensed. Public anchor = Medicare PFS* |

## Journey A · Phase 2 + Journey B — Ongoing  →  [C-ongoing-register.md](C-ongoing-register.md)

| # | Workflow | Final artifact (form/transaction) | AZ endpoint — who/how | "Done" state | Specimen |
|---|---|---|---|---|---|
| 12 | Directory + auto-assignment | Accurate directory listing; open-panel status | Payer portals + CAQH feed; AHCCCS/MCO | Listed + assignment-eligible (**panel < 2,000** AHCCCS cutoff, 93) | *config, no form* |
| 13 | Eligibility | **X12 270** inquiry / **271** response | **Clearinghouse** (Availity) → payer | Coverage confirmed pre-visit | *(see 837P guide)* |
| 14 | Claim submission | **X12 837P** (paper equiv = **CMS-1500**) | **CLEARINGHOUSE** — **Availity** (routes BCBSAZ/Aetna/UHC/Mercy Care); Optum/Change, Waystar; **Medicare via Noridian CEDI** → payer | Accepted for adjudication | `ongoing/cms-1500.pdf`, `ongoing/837p-companion-guide.pdf` |
| 15 | Remittance | **X12 835** (ERA) + EOB | Payer → same clearinghouse → PM system | Payment posted + reconciled (net collection ≥95%, A/R <35) | `ongoing/835-companion-guide.pdf` |
| 16 | Denials / appeals | Appeal package: letter + records + CARC/RARC rationale | Payer appeals (Medicare **5 levels**; AHCCCS dispute→**State Fair Hearing**; commercial 2 internal→external) | Overturned or upheld | *templates proprietary* |
| 17 | Recredentialing | CAQH re-attestation + payer recred | CAQH; payers | In-network maintained (re-attest 120 d; recred ~3 yr, NCQA) | *(see CAQH guide)* |
| 18 | Compliance | **CLIA via CMS-116**; HIPAA policies; **OSHA 300/300A** | **CMS/AZ DHS** (CLIA); internal (HIPAA); OSHA (likely exempt ≤10 emp.) | CLIA number issued | `ongoing/cms-116-clia.pdf`, `ongoing/osha-300-300a-301-package.pdf` |
| 19 | VBC / ACO | ACO **Participant Agreement**; TIN on CMS participant list | **Existing ACO** (Aledade/Privia/Pearl) — *can't apply to MSSP direct: 5,000-beneficiary min* | Participant status (shared savings only) | *CMS generic template guide public only* |

---

## Full specimen manifest (25 files, all verified valid PDFs)

**`specimens/setup/` (10):** azcc-l010-articles-of-organization · irs-ss4 · cms-10114-npi-application · dea-form-224 · az-medical-board-md-universal-recognition-application · az-osteopathic-board-do-license-application (+ -instructions) · sba-form-1919 · sba-form-159 · sba-form-413
**`specimens/coverage/` (10):** cms-855i · cms-855b · cms-855r *(legacy)* · cms-588 · cms-460 · ahcccs-apep-individual-enrollment-tutorial · ahcccs-apep-group-practice-enrollment-tutorial · ahcccs-apep-group-biller-onepager · ahcccs-apep-fcbc-onepager · caqh-provider-data-portal-user-guide *(172 pp)*
**`specimens/ongoing/` (5):** cms-1500 · cms-116-clia · osha-300-300a-301-package · 837p-companion-guide *(Noridian)* · 835-companion-guide *(Noridian/CMS)*

---

## Dependency graph the orchestrator/state machine must encode

Sourcing exposed hard sequencing dependencies (not just parallel tasks):
```
Entity + EIN ──► Type-2 (org) NPI ──┐
State license ──────────────────────┼──► Payer enrollment (Medicare/Medicaid/commercial)
Type-1 (indiv) NPI ─────────────────┘
CAQH attested ──► commercial payers can pull ──► commercial credentialing
AHCCCS Provider ID ──► Mercy Care contract (can't contract the MCO before the state ID)
Credentialing approved ──► Contracting (signed) ──► can bill in-network ──► 837P claims
```

---

## Decisions this exercise surfaced (please verify)

1. **Factual note: CMS-855R is discontinued.** CMS merged the 855R into the **855I effective 09/01/2023**; reassignment now rides on the 855I. (Verified the product doc and WS5 do **not** reference 855R — no doc fix needed; it only appeared in an interim chat inventory. The `cms-855r.pdf` specimen is kept as a legacy/illustrative copy, and the state machine should treat reassignment as an 855I sub-flow, not a separate form.)
2. **Clearinghouse default = Availity** for the demo (free, real-time, routes all four AZ commercial/Medicaid payers); **Medicare billed separately via Noridian CEDI**. Confirm we standardize the demo on this.
3. **Commercial credentialing is per-payer, not one pipe:** CAQH-fed *plus* each payer's own portal (Onboard Pro / Contract With Blue / Join the Network / post-AHCCCS Mercy Care). Model each as its own endpoint with its own SLA lane.
4. **New AZ-specific items not in v2** worth adding: **CSPMP** (controlled-substance PMP) registration alongside DEA; the **Universal Recognition** fast-licensure path; **no malpractice damage caps** in AZ (stable ≠ cheap — adjust any cost claim).
5. **VBC gate confirmed:** the 5,000-beneficiary MSSP minimum means a solo practice *must* join an existing ACO — this is a hard constraint, not a preference (reinforces v2 §3).

## Gated / couldn't obtain (correctly — flagged, not fabricated)
Live CAQH profile & APEP application screens (login-gated); all four commercial credentialing applications; every payer participation agreement + CPT-coded fee schedule (CPT is AMA-licensed); malpractice COI/carrier app + loan business plan (practice-specific); a signed ACO Participant Agreement (only CMS's generic template guide is public); **AZ's ranked auto-assignment algorithm (does not exist — genuine public-record gap, unlike NC's published 8-step)**; AZ Medical Board standard (non-Universal-Recognition) application + CSPMP screen (HTTP 403 bot-block — requirement confirmed via text). See each cluster register's "Gaps" section.
