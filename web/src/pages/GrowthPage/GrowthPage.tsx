import { MetaTags } from '@redwoodjs/web'

import {
  PrototypeNotice,
  ProvenanceBadge,
} from 'src/components/PracticeOS/PracticeOS'
import AppShellLayout from 'src/layouts/AppShellLayout/AppShellLayout'

const GrowthPage = () => (
  <AppShellLayout active="growth">
    <MetaTags
      title="Growth"
      description="Apollo panel and directory prototype"
    />
    <div className="os-page">
      <header className="os-page-heading">
        <span className="os-kicker">Panel and directory</span>
        <h1>Capacity before channels</h1>
        <p>
          Track panel room, directory freshness, and documented assignment
          eligibility before adding marketing activity.
        </p>
      </header>
      <PrototypeNotice>
        Capacity, directory, and patient-source figures below are sample data.
        Arizona does not publish a ranked auto-assignment algorithm.
      </PrototypeNotice>
      <section className="growth-capacity">
        <div>
          <span className="os-kicker">Sample panel capacity</span>
          <strong>384</strong>
          <p>patient openings represented in this prototype</p>
        </div>
        <ol>
          <li>
            <strong>Directory freshness</strong>
            <span>Sample payer listing reviewed 12 days ago</span>
          </li>
          <li>
            <strong>Assignment eligibility</strong>
            <span>Documented inputs only; ranking is unknown</span>
          </li>
          <li>
            <strong>Patient sources</strong>
            <span>No attribution connection</span>
          </li>
        </ol>
        <ProvenanceBadge value="PROTOTYPE_DUMMY" />
      </section>
    </div>
  </AppShellLayout>
)

export default GrowthPage
