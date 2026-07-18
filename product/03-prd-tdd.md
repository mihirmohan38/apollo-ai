# Apollo In-Network — PRD / TDD (v1)
### The hackathon build: agent-driven credentialing cold-start, Arizona demo · 2026-07-18

*Bounded by design. Grounded in: product/00 §7 (demo slice), product/01 (execution map — L4 touches + verified channels), Mihir's build directives: L2-gray → proceed agent-driven; UI minimal, UX first; skip auth (GP is assumed signed in); keep it simple.*

---

## PART 1 — PRD

### 1.1 One-liner
**Apollo takes a licensed Arizona physician from "I want my own practice" to "in-network and payable with 5 payers" — the physician touches it ~16 times for ~90 minutes; agents and the Apollo bench do everything else.** The demo shows that promise happening, live.

### 1.2 The user & what they see
One user: **the physician-founder** (Dr. persona, already "authenticated"). One screen, three zones:

```
┌────────────────────────────────────────────────────────────────┐
│  Apollo · Dr. Sarah Chen, MD · Family Medicine · Queen Creek AZ │
├──────────────────────┬─────────────────────────────────────────┤
│  CHAT RAIL           │  PAYER BOARD                            │
│  (chief-of-staff     │  5 payer state machines · SLA clocks    │
│  thread; tutorial-   │  Medicare │ AHCCCS │ BCBSAZ │ UHC │ Aetna│
│  mode narration;     │  ──────────────────────────────────────│
│  approval cards      │  TOUCH METER: "3 of 15 touches done —   │
│  render inline)      │   12 min of your time so far"           │
└──────────────────────┴─────────────────────────────────────────┘
```
- **Chat rail** = the primary surface. The agent narrates in tutorial mode (every action explains *why* — "your CAQH attestation unlocks these three commercial lanes"), asks intake questions, and surfaces **approval cards** inline (approve / edit / reject).
- **Payer board** = the money shot. One column per payer, states advancing against **statutory SLA clocks (AZ SB 1291: 60-day credential + 30-day load from COMPLETE)**.
- **Touch meter** = the headline stat, made visceral: physician time spent vs. everything Apollo did.

No auth, no settings, no navigation. One practice, one scenario, hard-coded persona seeds (editable in intake).

### 1.3 The demo arc (what a judge watches, ~5 min)
1. **Intake** (chat): ~8 questions build the practice graph live; agent explains each dependency.
2. **Live verification** (real APIs): agent runs NPPES + OIG-LEIE (+ SAM if key configured) on a real NPI — results appear as verified checkmarks. *The credibility moment: this is not a mock.*
3. **Assembly**: agent fills the CAQH profile + CMS-855I/855B/588/460 + APEP + BCBSAZ/UHC/Aetna requests from the graph — each rendered as a **live artifact preview** (the actual form fields, filled).
4. **The touches**: approval cards arrive in the chat rail — "Sign your Medicare package (4 signatures, one sitting)," "Check the APEP attestation box," "Attest CAQH." Physician taps through. **An edit on any card is visibly logged as an eval record** — the flywheel, demonstrated on screen.
5. **Submission + time-lapse**: mocked submits fire; a **"advance time" control** compresses weeks into seconds; clocks tick; states advance; **one payer throws `INFO_REQUESTED`** → card → resolved → resumes.
6. **Contracts land**: rate panel shows offer vs. Medicare-benchmark (messenger-model-safe framing visible); physician e-signs the three commercial contracts represented in the current board; all five active lanes go green: **IN-NETWORK. Panel opens. 15 touches, ~84 minutes.** Mercy Care contracting is a deferred downstream flow after the AHCCCS Provider ID and is not counted in this review build.

### 1.4 What's real vs. mocked (honesty ledger — shown in the UI footer)
| Element | Status |
|---|---|
| NPPES verification | **REAL** — live tokenless CMS API |
| OIG LEIE exclusion check | **REAL** — public CSV fetched + searched |
| SAM.gov exclusion check | REAL if `SAM_API_KEY` set, else mocked + labeled |
| Agent reasoning, form assembly, tutorial narration | **REAL** — Claude, live |
| Approval cards + eval-record capture | **REAL** — actual flywheel schema written |
| State machine + SB 1291 SLA clocks | **REAL** code; statute-sourced durations |
| CAQH/PECOS/APEP/payer submissions & responses | **MOCKED** — scripted payer simulator |
| Rate benchmark table | **MOCKED/sampled** (Turquoise/Serif-style; CPT licensing noted) |

### 1.5 Non-goals (cut list — do not build)
Auth/multi-user · billing/coding/claims (per founder) · real gated submissions or RPA · Availity anything · EHR · Apollo-bench ops console (the bench is narrated, not built) · mobile · persistence beyond a local SQLite file · payer logos/trademark risk (use names in plain text).

### 1.6 Success criteria
Demo runs end-to-end in <6 min on localhost with only `ANTHROPIC_API_KEY` set; the NPPES call is visibly live; an edited approval card produces a visible eval record; the board reaches ACTIVE on all 5 payers; zero crashes on the happy path.

---

## PART 2 — TDD

### 2.1 Stack (boring on purpose)
- **Next.js (App Router) + TypeScript** — one process: UI + route handlers. No separate backend.
- **SQLite via `better-sqlite3`** — one file, sync API, zero config.
- **`@anthropic-ai/sdk`** — the only AI dependency.
- Plain CSS/Tailwind, no component library beyond minimal primitives. No state-management library — server is source of truth; UI polls/streams.

### 2.2 Agent design (the core)
**One orchestrator agent, not eight.** The specialist roster from product/00 §4 collapses into a single "chief of staff" for the demo — same tools, one persona, dramatically simpler. Turn-based, not long-running: every chat message or card action triggers **one Tool Runner turn**; all durable state lives in SQLite, so the agent is stateless between turns.

**Claude API usage (per current API reference):**
```ts
const runner = client.beta.messages.toolRunner({
  model: "claude-opus-4-8",
  max_tokens: 64000,
  stream: true,                                  // stream to the chat rail via SSE
  thinking: { type: "adaptive" },                // no temperature/top_p (rejected on 4.8)
  system: [{ type: "text", text: APOLLO_SYSTEM,  // frozen; scenario facts + tutorial voice
             cache_control: { type: "ephemeral" } }],  // prompt-cache the prefix
  messages: history,                             // full transcript from SQLite
  tools: TOOLS,                                  // betaZodTool definitions below
});
```
- Tools defined with `betaZodTool` (Zod schemas → typed inputs).
- Handle `stop_reason` including `refusal`; typed error chain (`RateLimitError` → `APIStatusError` → `APIConnectionError`).
- System prompt is **frozen** (cache-safe); volatile state reaches the agent via the `get_practice_state` tool, never via system-prompt interpolation.

**Tool surface (8 tools, all `betaZodTool`):**
| Tool | Does | Real/Mock |
|---|---|---|
| `get_practice_state` | Read graph + applications + pending cards (agent's context hydration) | real |
| `update_practice_graph` | Write intake fields (entity, NPI, license, DEA, malpractice…) | real |
| `verify_provider` | NPPES lookup + LEIE search (+SAM); persists verification results | **real APIs** |
| `assemble_application` | `{payer}` → fills the payer's form model from the graph; stores artifact JSON + preview | real assembly, forms from artifact register |
| `request_physician_touch` | Creates an approval card `{type: sign\|attest\|approve_rate\|resolve_info, payload}`; returns "pending" — **the HITL gate** | real |
| `submit_application` | `{payer}` → guard: required touches approved → state `SUBMITTED`; schedules mocked payer events | mock submit |
| `advance_time` | `{days}` → moves sim clock; due payer events fire (state transitions, INFO_REQUESTED, contract offers) | sim |
| `benchmark_rates` | `{payer}` → sampled rate table vs Medicare PFS + messenger-safe draft response | mock data |

**HITL mechanics:** `request_physician_touch` ends the agent's involvement for that item (card = pending in DB; turn completes). When the physician acts on the card, the app (a) writes the decision, (b) **if edited/rejected, writes an `eval_record`** `{surface, agent_output, human_corrected_output, reason_code, actor_role:"physician", ts}`, (c) triggers the next agent turn with a synthetic user message ("Card F1 approved"). No long-lived processes, no queues.

**Payer simulator:** a table of scheduled events per application (`at_sim_day, event`) written at submit time from a per-payer script (e.g., BCBSAZ: day 18 `UNDER_REVIEW`, day 30 `INFO_REQUESTED(missing COI)`, day 45 `COMMITTEE`, day 55 `CONTRACT_OFFERED(rate: 108% PFS)`…). `advance_time` fires due events through the same state machine the real product would use.

### 2.3 State machine (per provider × payer)
```
NOT_STARTED → DATA_GATHERING → READY_TO_SUBMIT → SUBMITTED → UNDER_REVIEW
  → PSV → COMMITTEE → CONTRACT_OFFERED → RATE_REVIEW → SIGNED → LOADED_ACTIVE
Branches: INFO_REQUESTED → (card) → UNDER_REVIEW · DENIED · CLOSED_PANEL
```
Transitions: `{from, event, to, guard?}` in one TS map. Every transition timestamped (sim clock) with SLA target; **SB 1291 clocks (60d credential / 30d load) start at `SUBMITTED` with a COMPLETE application** — the UI badge says exactly that. Medicare/AHCCCS use their own published timelines (15–90d / ~60d) — no statutory clock, labeled as such.

**Payer-specific touch gates (from product/01):** Medicare: F1–F4 before submit · AHCCCS: F5–F6 · CAQH: F7 gates the three commercial lanes represented in the current board · BCBSAZ: S4 attestation form + F9 · contracts: F10–F12 gate `SIGNED`. Setup touches S1–S4 appear once in onboarding as cards ("identity ceremony" is simulated with a labeled mock card — real I&A signup is out of demo scope). **F13 (Mercy Care contract signature) remains part of the broader execution map but is deferred here because Mercy Care contracting depends on the AHCCCS Provider ID and has no state-machine lane in M0/M1.**

### 2.4 Data model (SQLite, 6 tables)
```sql
practice(id, graph_json, sim_day, created_at)
applications(id, payer, state, sla_json, artifact_json, updated_at)
transitions(id, app_id, from_state, event, to_state, sim_day, actor)   -- the audit log
cards(id, type, title, payload_json, status: pending|approved|edited|rejected, minutes_est, sim_day)
eval_records(id, card_id, surface, agent_output_json, corrected_json, reason_code, ts)
messages(id, role, content_json, ts)                                    -- chat transcript
scheduled_events(id, app_id, at_sim_day, event, payload_json, fired)
```

### 2.5 Routes (5)
| Route | Method | Does |
|---|---|---|
| `/api/chat` | POST (SSE) | Append user msg → run Tool Runner turn → stream text + tool events |
| `/api/cards/:id` | POST | Approve/edit/reject → eval record if changed → trigger agent turn |
| `/api/state` | GET | Board + cards + touch-meter snapshot (UI polls 2s; simple > websockets) |
| `/api/verify-live` | (internal) | NPPES `npiregistry.cms.hhs.gov/api/?version=2.1&number=`, LEIE CSV (cached download, local search), SAM v4 if keyed |
| `/api/reset` | POST | Re-seed demo (judge-proofing) |

### 2.6 Build order (bounded milestones)
- **M0 — the spine (build first):** schema + state machine + payer simulator + `/api/state` + board UI with clocks + `advance_time`. *Runs without Claude — proves the demo mechanics.*
- **M1 — the agent:** Tool Runner + 8 tools + chat rail (SSE streaming) + intake + live NPPES/LEIE verify + assembly artifacts.
- **M2 — the touches:** approval cards + eval-record capture + touch meter + rate panel + INFO_REQUESTED branch + reset + honesty-ledger footer.
- **Stretch (only if time):** artifact preview rendered as the actual form layout (855I field names from the specimen PDFs); "what Apollo did while you were away" digest.

### 2.7 Risks & mitigations
| Risk | Mitigation |
|---|---|
| Live NPPES/LEIE flaky on demo wifi | Cache last successful response; labeled fallback fixture |
| Long agent turns stall the demo | Streaming always on; `effort` default; keep tool results small (state summaries, not dumps) |
| Refusal/safety stop mid-demo | Handle `stop_reason: "refusal"` gracefully in chat; retry path |
| Scope creep | §1.5 cut list is binding; anything not in M0–M2 is a no |

---

*Next step after sign-off: scaffold M0 (`apps/demo/` in this repo), seed the AZ payer scripts, then wire the agent (M1).*

---

## ADDENDUM v1.1 — Stack pivot to the existing Redwood foundation (2026-07-18)

Mihir's Desktop session had already committed a **Redwood foundation** (`0c8cd18`): Prisma+SQLite schema (Practice, PayerApplication, ApprovalItem, AgentRun, AgentDefinition, ActivityEvent), a `launchDashboard` GraphQL SDL+service, an agent runtime with a provider boundary (`api/src/lib/agents/runtime.ts`), and design docs. Per founder direction ("if there isn't a difference use it"), **the build targets this foundation instead of a fresh Next.js app**. §2.1/§2.5 are superseded as follows; everything else in this spec (screen design, agent tools, state machine, touches, simulator, milestones, cut list) stands:

- **Stack:** RedwoodJS 8 (existing) · Prisma + SQLite (existing) · GraphQL SDL/services instead of REST routes · Node 20 / yarn 4 workspaces (existing).
- **Chat transport:** polling (2s), not SSE — chat turns run as `AgentRun` records; the UI polls for new messages. Consistent with the board's polling; removes the one reason Next.js was chosen.
- **Data model:** extend the existing Prisma models rather than the §2.4 tables 1:1 — `ApprovalItem` absorbs `cards`, `ActivityEvent`/a new `StateTransition` absorbs `transitions`; add `EvalRecord`, `ScheduledEvent`, sim-clock fields.
- **Agent lane:** unchanged in design (Claude API Tool Runner, `claude-opus-4-8`, 8 tools) — implemented as a new provider inside the existing `runtime.ts` boundary using `@anthropic-ai/sdk` (the scaffold's single-turn Agent SDK provider remains as a fallback).
- **Routes → GraphQL:** `/api/state` → extended `launchDashboard` query · `/api/time`, `/api/reset`, `/api/cards/:id`, `/api/chat` → mutations.
