import { Link, routes } from '@redwoodjs/router'

import {
  CustodySummary,
  DomainHealthBand,
  EmptyState,
  LaunchHandoff,
  ProvenanceBadge,
  WorkItemRow,
} from 'src/components/PracticeOS/PracticeOS'
import type { Custodian, WorkItem } from 'src/lib/practiceOS'
import { domainHealth, prototypeWorkItems } from 'src/lib/practiceOS'

export const QUERY = gql`
  query PracticeOSQuery {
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
        nextAction
        needsAttention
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
      recentTransitions {
        id
        payerName
        fromState
        event
        toState
        simDay
        actor
        createdAt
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

export const beforeQuery = () => ({
  pollInterval: 2000,
  fetchPolicy: 'cache-and-network' as const,
})

type PayerApplication = {
  id: string
  payerName: string
  state: string
  statusLabel: string
  daysInState: number
  nextAction: string
  needsAttention: boolean
  pastStates: string[]
  clock: {
    type: string
    label: string
    daysRemaining: number | null
    daysElapsed: number
    overdue: boolean
  }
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

type Transition = {
  id: string
  payerName: string
  fromState: string
  event: string
  toState: string
  simDay: number
  actor: string
  createdAt: string
}

type Activity = {
  id: string
  actor: string
  action: string
  detail: string
  createdAt: string
}

type Dashboard = {
  practice: {
    id: string
    name: string
    ownerName: string
    specialty: string
    location: string
    simDay: number
  }
  payerApplications: PayerApplication[]
  pendingApprovalItems: ApprovalItem[]
  recentTransitions: Transition[]
  activityEvents: Activity[]
}

type Surface = 'today' | 'work' | 'network' | 'records'

type SuccessProps = {
  launchDashboard: Dashboard
  surface: Surface
}

const payerCustodian = (app: PayerApplication): Custodian => {
  if (
    app.needsAttention ||
    ['CONTRACT_OFFERED', 'RATE_REVIEW', 'INFO_REQUESTED'].includes(app.state)
  ) {
    return 'PHYSICIAN'
  }
  if (
    ['SUBMITTED', 'UNDER_REVIEW', 'PSV', 'COMMITTEE', 'SIGNED'].includes(
      app.state
    )
  ) {
    return 'EXTERNAL_PARTY'
  }
  return 'APOLLO_AGENT'
}

const payerWorkItem = (app: PayerApplication): WorkItem => ({
  id: `payer-${app.id}`,
  domain: 'NETWORK',
  title: `${app.payerName} · ${app.statusLabel}`,
  summary: app.nextAction,
  state: app.state,
  currentCustodian: payerCustodian(app),
  nextAuthorizedActor: payerCustodian(app),
  externalParty: app.payerName,
  dueLabel:
    app.clock.daysRemaining == null
      ? 'Clock not started'
      : app.clock.overdue
        ? `${Math.abs(app.clock.daysRemaining)}d overdue`
        : `${app.clock.daysRemaining}d remaining`,
  requiresApproval: app.needsAttention,
  approvalReason: app.needsAttention
    ? 'The current payer state requires a physician decision or document.'
    : undefined,
  provenance: 'SIMULATED',
  evidenceLabel: `Current GraphQL payer state · sim day ${app.clock.daysElapsed}`,
})

const approvalWorkItem = (item: ApprovalItem): WorkItem => ({
  id: `approval-${item.id}`,
  domain: 'NETWORK',
  title: item.title,
  summary: item.summary,
  state: 'PENDING_PHYSICIAN',
  currentCustodian: 'PHYSICIAN',
  nextAuthorizedActor: 'PHYSICIAN',
  dueLabel: item.priority === 'HIGH' ? 'Priority' : `~${item.minutesEst} min`,
  requiresApproval: true,
  approvalReason: item.evidence,
  provenance: 'SIMULATED',
  evidenceLabel: `${item.touchId ?? item.cardType} · seeded approval record`,
})

const buildWorkItems = (dashboard: Dashboard): WorkItem[] => [
  ...dashboard.pendingApprovalItems.map(approvalWorkItem),
  ...dashboard.payerApplications
    .filter((payer) => payer.state !== 'LOADED_ACTIVE')
    .map(payerWorkItem),
  ...prototypeWorkItems,
]

const PageHeading = ({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children: React.ReactNode
}) => (
  <header className="os-page-heading">
    <span className="os-kicker">{eyebrow}</span>
    <h1>{title}</h1>
    <p>{children}</p>
  </header>
)

const TodaySurface = ({ dashboard }: { dashboard: Dashboard }) => {
  const workItems = buildWorkItems(dashboard)
  const decisions = workItems
    .filter((item) => item.currentCustodian === 'PHYSICIAN')
    .slice(0, 3)

  return (
    <div className="os-page">
      <PageHeading eyebrow="Physician home" title="The next move is clear">
        See what needs you, what Apollo is moving, and where an outside party is
        holding the baton.
      </PageHeading>
      <CustodySummary items={workItems} />

      <section className="os-decision-list" aria-labelledby="decisions-title">
        <header className="os-section-heading">
          <div>
            <span className="os-kicker">Your lane</span>
            <h2 id="decisions-title">
              {decisions.length}{' '}
              {decisions.length === 1 ? 'decision' : 'decisions'} need you
            </h2>
          </div>
          <Link to={routes.work()}>See all work</Link>
        </header>
        {decisions.length === 0 ? (
          <EmptyState title="No decisions need you">
            Apollo is handling the active work. The next expected physician
            action will appear here with its evidence.
          </EmptyState>
        ) : (
          decisions.map((item) => (
            <WorkItemRow item={item} prominent key={item.id} />
          ))
        )}
      </section>

      <div className="os-today-lower">
        <DomainHealthBand items={domainHealth} />
        <section className="os-digest" aria-labelledby="digest-title">
          <span className="os-kicker">While you were away</span>
          <h2 id="digest-title">Apollo kept the launch moving</h2>
          <ul>
            <li>Refreshed the five payer states from the local simulator.</li>
            <li>
              Kept {dashboard.pendingApprovalItems.length} physician touches
              visible.
            </li>
            <li>Preserved every transition in the launch record.</li>
          </ul>
          <ProvenanceBadge value="DERIVED" />
        </section>
      </div>
    </div>
  )
}

const WorkSurface = ({ dashboard }: { dashboard: Dashboard }) => {
  const workItems = buildWorkItems(dashboard)
  return (
    <div className="os-page">
      <PageHeading eyebrow="Custody queue" title="Work, ordered by owner">
        Consequential physician decisions stay visible. Waiting items remain in
        the queue without pretending they are actionable.
      </PageHeading>
      <CustodySummary items={workItems} />
      <section className="os-work-list" aria-label="All active work">
        {workItems.map((item) => (
          <WorkItemRow
            item={item}
            prominent={item.currentCustodian === 'PHYSICIAN'}
            key={item.id}
          />
        ))}
      </section>
    </div>
  )
}

const NetworkSurface = ({ dashboard }: { dashboard: Dashboard }) => (
  <div className="os-page">
    <PageHeading eyebrow="Current launch adapter" title="Payer relationships">
      These rows adapt the current GraphQL payer applications. They are
      simulator states, not live payer responses.
    </PageHeading>
    <div className="os-source-banner">
      <ProvenanceBadge value="SIMULATED" />
      <p>
        Updated from the launch workspace at simulation day{' '}
        {dashboard.practice.simDay}. Open launch for controls, clocks, and chat.
      </p>
      <Link to={routes.launch()}>Open launch</Link>
    </div>
    <section className="payer-relationships" aria-label="Payer relationships">
      <div className="payer-relationships__head" aria-hidden="true">
        <span>Payer</span>
        <span>Credentialing</span>
        <span>Custodian</span>
        <span>Clock</span>
        <span>Source</span>
      </div>
      {dashboard.payerApplications.map((payer) => {
        const custodian = payerCustodian(payer)
        return (
          <article className="payer-relationships__row" key={payer.id}>
            <div>
              <strong>{payer.payerName}</strong>
              <small>{payer.nextAction}</small>
            </div>
            <span data-label="Credentialing">{payer.statusLabel}</span>
            <span data-label="Custodian">
              {custodian === 'EXTERNAL_PARTY'
                ? payer.payerName
                : custodian === 'PHYSICIAN'
                  ? 'You'
                  : 'Apollo'}
            </span>
            <span data-label="Clock">
              {payer.clock.daysRemaining == null
                ? payer.clock.label
                : `${payer.clock.daysRemaining}d · ${payer.clock.label}`}
            </span>
            <ProvenanceBadge value="SIMULATED" />
          </article>
        )
      })}
    </section>
  </div>
)

const RecordsSurface = ({ dashboard }: { dashboard: Dashboard }) => {
  const records = [
    ...dashboard.recentTransitions.map((transition) => ({
      id: transition.id,
      actor: transition.actor,
      title: `${transition.payerName}: ${transition.fromState} → ${transition.toState}`,
      detail: `${transition.event} at simulation day ${transition.simDay}`,
      provenance: 'SIMULATED' as const,
    })),
    ...dashboard.activityEvents.map((activity) => ({
      id: activity.id,
      actor: activity.actor,
      title: activity.action,
      detail: activity.detail,
      provenance: 'DERIVED' as const,
    })),
  ]

  return (
    <div className="os-page">
      <PageHeading eyebrow="Evidence and history" title="Practice record">
        Decisions, agent work, payer state changes, and the launch handoff stay
        attributable to their source.
      </PageHeading>
      <LaunchHandoff />
      {records.length === 0 ? (
        <EmptyState
          title="No activity has been recorded"
          action={
            <Link
              className="os-button os-button--secondary"
              to={routes.launch()}
            >
              Start in launch
            </Link>
          }
        >
          Run a launch step or send Apollo a message. New records will appear
          here with actor and provenance.
        </EmptyState>
      ) : (
        <section
          className="activity-ledger"
          aria-label="Recent practice records"
        >
          {records.map((record) => (
            <article key={`${record.provenance}-${record.id}`}>
              <div className="activity-ledger__mark" aria-hidden="true" />
              <div>
                <span>{record.actor}</span>
                <h3>{record.title}</h3>
                <p>{record.detail}</p>
              </div>
              <ProvenanceBadge value={record.provenance} />
            </article>
          ))}
        </section>
      )}
    </div>
  )
}

export const Loading = () => (
  <div className="os-page os-state-page" role="status">
    <span className="os-kicker">Loading current practice state</span>
    <h1>Opening the Relay Room…</h1>
  </div>
)

export const Empty = () => (
  <div className="os-page os-state-page">
    <EmptyState
      title="No launch workspace exists"
      action={
        <Link className="os-button" to={routes.launch()}>
          Open launch setup
        </Link>
      }
    >
      Seed the local practice from the launch workspace, then return here.
    </EmptyState>
  </div>
)

export const Failure = ({ error }: { error: Error }) => (
  <div className="os-page os-state-page" role="alert">
    <span className="os-kicker">Practice data unavailable</span>
    <h1>The current launch state could not be loaded.</h1>
    <p>{error.message}</p>
    <Link className="os-button os-button--secondary" to={routes.launch()}>
      Open launch workspace
    </Link>
  </div>
)

export const Success = ({ launchDashboard, surface }: SuccessProps) => {
  if (surface === 'today') return <TodaySurface dashboard={launchDashboard} />
  if (surface === 'work') return <WorkSurface dashboard={launchDashboard} />
  if (surface === 'network')
    return <NetworkSurface dashboard={launchDashboard} />
  return <RecordsSurface dashboard={launchDashboard} />
}
