import type { ReactNode } from 'react'

import { Link, routes } from '@redwoodjs/router'

type AppShellLayoutProps = {
  active:
    | 'today'
    | 'work'
    | 'network'
    | 'revenue'
    | 'practice'
    | 'growth'
    | 'records'
  children: ReactNode
}

const navigation = [
  { key: 'today', label: 'Today', short: 'T', to: () => routes.today() },
  { key: 'work', label: 'Work', short: 'W', to: () => routes.work() },
  {
    key: 'network',
    label: 'Network',
    short: 'N',
    to: () => routes.network(),
  },
  {
    key: 'revenue',
    label: 'Revenue',
    short: 'R',
    to: () => routes.revenue(),
  },
  {
    key: 'practice',
    label: 'Practice',
    short: 'P',
    to: () => routes.practice({ section: 'front-office' }),
  },
  { key: 'growth', label: 'Growth', short: 'G', to: () => routes.growth() },
  {
    key: 'records',
    label: 'Records',
    short: 'D',
    to: () => routes.records(),
  },
] as const

const AppShellLayout = ({ active, children }: AppShellLayoutProps) => (
  <div className="os-shell">
    <header className="os-shell__header">
      <Link className="os-brand" to={routes.today()} aria-label="Apollo Today">
        <span aria-hidden="true">A</span>
        <strong>Apollo</strong>
      </Link>
      <div className="os-practice-identity">
        <strong>Chen Family Medicine</strong>
        <span>Phase-1 prototype · Queen Creek, AZ</span>
      </div>
      <div className="lifecycle-switcher">
        <span>Operating</span>
        <Link to={routes.launch()}>Launch workspace</Link>
      </div>
    </header>

    <aside className="os-shell__rail" aria-label="Practice navigation">
      <nav>
        {navigation.map((item) => (
          <Link
            className={active === item.key ? 'is-active' : undefined}
            to={item.to()}
            aria-current={active === item.key ? 'page' : undefined}
            key={item.key}
          >
            <span aria-hidden="true">{item.short}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="os-shell__rail-foot">
        <span>Physician view</span>
        <Link to={routes.home()}>Switch journey</Link>
      </div>
    </aside>

    <main className="os-shell__main" id="main-content">
      {children}
    </main>

    <nav className="os-mobile-nav" aria-label="Mobile practice navigation">
      {navigation
        .filter((item) =>
          ['today', 'work', 'network', 'records'].includes(item.key)
        )
        .map((item) => (
          <Link
            className={active === item.key ? 'is-active' : undefined}
            to={item.to()}
            aria-current={active === item.key ? 'page' : undefined}
            key={item.key}
          >
            <span aria-hidden="true">{item.short}</span>
            {item.key === 'network' ? 'Domains' : item.label}
          </Link>
        ))}
    </nav>
  </div>
)

export default AppShellLayout
