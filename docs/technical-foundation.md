# Apollo technical foundation

## What the project appears to be

Apollo is a non-clinical operating team for independent physician practices. The initial wedge is launching a practice through the credentialing and payer-contracting dead zone; the longer-term product is the operating layer that keeps the practice paid, staffed, compliant, and in network.

The most important product surface is therefore not a chatbot. It is a shared operations room with three kinds of state:

1. what the agents are doing;
2. what an outside organization is waiting on;
3. what requires a human decision.

## Scaffolded boundaries

### Redwood web side

The initial launch room visualizes the practice launch plan, payer application clocks, the physician approval queue, agent definitions, and an audit trail. It is backed by GraphQL rather than hard-coded page data.

### Redwood API side

The API owns business state and exposes a narrow launch-dashboard query plus an agent-run mutation. Authentication is intentionally still a stub and must be implemented before any real customer or protected data is introduced.

### Local data

Prisma and SQLite keep local development friction close to zero. The data model separates agent definitions from agent runs, and gives payer applications, approvals, and audit events first-class records. This can migrate to Postgres without changing the product boundary.

### Claude runtime

`api/src/lib/agents/runtime.ts` is the provider boundary. Local development uses a deterministic mock. Setting `AGENT_PROVIDER=claude-agent-sdk` switches to the Claude Agent SDK. The first adapter has no tools and only one turn; later tools should be narrow Apollo services, not broad filesystem or shell access.

## Deliberate non-decisions

- No production deployment target has been chosen.
- No authentication or tenant model has been chosen.
- No payer portal, CAQH, EHR, or external API integration is represented as live.
- No clinical workflow is in scope.
- No conclusions from the in-progress research have been converted into hard product constraints beyond the existing concept document.

## Next build seams

1. Add database-backed authentication and practice membership.
2. Turn approvals into real state transitions with immutable audit entries.
3. Add a background job boundary so agent runs are asynchronous and retryable.
4. Define one safe credentialing tool, starting with read-only NPPES verification.
5. Move SQLite to Postgres when shared development or deployment begins.
