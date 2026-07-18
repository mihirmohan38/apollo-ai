# Apollo Practice OS Dashboard Design

## Status and scope

This document is the design and implementation brief for Apollo's practice operating system. It does not authorize application-code changes.

The selected direction is the **Relay Room**: a calm operating system organized around who owns the next move, not a wall of agent cards. It preserves the existing M0/M1 launch experience, gives an existing clinic a safe intake path, and converges both journeys on one ongoing-management workspace.

The design is grounded in:

- `product/00-concept-and-architecture.md`
- `product/01-in-network-execution-map.md`
- `product/02-billing-rcm-execution-map.md`
- `product/03-prd-tdd.md`
- `product/artifacts/00-artifact-register.md`
- `product/artifacts/A-setup-register.md`
- `product/artifacts/B-coverage-register.md`
- `product/artifacts/C-ongoing-register.md`
- `research/30-billing-rcm.md`
- `research/40-practice-ops-staffing.md`
- `research/60-patient-acquisition.md`
- `research/70-value-based-risk.md`
- `research/90-data-availability.md`
- `research/99-synthesis.md`
- `docs/design-system.md`
- `docs/technical-foundation.md`

## Product boundary

M0 and M1 are internal implementation milestones, not clinic lifecycle stages:

- **M0:** schema, payer state machine, simulator, board, clocks, and time advancement.
- **M1:** chief-of-staff agent, intake, live verification, and artifact assembly.

The user-facing lifecycle is:

```text
NEW CLINIC
Setup -> credentialing/enrollment -> contracting/load -> RCM readiness
-> ongoing practice management

EXISTING IN-NETWORK CLINIC
Minimal import + authority/readiness check -> gap remediation if needed
-> ongoing practice management
```

Both entry journeys converge on the same practice graph, work and approval model, evidence store, audit log, and ongoing operating domains.

## Subject, audiences, and page jobs

**Subject:** a non-clinical operating room for an independent primary-care practice.

**Primary audience:** physician-owner.

**Secondary audience:** Apollo practice managers, billers, credentialing specialists, and reviewers.

**Physician home job:** show what needs the physician, what Apollo is handling, and whether the practice is operating safely.

**Apollo operator home job:** move evidence-backed exceptions through queues before payer, revenue, patient, or compliance deadlines are missed.

## Evidence-backed entry journeys

### New clinic

1. **Intent and tutorial intake**
   - Collect physician, entity, location, specialty, license, malpractice, DEA, banking, and payer preferences.
   - Explain dependencies while collecting them.
   - Build the practice graph.
   - Begin a financing packet in parallel only when requested.
2. **Foundation and delegated access**
   - Entity and EIN.
   - Type-1 and Type-2 NPIs.
   - State license, DEA/CSPMP, malpractice.
   - CMS I&A surrogacy, CAQH Practice Manager access, APEP domain access, and AZ Blue consultant authorization.
   - Physician performs identity-bound actions, attestations, and signatures.
3. **Network entry**
   - Verify NPPES, LEIE, SAM, and license status.
   - Assemble and maintain CAQH.
   - Assemble Medicare PECOS and AHCCCS/APEP packages.
   - Submit commercial participation requests.
   - Track one payer state machine per provider x payer x location.
   - Resolve information requests and expired-document branches.
   - Show statutory clocks only where they legally apply.
4. **Contracting**
   - Receive the agreement and fee schedule.
   - Benchmark against Medicare PFS using messenger-model-safe framing.
   - Physician accepts, counters, or rejects and signs.
   - Apollo chases countersignature, contract load, and effective date.
5. **Operating readiness**
   - Clearinghouse relationship exists.
   - Medicare CEDI and payer EDI enrollment are complete.
   - ERA/835 and EFT enrollment are complete.
   - Apollo has sanctioned Availity billing-service access.
   - Standing claim-certification/signature-on-file authority exists.
   - Test 837P claim passes.
   - Directory listing and panel state are verified.
6. **Graduation**
   - Carry forward contracts, effective dates, CAQH state, delegated access, artifacts, approvals, and outcome history.
   - Change the chief of staff from tutorial behavior to exception-led operating behavior.
   - Begin recurring RCM, recredentialing, directory, compliance, growth, and practice-operations cadences.

### Existing in-network clinic

The repository supports direct entry to ongoing management conceptually, but does not yet contain a verified existing-practice import execution map. This flow is therefore a required prototype, not a claim of live integration.

1. **Minimal practice import**
   - Legal entity, TIN, providers, NPIs, and locations.
   - Payer products, contracts, effective dates, fee schedules, and current network state.
   - CAQH state and re-attestation date.
   - Clearinghouse, Availity/CEDI, EDI, ERA, and EFT state.
   - Current PM/EHR system.
   - Open A/R, recent 837P/835 history, denials, and appeals.
   - Directory and open-panel state.
   - Compliance expirations, current staff, and desired Apollo scope.
2. **Authority and access check**
   - Apollo has its own sanctioned delegated seats.
   - Provider has granted necessary organization access.
   - Standing billing/delegation authorizations are on file.
   - EFT points only to the provider-controlled account.
   - No personal credential sharing is required.
3. **Readiness and gap scan**
   - Ready for Apollo.
   - Ready with warnings.
   - Requires remediation.
4. **Choose operating scope**
   - Billing/RCM.
   - Network lifecycle and contracting.
   - Front office.
   - Compliance.
   - Growth/panel.
   - Broader fractional practice management.
5. **Enter ongoing management**
   - Land at the same ongoing workspace as a graduated new clinic.
   - Preserve unresolved import items as blockers or warnings.

Typical remediation branches include expired CAQH, missing payer/location contracts, credentialed-but-not-loaded relationships, missing ERA/EFT/EDI setup, directory mismatches, unsupported clearinghouse access, aged A/R without history, upcoming recredentialing, missing billing-agent authority, and compliance expiry.

## Operational domains and evidence strength

| Domain | Primary flow | Human gate | Status |
|---|---|---|---|
| Chief of staff | Hydrate state -> prioritize -> route -> audit -> digest | Routes consequential residue to physician | Defined and represented in current code |
| Intake/onboarding | Collect -> verify -> build graph -> establish scope | Physician confirms identity/history | New-clinic flow defined; existing import is prototype |
| Credentialing/enrollment | Verify -> assemble -> delegated submit -> chase -> resolve -> approve | Apollo QA; physician signs/attests | Fully execution-mapped for AZ |
| Contracting/rates | Receive -> benchmark -> draft -> decide -> sign -> load | Physician owns rate and signature | Execution-mapped; seeded as ready |
| Financing | Assemble -> refer -> lender underwrites | Physician signs; lender decides | Launch-only, partner-powered |
| Billing/coding | Eligibility -> documentation -> code review -> scrub -> submit -> post | Physician documents; Apollo reviews uncertainty | Execution-mapped; not in current demo scope |
| Denials/appeals | Triage -> root cause -> draft -> file -> monitor -> escalate | Physician on clinical appeals | Execution-mapped as RCM subdomain |
| Front office | Intake/scheduling/reminders/calls -> human escalation | Human for sensitive patient exceptions | Vision-level; prototype |
| Compliance | Track -> assemble evidence -> attest -> renew | Physician/principal on attestations | Some artifacts mapped; broader flow incomplete |
| Growth/panel | Directory -> capacity -> assignment eligibility -> channels | Physician approves capacity/spend/message | Partly mapped; attribution incomplete |
| Practice operations | Team, payroll, procurement, vendors, complaints, facilities | Human on HR/vendor/clinical boundaries | Service vision only; prototype |
| VBC | Assess -> compare ACOs -> sign -> add TIN -> monitor | Physician approves agreement/risk | Later; shared savings only |

Prototype data must not make an unmapped domain appear operational.

## Design exploration

### Rejected: Domain cockpit

A left navigation and equal grid of Network, Revenue, Front office, Compliance, Growth, and Team cards.

```text
| NAV | 3 decisions need you                  |
|     | Network | Revenue | Growth            |
|     | Team    | Front   | Compliance        |
```

It is easy to understand and implement, but it is the generic SaaS answer. It hides cross-domain dependencies, turns agents into decorative cards, and falsely suggests equal maturity.

### Rejected as the full product: Practice ledger

A chronological stream of every agent, human, payer, and artifact event.

```text
08:40  Eligibility batch completed
09:12  Aetna requested malpractice COI
09:31  835 posted: $18,420
10:05  Physician decision: clinical appeal
```

It is strong for auditability and documents, but launch chronology does not organize steady-state concurrency. It remains the pattern for Activity and Records.

### Selected: Relay Room

Every work item moves among three accountable lanes:

```text
APOLLO                    OUTSIDE                    YOU
preparing / reviewing     payer / vendor / agency   decision / signature
```

A small baton identifies who owes the next move. Domains provide context; custody provides priority.

```text
| NAV | APOLLO             OUTSIDE             YOU          |
|     | 18 active          7 waiting           3 decisions  |
|     |------------------------------------------------------|
|     | 3 decisions need you                                |
|     | o-------------o-------------------* Medicare sign    |
|     | *-------------o-------------------o Aetna follow-up  |
|     |------------------------------------------------------|
|     | Practice operating bands | While you were away      |
```

This matches the product's real state classes: Apollo is working, an outside organization owes the move, or an authorized human must decide.

## Self-critique and revision

The first Relay Room concept risked becoming a dark mission-control dashboard with neon statuses, dense metrics, and floating cards. The final direction corrects that:

- Keep the light clinical palette; navy is authority, not an all-screen theme.
- Use flat sheets and dividers; elevation is reserved for a decision or detail layer.
- Orange appears only for consequential human action.
- Agents do not get avatars, personality colors, glows, or decorative chat bubbles.
- Do not lead with KPI cards; lead with custody and next action.
- Use one orchestrated motion: the custody baton shifts lanes after a transition.
- Preserve the launch timeline inside launch; use the custody track across the operating system.
- Keep conversation contextual rather than making a chatbot the homepage.

## Information architecture

### Global navigation

```text
Today
Work
Network
Revenue
Practice
Growth
Records
```

```text
Practice
|- Front office          PROTOTYPE
|- Team & coverage       PROTOTYPE
|- Compliance            PARTIALLY MAPPED
|- Vendors               PROTOTYPE
`- Facilities            PROTOTYPE

Records
|- Documents
|- Activity
|- Integrations
`- Launch record
```

Rules:

- Launch is primary only while launch work is active.
- After graduation it moves to `Records -> Launch record`.
- Prototype domains remain visible but permanently labeled.
- Settings live under the practice/profile control.
- Chat opens in the context of a work item, domain, or digest.

### Page hierarchy

```text
Entry
|- Start a new clinic
|  `- Launch workspace
|     |- Practice foundation
|     |- Network applications
|     |- Decisions
|     |- Documents
|     `- Operating-readiness gate
`- Bring an existing clinic
   `- Import/readiness workspace
      |- Practice identity
      |- Network relationships
      |- Revenue connections
      |- Authorizations
      |- Current obligations
      `- Gap remediation

Ongoing operating system
|- Today
|- Work
|- Network
|- Revenue
|- Practice
|- Growth
`- Records
```

## Entry UI copy

### Journey choice

> **How are you starting?**
>
> Apollo adapts to the practice you have today.

> **Start a new clinic**
>
> Build the practice, join payer networks, and get ready for the first paid visit.

Button: `Start my clinic`

> **Bring an operating clinic into Apollo**
>
> Import your payer relationships and revenue setup, then see what needs attention.

Button: `Bring in my clinic`

> Apollo will not change submissions, payment accounts, or payer access during this review.

### Existing-clinic results

> **Ready for Apollo**
>
> Your payer, clearinghouse, and authorization setup is sufficient to begin ongoing management.

> **Ready with 4 warnings**
>
> Apollo can begin work, but these items may interrupt payment or network status.

> **2 blockers before Apollo can operate**
>
> Availity access and claim-certification authority are still missing.

## Graduation model

### Can open

Reached when at least one selected payer is loaded and active, the directory and panel are valid, revenue connections are ready, and a test claim passes.

At this point `Today` becomes the default home and ongoing management begins while other payer applications remain active in Network.

> **Chen Family Medicine can open in network**
>
> Medicare is active and the revenue connection passed its test claim. Apollo will keep the remaining payer applications moving from your Network workspace.

Button: `Enter practice management`

### Launch complete

Reached when the selected launch payer set and setup scope are complete. The launch timeline becomes a permanent record rather than disappearing.

## Object model

```text
Practice
|- lifecycle
|- providers and locations
|- activated services
|- domain health
|- delegated access
|- external connections
`- provenance

Work item
|- domain and agent
|- current custodian
|- next authorized actor
|- external party
|- state and priority
|- deadline / SLA
|- evidence and artifact
|- approval requirement
|- confidence
|- provenance
`- audit history

Records
|- documents
|- agent runs
|- decisions and corrections
|- state transitions
`- external responses
```

Custodians:

- `APOLLO_AGENT`
- `APOLLO_STAFF`
- `EXTERNAL_PARTY`
- `PHYSICIAN`
- `PRACTICE_STAFF`

Provenance:

- `LIVE_VERIFIED`
- `IMPORTED_VERIFIED`
- `IMPORTED_UNVERIFIED`
- `SIMULATED`
- `PROTOTYPE_DUMMY`
- `DERIVED`

## Physician view

### Desktop home

```text
+--------------------------------------------------------------------------+
| APOLLO   Chen Family Medicine                 Operating - Queen Creek AZ |
+--------------+-----------------------------------------------------------+
| Today        | APOLLO               OUTSIDE                 YOU          |
| Work     3   | 18 moving            7 waiting               3 decisions |
| Network      +-----------------------------------------------------------+
| Revenue      | 3 decisions need you                                     |
| Practice     |                                                          |
| Growth       | Medicare enrollment package                 Due today    |
| Records      | o Apollo -------- o Noridian ---------- * You            |
|              | Four signatures, prepared from verified practice data.   |
|              | [Review and sign] [Ask Apollo]                            |
|              |                                                          |
|              | Aetna contract offer                        Due Thu      |
|              | o Apollo -------- o Aetna ------------- * You            |
|              | Offer is 108% of Medicare. No term changes found.        |
|              | [Review offer]                                            |
|              +-----------------------------+-----------------------------+
|              | Practice status             | While you were away        |
|              | Network     4 active / 1    | 23 claims submitted        |
|              | Revenue     On track         | 4 denials resolved         |
|              | Front desk  Prototype data  | CAQH documents refreshed   |
|              | Compliance  1 due in 21d    | [Read the full update]      |
+--------------+-----------------------------+-----------------------------+
```

The physician sees at most three leading decisions, why each is theirs, evidence, the proposed action, domain health, and Apollo's completed work. Routine coding and administrative-denial work stays out of this view.

### Decision detail

```text
Medicare enrollment package

Why this needs you
CMS requires the individual practitioner to sign these certifications.

Apollo prepared
CMS-855I - CMS-855B - CMS-588 - CMS-460

Evidence
NPI verified live Jul 18, 9:42 AM
License verified Jul 18, 9:43 AM
Bank letter uploaded Jul 17

What happens next
Apollo submits through its approved PECOS surrogate seat.

[Review documents] [Review and sign]
```

Secondary action: `Send back with a reason`

## Apollo operator view

```text
+--------------------------------------------------------------------------+
| APOLLO WORKBENCH   Chen Family Medicine            12 SLA-sensitive     |
+--------------+-----------------------------------------------------------+
| Workbench    | Saved views: My queue | Needs QA | Waiting | Overdue      |
| Practices    +-----------------------------------------------------------+
| Network      | DUE  OWNER     DOMAIN    WORK                 CONFIDENCE  |
| Revenue      | 2h   You       Network   Aetna COI response      94%      |
| Front office | 5h   Biller 4  Revenue   CO-16 denial             81%      |
| Compliance   | Thu  Dr Chen   Network   Contract signature      100%      |
| Records      | Fri  Payer     Revenue   Appeal response          -       |
|              +--------------------------------------+--------------------+
|              | Selected work item                   | Evidence & history |
|              | Proposed response                    | Source documents   |
|              | Agent rationale                      | Corrections        |
|              | [Approve work] [Edit] [Escalate]     | Audit trail        |
+--------------+--------------------------------------+--------------------+
```

Operator requirements:

- Dense queue rather than consumer cards.
- Saved queue views.
- Confidence and evidence before action.
- Explicit agent-versus-staff ownership.
- Reason codes on corrections.
- Waiting items remain visible without appearing actionable.
- No consequential bulk approval.

## Domain surfaces

### Network

Use a payer-relationship table with payer/product, credentialing state, contract/load state, effective date, directory/panel state, custodian, next deadline, and provenance.

Detail includes state trail, statutory or informational clock, CAQH dependency, artifacts, information requests, recredentialing dates, and directory hygiene.

> **Waiting on Aetna**
>
> Aetna received the complete application 18 days ago. No action is needed from you.

### Revenue

Use the real revenue cycle rather than a chart-first finance page.

```text
ELIGIBILITY -> DOCUMENTATION -> CODE REVIEW -> CLAIM -> PAYMENT -> EXCEPTION
   98.1%          current          14           412      $184k       26
 confirmed                       review         sent     posted      open
```

Below it: Apollo review, denials and appeals, A/R aging, reconciliation exceptions, revenue connections, and physician clinical-appeal residue.

> **No clinical appeals need you**
>
> Apollo is handling 12 administrative denials.

> **Prototype data**
>
> Claim and payment figures are sample data until a clearinghouse connection is added.

### Practice

Tabs: Front office, Team, Compliance, Vendors, Facilities.

> **Front office is in prototype**
>
> The workflow below uses sample calls and appointments. Apollo is not connected to your scheduling system.

### Growth

Order information as panel capacity, directory freshness, assignment eligibility, patient sources, then channel activity.

> **Open for 384 more patients**
>
> Mercy Care directory data was verified 12 days ago.

> Arizona does not publish a ranked auto-assignment algorithm. Apollo tracks documented eligibility inputs only.

### Records

Documents, decisions, corrections, agent work, state changes, external responses, and the launch record. Every record includes provenance and actor.

## Token system

| Token | Hex | Use |
|---|---:|---|
| Deep chart | `#102A3A` | Navigation, authority, primary text |
| Exam paper | `#F4F7F6` | Application field |
| Instrument blue | `#2F7087` | Active operations, live links, custody motion |
| Decision orange | `#EC7440` | Consequential human decision only |
| Cleared green | `#3C775D` | Verified and completed |
| Divider mist | `#D6E0E2` | Structure and boundaries |

Typography:

- Section/display: Avenir Next Condensed Demi Bold, used sparingly.
- Body/action: Avenir Next.
- Operational data: SF Mono.
- No oversized marketing type inside the product.
- Machine states may use terse uppercase; normal UI copy stays sentence case.

Layout:

- 4px spacing base.
- 24px desktop gutter; 16px tablet/mobile.
- 24-32px section separation.
- 48px compact and 64px evidence-rich row heights.
- 8px control radius; 10px decision-layer radius.
- Dividers instead of a wall of containers.
- Shadows only on overlays and active decision layers.

Motion:

- The custody baton shifts lanes in 180ms.
- Reduced motion changes state instantly.
- No pulsing, typing theater, or ambient agent animation.

## Responsive behavior

### Tablet

- Collapse navigation to icons plus the active label.
- Keep custody summary at the top.
- Move the digest below domain health.
- Use a right drawer for detail evidence.
- Hide table columns by priority rather than shrinking them into illegibility.

### Mobile physician view

Bottom navigation: `Today | Work | Domains | Records`.

```text
[3 need you]

Medicare enrollment
YOU - Due today
Review four prepared signatures
[Review and sign]

Aetna contract
YOU - Due Thu
108% of Medicare
[Review offer]

[What Apollo handled today]
[Practice status]
```

Custody becomes a textual state and compact three-dot track. Tables become lists. Physician approvals never require horizontal scrolling.

### Mobile operator view

Support urgent triage and individual review, not dense queue management. Evidence opens as a full-screen sheet and multi-select is disabled. Desktop remains primary.

## Empty, error, and provenance states

### Empty decision queue

> **No decisions need you**
>
> Apollo is handling 18 active items. The next expected physician action is a CAQH re-attestation in 24 days.

### Empty revenue feed

> **No claims have arrived**
>
> Connect a clearinghouse or upload a sample 837P file to preview the revenue workflow.

### Live-source error

> **NPPES could not be reached**
>
> Showing the last verified response from Jul 17 at 4:16 PM. Apollo will retry automatically.

Actions: `Retry now` and `View cached evidence`.

### Integration error

> **Claims data stopped updating at 8:42 AM**
>
> Apollo is still receiving payer responses, but today's collections may be incomplete.

Action: `Reconnect Availity`.

### Import uncertainty

> **Contract status not verified**
>
> This effective date came from the uploaded spreadsheet. Add the payer letter or mark it for Apollo review.

### Prototype state

Persistent label: `Prototype data`.

Expanded explanation:

> This workflow uses sample information. Apollo is not connected to the source system and has not performed these actions.

Do not use `AI-generated` as a provenance label; it does not say whether the underlying state is real.

## Dummy data schema

```ts
type Provenance =
  | 'LIVE_VERIFIED'
  | 'IMPORTED_VERIFIED'
  | 'IMPORTED_UNVERIFIED'
  | 'SIMULATED'
  | 'PROTOTYPE_DUMMY'
  | 'DERIVED'

type Custodian =
  | 'APOLLO_AGENT'
  | 'APOLLO_STAFF'
  | 'EXTERNAL_PARTY'
  | 'PHYSICIAN'
  | 'PRACTICE_STAFF'

type WorkItem = {
  id: string
  practiceId: string
  domain:
    | 'NETWORK'
    | 'REVENUE'
    | 'FRONT_OFFICE'
    | 'COMPLIANCE'
    | 'TEAM'
    | 'VENDORS'
    | 'GROWTH'
    | 'VBC'
  title: string
  summary: string
  state: string
  currentCustodian: Custodian
  nextAuthorizedActor?: Custodian
  externalParty?: string
  agentSlug?: string
  staffOwner?: string
  dueAt?: string
  sla?: {
    type: 'STATUTORY' | 'INFORMATIONAL' | 'INTERNAL'
    label: string
    daysRemaining: number
  }
  requiresApproval: boolean
  approvalReason?: string
  confidence?: number
  artifactIds: string[]
  evidenceIds: string[]
  provenance: Provenance
  sourceUpdatedAt?: string
}

type DomainHealth = {
  domain: WorkItem['domain']
  status: 'ON_TRACK' | 'NEEDS_ATTENTION' | 'BLOCKED' | 'PROTOTYPE'
  headline: string
  supportingText: string
  provenance: Provenance
}

type Evidence = {
  id: string
  label: string
  source: string
  verifiedAt?: string
  strength: 'VERIFIED' | 'DIRECTIONAL' | 'UNKNOWN'
  provenance: Provenance
}

type RevenueSnapshot = {
  eligibilityConfirmedPct: number
  claimsSubmitted: number
  paymentsPostedCents: number
  openDenials: number
  clinicalAppealsNeedingPhysician: number
  provenance: Provenance
}
```

Seed examples:

- Simulated payer information request.
- Physician contract decision.
- Apollo coding-review item.
- Administrative denial handled without physician action.
- Clinical appeal requiring physician judgment.
- Expired CAQH warning.
- Front-office prototype escalation.
- Compliance renewal.
- Imported-unverified payer contract.

## Implementation brief

### Preserve

- Redwood and GraphQL foundation.
- Existing payer state machine and transition history.
- Current chat and intake capability.
- Real-versus-mocked honesty.
- Existing design tokens unless deliberately migrated.
- Orange exclusively for human attention.

### Routes

```text
/                         entry or lifecycle-aware redirect
/start                    two-journey selector
/launch                   current M0/M1 launch workspace
/import                   existing-clinic readiness prototype
/today                    ongoing physician home
/work                     physician work queue
/network                  payer lifecycle
/revenue                  RCM prototype
/practice/:section        operating-domain prototypes
/growth                   growth prototype
/records                  documents, activity, launch record
/operator                 Apollo workbench prototype
```

### Component seams

- `AppShell`
- `LifecycleSwitcher`
- `CustodySummary`
- `CustodyTrack`
- `WorkItemRow`
- `DecisionPanel`
- `DomainHealthBand`
- `ProvenanceBadge`
- `EvidenceList`
- `ActivityLedger`
- `LaunchTimeline`
- `PayerRelationshipTable`
- `RevenueCycleStrip`
- `PrototypeNotice`
- `ResponsiveDetailSheet`

### Data boundary

Do not force all future domains into the current Prisma schema. Add a frontend view-model layer:

```text
Current GraphQL launch data
        |
        v
LaunchDashboardAdapter
        |
        v
Shared PracticeOS view model
        ^
        |
Typed prototype fixtures for unmapped domains
```

One provenance renderer must apply to live, imported, simulated, and dummy data. Prototype fixtures must never masquerade as GraphQL-backed state.

### Implementation sequence

1. Add the app shell, lifecycle-aware routing, token cleanup, and custody components.
2. Wrap the current launch board at `/launch` without regressing behavior.
3. Add the two-entry selector and existing-clinic import prototype.
4. Build ongoing physician Today from current launch data plus typed prototype fixtures.
5. Build Network from current payer objects.
6. Build Revenue and Practice prototypes with permanent provenance labels.
7. Build the Apollo operator workbench from the shared work-item view model.
8. Add responsive behavior, keyboard navigation, reduced motion, empty/error states, and visual-regression coverage.
9. Perform a screenshot critique for card-wall creep, orange misuse, provenance visibility, and physician/operator role leakage.

## Known design constraints and unresolved evidence

- Existing-clinic import is not execution-mapped and must remain a prototype.
- EHR integration posture is unresolved.
- Front-office and broad practice-management domains lack the execution depth of credentialing and billing.
- Staffing, payroll, vendors, procurement, complaints, and facilities have no verified agent contracts or connectors.
- Commercial EFT mechanics are not verified payer by payer.
- Some billing-agent appeal authority remains conservatively handled with defensive authorization.
- Arizona has no published ranked auto-assignment algorithm.
- Contract-renewal windows are payer-specific and unmapped.
- VBC is later-stage and aggregation-dependent.
- Services-margin expansion remains an operating bet and must not be implied by prototype autonomy metrics.
