# Artifact Register A — Setup + Financing (Journey A Phase 0: Everything Before Payer Enrollment)
### Apollo AI · GP Practice-in-a-Box · Compiled 2026-07-18

**Scope:** the artifact chain a solo AZ family-medicine PLLC must produce **before** payer enrollment/credentialing (Journey A Phase 1, the CAQH/PECOS "dead zone") can even begin — per `00-concept-and-architecture.md` §3 and `20-startup-costs-process.md` Q1. Scenario anchor: Phoenix metro (Maricopa County), physician is an MD (DO variant noted throughout), forming an AZ professional limited liability company (PLLC).

**Dependency ordering — what gates what.** `20-startup-costs-process.md` Q1 states it plainly: *"Credentialing cannot begin until entity, both NPIs, active license, and malpractice are in place."* Concretely:

1. **Entity formation** (AZCC Articles of Organization) is the root node — nothing downstream can start without it, because the Type‑2 (organizational) NPI, the EIN, and every payer application all require a legal entity to attach to.
2. **EIN** depends on the entity existing (or at minimum being imminent — the IRS "responsible party" can be the physician personally, but the entity's legal name/structure must be settled first).
3. **NPI Type 2** (organizational) depends on the EIN existing — NPPES will not issue an org NPI without a Tax ID. **NPI Type 1** (individual) has no entity dependency and many physicians already hold one from residency/prior employment.
4. **State medical license** runs in parallel from day 0 — often already held from training/prior practice, or in progress via standard licensure, Universal Recognition, or IMLC.
5. **DEA registration** depends on having a practice address and an active state license (DEA verifies state licensure before issuing).
6. **Malpractice insurance** runs in parallel once the practice model/address is set; a bound Certificate of Insurance is itself a credentialing/DEA-adjacent prerequisite at some payers.
7. **Financing/loan packet** runs in parallel from day 0 (it needs a business plan and the physician's personal financials, not the entity), but loan *closing* commonly wants the entity and EIN in hand.

**Net effect for the product:** Apollo's dependency-graph agent has exactly one true bottleneck to front-load — **entity → EIN → Type‑2 NPI** — with license, DEA, malpractice, and financing genuinely parallelizable behind it. Get the root node moving on day 0 and everything else can run concurrently.

---

## 1. Entity formation (AZ PLLC)

- **Final artifact:** **Articles of Organization**, filed on **Form L010** (Arizona Corporation Commission, Corporations Division) — a single form covers both plain LLCs and Professional LLCs via a checkbox; if "Professional Limited Liability Company" is checked, the form requires a description of the professional services provided (e.g., "medical"). Under **A.R.S. § 29-4101**, a PLLC is the required structure for state-licensed professions including physicians. A private **Operating Agreement** is customary (governs ownership/management) but is **not filed with the state** — no state form exists for it.
- **Submitted to whom / how:** **Arizona Corporation Commission**, via the **Arizona Business Center (ABC)** online portal — which **replaced the legacy eCorp system on January 12, 2026** — or by mail. A **statutory agent** (AZ resident or AZ-registered entity, with an AZ street address) is a required field on the form.
- **AZ-concrete detail — newspaper publication:** LLCs/PLLCs must publish a Notice of Formation in a newspaper for 3 consecutive weeks within 60 days of filing, **unless the statutory agent's address is in Maricopa or Pima County** — in which case the AZCC publishes the notice on its own website instead and no newspaper filing is needed (Ariz. HB 2447, 2017). Since the scenario's statutory agent will sit in **Maricopa County (Phoenix metro)**, this PLLC is **exempt** — a genuinely useful AZ-specific compression Apollo can surface.
- **What "done" looks like:** AZCC-approved Articles of Organization with an assigned entity file number.
- **Fees (verified primary source, AZCC Schedule of Fees for LLCs, current PDF):** **$50** standard filing; **$85 total** with expedited processing (i.e., $50 + $35 expedite fee).
- **Timeline:** standard processing commonly cited at **13–15 business days**; expedited **3–5 business days** (secondary aggregator, 2026 — not an AZCC-published SLA; verify against azcc.gov current-processing-times page at filing time).
- **Specimen status:** **DOWNLOADED** — `azcc-l010-articles-of-organization.pdf`.

**Then — EIN.**

- **Final artifact:** **IRS Form SS-4** (Application for Employer Identification Number) → **CP-575** (EIN confirmation letter), the final artifact regardless of which submission channel is used.
- **Submitted to whom / how:** **IRS**. Three channels: **online** via the IRS EIN Assistant (irs.gov/EIN) — issues the EIN **immediately** for applicants with a US-based principal office/residence and a valid SSN/ITIN responsible party (SS-4 itself is the underlying data form, not separately filed in this path); **fax** — EIN returned in **~4 business days** (IRS processing-status page: faxed SS-4 processed within 10 business days); **mail** — **~4–5 weeks**.
- **What "done" looks like:** CP-575 confirmation letter with the assigned EIN.
- **Fee:** $0.
- **Specimen status:** **DOWNLOADED** — `irs-ss4.pdf` (Rev. December 2025).

---

## 2. NPI (Type 1 individual + Type 2 organizational)

- **Final artifact:** an **NPI record in CMS NPPES** — Type 1 for the physician individually, Type 2 for the PLLC entity. The paper equivalent of the online application is **Form CMS‑10114** (NPI Application/Update Form, OMB 0938‑0931).
- **Submitted to whom / how:** **CMS NPPES** (nppes.cms.hhs.gov), overwhelmingly online. Type 2 requires the EIN (workflow 1) and an **Authorized Official** for the entity; Type 1 has no entity dependency and many physicians already hold one.
- **What "done" looks like:** NPI confirmation — the assigned 10‑digit NPI, live and searchable in the public NPPES registry.
- **Fee:** $0.
- **Timeline:** electronic application **~10 days**; paper application **~20 business days** (CMS/NPPES).
- **Specimen status:** **DOWNLOADED** — `cms-10114-npi-application.pdf` (paper equivalent; most applicants file online, where this is the on-screen field set).

---

## 3. DEA registration

- **Final artifact:** **DEA registration certificate** with an assigned DEA number. The underlying data specification is **DEA Form‑224** (Application for Registration Under the Controlled Substances Act, OMB 1117‑0014, current revision 10‑20) — but the DEA has moved new-practitioner registration to an **online-only** process; the form's own instructions state plainly: *"IMPORTANT: DO NOT SEND THIS APPLICATION AND APPLY ON-LINE."* The paper form is not published as a standalone download on deadiversion.usdoj.gov itself — the specimen below was sourced from the form's own OMB/PRA record on reginfo.gov, which mirrors the identical field set applicants complete online at apps.deadiversion.usdoj.gov.
- **Submitted to whom / how:** **DEA**, via the online webform at apps.deadiversion.usdoj.gov/webforms. DEA verifies the applicant's **active state license** before issuing (dependency on workflow 4).
- **What "done" looks like:** DEA registration certificate, valid for **3 years**.
- **Fee:** **$888 for the 3‑year registration term** (in effect since October 1, 2020; multiple 2025/2026 secondary sources confirm this is still the current fee).
- **AZ-specific layer — separate from the DEA number:** Arizona requires every prescriber holding an active AZ DEA registration to **separately register a CSPMP (Controlled Substances Prescription Monitoring Program) account** with the Arizona State Board of Pharmacy (pharmacypmp.az.gov), per **A.R.S. § 36‑2606** — mandatory, no specialty exceptions. This is **not** a second controlled-substance *license* to possess/dispense (Arizona does not layer an additional state CSR on top of the federal DEA number for this purpose) — it is a mandatory prescription-monitoring-database account tied to the DEA registration. **Link-only** (online account registration; the board's FAQ page returned HTTP 403 to automated fetch — verify current process manually at filing time).
- **Specimen status:** **DOWNLOADED** — `dea-form-224.pdf` (via reginfo.gov OMB record; the DEA no longer accepts this as a mailed submission for new practitioner applications — treat as a field-reference specimen, not a submittable form).

---

## 4. State medical license (AZ Medical Board — MD / AZ Board of Osteopathic Examiners — DO)

- **Final artifact (MD):** an active Arizona physician license, applied for on the **MD Universal Recognition License Application** (Arizona Medical Board) — the specific variant obtained here applies to physicians who are **already licensed in another state and are establishing Arizona residency**, which is the fitting AZ pathway for a physician relocating to Phoenix metro to open a practice (A.R.S. § 32‑4301, Arizona's Universal Recognition law). A standard (non-Universal-Recognition) Initial License Application also exists at the Board but was not separately obtained as a specimen — see Gaps.
- **Final artifact (DO):** an active Arizona osteopathic license, applied for on the **Application for Osteopathic License** (Arizona Board of Osteopathic Examiners in Medicine and Surgery), accompanied by a separate **License Application Instructions** document.
- **Submitted to whom / how:** **Arizona Medical Board** (azmd.gov) for MDs; **Arizona Board of Osteopathic Examiners** (azdo.gov) for DOs. Both require notarization, fingerprinting, and third-party primary-source verification (education, training, practice history, other-state licensure) sent directly by the verifying entity — the applicant cannot self-submit these.
- **IMLC note:** Arizona is a member state of the **Interstate Medical Licensure Compact**. Physicians licensed in another IMLC-compact state can use the Compact pathway instead, cited as materially faster (see timeline below). The IMLC application is filed through the physician's *home*-state medical board, not directly with AZ — captured as **link-only/description**, not specimen'd here.
- **What "done" looks like:** an active AZ license number, verifiable via azmd.gov's public Doctor Search (MD) or azdo.gov's license verification (DO).
- **Fees (verified from the forms themselves):** **MD Universal Recognition application: $500.** **DO initial license application: $450** (per the Instructions document; fingerprinting fee is bundled into this amount).
- **Timeline:** standard path **6–12 weeks**, extending to **~16 weeks** if additional verification is required (2025 secondary aggregator — not an official Board SLA); **IMLC pathway ~4–6 weeks** for eligible physicians (same source).
- **Specimen status:** **DOWNLOADED (both)** — `az-medical-board-md-universal-recognition-application.pdf` and `az-osteopathic-board-do-license-application.pdf` + `az-osteopathic-board-do-license-instructions.pdf`. Note: the DO instructions PDF is dated **08/2021** internally — flag as potentially stale; verify against azdo.gov before relying on procedural detail (fees/requirements should be reconfirmed at filing time).

---

## 5. Malpractice insurance

- **Final artifact:** a **Certificate of Insurance (COI)** issued by the carrier upon binding coverage. There is no public "blank form" — carrier applications require practice-specific underwriting inputs (specialty, procedures performed, prior claims history, projected patient volume) and are gated behind the carrier's own application/underwriting process.
- **Submitted to whom / how:** application → **carrier**. The concrete AZ-market anchor is **MICA (Mutual Insurance Company of Arizona)** — a physician-owned mutual insurer founded in 1976, the state's largest medical professional liability carrier (A.M. Best "A – Excellent" rating for 35+ years, per MICA's own materials — vendor source); national alternatives (The Doctors Company, ProAssurance) also actively write AZ coverage.
- **What "done" looks like:** a bound policy + issued COI, naming the PLLC and the physician, listing coverage limits and effective dates — required before seeing patients and, at several payers, before or alongside credentialing submission.
- **Fees:** **$7,500–$15,000/yr** for primary-care malpractice (DoctorsManagement, 2026 — per `20-startup-costs-process.md` Q2/Q4).
- **AZ malpractice environment — honest framing, not "cheap and stable":** rates have been **relatively stable but not low** — Arizona's constitution (Article 18, § 6, the "anti-abrogation clause") **prohibits legislative damage caps** on personal-injury/wrongful-death claims, a protection recently reaffirmed when the Arizona Supreme Court struck down a pandemic-era heightened-negligence-standard statute in *Roebuck v. Mayo Clinic*. Arizona's malpractice insurance market has **limited insurer competition** but has seen new entrants pushing premiums down somewhat; AZ premiums run **relatively high versus the national average despite fewer claims per 100 physicians** than that average (Gallagher Malpractice, Desert Mountain Insurance, MEDPLI — all insurance-broker/vendor sources, 2025/2026, flagged as marketing-adjacent, not regulator data).
- **Specimen status:** **description-only / practice-specific** — per task instructions, carrier applications and the COI itself are proprietary/practice-specific and not meaningfully specimen-able as blank public forms.

---

## 6. Financing / loan packet

- **Final artifact:** the **loan application package** Apollo assembles — a business plan, realistic ramp/production projections, and the physician's personal financial statement — attached to whichever forms the chosen lending path requires. If the path runs through **SBA 7(a)**: **SBA Form 1919** (Borrower Information Form — completed by the applicant business and owners), **SBA Form 159** (Fee Disclosure and Compensation Agreement — the form that discloses and legally bounds *any* fee Apollo earns for packaging/referring the loan), and **SBA Form 413** (Personal Financial Statement — required for each proprietor, general partner, managing LLC member, and each ≥20% owner).
- **Submitted to whom / how:** to a **participating lender**, not to the SBA directly (SBA loans are always originated through a bank/lender; applicants find one via SBA Lender Match). Per `92-practice-financing.md`, Apollo's own strategic path is to route physicians to **1–2 fintech-forward partner lenders — Panacea Financial or Fifth Third/Provide** — rather than the pure relationship-banking players (BofA/TD), because those two already advertise **100% de-novo financing including working capital** and faster digital underwriting; **not every one of these loans runs through the SBA program** — many are the lender's own conventional practice-finance product, in which case Forms 1919/413 don't apply, but **Form 159 still governs Apollo's own fee disclosure whenever an SBA-guaranteed loan is involved**.
- **What "done" looks like:** a **commitment/approval letter** from the lender, followed by **funding** (loan closing/disbursement).
- **The load-bearing, non-negotiable fact (per 92):** every owner holding ≥20% of the PLLC must sign an **unconditional personal guarantee** if the loan is SBA-backed (13 CFR § 120.160 / SOP 50 10) — captured on Form 413. **No source found — in this research or the prior 92 pass — states that credentialing status, signed payer contracts, or projected panel-ramp curves are used as de-novo underwriting inputs.** Apollo's artifacts speed up the *application*, not the *credit decision* — do not oversell this distinction in a pitch (92 Q5).
- **Fees/rates (per 92, SBA.gov primary + secondary aggregators, 2026):** SBA 7(a) max loan $5M; guarantee 85% (≤$150k) / 75% (larger); variable rate cap Prime + 3.0%–6.5%, fixed Prime + 5.0%–6.0%; guarantee fee 0.25% (FY2026, maturities >12 mo.) on the guaranteed portion.
- **Apollo's own compensation constraint:** if Apollo acts as an SBA "Agent" (packager/referral agent) under 13 CFR Part 103, its fee **cannot be contingent on loan approval** and must be **itemized above $2,500** on Form 159, signed by lender, applicant, and Apollo.
- **Specimen status:** **DOWNLOADED (the 3 SBA forms)** — the business plan and ramp projections are Apollo/practice-generated work product, not a government form, so **description-only** for those two components.

---

## Specimens downloaded

All in `/Users/mihir/Documents/Apollo AI/product/artifacts/specimens/setup/`:

| File | Size | What it is | Source (year) | Verified |
|---|---|---|---|---|
| `azcc-l010-articles-of-organization.pdf` | 1.1 MB | Form L010, Articles of Organization (LLC/PLLC checkbox) | Arizona Corporation Commission, azcc.gov (current form) | Yes — `pdftotext` confirms "ARTICLES OF ORGANIZATION" + PLLC checkbox/services field |
| `irs-ss4.pdf` | 123 KB | Form SS-4, Application for Employer Identification Number | irs.gov/pub/irs-pdf/fss4.pdf (Rev. December 2025) | Yes — valid PDF, 2pp |
| `cms-10114-npi-application.pdf` | 260 KB | Form CMS-10114, NPI Application/Update Form (paper equivalent of NPPES online application) | cms.gov (OMB 0938-0931, expires 03/2028) | Yes — `pdftotext` confirms form header |
| `dea-form-224.pdf` | 2.0 MB | Form DEA-224, Application for Registration Under the Controlled Substances Act | reginfo.gov OMB record (OMB 1117-0014, rev. 10-20) — mirrors the deadiversion.usdoj.gov online application field-for-field | Yes — `pdftotext` confirms "FORM DEA-224 (10-20)", $888/3-yr fee text |
| `az-medical-board-md-universal-recognition-application.pdf` | 796 KB | Arizona Medical Board — MD Universal Recognition License Application (18pp) | azmd.gov (via Azure blob file store; current per site) | Yes — `pdftotext` confirms header + $500 fee text |
| `az-osteopathic-board-do-license-application.pdf` | 2.0 MB | Arizona Board of Osteopathic Examiners — Application for Osteopathic License (17pp) | azdo.gov (via Azure blob file store) | Yes — `pdftotext` confirms "APPLICATION FOR OSTEOPATHIC LICENSE" |
| `az-osteopathic-board-do-license-instructions.pdf` | 292 KB | AZ Board of Osteopathic Examiners — License Application Instructions (4pp) | azdo.gov (via Azure blob file store) — internally dated 08/2021, verify currency | Yes — `pdftotext` confirms $450 fee text |
| `sba-form-1919.pdf` | 468 KB | SBA Form 1919, Borrower Information Form | sba.gov (Rev. 09/20, updated PDF posted 2025-03) | Yes — `pdftotext` confirms "SBA 7(a) Borrower Information Form" |
| `sba-form-159.pdf` | 320 KB | SBA Form 159, Fee Disclosure and Compensation Agreement | sba.gov/sites/default/files (Rev. 2.10.22) | Yes — `pdftotext` confirms "Fee Disclosure and Compensation Agreement" |
| `sba-form-413.pdf` | 376 KB | SBA Form 413, Personal Financial Statement | sba.gov/sites/default/files (eff. 02/13/2025) | Yes — `pdftotext` confirms "PERSONAL FINANCIAL STATEMENT" |

---

## Gaps / couldn't obtain

- **AZ Medical Board's standard (non-Universal-Recognition) Initial License Application.** The specimen obtained is specifically the **Universal Recognition** variant (for out-of-state-licensed physicians establishing AZ residency — the realistic fit for this scenario), not the general first-time-licensure application. The Board's Forms Index page (azmd.gov/FormsIndex/FormsIndex) returned HTTP 403 to both WebFetch and curl (bot-protected), preventing direct enumeration of every form variant; the two specimens obtained came from indexed Azure blob-storage links found via search, not from browsing the Forms Index itself.
- **Arizona CSPMP (prescriber PDMP account) registration form/page.** pharmacypmp.az.gov's FAQ page returned HTTP 403 to automated fetch. Requirement (A.R.S. § 36-2606) and the fact that it's a separate online account (not a form) are confirmed via search-result text, but the live registration screen itself was not inspected — **link-only**, verify manually.
- **DEA Form 224 as a genuinely submittable document.** DEA has moved new-practitioner registration to online-only; the specimen obtained (via reginfo.gov's OMB/PRA record) is the authoritative field-set but is explicitly marked "DO NOT SEND THIS APPLICATION AND APPLY ON-LINE" — it should be treated as a reference/field-map for building an online-application-filling agent, not as a mailable form.
- **AZCC standard/expedited processing-time SLAs** — the 13–15 / 3–5 business-day figures are secondary-aggregator claims (bizreport.com, 2026), not pulled from an AZCC-published current-processing-time page (the fee schedule itself, which *is* primary-sourced, confirms the $50/$85 fee split but not turnaround days).
- **MICA's (or any AZ carrier's) actual COI or underwriting application** — confirmed as proprietary/gated per the task's own framing; not attempted as a specimen.
- **Operating Agreement template** — no state form exists (private contract); not specimen'd, correctly, since fabricating one would misrepresent it as official.
- **Business plan / ramp-projection template for the loan packet** — this is Apollo/practice work product, not a government or lender form; correctly excluded as a specimen per task instructions.

---

## Sources

1. Arizona Corporation Commission — Form L010, Articles of Organization: https://www.azcc.gov/docs/default-source/corps-files/forms/l010-articles-of-organization.pdf (current, 2026)
2. Arizona Corporation Commission — LLC Forms landing page: https://azcc.gov/corporations/forms/llc-forms
3. Arizona Corporation Commission — Schedule of Fees, LLCs (primary, fee-verified): https://azcc.gov/docs/default-source/corps-files/fee-schedules/fee-schedule-llcs646a1cd0d6b24246ab2253aecbc3ab40.pdf
4. Arizona Corporation Commission — Fee and Payment Info: https://azcc.gov/corporations/fee-and-payment-info
5. BizReport — "Arizona LLC Articles Of Organization - Filing Guide In 2026" (Arizona Business Center replacing eCorp Jan 12 2026; processing-time claims, secondary): https://www.bizreport.com/articles-of-organization-arizona
6. LLC University — Arizona LLC newspaper publication requirements (Maricopa/Pima exemption, HB 2447 2017): https://www.llcuniversity.com/arizona-llc/publication-requirements/
7. A.R.S. § 29-4101 (PLLC requirement for licensed professions) — cited via search-result summary of azcc.gov guidance
8. IRS — Form SS-4: https://www.irs.gov/pub/irs-pdf/fss4.pdf (Rev. December 2025)
9. IRS — Processing status for tax forms (SS-4 fax/mail timelines): https://www.irs.gov/help/processing-status-for-tax-forms
10. CMS — Form CMS-10114, NPI Application/Update Form: https://www.cms.gov/medicare/cms-forms/cms-forms/downloads/cms10114.pdf (OMB 0938-0931, expires 03/2028)
11. CMS/NPPES — Apply for an NPI (processing times, $0 fee): https://nppes.cms.hhs.gov/help/npi-application-help-page
12. reginfo.gov — DEA Form-224, Application for Registration (OMB 1117-0014, rev. 10-20): https://www.reginfo.gov/public/do/DownloadDocument?objectID=111436701
13. DEA Diversion Control Division — Registration: https://www.deadiversion.usdoj.gov/drugreg/registration.html
14. GTC Consulting — DEA license renewal cost 2025 ($888/3-yr, current since Oct 2020, secondary): https://gtcconsults.com/stories/how-much-does-dea-license-renewal-cost-in-2025/
15. Arizona State Board of Pharmacy — Prescriber Registration FAQs (CSPMP, A.R.S. § 36-2606): https://pharmacypmp.az.gov/prescriber-registration-faqs
16. Arizona Medical Board — MD Universal Recognition License Application (blob-hosted PDF, current): azmd.gov (via azmbfileblob.blob.core.windows.net)
17. Arizona Medical Board — Forms Index (landing page, bot-blocked to automated fetch): https://azmd.gov/FormsIndex/FormsIndex
18. medlicensecoverage.com — "How Long Does a Medical License Application Take in Arizona?" (6–12 wks, IMLC 4–6 wks, secondary, 2025): https://medlicensecoverage.com/2025/08/20/how-long-does-a-medical-license-application-take-in-arizona/
19. Arizona Board of Osteopathic Examiners — Application for Osteopathic License + License Application Instructions (blob-hosted PDFs): azdo.gov (via azmbfileblob.blob.core.windows.net)
20. Arizona Board of Osteopathic Examiners — Initial License page: https://azdo.gov/licensure-compact/initial-license
21. Mutual Insurance Company of Arizona (MICA) — Who Is MICA / MPL Coverage (vendor): https://www.mica-insurance.com/who-is-mica ; https://www.mica-insurance.com/mpl-coverage/
22. Gallagher Malpractice — Arizona Medical Malpractice Insurance Overview (broker/vendor, 2025/2026): https://www.gallaghermalpractice.com/state-resources/arizona-medical-malpractice-insurance/
23. Desert Mountain Insurance — "Tort Reform & Medical Malpractice (2025)" (Roebuck v. Mayo Clinic, anti-abrogation clause, broker/vendor): https://desertmountaininsurance.com/tort-reform-on-medmal/
24. MEDPLI — Arizona Medical Malpractice Insurance 2026 Buyer's Guide (broker/vendor, updated May 2026): https://medpli.com/arizona-doctors-buying-guide-medical-malpractice-insurance/
25. `research/20-startup-costs-process.md` — Q1 dependency ordering, Q2/Q4 malpractice cost figures (DoctorsManagement 2026)
26. `research/92-practice-financing.md` — full financing/loan-packaging analysis (SBA forms/rules, Panacea/Provide, personal-guarantee requirement, de-novo underwriting-input gap)
27. SBA — Form 1919, Borrower Information Form: https://www.sba.gov/document/sba-form-1919-borrower-information-form
28. SBA — Form 159, Fee Disclosure and Compensation Agreement: https://www.sba.gov/sites/default/files/2022-02/SBA%20Form%20159_2.10.22-508_0.pdf
29. SBA — Form 413, Personal Financial Statement: https://www.sba.gov/sites/default/files/2025-02/SBAForm413.pdf
