# Apollo AI — In-Network Execution-Responsibility Map
### Who/what executes every step of getting a new practice in-network, through which channel · Arizona demo (Phoenix SE Valley) · compiled 2026-07-18

*Scope: the single locked flow — CAQH → Medicare/PECOS → AZ Medicaid/APEP → commercial payers (BCBSAZ, UHC, Aetna, Mercy Care) → signed contracts. Companion to [artifacts/B-coverage-register.md](artifacts/B-coverage-register.md) (forms/endpoints/done-states) and [00-concept-and-architecture.md](00-concept-and-architecture.md) §3–4 (agent roster, HITL queue). Billing/claims/coding are explicitly out of scope per founder direction. Every delegation mechanic below is verified against the cited source; where a mechanic could not be verified, it says NOT VERIFIED and is classified conservatively (assumed physician-personal or human-only).*

**The ladder used throughout:**
- **L1 Agent-direct** — no third-party platform in the way (data assembly, free-API checks, doc generation, benchmarking).
- **L2-sanctioned** — browser/portal work on a third-party system through a **formal delegation channel**: Apollo operates on its **own** recognized seat (registered surrogate, own portal account, designated consultant).
- **L2-gray** — portal work with **no formal channel**; would require acting under the physician's own login (ToS/compliance risk — named, not recommended silently).
- **L3 Apollo staff (human)** — phone/fax/judgment work: payer reps, committee chasing, escalations.
- **L4 Physician-personal** — legally irreducible: identity proofing, attestations, certifications, signatures. These are the product's "physician touch" moments.

---

## The "So what" (5 bullets)

1. **Getting in-network = ~16 physician touches, ~90 minutes of physician time, total.** Everything else — data assembly, portal entry, submission, status-chasing, committee follow-up, contract shepherding — has a verified channel through which Apollo (agents + staff) executes. The 16 touches cluster into ~7 sittings: one identity-setup session, one authorization-packet e-sign, one PECOS e-sign session (4 signatures), two APEP attestation clicks, one CAQH attest (+2-min re-attest every 120 days), and one contract-signing lane (4–5 e-signs as contracts arrive).
2. **The sanctioned-delegation verdict: CMS is the gold standard, Medicaid AZ is nearly as good, commercial is split.** **L2-SANCTIONED:** PECOS (CMS I&A "3rd Party Organization" surrogacy — credentialing companies are named in the CMS definition itself), APEP (own-account Domain Administrator model; third-party staff explicitly contemplated), CAQH *data entry* (Practice Manager Module + group portal), BCBSAZ (a formal "Consultant or Billing Company Policy and Attestation Form" gates third-party interaction), Availity (Business-Associate organization registration). **GRAY EDGES:** CAQH *attestation* (no verified delegate-attest role — vendors who click Attest do it inside the provider's account), UHC Onboard Pro (staff seats sanctioned; no published external-agency designation), Aetna (open intake form, no third-party language), Mercy Care (L3 correspondence; no third-party designation found).
3. **The signature layer is legally non-delegable and that's a feature, not a bug.** The CMS-855I says it in plain text: the individual practitioner is "the only person who can sign this application… may not be delegated to any other person." CAQH attestation is a first-person legal certification; APEP ends in a Provider Participation Agreement checkbox; every payer contract needs the provider/authorized-signatory. This is exactly the physician-approval queue the product already designed — now with a verified legal floor under it.
4. **Onboarding = collecting delegated seats, and it's a finite, nameable checklist** (§5): one I&A surrogacy approval, one CAQH credential/PM-module setup, one APEP domain-access grant (Apollo staff can even self-establish it with provider identifiers), one AZ Blue attestation form, one LOA packet, one Availity BA-org linkage. After that session, Apollo holds a legitimate seat in every system that matters.
5. **Computer-use honesty: automation is safe on Apollo's own seats in PECOS/APEP/CAQH-PM, contractually banned on Availity, and gray inside provider-owned accounts.** Availity's Organization Access Agreement explicitly prohibits bots/scraping/web-emulation and credential sharing (with NIST IAL2 identity-proofing per user) — so Availity work is human-driven or API/EDI, never browser-agent. Mercy Care contracting and payer-rep escalation have no portal channel at all: L3 humans, by design.

---

## 1 · The map

### Workflow 1 — CAQH profile & attestation

| # | Step | Ladder | Executing actor | Delegation channel + setup artifact | Evidence / source |
|---|---|---|---|---|---|
| 1.1 | Collect provider data (PII, education, work history, malpractice, DEA, licensure) | L1 | Agent (intake wizard) | none needed | product §5; CAQH guide §4 field list (2023) |
| 1.2 | Create CAQH account (identity-bound: SSN, NPI, DEA, license #) | **L4** (one-time identity event) | Physician (Apollo pre-fills) | Account belongs to the provider; registration keys off personal identifiers | CAQH Provider User Guide v43 §2.3–2.5 (08/2023) |
| 1.3 | Enter/maintain profile data across all sections | L2-sanctioned | Agent-via-delegated-seat (Apollo's own Practice Manager Module account) | **CAQH Practice Manager Module** — self-registered admin account enters common data for multiple providers and "exports" it to provider profiles (9 exportable sections); Groups portal for delegated rosters | CAQH guide ch.7 (08/2023); PM Module User Guide v1.1; caqh.org register-for-groups (2024–26) |
| 1.4 | Import exported data into the provider profile | L2-sanctioned → provider-side click | Agent prepares; provider or Apollo-assisted session accepts import | Import button lives in the provider's profile | CAQH guide §7.1 (2023) |
| 1.5 | Upload supporting docs (COI, DEA cert, W-9 etc.) + AAR form | L2-sanctioned (prep) / provider account (upload) | Agent assembles; upload sits in provider portal | Docs staged by Apollo; AAR (Authorization, Attestation & Release) is provider-executed | CAQH guide §6 (2023) |
| 1.6 | Authorize payers (global or per-org release) | L2 (in provider profile) — treat as part of attest sitting | Physician (1 click, Apollo-guided) | Authorization section of provider profile | CAQH guide §4.13 (2023) |
| 1.7 | **Attest** (and re-attest every 120 days) | **L4** | **Physician only** (conservative) | First-person certification: "all information provided by you in the profile is true, correct and complete to the best of your knowledge." No delegate-attest role verified anywhere in CAQH docs. Vendors who re-attest for clients (e.g., nCred advertises this) do it inside the provider's account = **L2-gray, not recommended** | CAQH guide §8.1–8.3 (2023); nCred site (2024–26, non-authoritative) |
| 1.8 | Monitor profile status / expirations, fix errors | L2-sanctioned + L1 | Agent (PM seat) + Apollo staff QA | PM module visibility; reminder-email capture | CAQH guide §5, §8.3 (2023) |

### Workflow 2 — Medicare enrollment (PECOS → Noridian JF)

| # | Step | Ladder | Executing actor | Delegation channel + setup artifact | Evidence / source |
|---|---|---|---|---|---|
| 2.1 | Pre-checks: NPPES/LEIE/SAM, license status | L1 | Agent (free APIs) | none | WS9 Q4; B-register |
| 2.2 | Physician creates I&A account (SSN/DOB, security questions, MFA) | **L4** (one-time identity event) | Physician (Apollo-guided, ~15 min) | CMS I&A registration; this is the identity-proofing gate for everything CMS | CMS I&A Quick Reference Guide, 01/20/2026, pp.6–12 |
| 2.3 | Establish Apollo as surrogate | L2-sanctioned (setup) + **L4** (approval click) | Apollo initiates; **physician approves connection in I&A** (no email prompt is sent — provider must be told to log in) | **CMS I&A "3rd Party Organization" surrogacy**: I&A explicitly defines a 3rd Party Org as "a billing agency, credentialing consultant, or other staffing company" that works on providers' behalf; surrogate can "access, view, and modify information within CMS computer systems" (NPPES, PECOS, PEPPER, CBR) | I&A QRG 01/20/2026 pp.4–5 (role table), pp.41–58 (connection flow), p.110 Example #5 ("Individual Provider Hires 3rd Party Organization") |
| 2.4 | Build + data-enter 855I (incl. reassignment) and 855B (PLLC), 588, 460 in PECOS | L2-sanctioned | Agent-via-delegated-seat / Apollo staff on Apollo's surrogate seat | Surrogate seat (2.3). Surrogates explicitly may NOT "represent the practice, manage staff, sign enrollment applications, or initiate or accept connections" | I&A QRG 01/20/2026 p.5 ("What You Can Do" table); Noridian JF PECOS page (2024–26) |
| 2.5 | **E-sign certification statements: 855I, 855B, 588, 460** | **L4 ×4** | **Physician only.** 855I: "As an individual practitioner, you are the only person who can sign this application. The authority to sign… may not be delegated to any other person." 855B: Authorized Official of the PLLC = the physician-owner. 588: same AO (or delegated official for changes). 460: the practitioner | PECOS e-signature; one sitting | CMS-855I (Rev 05/23) §13 certification; FCSO "Who should sign the certification statement" (MAC guidance); FCSO CMS-588 page (2023–24) |
| 2.6 | Submit + upload supporting docs | L2-sanctioned | Apollo surrogate seat | "A PECOS application is not considered 'received' until all signatures are accurately submitted" — submission rides after the L4 signatures | Noridian JF PECOS page (2024–26) |
| 2.7 | Status-chase with Noridian JF (development requests, PTAN issuance) | L2-sanctioned (PECOS status) + **L3** (phone) | Agent + Apollo staff | Surrogate seat for status; Noridian provider-enrollment line for escalation | Noridian JF enrollment pages (2024–26) |

### Workflow 3 — AZ Medicaid (APEP → AHCCCS)

| # | Step | Ladder | Executing actor | Delegation channel + setup artifact | Evidence / source |
|---|---|---|---|---|---|
| 3.1 | Assemble package (NPI, W-9 signed ≤12 mo, licenses, disclosures matching NPPES) | L1 | Agent | none | AHCCCS APEP tutorials (2023–24) |
| 3.2 | Establish APEP access | L2-sanctioned | Apollo staff register their **own** APEP accounts (own User ID + User Acceptance Agreement — no provider-login sharing) | **APEP Domain Administrator model**: the person who submits the application becomes Domain Admin for that provider; admins add users (profiles: Domain Administrator / Provider Enrollment Access / View Provider Enrollment). Third-party access explicit — AHCCCS's own example shows one company staffer holding domains for 5 providers; staff can self-request Domain Admin for an individual provider (validated with provider name/DOB/SSN/AHCCCS ID) | AHCCCS "Domain Access in APEP" PEP-901 rev 05/12/2026 |
| 3.3 | Complete Individual/rendering + Group/billing applications (linked via AHCCCS ID or NPI) | L2-sanctioned | Agent-via-delegated-seat / Apollo staff (own APEP seats) | Domain access (3.2); Application ID issued after Basic Information; 30 calendar days to finish a started app | APEP Individual + Group Practice tutorials (2023–24); PEP-901 (2026) |
| 3.4 | **Attest/e-sign the Medicaid Provider Participation Agreement (individual app)** | **L4** (conservative) | **Physician** checks the e-signature checkbox; the signor's name auto-fills from the logged-in account — mechanically a delegate *could* be the recorded signor, but delegate attestation authority is NOT VERIFIED and tutorials frame it as the provider's act | Provider Participation Agreement step | APEP Individual Enrollment tutorial (2023–24) |
| 3.5 | **Attest/e-sign group application** | **L4** (conservative) | Physician-owner (same logic) | same | APEP Group Practice tutorial (2023–24) |
| 3.6 | EFT authorization | L2-sanctioned (delegable signature) | Apollo staff — the AHCCCS EFT form permits an **"Authorized Signer"** (representative); requires APEP Application ID | EFT_AuthForm rev 03/26/2025 | AHCCCS EFT form (2025) |
| 3.7 | FCBC / fingerprinting | **N/A for this archetype** | — | FCBC applies to HIGH-RISK provider types only; a solo family physician is limited-risk → no fingerprinting | AHCCCS FCBC one-pager (2024); PEP-901-adjacent APEP guidance |
| 3.8 | Status-chase to AHCCCS Provider ID (~60 days; fee-exempt for individual physicians; revalidation every 4 yrs) | L2-sanctioned + L3 | Agent (portal status) + Apollo staff (AHCCCS Provider Assistance) | Domain admin receives AHCCCS communications directly — Apollo sees status natively | APEP FAQ; "What to Expect When Applying in APEP" Rev 12/2023 |

### Workflow 4a — BCBSAZ (AZ Blue)

| # | Step | Ladder | Executing actor | Delegation channel + setup artifact | Evidence / source |
|---|---|---|---|---|---|
| 4a.1 | Provider signs the **Consultant or Billing Company Policy and Attestation Form** | **L4** (one-time, in onboarding packet) | Physician | **The formal third-party gateway**: "Before AZ Blue provides information to or works with a consultant or billing company, the provider must complete and sign the AZ Blue attestation form." Exact permission scope inside the PDF: NOT VERIFIED (form retrieved as link only) | azblue.com/provider/contract-with-blue + provider forms page (2026) |
| 4a.2 | Submit contract request (Medical Practitioner–Initial Credentialing Request Form) at credentialing.azblue.com | L2-sanctioned (post-4a.1) | Agent/Apollo staff as designated consultant | AZ Blue attestation form on file; CAQH ID required; BCBSAZ must be authorized in CAQH (incomplete CAQH access = request restarts; no response in 30 days = withdrawn) | azblue Contract With Blue (2026); "Becoming Contracted with BCBSAZ" overview PDF (07/2020 — older, flagged) |
| 4a.3 | Credentialing application/attestation in AZ Blue's credentialing portal | **L4** (conservative) | Physician (assume payer requires provider attestation/release) — WHO must sign the portal application: NOT VERIFIED (portal-gated) | — | credentialing.azblue.com (gated) |
| 4a.4 | Committee follow-up, Provider Relations contact | L3 | Apollo staff | Assigned Provider Relations contact; (602) 864-4231 | azblue (2026) |

### Workflow 4b — UnitedHealthcare (Onboard Pro)

| # | Step | Ladder | Executing actor | Delegation channel + setup artifact | Evidence / source |
|---|---|---|---|---|---|
| 4b.1 | Register One Healthcare ID + portal access for the practice TIN | L2-sanctioned (staff-seat) with **gray edge** | Apollo staffer with own One Healthcare ID as practice-designated admin/staff | "Health care professionals **and support staff** can register for portal access"; org admins add users under the TIN. **But**: no published UHC designation for an *unaffiliated external agency* operating under its own identity — that pattern is industry practice (vendors use practice-admin emails), classify honestly as gray-edged | uhcprovider.com portal resources + Join Our Network (2026) |
| 4b.2 | Submit credentialing request in Onboard Pro (CAQH-integrated; bulk up to 50 providers) | L2-sanctioned (as practice staff seat) | Agent-via-seat / Apollo staff | Onboard Pro is the single front door: request → credentialing → contracting auto-triggers on approval. UHC must be authorized in CAQH. In-app attestations: NOT VERIFIED who must click — conservative: route to physician if demanded | uhcprovider.com Onboard Pro page (2026); bulk-submission news (2026) |
| 4b.3 | Status-chase (~45 days from complete app) | L2 (dashboard) + L3 (Web Support/network mgmt calls) | Agent + Apollo staff | Onboard Pro dashboard shows real-time status | uhcprovider.com (2026) |
| 4b.4 | Note: delegated-credentialing groups bypass Onboard Pro entirely | (n/a for solo) | — | UHC Administrative Guide, Delegated Credentialing Supplement — relevant only at group scale later | UHC Admin Guide (2024–26) |

### Workflow 4c — Aetna/CVS

| # | Step | Ladder | Executing actor | Delegation channel + setup artifact | Evidence / source |
|---|---|---|---|---|---|
| 4c.1 | Submit "Request for Participation" web form (medical) | L2 (open intake — no login; no third-party language either) | Agent (form-fill on public form) | Public web form; classify **gray-to-neutral**: nothing prohibits staff submission, nothing sanctions agencies. Aetna.com bot-blocks direct fetches (403) — an automation signal to respect | aetna.com join-the-aetna-network + FAQs (2026); extaz-oci.aetna.com RFP portal |
| 4c.2 | Aetna assesses network need (≤45 days) → pulls CAQH profile | L1 (monitor) — payer-side | Payer | Aetna must be designated as authorized plan in CAQH; profile complete + attested within 120 days | aetna.com FAQs (2026) |
| 4c.3 | Credentialing (90–120 days typical) + follow-up | L3 | Apollo staff (Network Manager correspondence) | no portal channel verified | aetna.com (2026) |

### Workflow 4d — Mercy Care (AHCCCS MCO, Aetna-administered)

| # | Step | Ladder | Executing actor | Delegation channel + setup artifact | Evidence / source |
|---|---|---|---|---|---|
| 4d.1 | Prerequisite: AHCCCS Provider ID (Workflow 3) | — | — | hard gate | mercycareaz.org (2024–26) |
| 4d.2 | Submit Letter of Intent (LOI) + W-9 to Network Management | **L3** | Apollo staff (email/correspondence); LOI drafting is L1 | No portal; no third-party designation found — NOT VERIFIED; conservative L3 with physician sign-off on the LOI if Mercy requires provider signature | mercycareaz.org Our Network (2026) |
| 4d.3 | Onboarding specialist sends credentialing form; CAQH kept current + authorized to Mercy Care | L3 + L2 (CAQH rides Workflow 1) | Apollo staff | CAQH authorization | mercycareaz.org (2026) |

### Workflow 5 — Contracting / rate (all payers)

| # | Step | Ladder | Executing actor | Delegation channel + setup artifact | Evidence / source |
|---|---|---|---|---|---|
| 5.1 | Receive participation agreement + fee-schedule exhibit | L3 (receipt/intake) | Apollo staff | contract arrives via network rep / e-sign platform (Aetna: Adobe Sign) | B-register WF5; rushcredentialing (2026, non-authoritative, process color) |
| 5.2 | Rate benchmark vs Medicare PFS + messenger-model-safe response draft | L1 | Agent | antitrust guardrail: benchmark/messenger only | product §4; WS5 Q6 |
| 5.3 | **Accept/counter decision + sign participation agreement** (×4: BCBSAZ, UHC, Aetna, Mercy Care) | **L4 ×4** | **Physician** (owner/authorized signatory of the PLLC) | e-sign; BCBSAZ requires signed contract back within **14 days** | azblue overview PDF (07/2020); aetna.com flow (2026) |
| 5.4 | Chase countersignature + load + effective date (AZ SB 1291: 60-day credential + 30-day load from COMPLETE app, eff. 4/1/2026) | L3 + L1 (SLA clocks) | Apollo staff + agent state machine | statutory clock | SB 1291 (2025); A.R.S. §20-3453 |

---

## 2 · Physician-touch inventory (the complete L4 list)

*One-time setup touches (S) then in-flow touches (F). "Product surface" = how it appears in the chat-rail/HITL queue.*

| # | Touch | Why it's legally theirs | Est. min | Product surface |
|---|---|---|---|---|
| S1 | Create CMS **I&A account** (SSN/DOB, security Qs, MFA) | CMS identity proofing is personal; credential sharing "strictly prohibited" per I&A login page | 15 | One-time guided "identity ceremony" — co-piloted screen-share or step-by-step chat card |
| S2 | **Approve Apollo's surrogacy connection** in I&A | Only the provider (or their AO) may accept connections; surrogates cannot | 3 | Chat-rail prompt: "log in and click approve" (I&A sends NO email — Apollo must nudge) |
| S3 | Create **CAQH account** (identity-bound registration) | Registration keys off SSN/NPI/DEA/license; account is the provider's | 10 | Guided setup card in same sitting as S1 |
| S4 | Sign the **onboarding authorization packet**: AZ Blue Consultant/Billing-Company Attestation Form + general LOA/authorized-representative letters (Aetna/UHC/Mercy) + W-9 (reused for APEP + Mercy Care) + BAA | Payers act on third parties only with the provider's signed designation | 10 | One e-sign envelope, day 1 |
| F1 | **PECOS: e-sign CMS-855I certification** | Form text: individual practitioner is "the only person who can sign… may not be delegated" | — | E-sign card |
| F2 | **PECOS: e-sign CMS-855B** (as Authorized Official of the PLLC) | AO must be an appointed official with legal authority to bind the org = the physician-owner in a solo PLLC | — | Same sitting |
| F3 | **PECOS: sign CMS-588 EFT** | Must be signed by the AO on file | — | Same sitting |
| F4 | **PECOS: sign CMS-460 participating agreement** | Participation election is the practitioner's | 15 (F1–F4 one sitting) | Same sitting — one "sign your Medicare package" session |
| F5 | **APEP: attest individual application** (Provider Participation Agreement checkbox) | Delegate attestation authority NOT VERIFIED → conservative: provider's act | 3 | "Check the box" card with Apollo-prepared summary diff |
| F6 | **APEP: attest group application** | same | 3 | Same |
| F7 | **CAQH: initial attestation** | First-person certification of truth/completeness — no delegate-attest role exists in CAQH docs | 5 | Attest card: agent shows the diff of everything entered; physician reviews + clicks Attest in own portal |
| F8 | **CAQH: 120-day re-attestations** (recurring, ~3×/yr) | same | 2 each | Recurring one-tap card ("nothing changed — review + re-attest") |
| F9 | **BCBSAZ: credentialing application signature/attestation** (portal-gated; signer NOT VERIFIED → conservative) | payer attestation/release presumed provider-personal | 5 | E-sign/attest card |
| F10 | **BCBSAZ participation agreement signature** (14-day return window) | contract binds the practice | 5 | Contract card + rate panel |
| F11 | **UHC participation agreement signature** | same | 5 | Contract card + rate panel |
| F12 | **Aetna participation agreement e-sign** (Adobe Sign) | same | 5 | Contract card + rate panel |
| F13 | **Mercy Care contract signature** | same | 5 | Contract card + rate panel |

**Headline count: 16 physician touches ≈ 90 minutes** (S1–S4 ≈ 38 min; F1–F4 ≈ 15; F5–F7 ≈ 11; F9–F13 ≈ 25) **plus a recurring 2-minute CAQH re-attest every 120 days.** Everything else in the flow is Apollo-executed on verified channels.

---

## 3 · Onboarding prerequisites (the per-client setup checklist that unlocks the delegated seats)

Day-1 session, in order:

1. **CMS I&A**: physician creates I&A account (S1) → Apollo (pre-registered in I&A as a **3rd Party Organization** with its own AO/Access Managers — a one-time Apollo-side setup, not per-client) initiates a surrogacy connection → physician logs in and approves (S2). Unlocks: NPPES + PECOS work on Apollo staff seats. *(I&A QRG 01/20/2026.)*
2. **CAQH**: physician account created (S3); Apollo's **Practice Manager Module** account (Apollo-side, one-time) linked by exporting data to the provider's CAQH ID; provider authorizes payers + executes AAR at attest time. Unlocks: profile build/maintenance. *(CAQH guide ch.7.)*
3. **APEP**: Apollo staffer self-requests **Domain Administrator** access for the individual provider (validated with provider name/DOB/SSN/AHCCCS ID — can be done without a provider portal action) or takes domain via the submit-becomes-admin path; grants additional Apollo staff profiles. Unlocks: full Medicaid enrollment work + AHCCCS communications land with Apollo. *(PEP-901 rev 05/12/2026.)*
4. **AZ Blue**: physician signs the **Consultant or Billing Company Policy and Attestation Form** (S4). Unlocks: AZ Blue will speak to and work with Apollo on the provider's behalf.
5. **LOA packet** (S4): general authorized-representative letters for UHC/Aetna/Mercy Care + W-9 + BAA (HIPAA basis for everything above).
6. **Availity**: Apollo maintains its **own Availity organization registered as a Business Associate** (one-time Apollo-side; OAA requires BAA + written client authorization + NIST IAL2-proofed named users); the practice's org is registered at go-live and linked to Apollo's billing-service org by user-ID grants. In this flow Availity is a *forward-looking* prerequisite (eligibility/claims are out of scope here), but the linkage is cheapest to execute in the same onboarding packet. *(Availity OAA V2024.0718.)*

---

## 4 · Computer-use / RPA implications

**Runs on Apollo's OWN delegated seat — automate with confidence (with disclosure-grade logging):**
- **PECOS/NPPES** via I&A surrogate seats: data entry, application build, submission after L4 e-signs, status polling. (CMS publishes no explicit bot policy for PECOS; per-login MFA means human-in-the-loop session starts. Keep automation assistive-on-own-seat, audit-logged.)
- **APEP** via Apollo-owned Domain Admin/staff accounts: full application entry + status; AHCCCS comms arrive natively to Apollo.
- **CAQH Practice Manager Module** (Apollo's own account): bulk data entry + export to provider profiles.
- **BCBSAZ** credentialing portal interactions after the attestation form is on file.

**L2-gray — name it, don't hide it:**
- **CAQH attest click** inside the provider-owned portal account: no delegate-attest role exists. Industry vendors do this with client credentials (nCred sells re-attestation; PPS literally requests clients' "login information for CAQH & PECOS"). Apollo's design: the physician clicks Attest via the product's card — never Apollo under the provider's login.
- **UHC One Healthcare ID** operated by Apollo under a practice-admin email: sanctioned for practice *staff*, unpublished for external agencies — operate as the practice's designated admin with the LOA on file, and say so.
- **Aetna**: open web form is fine to form-fill once; aetna.com actively bot-blocks (403s) — throttle, or route to staff.

**Contractually prohibited to automate — humans or structured channels only:**
- **Availity**: OAA §3(n) bans bots/scraping/web emulation, §4(e) bans credential sharing, §4(a) requires per-user IAL2 identity proofing. Browser agents on Availity are a compliance violation even on Apollo's own seat. Use human operators or EDI/API channels.

**No channel exists — L3 by design:**
- Mercy Care LOI/contracting correspondence; payer-rep phone chasing (Noridian, UHC network management, Aetna network managers); credentialing-committee escalations; effective-date disputes.

---

## 5 · Gaps / couldn't verify

- **CAQH delegate attestation** — no CAQH document grants a delegate the right to attest; classified provider-only (L4). If CAQH ever ships delegated attestation, F7/F8 collapse into the sanctioned lane.
- **AZ Blue attestation form contents** — the "Consultant or Billing Company Policy and Attestation Form" PDF link verified but the form's exact permission scope not retrieved. Also NOT VERIFIED: who signs the portal credentialing application (4a.3) — conservatively L4.
- **UHC**: no published external-agency (non-staff) designation for Onboard Pro; in-app attestation signer NOT VERIFIED.
- **Aetna / Mercy Care**: no third-party-submitter language found (both sites 403 direct fetches; flows from indexed official content). Mercy Care LOI signature requirement NOT VERIFIED → assume physician signs.
- **APEP delegate-as-signor**: mechanically possible (signor auto-fills from logged-in account) but authority NOT VERIFIED → provider checks the box.
- **PECOS e-signature remote flow** (email-link e-sign without full PECOS login): CMS e-signature guide 403'd; the exact UX of getting the physician's e-sign is unverified — plan for "physician logs into PECOS once to e-sign."
- 2020-dated BCBSAZ overview PDF and 2020 APS whitepaper flagged as older; CAQH guide is v43 (08/2023) — current portal may differ cosmetically.

## 6 · Sources

**CMS / Medicare (official, load-bearing)**
- CMS I&A System Quick Reference Guide, rev. 01/20/2026: https://nppes.cms.hhs.gov/IAWebContent/Quick_Reference_Guide.pdf (3rd Party Org/Surrogate definitions p.4–5; role-permission table p.5; connection flows pp.41–58; Example #5 p.110)
- CMS I&A FAQs, 01/20/2026: https://nppes.cms.hhs.gov/IAWebContent/FAQs.pdf
- CMS-855I (Rev 05/23) §13 certification statement (specimen: artifacts/specimens/coverage/cms-855i.pdf); CMS-855B (Rev 12/20) AO certification; CMS-588 (Rev 11/23); CMS-460
- FCSO (MAC): "Who should sign the certification statement of the CMS-855": https://medicare.fcso.com/node/611 ; CMS-588 EFT guidance: https://medicare.fcso.com/enrollment/cms-588-electronic-funds-transfer-eft (2023–24)
- Noridian JF, PECOS & I&A: https://med.noridianmedicare.com/web/jfb/enrollment/pecos-web (2024–26)

**CAQH (official)**
- CAQH Provider Data Portal Provider User Guide v43, 08/22/2023 (specimen, 172 pp): ch.7 Practice Manager import; §8.1–8.3 attestation; §4.13 authorize; §6.2 AAR
- CAQH ProView Practice Manager Module User Guide v1.1: https://www.caqh.org/hubfs/43908627/drupal/solutions/proview/guide/practice-manager-user-guide.pdf (older, flagged)
- Register for Groups / delegated rosters: https://www.dataspring.com/solutions/provider-data/credentialing-suite/register-for-groups ; delegated-groups FAQ (2024–26)

**AHCCCS / APEP (official)**
- "Domain Access in APEP," PEP-901 rev 05/12/2026: https://www.azahcccs.gov/PlansProviders/Downloads/APEP/DomainAccessinAPEP.pdf
- APEP Individual + Group Practice enrollment tutorials (specimens, 2023–24); "What to Expect When Applying in APEP" Rev 12/2023; APEP FAQ; EFT Authorization form rev 03/26/2025; https://www.azahcccs.gov/PlansProviders/NewProviders/APEP.html

**Commercial payers (official)**
- AZ Blue: https://www.azblue.com/provider/contract-with-blue (2026); Consultant or Billing Company Policy and Attestation Form (PDF via azblue provider forms, 2026); "Becoming Contracted with BCBSAZ" overview (07/2020, flagged older)
- UHC: Join Our Network / Onboard Pro: https://www.uhcprovider.com/en/resource-library/Join-Our-Network/Medical-Provider.html ; Onboard Pro page + bulk-submissions news (2026); portal resources ("support staff can register")
- Aetna: https://www.aetna.com/health-care-professionals/join-the-aetna-network.html + FAQs (2026); RFP portal extaz-oci.aetna.com
- Mercy Care: https://www.mercycareaz.org/providers/our-network.html (2024–26)

**Availity (official)**
- Organization Access Agreement V2024.0718: https://essentials.availity.com/availity/documents/Availity_OAA.pdf (BA representation §5(a); admin authority §1(a); anti-bot §3(n); IAL2 §4(a); no credential sharing §4(e))
- User account guidelines + provider-org registration help (2026): essentials.availity.com help topics

**Arizona statute**
- AZ SB 1291 (60+30 clocks, eff. 4/1/2026): https://www.azleg.gov/legtext/57leg/1R/summary/H.SB1291_041125_SIGNED.DOCX.htm ; A.R.S. §20-3453

**Vendors (existence-proof only — NON-AUTHORITATIVE, flagged)**
- nCred / National Credentialing (site redirecting to sentact.com, 2026): claims PECOS surrogacy via I&A ("without compromising security of login credentials") and CAQH creation/maintenance/re-attestation on clients' behalf
- Physician Practice Specialists: requests clients' "login information for CAQH & PECOS as needed" (the gray channel, openly)
- Medallion (medallion.co, 2026): delegated-credentialing roster automation
- Zetter HealthCare; pie Health (PECOS surrogacy services); APS Medical Billing UHC whitepaper (2020, old); rushcredentialing/medsolercm/payerready (process color)

**Apollo internal:** product/artifacts/B-coverage-register.md (2026); product/00-concept-and-architecture.md v2 (2026); research/50-payer-credentialing-contracting.md (WS5, 2026)
