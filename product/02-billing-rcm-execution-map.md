# Apollo AI — Billing / Coding / RCM Execution-Responsibility Map (Journey B)
### GP Practice-in-a-Box · Prep doc · 2026-07-18

**STATUS: PREP — second priority; the in-network/credentialing flow is being operationalized first.** This map does not touch CAQH/PECOS/APEP/commercial credentialing or contracting — that flow is owned elsewhere. Scope here is strictly the **steady-state billing/coding/RCM chain** (Journey B, `00-concept-and-architecture.md` §3/§4): setup chain → eligibility → coding/charge capture → claim submission → remittance posting → denials/appeals, for the AZ demo payer set (Medicare/Noridian MAC JF, Mercy Care/AHCCCS, BCBS of Arizona, UnitedHealthcare, Aetna/CVS). Coding accuracy and FCA exposure are **not re-researched** here — treated as settled by `research/30-billing-rcm.md` (WS3) and WS9: HITL coding, deterministic/auditable rails.

**Method note:** every external claim below is cited with a URL and a year; vendor/blog pages are flagged non-authoritative (existence-proof only). Two items could not be pinned to a primary source despite multiple search passes — flagged in §6 (Gaps) and classified conservatively (routed to L3 with a physician-signed standing authorization on file, never left as an assumed autonomous act).

---

## So what (5 bullets)

- **The billing/RCM flow has a genuinely small physician-touch count — an estimated 5 touchpoints, and none of them are per-claim.** Two one-time signatures (the EDI Enrollment Agreement as the practice's "authorized/delegated official"; the CMS-588/commercial EFT Authorization tying payment to the provider's *own* bank account), one standing authorization (signature-on-file / claim certification, reaffirmed periodically — not re-signed per claim), one continuous input that is clinical rather than administrative (encounter documentation, the precondition coding rides on), and one case-by-case gate (physician sign-off only on appeals that turn on medical necessity/clinical judgment, never on routine administrative/coding-error appeals). See §3 for the full inventory.
- **The sanctioned-channel verdict is clean for all five AZ demo payers — no L2-gray exposure found.** Every payer's transactional system resolves to one of two access models that already gives Apollo its own seat: **Noridian's CEDI Third-Party Vendor model** (Medicare) or **Availity's Organization Access Agreement** (BCBSAZ, Aetna, UHC, and Mercy Care/AHCCCS-MCO transactions) — see §5. The one soft spot is Mercy Care's non-Availity claim-dispute channel (plain email/fax), which isn't "gray" (no personal-credential sharing at stake) but also has no documented formal org-access model — flagged conservatively in §6.
- **The load-bearing federal rule is 42 CFR 424.73(b)(4), and it cuts directly against the industry's own fee model.** Medicare may pay a billing agent directly *only if* the agent's compensation is **not related to the dollar amounts billed or collected** — i.e., a flat-fee arrangement. Apollo's (and the industry's) standard **percentage-of-collections fee is therefore structurally incompatible with Apollo ever being the Medicare payee**: funds must land in the provider's own account (CMS-588 requires the account bear the provider's legal business name with the provider having *sole control*), and Apollo's % fee is invoiced against the provider separately, after the fact — never carved out of the payment stream itself. This is a compliance rail worth stating explicitly in the product design, not just a footnote.
- **No license or certification is legally required to assign medical codes** — CPC (AAPC) and CCS (AHIMA) are industry-standard credentials employers prefer, not a legal gate — so Apollo's coding bench is a staffing/quality choice, not a licensing constraint. What *is* legally load-bearing is the **claim certification**, which rides on the provider's signature-on-file (CMS-1500 Box 31 / X12 837P CLM06 signature indicator) — a standing authorization the physician sets up once, not a per-claim act. This cleanly separates: physician (documentation + standing certification authority) / Apollo coders (code assignment, HITL-reviewed) / agents (suggestion + scrub).
- **The setup chain is the real onboarding gate before claim #1 can flow, and it is almost entirely a physician-signature exercise Apollo can pre-fill but not sign around.** Clearinghouse trading-partner agreement, Noridian CEDI's EDI Enrollment Agreement (explicitly **not** signable by a third party — Noridian's enrollment forms reject clearinghouse/billing-service signatures outright), the CMS-588 EFT Authorization, and per-payer ERA/835 enrollment all require the practice's own authorized official — the physician, at launch, since there is no one else. Apollo's leverage is compressing the *assembly* time (pre-fill everything), not the signature count. See §4 for the full checklist.

---

## 1. The classification ladder (as specified — reused from the in-network map)

- **L1 Agent-direct** — no third-party platform in the way: coding suggestion, claim assembly/scrubbing, ERA parsing, denial triage, appeal drafting.
- **L2 Agent-on-portal** — browser/computer-use on a third-party system. **L2-sanctioned** = formal third-party/organization access model (Apollo on its own seat). **L2-gray** = would require the provider's own personal login — flagged honestly, not used unless no sanctioned path exists.
- **L3 Apollo staff (human)** — coder/biller review lanes, payer phone calls, appeal escalations.
- **L4 Physician-personal (legally irreducible)** — signature-on-file authorizations, documentation attestations, anything only the rendering provider/authorized official may do.

---

## 2. Step-by-step execution map

### 2.0 Setup chain (one-time, before claim #1)

| Step | What happens | Executor | Classification | Sanctioned channel |
|---|---|---|---|---|
| Clearinghouse account + trading-partner agreement | Pick/configure Availity, Optum, or Waystar connection; sign the trading-partner agreement | Apollo assembles; practice's authorized official signs | **L3** (assembly) + **L4** (signature — the practice's sole authorized official, the physician at launch) | Direct clearinghouse vendor relationship |
| Noridian CEDI EDI Enrollment Agreement (Medicare) | Designates the billing agency/clearinghouse as the Part B EDI submitter | Apollo pre-fills; **only** the "authorized and/or delegated official" may sign — Noridian's enrollment form explicitly rejects a clearinghouse/billing-service signature | **L3** (assembly) + **L4** (signature) | Noridian CEDI "Third-Party Vendor" model (EDISS Vendor List) — Apollo gets its own submitter connection once the physician's signed form is on file |
| Per-payer EDI/837 enrollment (BCBSAZ, UHC, Aetna, Mercy Care) | Enroll the practice's NPI/TIN for electronic claim submission with each payer, often via Availity | Apollo assembles/submits | **L1/L3** | Availity org registration (below) or payer-direct EDI portal |
| CMS-588 EFT Authorization Agreement | Ties Medicare payment to a specific bank account; account must bear the provider's legal business name; provider must have **sole control** | Apollo assembles supporting docs (voided check, W-9); physician/authorized official signs | **L3** (assembly) + **L4** (signature) | CMS Form CMS-588, filed with the MAC |
| Per-payer ERA/835 enrollment | Enroll for electronic remittance delivery; "the representative that signs... indicates they are authorized to request claim transactions on behalf of the Provider" | Apollo assembles; authorized official signs | **L3** (assembly) + **L4** (signature) | Payer/clearinghouse ERA enrollment portal |
| Commercial EFT enrollment (BCBSAZ, UHC, Aetna) | Same logic as CMS-588 — payment lands in the provider's own account | Apollo assembles; physician/authorized official signs | **L3** (assembly) + **L4** (signature) | Payer EFT enrollment portal (often via Availity or a bank-verification vendor, e.g., EnrollHub/CAQH) |
| Availity billing-service organization registration | Apollo registers **its own** "Billing Service Organization" account in Availity, separate from the provider's org | Apollo, self-service | **L1/L3** — no physician touch | Availity Multi-Payer Portal registration |
| Availity org-to-org linking | The provider's Availity org administrator adds Apollo's billing-service user IDs to the provider's organization (or vice versa), per the Organization Access Agreement | Apollo requests; provider org admin (physician, at launch) grants | **L4** (lightweight — the initial grant only, not recurring) | Availity Organization Access Agreement (OAA) |
| Test claims / go-live validation | Send test 837P transactions through the new clearinghouse connection, confirm acceptance | Apollo | **L1** | — |

### 2.1 Eligibility verification

| Step | What happens | Executor | Classification | Sanctioned channel |
|---|---|---|---|---|
| Real-time 270 inquiry / 271 response | HIPAA-mandated eligibility check, per visit | Agent, via clearinghouse EDI/API | **L1** | Clearinghouse EDI (no browser needed when API access exists) |
| Manual portal lookup (edge cases — API gap, plan-specific quirk) | Same check via a payer/Availity portal UI | Apollo staff or agent computer-use | **L1/L2-sanctioned** | Availity Essentials (Apollo's own linked seat) |

No physician touch. Cost anchor: manual eligibility check **$4.05/transaction** vs. **~$2.00 electronic** (2023 CAQH Index, published 2024) — the automation case, already cited in `product/artifacts/C-ongoing-register.md` §2.

### 2.2 Coding + charge capture

| Step | What happens | Executor | Classification | Notes |
|---|---|---|---|---|
| Clinical documentation | History, exam, medical decision-making | **Physician** | **L4** — irreducible; not a "billing" step but the input every downstream step depends on | Owned entirely by the rendering provider |
| Code suggestion (CPT/ICD-10/HCPCS, E/M level) | Agent proposes codes from documentation, confidence-scored | Agent | **L1** | Auto-accept above threshold per WS3/WS9 |
| Code assignment / review | Low-confidence codes reviewed and finalized | Apollo coders (certification preferred, not legally required — see §So-what) | **L3**, HITL | No license/cert is a legal gate; CPC/CCS are industry-standard, employer-preferred credentials only (2024–2025 sourcing, see §7) |
| Charge capture / claim assembly | Agent builds the 837P from finalized codes + encounter data | Agent | **L1** | — |
| Claim scrubbing | Structural/NCCI/modifier edits pre-submission | Agent + clearinghouse edits | **L1** | — |
| Signature-on-file / certification indicator | Claim asserts the provider's signature/certification is on file (CMS-1500 Box 31 equivalent; X12 837P CLM06 = "Y") | Agent applies the indicator **per claim**, riding on a **standing** physician authorization set up once (and periodically reaffirmed) | **L1** (mechanical, per claim) resting on **L4** (the standing authorization itself) | Physician does *not* re-sign per claim — this is the key finding that keeps the touch count low |

### 2.3 Claim submission

| Step | What happens | Executor | Classification |
|---|---|---|---|
| Transmit 837P to clearinghouse | Agent sends the scrubbed claim | Agent | **L1** |
| Clearinghouse → payer routing | Automatic once the setup chain (§2.0) is complete | Clearinghouse infrastructure | **L1** |
| Rejection/status tracking | Agent monitors front-end rejects, front-end resubmission | Agent, escalate to Apollo staff on repeated/ambiguous rejects | **L1** with **L3** escalation |

### 2.4 Remittance / payment posting

| Step | What happens | Executor | Classification |
|---|---|---|---|
| 835 received, auto-posted | Agent reconciles paid amount, contractual adjustment, patient responsibility against the original charge | Agent | **L1** |
| CARC/RARC capture on adjusted/denied lines | Agent tags for the denial workflow | Agent | **L1** |
| Exception/mismatch reconciliation | Apollo billers resolve postings that don't auto-match | Apollo staff | **L3** |
| EFT deposit | Money lands in the **provider's own bank account** (CMS-588 / commercial EFT enrollment, set up once in §2.0) | Automatic, bank-to-bank | **L1** infrastructure resting on the **L4** setup signature — **Apollo is never the payee**, structurally, per 42 CFR 424.73(b)(4) if Apollo's fee is percentage-based |
| Apollo's own fee | Invoiced/collected separately against the provider, after funds land — never carved out of the Medicare/payer payment stream itself | Apollo (business operation) | Not a claims-flow step; a downstream contractual matter |

### 2.5 Denials / appeals

| Step | What happens | Executor | Classification | Channel |
|---|---|---|---|---|
| Triage / root-cause | Agent classifies by CARC/RARC | Agent | **L1** | — |
| Appeal drafting | Agent drafts letter/rationale from CARC/RARC + documentation | Agent | **L1** | — |
| Medicare Level 1 (Redetermination, Noridian, 120-day window) | Filed by Apollo staff as the provider's own billing-office agent | Apollo staff | **L3** | Noridian CEDI/portal, under the provider's own PTAN — providers/suppliers are themselves direct "parties" to the initial determination with their own appeal rights (not merely via an appointed representative), so routine/administrative appeals filed by the provider's billing staff do not require a CMS-1696 Appointment of Representative — that form matters when a *beneficiary* appoints someone, or at escalated levels. **Recommend a written delegation-of-authority/BAA clause on file as defensive practice** regardless (see §6). |
| Medicare Level 2 (Reconsideration, QIC, 180-day window) | Same logic — Apollo staff, provider remains the party | Apollo staff | **L3** | QIC portal/mail |
| Medicare Level 3+ (ALJ, $200 threshold 2026; Appeals Council; federal court) | Escalates beyond routine administrative correction — more likely to require formal representation/counsel | Apollo staff drafts; **physician/practice principal reviews and signs off**; counsel for ALJ+ | **L3 → L4** at escalation | CMS/OMHA |
| Mercy Care / AHCCCS claim dispute | Filed in writing (email/fax; ack. 5 business days, decision 30–45 days) | Apollo staff, as the provider's billing office | **L3** | Mercy Care provider claims channel — **NOT VERIFIED against a primary AHCCCS source that a contracted biller may file a *provider's own* claim dispute without a specific written authorization on file**; AHCCCS's "authorized representative" language found in public sourcing is a *member/beneficiary* grievance construct, not clearly a provider-billing-agent one — classified conservatively (§6) |
| Commercial reconsideration/appeal (Aetna, UHC, BCBSAZ) | Filed via the payer's provider portal, ~180 days to file | Apollo staff | **L3** | **Availity** (Aetna's reconsiderations are filed through Availity; UHC requires digital submission) — same **L2-sanctioned** org-access model as eligibility/claims, so Apollo files under its own linked seat, not the provider's personal login |
| Clinical-necessity appeals (any payer) | Appeal argument turns on medical judgment, not administrative/coding correction | Apollo drafts; **physician attests/signs** | **L1/L3 → L4 gate** | — |

---

## 3. Physician-touch inventory (the count referenced in §So-what)

1. **EDI Enrollment Agreement signature** (Noridian CEDI; per-payer equivalents) — one-time, as the practice's "authorized/delegated official." Cannot be signed by a third party (Noridian explicitly rejects clearinghouse/billing-service signatures on this form).
2. **CMS-588 / commercial EFT Authorization signature** — one-time (re-signed only on bank/contractor change) — ties payment to an account in the provider's legal business name, provider has sole control.
3. **Signature-on-file / claim certification standing authorization** — set up once, periodically reaffirmed; *not* re-signed per claim (the agent applies the indicator mechanically per claim, per §2.2).
4. **Clinical documentation of each encounter** — continuous, but this is the physician's clinical work product, not a "billing" approval — it's the irreducible input the rest of the chain depends on.
5. **Case-by-case sign-off on clinical-necessity appeals only** — not routine administrative/coding-error appeals, which Apollo staff handle end-to-end (§2.5).

**Net: 2 one-time signatures + 1 standing authorization + 1 continuous clinical input + 1 case-by-case gate.** No per-claim physician action anywhere in the flow once setup is complete — the compression story for Journey B is that the *signature count* is fixed and small, while *volume* (claims, denials, remittances) scales entirely through agents + Apollo staff.

---

## 4. One-time onboarding checklist (before claim #1 can flow)

1. Confirm Type-2 NPI + TIN are active and linked (credentialing-flow dependency — cross-reference only, not re-derived here).
2. Select and register a clearinghouse connection (Availity and/or Optum/Waystar as backup) — sign the trading-partner agreement.
3. File the Noridian CEDI EDI Enrollment Agreement for Medicare Part B — physician/authorized-official signature required.
4. File per-payer EDI/837 enrollment for BCBSAZ, UHC, Aetna, Mercy Care (often bundled into Availity registration).
5. File CMS-588 EFT Authorization (Medicare) + equivalent commercial EFT enrollments — bank account must be in the practice's legal name, provider has sole control.
6. File per-payer ERA/835 enrollment for all five payers.
7. Register Apollo's own Availity "Billing Service Organization" account; have the provider's Availity org admin link Apollo's user IDs under the Organization Access Agreement.
8. Send test 837P claims through the new clearinghouse connection; confirm acceptance before the first live claim.
9. Confirm signature-on-file / claim-certification standing authorization is documented in the PM system (drives the per-claim CLM06 "Y" indicator).
10. (Defensive, not strictly required per primary sourcing found) Put a written delegation-of-authority / billing-agent letter on file with Mercy Care and in the Noridian/commercial appeal files, naming Apollo staff as authorized to file routine claim disputes/redeterminations on the practice's behalf.

---

## 5. Computer-use implications — own-seat vs. gray, per system

| System | Model | Verdict |
|---|---|---|
| **Noridian CEDI (Medicare Part B)** | Third-Party Vendor / EDI Enrollment Agreement — Apollo gets its own submitter connection once the physician-signed enrollment form is on file | **L2-sanctioned** |
| **Availity (BCBSAZ, Aetna, UHC, Mercy Care/AHCCCS-MCO transactions)** | Apollo registers its own Billing Service Organization; provider's org admin links Apollo's user IDs per the Organization Access Agreement | **L2-sanctioned** — Apollo operates on its own seat, never the provider's personal login |
| **ERA/EFT data + money split** | 835 data can flow to the clearinghouse/biller's system; EFT money is structurally gated to the provider's own bank account (CMS-588 / commercial equivalents) | **L2-sanctioned for data; L4-gated for money** — Apollo is never the payee |
| **Mercy Care direct claim-dispute channel (email/fax, outside Availity)** | No formal third-party org-access model documented; it's plain business correspondence under the provider's identifiers, not a personal-credential workaround | **Not gray, but not a formal org-access model either** — flagged; recommend the defensive authorization letter (§4 item 10) |
| **Net verdict for the AZ demo's 5-payer set** | — | **No L2-gray exposure identified.** Every payer's transactional system resolves to Noridian CEDI or Availity, both of which give Apollo its own seat. |

---

## 6. Gaps (NOT VERIFIED — classified conservatively)

- **Whether AHCCCS/Mercy Care requires a specific written authorization for a contracted billing agent to file a *provider's own* claim dispute** (as opposed to a member/beneficiary appointing a representative for a grievance) was not found in a primary AHCCCS/Mercy Care source despite multiple search passes. The public "authorized representative" language found is member-grievance-flavored. Classified conservatively: route through Apollo staff (L3) with a defensive delegation letter on file, not treated as a fully autonomous L1/L2 act.
- **Whether Medicare MACs require anything beyond ordinary business-agent status (i.e., a specific letter or form) for a contracted biller to file Level 1–2 appeals** was corroborated by secondary sources (including a direct claim that "you don't need to submit an Appointment of Representative form" when a billing service files on the provider's behalf) but not confirmed against a primary CMS manual passage fetched directly (CMS PDF fetches returned HTTP 403 in this research pass). Recommend the same defensive delegation letter.
- **Exact commercial EFT enrollment mechanics per individual AZ payer** (BCBSAZ/UHC/Aetna) were not separately verified beyond the general CMS-588 model and the CAQH EnrollHub-style pattern referenced in vendor sourcing; assume CMS-588's provider-controlled-account logic generalizes but confirm per-payer before build.
- **Whether a percentage-of-collections Apollo fee creates any friction with commercial payers' own anti-assignment/billing-agent clauses** (parallel to 42 CFR 424.73 but payer-specific) was not checked payer-by-payer — flagged as a build-time compliance check, not assumed resolved by the Medicare analysis.
- The Availity Organization Access Agreement PDF itself rendered as binary/non-extractable in this pass; the summary above is corroborated by Availity's public billing-service-registration guidance and BCBSIL's "Manage My Organization" documentation, but the OAA's exact contractual language was not directly quoted — treat as directionally confirmed, not verbatim-sourced.

---

## 7. Sources

1. 42 CFR § 424.73 — Prohibition of assignment of claims by providers (billing-agent exception, subsection (b)(4)): https://www.law.cornell.edu/cfr/text/42/424.73 (current, accessed 2026)
2. eCFR — 42 CFR Part 424 Subpart F, Limitations on Assignment and Reassignment of Claims: https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-F (current)
3. CMS — Medicare Claims Processing Manual, Chapter 24, General EDI and EDI Support Requirements (billing agent/clearinghouse EDI Enrollment Agreement language): https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c24.pdf (CMS, current)
4. Noridian — EDI Enrollment, JF Part B (Third-Party Vendor model; CEDI enrollment forms reject third-party signatures): https://med.noridianmedicare.com/web/jfb/enrollment/total-enrollment/edi-enrollment (current, 2025–2026)
5. Noridian — EDI Enrollment, JE Part B: https://med.noridianmedicare.com/web/jeb/enrollment/total-enrollment/edi-enrollment (current)
6. CMS — Form CMS-588, Electronic Funds Transfer (EFT) Authorization Agreement: https://www.cms.gov/medicare/cms-forms/cms-forms/downloads/cms588.pdf (current)
7. Noridian — CMS-588 EFT Form Instructions, JE Part A: https://med.noridianmedicare.com/web/jea/enrollment/cms-588-instructions (current)
8. Availity — Register your billing service organization (PDF guide): https://www.availity.com/documents/learning/Availity_Portal_Billing_Service_Registration.pdf (accessed 2026)
9. Availity Essentials — Organization Access Agreement (V2024.0718): https://essentials.availity.com/availity/documents/Availity_OAA.pdf (2024)
10. Availity — Multi-Payer Provider Portal Registration: https://www.availity.com/multi-payer-portal-registration/ (accessed 2026)
11. BCBSIL — Manage My Organization in Availity Essentials: https://www.bcbsil.com/provider/education/education-reference/provider-tools/manage-my-organization (accessed 2026)
12. Availity — Multi-Payer Electronic Remittance Advice (ERA/835) Enrollment guide: https://essentials.availity.com/availity/documents/multipayer_era_835_enrollment.pdf (accessed 2026)
13. CMS — Form 1500 (CMS-1500), Box 31 signature/certification (current version, OMB 0938-1197): https://www.cms.gov/medicare/cms-forms/cms-forms/downloads/cms1500.pdf (current) — also specimened in `product/artifacts/specimens/ongoing/cms-1500.pdf`
14. Therabill (vendor, non-authoritative) — Box 31 signature-of-physician explainer, incl. X12 837P CLM06 mapping: https://knowledge.therabill.com/hc/en-us/articles/217242843-Box-31-Signature-of-Physician-or-Supplier-Including-Degrees-or-Credentials (accessed 2026)
15. Medical Technology Schools (vendor, non-authoritative) — CPC/CCS/CMC certification guide (not legally required): https://www.medicaltechnologyschools.com/medical-coder/medical-coding-certification-guide (accessed 2026)
16. CCO Medical Coding (vendor, non-authoritative) — Medical coding credentials overview: https://www.cco.us/medical-coding-credentials/ (accessed 2026)
17. CMS — First Level of Appeal: Redetermination by a Medicare Contractor: https://www.cms.gov/medicare/appeals-grievances/fee-for-service/first-level-appeal-redetermination-medicare-contractor (current)
18. CMS — Form CMS-1696, Appointment of Representative: https://www.cms.gov/medicare/cms-forms/cms-forms/downloads/cms1696.pdf (current)
19. Medicare.gov — Appeals in Original Medicare (5 levels, 2026 ALJ threshold $200): https://www.medicare.gov/providers-services/claims-appeals-complaints/appeals/original-medicare (2026)
20. Mercy Care — Claims page (provider claim disputes, ack. 5 business days, decision 30–45 days): https://www.mercycareaz.org/providers/claims.html (accessed 2026)
21. Mercy Care — Claim Dispute Reminder, September 2023: https://www.mercycareaz.org/content/dam/mercycare/pdf/Claim%20Dispute%20Reminder%20-%20September%202023%20UA.pdf (2023)
22. AHCCCS — Provider Claim Disputes (FFS): https://www.azahcccs.gov/PlansProviders/RatesAndBilling/FFS/providerclaimdisputes.html (accessed 2026)
23. Aetna — Disputes and Appeals overview (reconsideration via Availity, 180-day window): https://www.aetna.com/health-care-professionals/disputes-appeals/disputes-appeals-overview.html (accessed 2026)
24. Aetna — Dispute Process explainer: https://www.aetna.com/insights/dispute-process.html (accessed 2026)
25. UHCprovider.com — Pre- and post-service appeals and reconsiderations (digital submission required): https://www.uhcprovider.com/en/claims-payments-billing/appeals.html (accessed 2026)
26. HHS OIG — Federal Register, Dec 18 1998, Vol. 63 No. 243 — Compliance Program Guidance for Third-Party Medical Billing Companies (historical OIG concern re: percentage-based billing/upcoding risk — **1998, flagged as old**, foundational document only): https://oig.hhs.gov/documents/compliance-guidance/805/thirdparty.pdf (1998)
27. Liles Parker PLLC — Changes in Federal & State Law and Billing Contracts (percentage-billing legality, state variation, OIG concern): https://www.lilesparker.com/2022/07/29/changes-in-federal-state-law-and-billing-contracts/ (2022)
28. Atlas Systems (vendor, non-authoritative) — What Is EDI Enrollment (onboarding steps/timeline): https://www.atlassystems.com/blog/edi-enrollment (accessed 2026)
29. MediPro (vendor, non-authoritative) — Medical EDI Enrollment Guide for Practices: https://www.medipro.com/medical-edi-enrollment-guide-for-practices/ (accessed 2026)
30. 2023 CAQH Index Report (published 2024) — manual vs. electronic eligibility-check cost anchors, reused per `product/artifacts/C-ongoing-register.md` §2: https://caqh.org/hubfs/43908627/drupal/2024-01/2023_CAQH_Index_Report.pdf (2024)
31. Internal — `product/00-concept-and-architecture.md` (Journey B §3, agent roster/HITL queue §4, AZ demo lock §7)
32. Internal — `product/artifacts/C-ongoing-register.md` (270/271, 837P, 835, denials artifact chain — endpoints already sourced)
33. Internal — `research/30-billing-rcm.md` (WS3 — KPIs, coding-accuracy limits, FCA exposure — not re-derived)

---

*Prep complete. Ready for the team to operationalize once the in-network flow lands — the two flows share the setup-chain dependency (NPI/TIN linkage, Availity org existence) but are otherwise independently executable.*
