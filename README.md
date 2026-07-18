# Apollo AI — "GP Practice in a Box"

Entropic × Lightspeed × Abridge Healthcare Hackathon — started 2026-07-18.

## Thesis (not yet validated)

Making it cheaper, faster, and more efficient for GPs to open and run independent private practices increases the supply of primary care, and thereby the quality and accessibility of healthcare.

We are explicitly treating this as a hypothesis to pressure-test with sourced research, not an assumption to build on.

## Four pain pillars (from customer conversations)

1. **Billing / RCM** — most outsourced billing agencies underperform.
2. **Practice operations** — the practice-manager function is unusually broad and costly, while adjacent front-office and clinical-support roles have documented churn. Manager-specific churn and a supposed pre-med-manager pipeline are not established by the research.
3. **Payer credentialing / contracting + patient acquisition** — flagged as the biggest margin driver.
4. **Value-based care risk pooling** — a possible later-stage angle.

## Repo layout

- [`research/`](research/) — sourced research workstreams and synthesis, one file per workstream.
  - [`00-research-brief.md`](research/00-research-brief.md) — ground rules for research agents and the full workstream breakdown.
  - [`01-design-principles.md`](research/01-design-principles.md) — architectural constraints/assumptions for whatever we build (e.g. human-in-the-loop by design).
  - [`10-thesis-validation.md`](research/10-thesis-validation.md) through [`80-competitive-landscape.md`](research/80-competitive-landscape.md) — the core market and operating workstreams.
  - [`90-data-availability.md`](research/90-data-availability.md) through [`93-beachhead-selection.md`](research/93-beachhead-selection.md) — implementation inputs, business-model comparisons, financing, and beachhead selection.
  - [`99-synthesis.md`](research/99-synthesis.md) — current cross-workstream synthesis and unresolved kill risks.
- [`product/`](product/) — working product concept and architecture.
- [`web/`](web/) — RedwoodJS React interface.
- [`api/`](api/) — RedwoodJS GraphQL API, Prisma models, and Claude agent runtime.
- [`docs/`](docs/) — implementation and design-system notes.

## Research ground rules

- Cite everything — named, checkable sources only (CMS, MedPAC, HRSA, BLS, MGMA, AMA, AAFP, Medscape, McKinsey, Deloitte, Bain, Health Affairs, KFF, Commonwealth Fund, NBER, company filings/pricing).
- No made-up numbers — report "not found" if a claim can't be sourced.
- Note the year of every statistic; prefer 2022+.
- Geography: assume US unless stated otherwise.

## Product scaffold

The current buildable interpretation is an operations room for a physician launching an independent practice. Apollo coordinates a team of non-clinical agents, shows payer-enrollment clocks, and puts consequential actions into one human approval queue. This is intentionally a reversible scaffold while the research is still being completed.

### Current status

- **Implemented locally:** Redwood web/API foundation, Prisma schema and migrations, seeded SQLite workspace, polling GraphQL launch dashboard, persisted chat and agent runs, eight chief-of-staff tools, approval and payer-state models, audit events, payer artifact assembly, and the scripted payer simulator.
- **Implemented but credential/network-gated:** the Anthropic Messages Tool Runner and live public-source NPPES/OIG verification. SAM.gov is live only when `SAM_API_KEY` is configured. Deterministic mock and the original Claude Agent SDK no-tools fallback remain available.
- **Not live:** real CAQH/PECOS/APEP/payer submissions, authentication, multi-tenancy, background jobs, EHR connections, and production hosting. Payer responses and rate samples are deliberately labeled simulations.
- **Still being decided:** the initial geography, payer beachhead, operating model for human review, and which portions of the credentialing timeline are genuinely compressible.

### Stack

- RedwoodJS 8.9 with TypeScript
- React web side and GraphQL API side
- Prisma with local SQLite for zero-setup development
- Anthropic Messages Tool Runner, plus deterministic mock and Claude Agent SDK fallback providers
- Public GitHub repository: [`mihirmohan38/apollo-ai`](https://github.com/mihirmohan38/apollo-ai)

### Start locally

Use Node 20, then:

```bash
corepack enable
yarn install
yarn rw prisma migrate dev
yarn rw prisma db seed
yarn dev
```

The web app runs at `http://localhost:8910` and the API at `http://localhost:8911`.

Use `yarn build` for a production build. The project-level build script works around a RedwoodJS 8.9 issue with spaces in workspace paths.

Useful checks:

```bash
yarn type-check
yarn lint
yarn rw test api --no-watch --runInBand
```

### Enable the M1 chief-of-staff Tool Runner

Copy `.env.example` to `.env`, set `ANTHROPIC_API_KEY`, and change:

```text
AGENT_PROVIDER=anthropic-tool-runner
CLAUDE_MODEL=claude-opus-4-8
CLAUDE_MAX_TOKENS=64000
```

The Tool Runner exposes exactly eight bounded tools. Live checks are labeled with their source and fallback mode; external submissions remain mocked; attestations, signatures, and rate decisions stay behind physician-touch gates. Set `AGENT_PROVIDER=claude-agent-sdk` only when you specifically want the original one-turn, no-tools fallback.
