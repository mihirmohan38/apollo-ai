import { Link, routes } from '@redwoodjs/router'
import { MetaTags } from '@redwoodjs/web'

import {
  PrototypeNotice,
  ProvenanceBadge,
} from 'src/components/PracticeOS/PracticeOS'
import AppShellLayout from 'src/layouts/AppShellLayout/AppShellLayout'
import { practiceSections } from 'src/lib/practiceOS'

const sectionContent: Record<
  string,
  { title: string; summary: string; rows: { label: string; detail: string }[] }
> = {
  'front-office': {
    title: 'Front office exceptions',
    summary:
      'Preview how calls, scheduling, reminders, and sensitive patient exceptions would move between Apollo and practice staff.',
    rows: [
      {
        label: 'New-patient call',
        detail: 'Sample · Apollo preparing response',
      },
      { label: 'Schedule exception', detail: 'Sample · practice staff review' },
      { label: 'Reminder batch', detail: 'Sample · no system connection' },
    ],
  },
  team: {
    title: 'Team and coverage',
    summary:
      'Preview staffing coverage and responsibility handoffs. Apollo has no payroll or HR system connection.',
    rows: [
      {
        label: 'Front desk coverage',
        detail: 'Sample · covered through Friday',
      },
      { label: 'Biller queue', detail: 'Sample · 14 items assigned' },
      { label: 'Escalation owner', detail: 'Sample · physician owner' },
    ],
  },
  compliance: {
    title: 'Compliance evidence calendar',
    summary:
      'Track mapped renewals and evidence while keeping broader compliance claims conservative.',
    rows: [
      { label: 'Malpractice certificate', detail: 'Sample · due in 21 days' },
      { label: 'CAQH re-attestation', detail: 'Sample · due in 24 days' },
      { label: 'OSHA package', detail: 'Artifact mapped · workflow prototype' },
    ],
  },
  vendors: {
    title: 'Vendor obligations',
    summary:
      'A sample register for contract dates, service issues, and human-owned vendor decisions.',
    rows: [
      { label: 'Medical waste', detail: 'Sample · renewal in 45 days' },
      { label: 'Internet service', detail: 'Sample · no open issue' },
      { label: 'Office supplies', detail: 'Sample · approval threshold unset' },
    ],
  },
  facilities: {
    title: 'Facilities readiness',
    summary:
      'Preview inspection, maintenance, and access obligations without implying an active facilities service.',
    rows: [
      { label: 'Fire inspection', detail: 'Sample · date not verified' },
      { label: 'Medication storage', detail: 'Sample · staff review' },
      { label: 'Accessibility check', detail: 'Sample · evidence missing' },
    ],
  },
}

const PracticePage = ({ section }: { section: string }) => {
  const current = sectionContent[section] ?? sectionContent['front-office']
  return (
    <AppShellLayout active="practice">
      <MetaTags title={current.title} description={current.summary} />
      <div className="os-page">
        <header className="os-page-heading">
          <span className="os-kicker">Practice operations</span>
          <h1>{current.title}</h1>
          <p>{current.summary}</p>
        </header>
        <nav className="practice-tabs" aria-label="Practice sections">
          {practiceSections.map((item) => (
            <Link
              className={section === item.slug ? 'is-active' : undefined}
              to={routes.practice({ section: item.slug })}
              aria-current={section === item.slug ? 'page' : undefined}
              key={item.slug}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <PrototypeNotice>
          This operating domain uses sample information. Apollo is not connected
          to the source systems and has not performed these actions.
        </PrototypeNotice>
        <section className="practice-register" aria-label={current.title}>
          {current.rows.map((row) => (
            <article key={row.label}>
              <strong>{row.label}</strong>
              <span>{row.detail}</span>
              <ProvenanceBadge value="PROTOTYPE_DUMMY" />
            </article>
          ))}
        </section>
      </div>
    </AppShellLayout>
  )
}

export default PracticePage
