import { useMutation } from '@redwoodjs/web'

export const QUERY = gql`
  query LaunchDashboardQuery {
    launchDashboard {
      practice {
        id
        name
        ownerName
        specialty
        location
        launchPhase
        daysToTarget
      }
      agents {
        id
        slug
        name
        purpose
        status
        autonomy
        requiresApproval
        model
      }
      payerApplications {
        id
        payerName
        state
        statusLabel
        daysInState
        expectedDays
        nextAction
        needsAttention
      }
      approvalItems {
        id
        agentSlug
        title
        summary
        evidence
        confidence
        priority
        status
        dueAt
      }
      recentRuns {
        id
        status
        prompt
        result
        provider
        model
        createdAt
        agentDefinition {
          id
          name
          slug
        }
      }
      activityEvents {
        id
        actor
        action
        detail
        createdAt
      }
    }
  }
`

const LAUNCH_AGENT_MUTATION = gql`
  mutation LaunchAgentMutation($input: LaunchAgentInput!) {
    launchAgent(input: $input) {
      id
      status
      result
      provider
      model
      createdAt
    }
  }
`

type Practice = {
  id: string
  name: string
  ownerName: string
  specialty: string
  location: string
  launchPhase: string
  daysToTarget: number
}

type Agent = {
  id: string
  slug: string
  name: string
  purpose: string
  status: string
  autonomy: string
  requiresApproval: boolean
  model?: string | null
}

type PayerApplication = {
  id: string
  payerName: string
  state: string
  statusLabel: string
  daysInState: number
  expectedDays: number
  nextAction: string
  needsAttention: boolean
}

type ApprovalItem = {
  id: string
  agentSlug: string
  title: string
  summary: string
  evidence: string
  confidence: number
  priority: string
  status: string
  dueAt?: string | null
}

type AgentRun = {
  id: string
  status: string
  prompt: string
  result?: string | null
  provider: string
  model?: string | null
  createdAt: string
  agentDefinition: Pick<Agent, 'id' | 'name' | 'slug'>
}

type ActivityEvent = {
  id: string
  actor: string
  action: string
  detail: string
  createdAt: string
}

type DashboardData = {
  practice: Practice
  agents: Agent[]
  payerApplications: PayerApplication[]
  approvalItems: ApprovalItem[]
  recentRuns: AgentRun[]
  activityEvents: ActivityEvent[]
}

type SuccessProps = {
  launchDashboard: DashboardData
}

type LaunchAgentResult = {
  launchAgent: Pick<AgentRun, 'id' | 'status' | 'result' | 'provider' | 'model'>
}

type LaunchAgentVariables = {
  input: {
    practiceId: string
    agentSlug: string
    prompt: string
  }
}

const formatRelativeTime = (value: string) => {
  const minutes = Math.max(
    1,
    Math.round((Date.now() - new Date(value).getTime()) / 60000)
  )

  if (minutes < 60) return minutes + 'm ago'

  const hours = Math.round(minutes / 60)
  if (hours < 24) return hours + 'h ago'

  return Math.round(hours / 24) + 'd ago'
}

const phaseLabels = [
  'Foundation',
  'Credentialing',
  'Open panels',
  'First payment',
]

export const Loading = () => (
  <main className="loading-screen" aria-live="polite">
    <div className="loading-mark" />
    <p>Opening the launch room…</p>
  </main>
)

export const Empty = () => (
  <main className="state-screen">
    <p className="eyebrow">No workspace yet</p>
    <h1>Start with a seeded practice.</h1>
    <p>Run the local database seed, then refresh this page.</p>
  </main>
)

export const Failure = ({ error }: { error: Error }) => (
  <main className="state-screen">
    <p className="eyebrow">Launch room unavailable</p>
    <h1>The local workspace could not be loaded.</h1>
    <p>{error.message}</p>
  </main>
)

export const Success = ({ launchDashboard }: SuccessProps) => {
  const {
    practice,
    agents,
    payerApplications,
    approvalItems,
    recentRuns,
    activityEvents,
  } = launchDashboard

  const [launchAgent, { loading: agentRunning, error: agentError }] =
    useMutation<LaunchAgentResult, LaunchAgentVariables>(
      LAUNCH_AGENT_MUTATION,
      {
        refetchQueries: [{ query: QUERY }],
      }
    )

  const runCredentialingCheck = () => {
    void launchAgent({
      variables: {
        input: {
          practiceId: practice.id,
          agentSlug: 'credentialing',
          prompt:
            'Review the current launch workspace for credentialing blockers and identify the next human approval.',
        },
      },
    })
  }

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <a className="brand" href="/" aria-label="Apollo launch room">
          <span className="brand-mark" aria-hidden="true">
            A
          </span>
          <span>
            <strong>Apollo</strong>
            <small>Practice operations</small>
          </span>
        </a>

        <nav className="primary-nav">
          <a className="nav-item active" href="#launch-room">
            <span className="nav-glyph" aria-hidden="true">
              ⌁
            </span>
            Launch room
          </a>
          <a className="nav-item" href="#approvals">
            <span className="nav-glyph" aria-hidden="true">
              ✓
            </span>
            Approvals
            <span className="nav-count">{approvalItems.length}</span>
          </a>
          <a className="nav-item" href="#payers">
            <span className="nav-glyph" aria-hidden="true">
              ◎
            </span>
            Payers
          </a>
          <a className="nav-item" href="#agents">
            <span className="nav-glyph" aria-hidden="true">
              ◫
            </span>
            Agent team
          </a>
        </nav>

        <div className="sidebar-foot">
          <span className="environment-dot" aria-hidden="true" />
          <span>
            <strong>Local workspace</strong>
            <small>Mock runtime connected</small>
          </span>
        </div>
      </aside>

      <main className="workspace" id="launch-room">
        <header className="topbar">
          <div>
            <p className="eyebrow">Launch room</p>
            <h1>{practice.name}</h1>
            <p className="practice-meta">
              {practice.ownerName} · {practice.specialty} · {practice.location}
            </p>
          </div>
          <div className="topbar-actions">
            <div
              className="target-clock"
              aria-label="Estimated days to first in-network visit"
            >
              <span>{practice.daysToTarget}</span>
              <small>days to target</small>
            </div>
            <button
              className="primary-button"
              type="button"
              onClick={runCredentialingCheck}
              disabled={agentRunning}
            >
              <span aria-hidden="true">✦</span>
              {agentRunning ? 'Agent running…' : 'Run credentialing check'}
            </button>
          </div>
        </header>

        {agentError && (
          <div className="inline-error" role="alert">
            Agent run failed: {agentError.message}
          </div>
        )}

        <section
          className="launch-track"
          aria-labelledby="launch-progress-title"
        >
          <div className="section-heading compact">
            <div>
              <p className="eyebrow">Current plan</p>
              <h2 id="launch-progress-title">Path to first in-network visit</h2>
            </div>
            <span className="phase-badge">Credentialing in progress</span>
          </div>
          <ol className="phase-list">
            {phaseLabels.map((phase, index) => (
              <li
                className={
                  index < 1 ? 'complete' : index === 1 ? 'current' : ''
                }
                key={phase}
              >
                <span className="phase-node">
                  {index < 1 ? '✓' : index + 1}
                </span>
                <span>
                  <strong>{phase}</strong>
                  <small>
                    {index === 0 && 'Core entity and intake ready'}
                    {index === 1 && '4 payer applications moving'}
                    {index === 2 && 'Directory and panel activation'}
                    {index === 3 && 'Claim accepted and paid'}
                  </small>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <div className="dashboard-grid">
          <section
            className="panel payer-panel"
            id="payers"
            aria-labelledby="payer-title"
          >
            <div className="section-heading">
              <div>
                <p className="eyebrow">Four clocks running</p>
                <h2 id="payer-title">Payer applications</h2>
              </div>
              <button className="text-button" type="button">
                View all
              </button>
            </div>

            <div className="payer-list">
              {payerApplications.map((payer) => {
                const progress = Math.min(
                  100,
                  Math.round((payer.daysInState / payer.expectedDays) * 100)
                )

                return (
                  <article
                    className={
                      'payer-row' + (payer.needsAttention ? ' attention' : '')
                    }
                    key={payer.id}
                  >
                    <div className="payer-monogram" aria-hidden="true">
                      {payer.payerName
                        .split(' ')
                        .map((word) => word[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                    <div className="payer-main">
                      <div className="payer-title-line">
                        <strong>{payer.payerName}</strong>
                        {payer.needsAttention && (
                          <span className="attention-label">Needs you</span>
                        )}
                      </div>
                      <span>{payer.statusLabel}</span>
                      <div
                        className="progress-rail"
                        aria-label={progress + '% of expected state duration'}
                      >
                        <span style={{ width: progress + '%' }} />
                      </div>
                    </div>
                    <div className="payer-clock">
                      <strong>{payer.daysInState}d</strong>
                      <span>of ~{payer.expectedDays}d</span>
                      <small>{payer.nextAction}</small>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <section
            className="panel approval-panel"
            id="approvals"
            aria-labelledby="approval-title"
          >
            <div className="section-heading">
              <div>
                <p className="eyebrow">Human decisions</p>
                <h2 id="approval-title">Your approval queue</h2>
              </div>
              <span className="queue-count">{approvalItems.length}</span>
            </div>

            <div className="approval-list">
              {approvalItems.map((item) => (
                <article className="approval-card" key={item.id}>
                  <div className="approval-topline">
                    <span className={'priority ' + item.priority.toLowerCase()}>
                      {item.priority === 'HIGH' ? 'Time-sensitive' : 'Review'}
                    </span>
                    <span className="confidence">
                      {item.confidence}% confidence
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="evidence-line">
                    <span aria-hidden="true">↳</span>
                    {item.evidence}
                  </div>
                  <div className="approval-actions">
                    <button className="secondary-button" type="button">
                      Review
                    </button>
                    <button className="approve-button" type="button">
                      Approve
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            className="panel agents-panel"
            id="agents"
            aria-labelledby="agents-title"
          >
            <div className="section-heading">
              <div>
                <p className="eyebrow">Claude agent runtime</p>
                <h2 id="agents-title">Agent team</h2>
              </div>
              <span className="quiet-label">
                {agents.filter((agent) => agent.status === 'ACTIVE').length}{' '}
                active
              </span>
            </div>
            <div className="agent-grid">
              {agents.map((agent) => (
                <article className="agent-card" key={agent.id}>
                  <div className="agent-card-top">
                    <span
                      className={'agent-state ' + agent.status.toLowerCase()}
                    >
                      {agent.status}
                    </span>
                    <span className="agent-symbol" aria-hidden="true">
                      ✦
                    </span>
                  </div>
                  <h3>{agent.name}</h3>
                  <p>{agent.purpose}</p>
                  <dl>
                    <div>
                      <dt>Autonomy</dt>
                      <dd>{agent.autonomy}</dd>
                    </div>
                    <div>
                      <dt>Gate</dt>
                      <dd>
                        {agent.requiresApproval
                          ? 'Human approval'
                          : 'Automatic'}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>

          <section
            className="panel activity-panel"
            aria-labelledby="activity-title"
          >
            <div className="section-heading">
              <div>
                <p className="eyebrow">Audit trail</p>
                <h2 id="activity-title">Recent activity</h2>
              </div>
            </div>
            <div className="activity-list">
              {activityEvents.map((event) => (
                <article className="activity-row" key={event.id}>
                  <span className="activity-dot" aria-hidden="true" />
                  <div>
                    <div className="activity-title-line">
                      <strong>{event.action}</strong>
                      <time dateTime={event.createdAt}>
                        {formatRelativeTime(event.createdAt)}
                      </time>
                    </div>
                    <p>{event.detail}</p>
                    <small>{event.actor}</small>
                  </div>
                </article>
              ))}
            </div>
            {recentRuns.length > 0 && (
              <div className="last-run">
                <span className="run-status" aria-hidden="true">
                  ✓
                </span>
                <span>
                  <strong>Last agent run</strong>
                  <small>
                    {recentRuns[0].agentDefinition.name} ·{' '}
                    {recentRuns[0].provider}
                  </small>
                </span>
                <time dateTime={recentRuns[0].createdAt}>
                  {formatRelativeTime(recentRuns[0].createdAt)}
                </time>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}
