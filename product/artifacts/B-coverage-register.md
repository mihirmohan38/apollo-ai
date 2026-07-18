# Artifact Register B — Coverage / Credentialing Cluster (Journey A, Phase 1)
### Apollo AI · GP Practice-in-a-Box · Arizona demo · compiled 2026-07-18

> **The three-endpoint distinction this register nails down.** **Credentialing** is *verification* — a payer (or a delegated CVO) primary-source-verifies your license, education, board status, malpractice and sanctions history; its output is a committee approval, not the right to bill. **Contracting** is the *legal/business agreement* — the payer sends a participation agreement + a CPT-coded fee-schedule exhibit that you sign and the payer countersigns and "loads"; only a countersigned, loaded contract with an effective date lets you bill **in-network**. **Enrollment** is *activation in a government program* (Medicare via PECOS, Arizona Medicaid via APEP) — you cannot enroll without being credentialed/screened, and you cannot be paid without being enrolled *and* (for commercial) contracted. A provider can be fully credentialed and still unable to bill until the contract is countersigned — this is the source of "effective-date" disputes (WS5 Q1).
>
> **Scenario anchor:** solo family-medicine PLLC, Phoenix SE-Valley. Payers: Medicare (PECOS → **Noridian JF**) · Mercy Care (AHCCCS MCO) · BCBS of Arizona (AZ Blue) · UnitedHealthcare · Aetna/CVS. **Sourcing note:** government/official-payer pages are load-bearing; credentialing-vendor blogs are used only for process color and flagged non-authoritative. Every year flagged; NOT FOUND / GATED marked honestly; no form number, URL, or portal name is stated that was not verified against an official source.

---

## Workflow 1 — CAQH profile & attestation (the commercial repository)

- **Exact final artifact.** A completed, **attested CAQH profile** in the **CAQH Provider Data Portal** (formerly "CAQH ProView"; the platform is now marketed under the parent brand **DataSpring**). It is an online profile, **not a numbered form** — it holds demographics, NPI, education/training, licensure, board certification, DEA, malpractice coverage + claims history, work history and gaps, practice locations, plus uploaded supporting documents. It is the single dataset the commercial payers (BCBSAZ, UHC, Aetna, Mercy Care) pull to *start* credentialing. Free to providers. [CAQH 2024–26; verified]
- **Submitted to WHOM / HOW.** Not "submitted" — it is a **repository the provider authorizes payers to pull from**. Provider builds the profile at **proview.caqh.org** / CAQH Provider Data Portal, then sets **authorization** (global "authorize all" or per-organization) so each payer can retrieve the attested data. Payers pull on initial credentialing and on the ~36-month recredentialing cycle.
- **What "done"/final state looks like.** Profile status = **Complete + Attested**. **Attestation must be re-completed every 120 days** (portal emails reminders at 30/14/3 days); an expired attestation or an expired document is the repeatedly-cited **#1 cause of credentialing delay** (WS5 Q1). CAQH itself issues **no approval** — it is purely upstream data plumbing; the approval is the downstream payer's.
- **Specimen status.** **GATED** — the live profile sits behind provider login and provider-authorized release; there is no blank "form" to download. **Companion specimen DOWNLOADED:** the official *CAQH Provider Data Portal Provider User Guide* (172 pp) — the best public artifact of exactly which fields the gated profile collects, ideal for the "watch the agent fill the CAQH form" demo beat. → `caqh-provider-data-portal-user-guide.pdf`
- **Timeline/fees.** Free to providers; profile build is the long pole in *provider-side* prep, which is precisely the delay Apollo compresses.

## Workflow 2 — Medicare enrollment (PECOS → Noridian JF)

- **Exact final artifact(s).** An electronic PECOS application (or paper package) built from these official CMS forms:
  - **CMS-855I** — Medicare Enrollment Application, *individual* physician. **Rev 05/23, OMB 0938-1355** (verified from downloaded PDF). **Now the consolidated form:** per the official CMS bulletin, Medicare **merged the CMS-855R into the CMS-855I effective 09/01/2023** — reassignment of benefits is now reported on the 855I, and the standalone 855R "will no longer be used to report reassignment information."
  - **CMS-855B** — Medicare Enrollment Application, *group/clinic* (the billing entity, e.g. the PLLC). **Rev 12/20, OMB 0938-1377** (verified). *(CMS states the 855B will add reassignment fields in a future update; today reassignment rides on the 855I.)*
  - **CMS-855R** — Reassignment of Medicare Benefits. **DISCONTINUED as a standalone** (folded into 855I, 09/01/2023). Legacy specimen obtained (Rev 10/07, OMB 0938-0685) for illustration only.
  - **CMS-588** — Electronic Funds Transfer (EFT) Authorization. **Rev 11/2023, OMB 0938-0626** (verified).
  - **CMS-460** — Medicare Participating Physician/Supplier Agreement (opt into "participating" / accept-assignment status). **OMB 0938-0373, expires 12/31/2028** (verified).
- **Submitted to WHOM / HOW.** **Internet-based PECOS** (pecos.cms.hhs.gov) is the preferred channel — log in with the CMS **I&A (Identity & Access) Management System** credentials; supporting documents are uploaded electronically (**no mail for PECOS submissions**). The Medicare Administrative Contractor that receives and adjudicates for Arizona is **Noridian Healthcare Solutions, A/B MAC Jurisdiction F (JF)** — JF covers AZ + AK, ID, MT, ND, OR, SD, UT, WA, WY (verified, cms.gov + Noridian). Paper alternative is mailed to Noridian JF Provider Enrollment.
- **What "done"/final state looks like.** **Approval letter from Noridian + a PTAN (Provider Transaction Access Number) + an effective date.** Effective date = later of the application-filed date or first date services were furnished; **retrospective billing up to 30 days** before the effective date (90 in a declared disaster), per **42 CFR 424.520 / 424.521**. Clean e-submissions run ~7–15 days (no site visit for ~95% of physicians); 60–90 days cited generally (WS5 Q1; CMS PECOS Fact Sheet Dec 2024).
- **Specimen status.** **ALL FIVE DOWNLOADED** as real blank official PDFs (cms.gov for 855I/855B/588/460; reginfo.gov OMB copy for the legacy 855R). See list below.
- **Fees.** Individual physicians enrolling in Medicare Part B pay **no application fee** (the CMS application fee applies to institutional/DMEPOS suppliers).

## Workflow 3 — Arizona Medicaid enrollment (APEP → AHCCCS)

- **Exact final artifact.** A completed **AHCCCS provider enrollment application submitted through APEP** (the **Arizona Provider Enrollment Portal**). For a solo family-medicine practice this is typically **two linked enrollments**: an **Individual/rendering** provider enrollment *and* a **Group (billing entity)** enrollment, associated to each other. Package includes a **certified W-9**, **EFT** (which requires the **APEP application ID** in the correct field), the **NPI**, and — for individuals with direct patient contact — a **Fingerprint Clearance Card / background check (FCBC)**. AHCCCS is the single state Medicaid agency; the MCOs (Mercy Care et al.) sit downstream of it.
- **Submitted to WHOM / HOW.** Online via **APEP** — landing page **azahcccs.gov/APEP**, portal **apep.azahcccs.gov**. All initial applications, revalidations and modifications go through APEP; documentation is uploaded in-portal.
- **What "done"/final state looks like.** An **AHCCCS-issued Provider ID** upon approval; **~60 days** typical. **Individual physicians are exempt from the application fee**; institutional/facility providers pay the federal application fee (≈$709 in 2024) (azahcccs.gov; 93). **ROPA** ("Registering, Ordering, Prescribing, Referring, Attending") means providers who serve only MCO members must still register with AHCCCS. **Being AHCCCS-enrolled with a Provider ID is a hard prerequisite to contracting with any AHCCCS MCO** (including Mercy Care) — this is the two-step Medicaid gate.
- **Specimen status.** **DOWNLOADED** the official AHCCCS APEP step-by-step tutorial PDFs (Individual + Group Practice enrollment) plus the Group Biller and FCBC one-pagers — these are the closest public specimens of exactly what the (login-gated) APEP application collects, screen by screen. The live APEP application itself is **GATED** (portal login). See list below.
- **Timeline/fees.** ~60 days; no fee for individual physicians (93).

## Workflow 4 — Commercial payer enrollment / credentialing (BCBSAZ, UHC, Aetna, Mercy Care)

- **Exact final artifact.** A payer **participation request + credentialing application** that is **primarily CAQH-fed** (the payer pulls the attested CAQH profile) plus a **payer-specific participation-request intake** (portal or form). The payer's credentialing dept **or a delegated CVO** then performs primary-source verification and takes it to a **credentialing committee**. "How much is CAQH-fed vs payer-specific" answer: **the clinical credentials come from CAQH; the participation request, network/product selection, and contract terms are payer-specific.**
- **Submitted to WHOM / HOW (AZ-concrete endpoints):**
  - **BCBS of Arizona (AZ Blue).** Start at **"Contract With Blue"** (azblue.com/provider/contract-with-blue) → credentialing portal **credentialing.azblue.com**; **CAQH ID required**; contact **cred@azblue.com / (602) 864-4231**. (New groups of 5+ practitioners have specific rules; a solo files as individual + entity.)
  - **UnitedHealthcare.** **Onboard Pro** inside the **UnitedHealthcare Provider Portal** (uhcprovider.com → Join Our Network) is the single request-through-contracting tool; **integrates with CAQH ProView** so data isn't re-keyed; ~**45 days** once the application is complete. Delegated-credentialing path exists for qualifying groups.
  - **Aetna/CVS.** Online **"Join the Aetna Network"** participation request (aetna.com/health-care-professionals/join-the-aetna-network) → Aetna **pulls the CAQH ProView** profile; if no CAQH profile, Aetna mails a registration kit within ~10 business days; **decision within 60 days if the panel is open**, then a Network Manager starts formal credentialing (90–120 days cited).
  - **Mercy Care (AHCCCS ACC MCO, Aetna-administered).** **Two-step and Medicaid-gated:** (1) be AHCCCS-enrolled with a Provider ID (Workflow 3) **first**; (2) then **contract + credential with Mercy Care**, keeping the **CAQH profile current and authorized to Mercy Care**. Network Management is assigned by county/plan (mercycareaz.org → Our Network).
- **What "done"/final state looks like.** **Credentialing-committee approval → in-network status + an effective date**, returned via an approval/welcome letter and a directory load. **Arizona statutory clock (headline mechanic):** **SB 1291** (signed 2025, **effective Apr 1, 2026**) caps the payer at **60 days to credential + 30 days to load the contract**, with the clock starting **when the application is COMPLETE** — and A.R.S. §20-3453 already sets a 100-day credential+load baseline (93).
- **Specimen status.** **GATED / PROPRIETARY.** The actual credentialing applications live behind payer portals + CAQH login; there is no downloadable blank commercial credentialing form. **Link/description only** (all four endpoints above verified against official payer pages). BCBSAZ exposes a public request page but the credentialing app itself is portal-gated.
- **Timeline/fees.** UHC ~45 days once complete; Aetna 60-day panel decision + 90–120-day credentialing; AZ statutory 60+30 from a complete application (SB 1291). Commercial credentialing generally 90–120 days absent the statute (WS5 Q1).

## Workflow 5 — Contracting / rate (the countersigned agreement that actually pays)

- **Exact final artifact.** The **Participation Agreement** (network/provider agreement) **+ a Fee Schedule / Compensation Exhibit** — the CPT-coded rate table, usually expressed as a **percentage of the current Medicare Physician Fee Schedule (PFS)**. This countersigned agreement — **not the credentialing approval** — is what permits in-network billing.
- **Submitted to WHOM / HOW.** The payer's **network/contracting team** issues the participation agreement; the provider signs; the payer **countersigns and "loads"** the contract + effective date + fee schedule into its claims-adjudication system. **This is the step distinct from credentialing:** a provider can be fully credentialed yet unable to bill in-network until the contract is countersigned and loaded (WS5 Q1). For a solo PCP the contract is effectively **take-it-or-leave-it** at ~110–130% of Medicare on office visits — a structural price-taker (WS5 Q3); rate upside comes from joining a group/IPA, and any aggregation must stay messenger-model/integrated to avoid per-se antitrust (WS5 Q6).
- **What "done"/final state looks like.** A **fully executed (countersigned) participation agreement with an effective date + a loaded fee schedule** = in-network and billable. Arizona SB 1291's **30-day load clock** governs this step (93).
- **Specimen status.** **GATED / PROPRIETARY.** Payer participation agreements and their **CPT-coded fee schedules are confidential and proprietary**, and CPT codes are **AMA-licensed** — they **cannot** be downloaded and none is fabricated here. **Link/description only.** The one **public rate anchor** is the free **Medicare Physician Fee Schedule** (CMS PFS Look-Up Tool), which is the benchmark denominator for the "% of Medicare" rate panel (product §7).

---

## Specimens downloaded

Saved to `/Users/mihir/Documents/Apollo AI/product/artifacts/specimens/coverage/` — all verified non-empty valid PDFs.

| Filename | What it is | Source URL (year) |
|---|---|---|
| `cms-855i.pdf` | CMS-855I Medicare Enrollment — Individual (Rev 05/23, OMB 0938-1355; now includes reassignment) | https://www.cms.gov/Medicare/CMS-Forms/CMS-Forms/Downloads/CMS855I.pdf (2023) |
| `cms-855b.pdf` | CMS-855B Medicare Enrollment — Group/Clinic entity (Rev 12/20, OMB 0938-1377) | https://www.cms.gov/Medicare/CMS-Forms/CMS-Forms/Downloads/CMS855B.pdf (2020) |
| `cms-855r.pdf` | CMS-855R Reassignment of Benefits — **legacy/discontinued** (Rev 10/07, OMB 0938-0685; folded into 855I 09/2023) | https://www.reginfo.gov/public/do/DownloadDocument?objectID=8697501 (OMB/PRA copy) |
| `cms-588.pdf` | CMS-588 EFT Authorization (Rev 11/2023, OMB 0938-0626) | https://www.cms.gov/Medicare/CMS-Forms/CMS-Forms/Downloads/CMS588.pdf (2023) |
| `cms-460.pdf` | CMS-460 Medicare Participating Physician/Supplier Agreement (OMB 0938-0373, exp. 12/31/2028) | https://www.cms.gov/Medicare/CMS-Forms/CMS-Forms/Downloads/CMS460.pdf (2024) |
| `ahcccs-apep-individual-enrollment-tutorial.pdf` | Official AHCCCS APEP step-by-step Individual enrollment tutorial (38 pp) | https://www.azahcccs.gov/PlansProviders/Downloads/APEP/Tutorials/Individual_Enrollment.pdf (2024) |
| `ahcccs-apep-group-practice-enrollment-tutorial.pdf` | Official AHCCCS APEP Group Practice enrollment tutorial | https://www.azahcccs.gov/PlansProviders/Downloads/APEP/Tutorials/Group_Practice_Enrollment.pdf (2024) |
| `ahcccs-apep-group-biller-onepager.pdf` | AHCCCS APEP Group Biller one-pager | https://www.azahcccs.gov/PlansProviders/Downloads/APEP/GroupBillerOnePager.pdf (2024) |
| `ahcccs-apep-fcbc-onepager.pdf` | AHCCCS APEP Fingerprint Clearance / background-check one-pager | https://www.azahcccs.gov/PlansProviders/Downloads/apep/FCBC_OnePager.pdf (2024) |
| `caqh-provider-data-portal-user-guide.pdf` | Official CAQH Provider Data Portal Provider User Guide (172 pp) — companion to the gated CAQH profile | https://www.caqh.org/hubfs/43908627/drupal/solutions/proview/guide/provider-user-guide.pdf (2024–26) |

Also fetched for verification (not a specimen): **Consolidated CMS-855I/855R bulletin** — https://www.cms.gov/files/document/consolidated-cms-8551-bulletin.pdf — confirms the 855R→855I merge (eff. 09/01/2023).

## Gaps / couldn't obtain

- **CAQH profile itself** — GATED (provider login + provider-authorized release). No blank form exists to download; substituted the official CAQH user guide as the closest public artifact.
- **Live APEP application** — GATED (portal login). Substituted the official AHCCCS APEP tutorials (which show every screen/field).
- **Commercial credentialing applications (BCBSAZ, UHC, Aetna, Mercy Care)** — GATED behind payer portals + CAQH; no downloadable blank forms. Endpoints link/description-only (all verified against official payer pages).
- **Payer participation agreements + CPT-coded fee schedules (all payers)** — PROPRIETARY/CONFIDENTIAL; CPT is AMA-licensed. Cannot be downloaded; nothing fabricated. Public benchmark is the Medicare PFS only.
- **CMS-855R current standalone form** — does not meaningfully exist post-09/2023 (merged into 855I); only a legacy archived copy (Rev 10/07) was obtainable, included for illustration.
- **Exact Mercy Care plan-level Medicaid share / whether it is definitively #1 AHCCCS MCO** — NOT FOUND (carried from 93); "dominant Maricopa MCO" is directional.

## Sources (URL + year; official/government load-bearing, vendor pages flagged non-authoritative)

**CMS / Medicare (official)**
- CMS forms downloads (855I/855B/588/460), cms.gov, 2020–2024 (URLs in table above)
- Consolidated CMS-855I/855R bulletin (855R merged into 855I, eff. 09/01/2023): https://www.cms.gov/files/document/consolidated-cms-8551-bulletin.pdf (2023)
- Noridian A/B MAC Jurisdiction F (covers Arizona), CMS: https://www.cms.gov/medicare/medicare-contracting/medicare-administrative-contractors/who-are-the-macs-a-b-mac-jurisdiction-f-jf (2024); Noridian JF Provider Enrollment / PECOS: https://med.noridianmedicare.com/web/jfb/enrollment (2024)
- Retro-billing / effective date: 42 CFR 424.520 & 424.521; CMS PECOS Fact Sheet Dec 2024 (via WS5)
- CMS-855R OMB/PRA copy: https://www.reginfo.gov/public/do/DownloadDocument?objectID=8697501

**Arizona Medicaid — AHCCCS (official)**
- APEP landing / enrollment: https://www.azahcccs.gov/APEP ; https://www.azahcccs.gov/PlansProviders/NewProviders/APEP.html (2024)
- APEP Resources (tutorials, one-pagers): https://www.azahcccs.gov/PlansProviders/APEP/Resources.html (2024)
- Provider enrollment fee exemption for individuals: https://www.azahcccs.gov/PlansProviders/APEP/ProviderEnrollmentFee.html (via 93, 2024)

**CAQH (official)**
- CAQH Provider Data Portal (formerly ProView) / DataSpring: https://www.caqh.org/resources ; proview.caqh.org ; Provider User Guide PDF (in table) (2024–26)

**Commercial payers (official payer pages)**
- BCBSAZ / AZ Blue: https://www.azblue.com/provider/contract-with-blue ; https://credentialing.azblue.com/ (2024–26)
- UnitedHealthcare Join Our Network / Onboard Pro: https://www.uhcprovider.com/en/resource-library/Join-Our-Network/Medical-Provider.html (2024)
- Aetna Join the Network: https://www.aetna.com/health-care-professionals/join-the-aetna-network.html ; FAQs: https://www.aetna.com/faqs-health-insurance/health-care-professionals-join-network.html (2024)
- Mercy Care Our Network + provider manual: https://www.mercycareaz.org/providers/our-network.html ; https://www.mercycareaz.org/content/dam/mercycare/pdf/provider_manual_100_ua.pdf (2024–26)

**Arizona statute / prior Apollo research**
- AZ SB 1291 (60+30 credential/load, eff. 4/1/2026): https://www.azleg.gov/legtext/57leg/1R/summary/H.SB1291_041125_SIGNED.DOCX.htm ; A.R.S. §20-3453: https://law.justia.com/codes/arizona/title-20/section-20-3453/ (2025)
- Apollo internal: research/50-payer-credentialing-contracting.md (WS5, 2026); research/93-beachhead-selection.md (2026); product/00-concept-and-architecture.md (2026)

**Non-authoritative (process color only, flagged):** Neolytix, Medwave, Credentialing.org, MedTrainer, Rush/rx Credentialing vendor blogs (2024–26) — used only to corroborate CAQH-fed process direction, never for a load-bearing form number, portal name, or timeline.
