import type { ReactNode } from 'react'

import { Link, routes } from '@redwoodjs/router'

import type {
  Custodian,
  DomainHealth,
  Provenance,
  RevenueStep,
  WorkItem,
} from 'src/lib/practiceOS'
import { custodianLabel, provenanceLabel } from 'src/lib/practiceOS'

export const ProvenanceBadge = ({ value }: { value: Provenance }) => (
  <span className={`os-provenance os-provenance--${value.toLowerCase()}`}>
    {provenanceLabel(value)}
  </span>
)

export const PrototypeNotice = ({ children }: { children: ReactNode }) => (
  <aside className="os-prototype-notice" aria-label="Prototype data notice">
    <ProvenanceBadge value="PROTOTYPE_DUMMY" />
    <p>{children}</p>
  </aside>
)

const laneIndex = (custodian: Custodian) => {
  if (custodian === 'EXTERNAL_PARTY') return 1
  if (custodian === 'PHYSICIAN' || custodian === 'PRACTICE_STAFF') return 2
  return 0
}

export const CustodyTrack = ({
  custodian,
  externalParty,
}: {
  custodian: Custodian
  externalParty?: string
}) => {
  const active = laneIndex(custodian)
  const labels = [
    'Apollo',
    externalParty ?? 'Outside',
    custodianLabel(custodian),
  ]

  return (
    <div className={`custody-track custody-track--lane-${active}`}>
      <div className="custody-track__rail" aria-hidden="true">
        {[0, 1, 2].map((lane) => (
          <span
            className={lane === active ? 'is-active' : undefined}
            key={lane}
          />
        ))}
      </div>
      <div className="custody-track__labels">
        {labels.map((label, lane) => (
          <span
            className={lane === active ? 'is-active' : undefined}
            key={lane}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

export const CustodySummary = ({ items }: { items: WorkItem[] }) => {
  const apollo = items.filter((item) => laneIndex(item.currentCustodian) === 0)
  const outside = items.filter((item) => laneIndex(item.currentCustodian) === 1)
  const physician = items.filter(
    (item) => laneIndex(item.currentCustodian) === 2
  )

  return (
    <section className="custody-summary" aria-label="Work custody summary">
      <div>
        <span>Apollo</span>
        <strong>{apollo.length}</strong>
        <small>moving</small>
      </div>
      <div>
        <span>Outside</span>
        <strong>{outside.length}</strong>
        <small>waiting</small>
      </div>
      <div className="custody-summary__you">
        <span>You</span>
        <strong>{physician.length}</strong>
        <small>decisions</small>
      </div>
    </section>
  )
}

export const WorkItemRow = ({
  item,
  prominent = false,
}: {
  item: WorkItem
  prominent?: boolean
}) => (
  <article
    className={`os-work-row ${prominent ? 'os-work-row--decision' : ''}`}
  >
    <div className="os-work-row__heading">
      <div>
        <span className="os-kicker">{item.domain.replace('_', ' ')}</span>
        <h3>{item.title}</h3>
      </div>
      <span className="os-due">{item.dueLabel ?? item.state}</span>
    </div>
    <CustodyTrack
      custodian={item.currentCustodian}
      externalParty={item.externalParty}
    />
    <p>{item.summary}</p>
    {item.approvalReason && (
      <p className="os-work-row__reason">
        <strong>Why this needs you:</strong> {item.approvalReason}
      </p>
    )}
    <div className="os-work-row__footer">
      <ProvenanceBadge value={item.provenance} />
      {item.evidenceLabel && <small>{item.evidenceLabel}</small>}
      {prominent && (
        <button
          className="os-button os-button--decision"
          type="button"
          disabled
          title="Decision actions activate when the M2 approval mutation is available"
        >
          Review in M2
        </button>
      )}
    </div>
  </article>
)

export const DomainHealthBand = ({ items }: { items: DomainHealth[] }) => (
  <section className="domain-band" aria-labelledby="domain-health-title">
    <header className="os-section-heading">
      <div>
        <span className="os-kicker">Operating bands</span>
        <h2 id="domain-health-title">Practice status</h2>
      </div>
    </header>
    <div className="domain-band__rows">
      {items.map((item) => (
        <div className="domain-band__row" key={item.domain}>
          <strong>{item.domain}</strong>
          <span className={`os-state os-state--${item.status.toLowerCase()}`}>
            {item.headline}
          </span>
          <p>{item.supportingText}</p>
          <ProvenanceBadge value={item.provenance} />
        </div>
      ))}
    </div>
  </section>
)

export const RevenueCycleStrip = ({ steps }: { steps: RevenueStep[] }) => (
  <section className="revenue-cycle" aria-label="Revenue cycle preview">
    {steps.map((step, index) => (
      <div className="revenue-cycle__step" key={step.label}>
        <span>{step.label}</span>
        <strong>{step.value}</strong>
        <small>{step.detail}</small>
        {index < steps.length - 1 && <i aria-hidden="true">→</i>}
      </div>
    ))}
  </section>
)

export const EmptyState = ({
  title,
  children,
  action,
}: {
  title: string
  children: ReactNode
  action?: ReactNode
}) => (
  <div className="os-empty">
    <span className="os-kicker">Nothing waiting</span>
    <h2>{title}</h2>
    <p>{children}</p>
    {action}
  </div>
)

export const LaunchHandoff = () => (
  <section className="launch-handoff">
    <div>
      <span className="os-kicker">Launch record</span>
      <h2>Credentialing work stays attached to the practice</h2>
      <p>
        The live launch workspace remains the source for payer transitions,
        physician touches, and simulator clocks.
      </p>
    </div>
    <Link className="os-button os-button--secondary" to={routes.launch()}>
      Open launch workspace
    </Link>
  </section>
)
