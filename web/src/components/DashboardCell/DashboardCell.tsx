import { useMutation } from '@redwoodjs/web'

import ChatRail from 'src/components/ChatRail/ChatRail'

export const QUERY = gql`
  query LaunchDashboardQuery {
    launchDashboard {
      practice {
        id
        name
        ownerName
        specialty
        location
        simDay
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
        slaType
        submittedAtDay
        pastStates
        clock {
          type
          label
          daysRemaining
          daysElapsed
          overdue
        }
      }
      pendingApprovalItems {
        id
        title
        summary
        evidence
        touchId
        cardType
        minutesEst
        priority
      }
      chatMessages {
        id
        role
        content
        createdAt
      }
      recentEvalRecords {
        id
        title
        touchId
        decision
        reasonCode
        correctedJson
        createdAt
      }
      touchMeter {
        touchesDone
        touchesTotal
        minutesSpent
      }
      recentTransitions {
        id
        payerName
        fromState
        event
        toState
        simDay
      }
    }
  }
`

const ADVANCE_TIME = gql`
  mutation AdvanceTimeMutation($days: Int!) {
    advanceTime(days: $days) {
      practice {
        id
        simDay
      }
    }
  }
`

const RESET_DEMO = gql`
  mutation ResetDemoMutation {
    resetDemo {
      practice {
        id
        simDay
      }
    }
  }
`

const DEV_SUBMIT = gql`
  mutation DevSubmitMutation($payer: String!) {
    devSubmitApplication(payer: $payer) {
      practice {
        id
      }
    }
  }
`

// Poll the board every 2s (server is source of truth; consistent with chat).
export const beforeQuery = (props: Record<string, unknown>) => ({
  variables: props,
  pollInterval: 2000,
  fetchPolicy: 'cache-and-network' as const,
})

type Practice = {
  id: string
  name: string
  ownerName: string
  specialty: string
  location: string
  simDay: number
}

type PayerClock = {
  type: string
  label: string
  daysRemaining: number | null
  daysElapsed: number
  overdue: boolean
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
  slaType: string
  submittedAtDay: number | null
  pastStates: string[]
  clock: PayerClock
}

type ApprovalItem = {
  id: string
  title: string
  summary: string
  evidence: string
  touchId?: string | null
  cardType: string
  minutesEst: number
  priority: string
}

type ChatMessage = {
  id: string
  role: string
  content: string
  createdAt: string
}

type EvalRecordEvidence = {
  id: string
  title: string
  touchId?: string | null
  decision: string
  reasonCode: string
  correctedJson: string
  createdAt: string
}

type TouchMeter = {
  touchesDone: number
  touchesTotal: number
  minutesSpent: number
}

type RecentTransition = {
  id: string
  payerName: string
  fromState: string
  event: string
  toState: string
  simDay: number
}

type DashboardData = {
  practice: Practice
  payerApplications: PayerApplication[]
  pendingApprovalItems: ApprovalItem[]
  chatMessages: ChatMessage[]
  recentEvalRecords: EvalRecordEvidence[]
  touchMeter: TouchMeter
  recentTransitions: RecentTransition[]
}

type SuccessProps = {
  launchDashboard: DashboardData
}

const DISPLAY_NAMES: Record<string, string> = {
  Medicare: 'Medicare',
  AHCCCS: 'AHCCCS',
  BCBSAZ: 'BCBS Arizona',
  UHC: 'UnitedHealthcare',
  Aetna: 'Aetna',
}

// State → board tone. LOADED_ACTIVE green, INFO_REQUESTED amber (per spec).
const stateTone = (state: string): string => {
  if (state === 'LOADED_ACTIVE') return 'active'
  if (state === 'INFO_REQUESTED') return 'attention'
  if (state === 'DENIED' || state === 'CLOSED_PANEL') return 'stopped'
  if (state === 'CONTRACT_OFFERED' || state === 'RATE_REVIEW') return 'decision'
  if (state === 'NOT_STARTED') return 'idle'
  return 'progress'
}

const shortState = (state: string): string =>
  state.replace(/_/g, ' ').toLowerCase()

const clockText = (clock: PayerClock, state: string): string => {
  if (state === 'LOADED_ACTIVE') return 'clock stopped'
  if (clock.daysRemaining == null)
    return 'clock starts when application is COMPLETE'
  if (clock.overdue) return `${Math.abs(clock.daysRemaining)}d over target`
  return `${clock.daysRemaining}d remaining`
}

const HONESTY_LEDGER: { label: string; status: string; tone: string }[] = [
  { label: 'NPPES provider verification', status: 'REAL', tone: 'real' },
  { label: 'OIG LEIE exclusion check', status: 'REAL', tone: 'real' },
  {
    label: 'SAM.gov exclusion check',
    status: 'REAL — key configured',
    tone: 'real',
  },
  { label: 'State machine + SB 1291 SLA clocks', status: 'REAL', tone: 'real' },
  {
    label: 'Approval cards + eval capture',
    status: 'REAL schema',
    tone: 'real',
  },
  {
    label: 'Payer submissions & responses',
    status: 'MOCKED — simulator',
    tone: 'mock',
  },
  { label: 'Rate benchmark table', status: 'MOCKED / sampled', tone: 'mock' },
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
    payerApplications,
    pendingApprovalItems,
    chatMessages,
    recentEvalRecords,
    touchMeter,
  } = launchDashboard

  const refetchQueries = [{ query: QUERY }]
  const [advanceTime, { loading: advancing }] = useMutation(ADVANCE_TIME, {
    refetchQueries,
  })
  const [resetDemo, { loading: resetting }] = useMutation(RESET_DEMO, {
    refetchQueries,
  })
  const [devSubmit, { loading: submitting }] = useMutation(DEV_SUBMIT)
  const showDevControls = import.meta.env.VITE_ENABLE_DEV_CONTROLS === 'true'

  const busy = advancing || resetting || submitting

  const onAdvance = () => void advanceTime({ variables: { days: 7 } })
  const onReset = () => void resetDemo()
  const onSubmitAll = async () => {
    const pending = payerApplications.filter((p) => p.state === 'NOT_STARTED')
    for (const app of pending) {
      // eslint-disable-next-line no-await-in-loop
      await devSubmit({ variables: { payer: app.payerName } })
    }
    await advanceTime({ variables: { days: 0 } })
  }

  const touchPct = Math.min(
    100,
    Math.round((touchMeter.touchesDone / touchMeter.touchesTotal) * 100)
  )

  return (
    <div className="board-shell">
      <header className="board-header">
        <div className="board-brand">
          <span className="brand-mark" aria-hidden="true">
            A
          </span>
          <div className="board-persona">
            <strong>Apollo</strong>
            <span>
              {practice.ownerName} · {practice.specialty} · {practice.location}
            </span>
          </div>
        </div>

        <div className="board-controls" aria-label="Demo controls">
          <div className="sim-clock" aria-label="Simulation day">
            <span>Day {practice.simDay}</span>
            <small>sim clock</small>
          </div>
          {showDevControls && (
            <button
              className="control-button dev"
              type="button"
              onClick={onSubmitAll}
              disabled={busy}
              title="Dev-only: fast-forward every payer to SUBMITTED"
            >
              Submit all · dev
            </button>
          )}
          <button
            className="control-button"
            type="button"
            onClick={onAdvance}
            disabled={busy}
          >
            + 7 days
          </button>
          <button
            className="control-button ghost"
            type="button"
            onClick={onReset}
            disabled={busy}
          >
            Reset
          </button>
        </div>
      </header>

      <div className="board-body">
        <ChatRail
          practiceId={practice.id}
          messages={chatMessages}
          pendingApprovalItems={pendingApprovalItems}
          recentEvalRecords={recentEvalRecords}
        />

        <main className="board-main" aria-label="Payer board">
          <section className="payer-board">
            {payerApplications.map((payer) => {
              const tone = stateTone(payer.state)
              return (
                <article className={`payer-col ${tone}`} key={payer.id}>
                  <header className="payer-col-head">
                    <strong>
                      {DISPLAY_NAMES[payer.payerName] ?? payer.payerName}
                    </strong>
                    {payer.needsAttention && (
                      <span className="needs-you">Needs you</span>
                    )}
                  </header>

                  <span className={`state-badge ${tone}`}>
                    {payer.statusLabel}
                  </span>

                  {payer.pastStates.length > 0 && (
                    <ol
                      className="state-trail"
                      aria-label="Application history"
                    >
                      {payer.pastStates.map((state, index) => (
                        <li key={index}>{shortState(state)}</li>
                      ))}
                    </ol>
                  )}

                  <div className={`payer-clock-box ${payer.slaType}`}>
                    <span className="clock-days">
                      {clockText(payer.clock, payer.state)}
                    </span>
                    <span className="clock-label">
                      {payer.slaType === 'statutory'
                        ? `statutory SB 1291 · ${payer.clock.label}`
                        : `typical · ${payer.clock.label.replace(
                            /^typical\s*/,
                            ''
                          )}`}
                    </span>
                  </div>

                  <p className="payer-next">{payer.nextAction}</p>
                </article>
              )
            })}
          </section>

          <section className="touch-meter" aria-label="Physician touch meter">
            <div className="touch-meter-top">
              <div>
                <p className="eyebrow">Your time</p>
                <strong>
                  {touchMeter.touchesDone} of {touchMeter.touchesTotal} touches
                  done
                </strong>
              </div>
              <span className="touch-minutes">
                {touchMeter.minutesSpent} min of your time so far
              </span>
            </div>
            <div className="touch-rail" aria-hidden="true">
              <span style={{ width: `${touchPct}%` }} />
            </div>
          </section>

          <footer
            className="honesty-ledger"
            aria-label="What is real vs mocked"
          >
            <p className="eyebrow">Honesty ledger</p>
            <ul>
              {HONESTY_LEDGER.map((row) => (
                <li key={row.label}>
                  <span>{row.label}</span>
                  <span className={`ledger-tag ${row.tone}`}>{row.status}</span>
                </li>
              ))}
            </ul>
          </footer>
        </main>
      </div>
    </div>
  )
}
