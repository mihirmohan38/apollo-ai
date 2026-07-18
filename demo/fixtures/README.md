# Apollo fictional demo fixtures

This directory is a deterministic, explicitly fictional data pack for Apollo’s two entry journeys:

- `new-clinic-lifecycle.json`: a physician-founder goes from practice foundation through network entry, operating readiness, and launch graduation.
- `existing-clinic-readiness.json`: an already operating clinic is imported, scanned for authority/revenue/network gaps, remediated, and represented in ongoing management.
- `catalog.json`: shared payer, agent, coding, modifier, and denial-code examples.
- `manifest.json`: pack version, deterministic clock, allowed provenance values, and scenario inventory.

Run validation with:

```bash
node demo/validate-fixtures.mjs
```

## Safety boundary

Every person, organization, identifier, credential, portal response, contract, rate, patient, encounter, claim, payment, appeal, and activity record is fictional. NPI values are `0000000000`; EIN, license, DEA, bank, access, member, and claim identifiers contain obvious `DEMO` markers and are invalid for real transactions. No passwords, API keys, SSNs, real bank numbers, real PHI, official CPT descriptions, or proprietary payer form contents are included.

`LIVE_VERIFIED` is part of the shared product enum but is intentionally unused for the fictional providers in this pack. Their NPI/LEIE/SAM examples are `SIMULATED`, set `liveLookupAllowed: false`, and never claim Apollo contacted a live source.

## Provenance dictionary

| Value | Meaning in this pack |
|---|---|
| `LIVE_VERIFIED` | Reserved for an actual successful public-source check; intentionally unused for fictional subjects. |
| `IMPORTED_VERIFIED` | Imported fictional record backed by a referenced synthetic document or external response. |
| `IMPORTED_UNVERIFIED` | Imported assertion without sufficient evidence; must remain visibly uncertain. |
| `SIMULATED` | Output of the payer, claim, payment, or workflow simulator. |
| `PROTOTYPE_DUMMY` | Sample data for an operational domain that is not yet connected or fully execution-mapped. |
| `DERIVED` | Deterministic calculation from other fixture records. |

## Core object groups

| Group | Important fields |
|---|---|
| Practice graph | `practice`, `entities`, `providers`, `locations`, identifiers, licenses, DEA, malpractice, banking, contacts, and documents. |
| Authority | `delegatedAccess` and `authorizations`; own-seat access is distinct from identity-bound physician actions. |
| Network | CAQH/PECOS/APEP profiles, payer relationships, status trails, information requests, contracts, rate samples, effective dates, directories, panels, and recredentialing dates. |
| Revenue readiness | Clearinghouse, Availity/CEDI, EDI, ERA, EFT, standing claim certification, and test-claim results. EFT always points to the practice-controlled fictional bank token; Apollo is never the payee. |
| Revenue operations | Synthetic patients and encounters, eligibility, confidence-gated code review, 837P-like claims, 999/277CA-like acknowledgments, 835-like remittances, CARC/RARC denial branches, appeals, posting exceptions, and A/R aging. These are workflow-shaped JSON, not valid X12 transactions. |
| Practice OS | Work-item custody, agents, approval/eval records, evidence, artifacts, activity history, domain health, front-office/team/compliance/growth prototypes, and lifecycle snapshots. |

## Reference conventions

- IDs are globally unique and use an obvious prefix such as `PRACTICE-DEMO-*`, `CLAIM-DEMO-*`, or `EVIDENCE-DEMO-*`.
- Fields ending in `Id` or `Ids` reference another object in this fixture pack, except code identifiers and dates, which have explicit names.
- Dates are fixed ISO-8601 values centered on the pack clock. The validator never reads the wall clock.
- Monetary values are integer cents. Rate examples are sampled and messenger-model-safe; they are not real offers or negotiation advice.
- CPT/HCPCS labels are paraphrased. CPT is maintained and licensed by the AMA; production use requires the appropriate license and current code set.

## Scenario snapshots

Snapshots are deltas over the scenario’s canonical records. They make meaningful demo beats reproducible without duplicating the complete graph:

- New clinic: intake complete, live-verification shape, applications submitted, payer information request, “can open,” and launch complete.
- Existing clinic: import received, two-blocker readiness result, authority remediation, and ongoing management.

The validator checks global ID uniqueness, references, provenance, fictional identifiers, payer status-trail consistency, launch-readiness dependencies, authority and EFT boundaries, claim/remittance/appeal links, and prototype labeling.
