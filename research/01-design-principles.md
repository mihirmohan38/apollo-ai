# Design Principles & Standing Assumptions
### Apollo AI — "GP Practice in a Box"

These are architectural constraints and assumptions to carry into any product/business design that comes out of the research. Added 2026-07-18 (Mihir).

## P1 — Human-in-the-loop is a permanent feature, not a temporary crutch
Much of this domain (billing judgment calls, patient complaints, staffing, payer negotiation) is irreducibly people-focused. We do NOT assume AI can fully eliminate the human. Anything we build should:

1. **Keep a human in the loop** on consequential decisions (coding/claims, compliance, patient-facing issues).
2. **Route those human decisions into evals** — every human correction/override is a labeled data point on model quality.
3. **Feed evals into a data-collection flywheel** — structured capture of human judgment as proprietary training/fine-tuning/eval data.
4. **Close the loop by improving the models** over time, expanding the share the AI can safely handle autonomously.

The HITL layer is therefore both the quality safeguard AND the moat-building data engine. Design it in from day one even if the AI is thin at launch.

## P2 — Assumption to validate: insufficient public datasets exist to build something good today
Mihir's hypothesis: there are not sufficient existing datasets in this domain (primary-care billing/coding, RCM, practice ops, payer contracting) to build strong AI out of the box — which is *why* the human-in-the-loop data flywheel matters as a wedge/moat. This needs validation (see `research/90-data-availability.md`, WS9). If good datasets DO exist and are accessible, the moat argument weakens and the strategy shifts.

**RESOLVED by WS9 (2026-07-18) — a SPLIT verdict, not a flat yes:**
- **P2 HOLDS where it matters:** no public corpus exists for outpatient primary-care E/M+CPT coding (CPT is AMA-copyrighted), for denial *outcomes*, or for front-office ops (tacit); and GPT-4 is <50% exact-match on ICD/CPT (NEJM AI 2024). Off-the-shelf public data cannot build production-grade primary-care billing/RCM/ops AI.
- **P2 is PARTIALLY REFUTED for two things:** provider-existence verification (NPI/PECOS/OIG/SAM — public, ~$0) and commercial negotiated rates (Transparency-in-Coverage files, public since July 2022; buy the cleaned pipeline from Turquoise/Serif rather than build). The *data* moat for rate benchmarking and much of credentialing verification is thin.
- **Reconciliation:** the moat is not "data in general" — it's **workflow + the gated remainder (CAQH/DEA/full PSV) + the proprietary outcome data the flywheel generates** (which payer approved, at what rate, in how many days, with what denial reason). That outcome layer exists in no public set; every incumbent AI coder is built on exactly this proprietary deployment flywheel. **P1 is therefore the right strategy — the framing shifts from "we have data" to "we own the workflow that generates the data."**

## Implication for the business model
If P2 holds, the go-to-market may be "services-heavy first, software/AI margin later": win practices with a human-augmented service, use the proprietary judgment data collected to progressively automate, and let unit economics improve as the model share grows. This is the classic "services-as-software" / forward-deployed wedge — validate whether it fits here.
