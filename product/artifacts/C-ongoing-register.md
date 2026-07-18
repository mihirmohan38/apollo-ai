# Artifact Register C — Ongoing Operations (Journey B: Running the Practice + Panel Growth)
### Apollo AI · GP Practice-in-a-Box · Compiled 2026-07-18

**Scope:** the steady-state artifact chain for a solo AZ family-medicine practice already in-network with Medicare (Noridian MAC JF), Mercy Care (AHCCCS MCO), BCBS of Arizona, UnitedHealthcare, and Aetna/CVS (per `00-concept-and-architecture.md` §7, `93-beachhead-selection.md`).

**Answering the founder's question directly: claims go to a CLEARINGHOUSE, not an agency, and not (in practice) direct-to-payer.** A clearinghouse (Availity is the dominant free real-time gateway most AZ commercial/Medicaid-MCO payers require or prefer; Optum/Change Healthcare and Waystar are the other major national players; Medicare uses its own MAC-run EDI gateway — Noridian's CEDI — which is functionally the same clearinghouse role) sits between the practice's PM/billing system and every payer, translating one outbound **X12 837P** feed into each payer's connection, scrubbing for errors pre-submission, and returning the payer's **X12 835** remittance back through the same pipe. The practical reason: a solo practice billing 5 payers would otherwise need 5 separate portal logins, 5 file formats, and 5 sets of edits — the clearinghouse collapses that into one connection and materially cuts the rejection rate before the payer ever sees the claim.

---

## 1. Provider directory data + auto-assignment

- **Final artifact:** no single form — a set of **payer-directory data fields** (name, address, specialty, panel status, accepting-new-patients flag) kept current in each payer's provider portal/roster feed, plus **panel-limit settings** (open/closed, numeric cap) set with each MCO.
- **Submitted to whom / how:** pushed into each payer's provider-data system — for AHCCCS/Mercy Care via the MCO's provider portal and AHCCCS's own registry; for commercial payers (BCBSAZ, UHC, Aetna) via CAQH-sourced directory feeds and payer provider portals. Under the federal **No Surprises Act**, payers must verify directory accuracy at least every 90 days and update within 2 business days of receiving a provider's correction — this is the hygiene clock the practice must feed.
- **What "done" looks like:** the practice is listed, in-network, with an **open panel and a numeric limit kept under 2,000** — the exact AHCCCS auto-assignment eligibility threshold. AHCCCS auto-assigns new Medicaid members without claims history to PCPs **only if their panel is under 2,000**, by demographics + geographic proximity + availability (AHCCCS enrollment/assignment policy 1102-B, cross-referenced with UHC's 2024 AZ Medicaid provider guidance — no single published ranked algorithm exists for AZ, unlike NC's public 8-step model, which is cited only as an industry-illustration, not as AZ's actual mechanism, per `93-beachhead-selection.md`).
- **Specimen status:** **link-only** — this is a data-hygiene workflow, not a form; no single downloadable "directory submission" artifact exists. Illustrative reference: NC Medicaid's public 8-step auto-assignment fact sheet (below) shows the mechanics class, even though AZ's own algorithm is unpublished.
- **KPIs/benchmarks:** panel-size cutoff <2,000 (AHCCCS/UHC-AZ guidance, 2024); NSA 90-day directory-verification clock (federal, current reg); ~25M Medicaid enrollees nationally will need auto-assignment over the coming decade (One Percent Steps, 2024–2025).

## 2. Eligibility verification

- **Final artifact:** **X12 270** (eligibility/benefit inquiry) sent by the practice; **X12 271** (eligibility/benefit response) returned by the payer — the HIPAA-mandated transaction pair for real-time coverage checks.
- **Submitted to whom / how:** via a **clearinghouse or payer portal** — for the demo payer set, **Availity Essentials** is the concrete AZ instance: it is the payer-selected/exclusive provider portal for BCBS of Arizona (branded "AZBlue on Availity") and is Aetna's primary remaining transactional channel (Aetna has retired most legacy direct-portal functions, so without Availity or an equivalent clearinghouse a provider cannot run real-time eligibility on modern Aetna business). UHC and most AHCCCS MCOs (including Mercy Care) also support Availity-mediated eligibility; Medicare eligibility runs through Noridian's own portal or its CEDI gateway.
- **What "done" looks like:** a same-visit (typically 10–30 second) 271 response confirming active coverage, plan type, copay/deductible status, and network participation — captured before or at check-in.
- **Specimen status:** **link-only** (companion guides describing 270/271 field layout are public; the raw transaction is a data format, not a form) — e.g., UnitedHealthcare's public EDI 270/271 companion guide (005010X279A1).
- **KPIs/benchmarks:** manual eligibility check costs **$4.05/transaction** vs. **~$2.00 electronic** (2023 CAQH Index, published 2024) — the direct cost case for automating this step.

## 3. Claim submission

- **Final artifact:** **X12 837P** (Health Care Claim: Professional) — the electronic claim transaction for outpatient primary-care visits. The **CMS-1500** (Health Insurance Claim Form, OMB 0938-1197, current rev 02/12) is the paper equivalent, still required for certain small-payer or manual-exception submissions and as the visual reference most billers think in terms of.
- **Submitted to whom / how — this is the clearinghouse answer.** The practice's PM/billing system generates the 837P and sends it to a **clearinghouse**, not to each payer directly and not to a government "agency." The clearinghouse (1) validates the X12 structure, (2) runs claim-scrubbing edits (invalid codes, missing modifiers, NCCI edits, demographic mismatches) that catch errors before the payer ever adjudicates, and (3) routes the clean claim over its own payer connections. **Named real clearinghouses:** **Availity** (free real-time gateway, the dominant portal for BCBSAZ/Aetna/most AHCCCS MCOs, supports 1,000+ payer connections); **Optum/Change Healthcare** (now merged into Optum's EDI network, ~2,400 payer connections; was the dominant national clearinghouse until its Feb 2024 ransomware attack, which is why many practices dual-source or hold a **Waystar** connection as backup, ~4,000+ payer connections); **Noridian's CEDI** (Medicare's own MAC-run EDI gateway — functionally the same clearinghouse role for Part B claims). A solo AZ practice billing 5 payers realistically runs one clearinghouse connection (Availity or Optum) that fans out to all five, rather than 5 separate direct payer feeds.
- **What "done" looks like:** claim accepted by the clearinghouse's front-end edits (front-end rejection avoided) and passed to the payer for adjudication — tracked via **clean-claim rate** (target ≥95%, 98%+ excellent per MGMA-aligned guidance, `30-billing-rcm.md` Q3).
- **Specimen status:** **DOWNLOADED** — `cms-1500.pdf` (paper claim, cms.gov, current OMB-approved version) and `837p-companion-guide.pdf` (Noridian's Standard Companion Guide for the 837P transaction, sourced via Noridian's EDISS vendor site, last modified 2026-03-30 — confirms field-level structure without fabricating raw EDI).
- **KPIs/benchmarks:** manual claim submission costs **$5.72/transaction** vs. **$2.59–$3.42 electronic** (2023 CAQH Index, published 2024); clean-claim rate ≥95% (MGMA-aligned, 2023–2025).

## 4. Remittance / payment

- **Final artifact:** **X12 835** (Health Care Claim Payment/Advice — the Electronic Remittance Advice/ERA) plus the human-readable **EOB** (Explanation of Benefits) for the patient-facing side.
- **Submitted to whom / how:** payer → **clearinghouse** → practice PM/billing system, mirroring the inbound 837P path (Availity, Optum, Waystar, or Noridian's CEDI, matching whichever channel carried the original claim). The clearinghouse aggregates 835s across payers into one feed, which the PM system auto-posts against open claims.
- **What "done" looks like:** payment posted and the claim **reconciled** — paid amount, contractual adjustment, and patient-responsibility amounts all matched against the original charge, with any **CARC/RARC** codes captured for claims that were adjusted or denied rather than paid in full.
- **Specimen status:** **DOWNLOADED** — `835-companion-guide.pdf` (CMS Standard Companion Guide: Health Care Claim Payment/Advice (835), sourced via Noridian's EDISS vendor site, last modified 2025-08-20 — describes the 835 layout/segments without fabricating raw EDI content).
- **KPIs/benchmarks:** net collection rate ≥95% minimum, 97–99% optimal (HFMA/MGMA, 2023–2025); days in A/R <35 healthy, <30 high-performer (MGMA/HFMA/AAFP, 2023–2025) — both measured off the 835 posting cycle (`30-billing-rcm.md` Q3).

## 5. Denials / appeals

- **Final artifact:** the **appeal package** — an appeal letter, supporting medical records, and a rationale keyed to the claim's **CARC** (Claim Adjustment Reason Code — the primary, always-present reason for the adjustment/denial) and **RARC** (Remittance Advice Remark Code — supplemental or informational detail), the standardized code sets maintained by X12/Washington Publishing Company and mandated under HIPAA for all payers including Medicare.
- **Submitted to whom / how:** to the **payer's appeals/grievance department**, through tiered levels that differ by payer type:
  - **Medicare (Noridian):** a 5-level statutory process — (1) **Redetermination** by the MAC (Noridian), filed within 120 days; (2) **Reconsideration** by a Qualified Independent Contractor (QIC), within 180 days of the redetermination; (3) **ALJ hearing** (Office of Medicare Hearings and Appeals), subject to a minimum dollar threshold (**$200 for 2026**); (4) **Appeals Council review**; (5) **judicial review** in federal district court (CMS, current).
  - **Mercy Care / AHCCCS (Medicaid MCO):** a **claim dispute** filed in writing within 12 months of date of service (or 60 days after a timely-claim denial, whichever is later); Mercy Care acknowledges within 5 business days and decides within 30 days (extendable to 45); an adverse decision escalates to a **State Fair Hearing**.
  - **Commercial (BCBSAZ, UHC, Aetna):** typically a **two-level internal appeal** (first-level, then second-level review, commonly ~180 days to file for commercial plans), followed by **external review** by an independent review organization once internal appeals are exhausted (for medical-necessity/experimental-treatment denials above a dollar threshold, e.g., $500 in some Aetna plans).
- **What "done" looks like:** the appeal is **overturned** (claim reprocessed and paid) or **upheld** (denial stands, written off or escalated to the next level).
- **Specimen status:** **description-only / gated-proprietary.** Actual appeal-letter templates are payer-proprietary and not publicly downloadable; the CARC/RARC code sets themselves are public (X12.org publishes the current list; WPC historically updated it ~3x/year) but are data, not a form, so captured by description per the task's own EDI-vs-form distinction.
- **KPIs/benchmarks:** initial denial rate <5% healthy vs. ~8% single-specialty actual (MGMA, 2023); rework costs **$25–$181/claim**, avg **$57.23** in 2023 (up from $43.84 in 2022, Premier Inc.); 60% of practice leaders reported denials *rising* in 2024 (MGMA Stat poll, Mar 2024) — all `30-billing-rcm.md` Q4.

## 6. Recredentialing / payer lifecycle

- **Final artifact:** the **CAQH re-attestation** (a profile confirmation inside CAQH ProView/Provider Data Portal, no separate form number) plus each payer's own **recredentialing** decision (an internal payer/NCQA-standard review, not a new public form).
- **Submitted to whom / how:** CAQH re-attestation is self-service inside the CAQH portal, on a **120-day cycle** — CAQH sends reminders at 30/14/3 days out; a missed attestation lapses the profile to "Reattestation Required" and payers will hold credentialing/recredentialing decisions until it clears. Separately, each payer (BCBSAZ, UHC, Aetna, Mercy Care) runs its own **recredentialing** review roughly **every 3 years (36 months)** from the last approval date — the NCQA-standard cycle recognized by CMS and most commercial payers, with the process typically initiated 90–120 days before expiration. CAQH's database itself is used by **over 900 health plans** (2025–2026 figures).
- **What "done" looks like:** **maintained in-network status** — no lapse in CAQH attestation, and the payer's recredentialing decision renews the practice's participation without a gap; directory-data hygiene (workflow 1) is fed by the same underlying CAQH profile.
- **Specimen status:** **link-only** — CAQH ProView is a login-gated portal, not a downloadable public form.
- **KPIs/benchmarks:** CAQH re-attestation every 120 days; payer recredentialing every ~3 years (NCQA standard, 2025–2026 secondary sources); incomplete/expired CAQH data is repeatedly cited as the **#1 cause of credentialing delays** (`50-payer-credentialing-contracting.md`).

## 7. Compliance filings

- **CLIA (lab testing):** **Final artifact:** **Form CMS-116** (CLIA Application for Certification, OMB 0938-0581) → **Certificate of Waiver**, allowing simple in-office waived tests (e.g., rapid strep, urine dip, glucose). **Submitted to whom:** the appropriate **state agency** (in AZ, the Arizona Department of Health Services administers CLIA state functions), not CMS directly, though CMS owns the form/program. **Done state:** a **CLIA identification/certificate number**, renewed ~every 2 years (~$180 base fee, state-varying, per `40-practice-ops-staffing.md`). Non-compliance exposes the practice to civil monetary penalties up to $10,000/day and possible Medicare/Medicaid payment suspension.
  **Specimen status: DOWNLOADED** — `cms-116-clia.pdf` (cms.gov, current version).
- **HIPAA:** no filing — internally maintained policies (risk analysis, Business Associate Agreements, breach-notification procedures, patient right-of-access). **Done state:** a maintained, audit-ready compliance file, not a government-issued number. OCR enforcement in 2024 included ~22 settlement actions with fines ranging $25,000–$3M; solo/small clinics specifically drew $30,000–$250,000 for missing risk assessments/BAAs (`40-practice-ops-staffing.md`).
- **OSHA:** **Final artifact:** **OSHA Form 300** (Log of Work-Related Injuries and Illnesses), **300A** (Annual Summary, posted Feb 1–Apr 30), and **301** (Incident Report). **Submitted to whom:** these are **kept on-site**, not routinely filed with OSHA (OSHA can request them); serious incidents (death, in-patient hospitalization, amputation, loss of an eye) must be separately *reported* to OSHA within required windows (8/24 hours). **Small-practice exemption:** employers with **10 or fewer employees at any time in the prior calendar year are fully exempt** from the routine 300/300A/301 recordkeeping (29 CFR 1904.1) — directly relevant to a solo-MD + 1 MA + 1 front-desk practice, which will sit under this threshold at launch and needs the exemption tracked as staff count grows. **Done state:** either a documented exemption or current-year logs maintained and the 300A posted on schedule. 2024 penalty maximums: $16,131/serious violation, $161,323/willful-repeated (OSHA, Jan 2024).
  **Specimen status: DOWNLOADED** — `osha-300-300a-301-package.pdf` (osha.gov official forms package, includes the small-employer exemption language verbatim).

## 8. VBC / ACO on-ramp

- **Final artifact:** an **ACO Participant Agreement** (a contract between the practice's TIN and an existing MSSP ACO — e.g., an Aledade- or Privia-run ACO) plus the ACO's own **MSSP application/participant-list update to CMS** (filed by the ACO in CMS's ACO Management System, not directly by the solo practice).
- **Submitted to whom / how:** the practice does **not** apply to CMS itself — MSSP requires an ACO to have **≥5,000 assigned Medicare FFS beneficiaries**, far beyond a solo panel, so the only realistic path is **joining an existing ACO's participant list** (Aledade, Privia, Pearl Health, etc.). The practice signs the ACO's **Participant Agreement**; the ACO then adds the practice's TIN to its **CMS Participant List** and notifies CMS of the change (participant-list updates required within 30 days of a roster change, submitted at the start of each performance year). CMS's own participant-agreement window for new ACO applications runs on an annual cycle (historically closing ~late May/early June for the following performance year; aggregator sign-up deadlines for joining an *existing* ACO for the next PY commonly fall around late July/early August, per Aledade's public 2025 guidance).
- **What "done" looks like:** the practice's TIN appears on the ACO's **CMS Participant List** for the performance year — **ACO participant status**, sharing in the ACO's shared-savings distribution (never full risk; shared-savings only, per `70-value-based-risk.md` and `00-concept-and-architecture.md` §3/§7).
- **Specimen status:** **link-only / gated-proprietary.** CMS publishes a generic **"How to Complete the ACO Participant Agreement Template"** guide and an **"ACO Participant List and Participant Agreement Guidance"** PDF (both public, cms.gov), but the actual signed agreement is a private contract between the practice and the specific ACO/aggregator — not a blank public form to specimen.
- **KPIs/benchmarks:** MSSP two-sided ACOs earned 40–75% shared-savings rates for PY2024; primary-care-heavy ACOs earned **$401 net per-capita savings vs. $219** for specialist-heavy ACOs (CMS via Advisory Board, Sep 2025); Aledade practices averaged **~$390K shared savings per practice** in 2024 (Aledade newsroom, 2024) — all `70-value-based-risk.md`.

---

## Specimens downloaded

All in `/Users/mihir/Documents/Apollo AI/product/artifacts/specimens/ongoing/`:

| File | Size | Source | Verified |
|---|---|---|---|
| `cms-1500.pdf` | 2.27 MB | cms.gov (official CMS-1500 claim form, OMB 0938-1197) | Yes — `pdftotext` confirms "FORM 1500 (02-12)" |
| `cms-116-clia.pdf` | 456 KB | cms.gov (Form CMS-116, CLIA Application for Certification, OMB 0938-0581) | Yes — `pdftotext` confirms form header |
| `osha-300-300a-301-package.pdf` | 2.33 MB | osha.gov (official OSHA recordkeeping forms package — Forms 300/300A/301 + instructions incl. the 10-or-fewer-employees exemption text) | Yes — `pdftotext` confirms exemption language |
| `837p-companion-guide.pdf` | 1.18 MB | Noridian EDISS (CMS/Noridian Standard Companion Guide, Health Care Claim: Professional 837P, mod. 2026-03-30) | Yes — PDF metadata: "837P-Standard Companion Guide- Noridian" |
| `835-companion-guide.pdf` | 685 KB | Noridian EDISS (CMS Standard Companion Guide, Health Care Claim Payment/Advice 835, mod. 2025-08-20) | Yes — PDF metadata: "Standard Companion Guide: Health Care Claim: Payment/Advice (835)" |

## Gaps / couldn't obtain

- **AZ's own ranked auto-assignment algorithm (workflow 1):** unlike NC's published 8-step fact sheet, AHCCCS has not published a single ranked algorithm document — mechanics are reconstructed from AHCCCS policy 1102-B (plan-level) + UHC-AZ 2024 provider guidance (PCP-level, <2,000-panel rule). Confirmed as a genuine public-record gap in `93-beachhead-selection.md`, not a research failure here.
- **Proprietary appeal-letter templates (workflow 5):** payer-specific appeal templates and internal denial-workflow tooling are not public; captured by description (CARC/RARC-driven rationale + levels of appeal) only, per the task's own instruction not to fabricate these.
- **CAQH ProView screenshots/blank form (workflow 6):** the portal is authenticated/login-gated; no public blank "form" exists to specimen — CAQH is a data profile, not a downloadable form.
- **Signed ACO Participant Agreement (workflow 8):** the actual contract is private/aggregator-specific (Aledade, Privia, Pearl each have their own paper); only CMS's generic guidance documents on completing the template are public.
- **Exact Availity/Optum/Waystar payer-participation lists for the specific AZ demo payers** were confirmed directionally (BCBSAZ branded "AZBlue on Availity"; Aetna's legacy portal retirement pushes providers to Availity/clearinghouses; Mercy Care and UHC support Availity-mediated transactions) but a single authoritative "AZ payer x clearinghouse" matrix was not found in one source — synthesized from multiple payer/vendor pages, flagged as vendor-sourced where noted.
- **CMS ACO application-window exact 2026/2027 dates** — historical cycle described (annual, ACO-MS driven); the practice-facing "join by" date is aggregator-set (e.g., Aledade's own annual deadline), not a fixed CMS date for individual practices.

## Sources

1. CMS — Form 1500 (CMS-1500), current version: https://www.cms.gov/medicare/cms-forms/cms-forms/downloads/cms1500.pdf
2. NUCC — 1500 Claim Form main page: https://www.nucc.org/index.php/1500-claim-form-mainmenu-35
3. CMS — Form CMS-116, CLIA Application for Certification: https://www.cms.gov/medicare/cms-forms/cms-forms/downloads/cms116.pdf (2024)
4. CMS — How to Apply for a CLIA Certificate: https://www.cms.gov/medicare/quality/clinical-laboratory-improvement-amendments/apply
5. OSHA — Recordkeeping Forms 300, 300A, 301 landing page: https://www.osha.gov/recordkeeping/forms
6. OSHA — Forms for Recording Work-Related Injuries and Illnesses (package incl. exemption text): https://www.osha.gov/sites/default/files/OSHA-RK-Forms-Package.pdf
7. OSHA — 1904.1 Partial exemption for employers with 10 or fewer employees: https://www.osha.gov/laws-regs/regulations/standardnumber/1904/1904.1
8. OSHA — 2024 civil penalty amounts (Jan 2024): https://www.osha.gov/news/newsreleases/trade/01112024
9. Noridian/EDISS — 837P Standard Companion Guide: https://www.edissweb.com/documents/9685103/9723241/837P-vendor-companion.pdf (2026)
10. Noridian/EDISS (CMS) — 835 Standard Companion Guide: https://www.edissweb.com/documents/9685103/9723241/835-vendor-companion.pdf (2025)
11. UnitedHealthcare — EDI 270/271 Standard Companion Guide (005010X279A1): https://www.uhcprovider.com/content/dam/provider/docs/public/resources/edi/EDI-270-271-Companion-Guide-005010X279A1.pdf
12. CMS — Medicare Fee-for-Service Companion Guides landing page: https://www.cms.gov/medicare/coding-billing/electronic-billing/medicare-fee-for-service-compainion-guides
13. Availity — Multi-Payer Provider Portal: https://www.availity.com/multi-payer-portal/
14. Availity — Eligibility & Coverage: https://www.availity.com/eligibility-and-coverage/
15. AZBlue (BCBS of Arizona) — Availity provider resources: https://www.azblue.com/provider/resources/availity
16. Aetna — Availity Provider Portal login/context (legacy portal retirement): https://www.aetna.com/health-care-professionals/resource-center/availity.html
17. business.optum.com — EDI network, ~2,400 payer connections: https://business.optum.com/en/operations-technology/network-connectivity/medical/edi.html
18. ChartMaker — Waystar Clearinghouse overview (4,000+ payers; post-Change-Healthcare-attack context): https://chartmaker.com/resources/waystar-clearinghouse/
19. AHCCCS — Enrollment with a Health Plan (policy 1102-B context): https://epm.azahcccs.gov/epmplus/Policy/Chapter_1100_Enrollment/1102_Enrollment_with_a_Health_Plan/B_Initial_Health_Plan_Enrollment.htm
20. UHC — AZ Medicaid claims-based/capitated provider guidance (2024): https://www.uhcprovider.com/en/resource-library/news/2024/az-medicaid-claims-based-capitated.html
21. NC Medicaid — PCP/AMH Auto-Assignment Fact Sheet (illustrative only, Oct 2025): https://medicaid.ncdhhs.gov/blog/2025/10/10/primary-care-provideradvanced-medical-home-auto-assignment-fact-sheet-now-available
22. CMS — No Surprises Act training on provider directories (90-day verification): https://www.cms.gov/files/document/a274577-1b-training-2nsa-disclosure-continuity-care-directoriesfinal-508.pdf
23. Mercy Care — Claims page (provider claim disputes): https://www.mercycareaz.org/providers/claims.html
24. AHCCCS — Provider Claim Disputes (FFS): https://www.azahcccs.gov/PlansProviders/RatesAndBilling/FFS/providerclaimdisputes.html
25. Mercy Care — Claim Dispute Reminder (Sep 2023): https://www.mercycareaz.org/content/dam/mercycare/pdf/Claim%20Dispute%20Reminder%20-%20September%202023%20UA.pdf
26. CMS — First Level of Appeal: Redetermination: https://www.cms.gov/medicare/appeals-grievances/fee-for-service/first-level-appeal-redetermination-medicare-contractor
27. CMS — Second Level of Appeal: Reconsideration by a QIC: https://www.cms.gov/medicare/appeals-grievances/fee-for-service/second-level-appeal
28. Medicare.gov — Appeals in Original Medicare (5 levels, 2026 ALJ threshold $200): https://www.medicare.gov/providers-services/claims-appeals-complaints/appeals/original-medicare
29. Aetna — Disputes and Appeals overview: https://www.aetna.com/health-care-professionals/disputes-appeals/disputes-appeals-overview.html
30. Aetna — External Review Program: https://www.aetna.com/individuals-families/member-rights-resources/claims-coverage/aetna-external-review-program.html
31. X12 — Claim Adjustment Reason Codes: https://x12.org/codes/claim-adjustment-reason-codes
32. Riveт Health (vendor) — CARCs and RARCs explainer: https://www.rivethealth.com/blog/carcs-rarcs-claim-adjustment-remittance-advice-codes
33. CAQH/DataSpring — CAQH Provider Data participating organizations: https://www.dataspring.com/solutions/caqh-provider-data-list-participating-organizations
34. SybridMD (vendor) — CAQH Re-Attestation 120-Day Guide: https://sybridmd.com/blogs/credentialing-corner/caqh-re-attestation/
35. Neolytix (vendor) — NCQA Credentialing Standards Explained (36-month recredentialing): https://neolytix.com/articles/ncqa-credentialing-standards/
36. CMS — 2023 CAQH Index citation of manual vs. electronic transaction costs — see `30-billing-rcm.md` sourcing to CAQH: https://caqh.org/hubfs/43908627/drupal/2024-01/2023_CAQH_Index_Report.pdf
37. CMS — Shared Savings Program Application Toolkit: https://www.cms.gov/medicare/payment/fee-for-service-providers/shared-savings-program-ssp-acos/application-toolkit
38. CMS — ACO Participant List and Participant Agreement Guidance (PDF): https://www.cms.gov/medicare/medicare-fee-for-service-payment/sharedsavingsprogram/downloads/aco-participant-list-agreement.pdf
39. CMS — How to Complete the ACO Participant Agreement Template (PDF): https://www.cms.gov/Medicare/Medicare-Fee-for-Service-Payment/sharedsavingsprogram/Downloads/HowTo-Participant-Agreement-Template.pdf
40. Holland & Knight — MSSP FAQs (5,000-beneficiary threshold): https://www.hklaw.com/files/Uploads/Documents/HealthcareReformCenter/MedicareSharedSavingsFAQs.pdf
41. Aledade — 2024 shared savings results (>$775M, ~$390K/practice): https://aledade.com/newsroom/aledade-news/aledade-acos-save-over-1-billion-in-2024
42. CMA Docs — Practices interested in joining Aledade ACO by Aug 1 deadline (2025 cycle): https://www.cmadocs.org/newsroom/news/view/ArticleId/50597/Practices-interested-in-value-based-care-can-enroll-in-an-Aledade-ACO-by-Aug-1
43. Internal — `product/00-concept-and-architecture.md` (Journey B, §3/§4/§7)
44. Internal — `research/30-billing-rcm.md` (WS3)
45. Internal — `research/40-practice-ops-staffing.md` (compliance figures)
46. Internal — `research/60-patient-acquisition.md` (WS6, auto-assignment)
47. Internal — `research/70-value-based-risk.md` (WS7, ACO/MSSP)
48. Internal — `research/93-beachhead-selection.md` (AZ specifics, 2,000-panel cutoff, SB 1291 context)
49. Internal — `research/50-payer-credentialing-contracting.md` (CAQH, recredentialing timelines)
