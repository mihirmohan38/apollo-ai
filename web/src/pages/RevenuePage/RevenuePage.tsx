import { MetaTags } from '@redwoodjs/web'

import {
  PrototypeNotice,
  ProvenanceBadge,
  RevenueCycleStrip,
  WorkItemRow,
} from 'src/components/PracticeOS/PracticeOS'
import AppShellLayout from 'src/layouts/AppShellLayout/AppShellLayout'
import { prototypeWorkItems, revenueSteps } from 'src/lib/practiceOS'

const RevenuePage = () => {
  const revenueWork = prototypeWorkItems.filter(
    (item) => item.domain === 'REVENUE'
  )

  return (
    <AppShellLayout active="revenue">
      <MetaTags title="Revenue" description="Apollo revenue-cycle prototype" />
      <div className="os-page">
        <header className="os-page-heading">
          <span className="os-kicker">Revenue cycle</span>
          <h1>Follow the claim, not a chart</h1>
          <p>
            The operating strip shows where work sits from eligibility through
            payment and exception handling.
          </p>
        </header>
        <PrototypeNotice>
          Claim and payment figures are typed sample fixtures. Apollo is not
          connected to a clearinghouse, payer remittance feed, or bank account.
        </PrototypeNotice>
        <RevenueCycleStrip steps={revenueSteps} />

        <section className="os-split-section">
          <div>
            <header className="os-section-heading">
              <div>
                <span className="os-kicker">Exception residue</span>
                <h2>Review and denials</h2>
              </div>
            </header>
            {revenueWork.map((item) => (
              <WorkItemRow
                item={item}
                prominent={item.currentCustodian === 'PHYSICIAN'}
                key={item.id}
              />
            ))}
          </div>
          <aside className="os-connection-list">
            <span className="os-kicker">Connections</span>
            <h2>Nothing is connected</h2>
            <dl>
              <div>
                <dt>Clearinghouse</dt>
                <dd>Not connected</dd>
              </div>
              <div>
                <dt>ERA / 835</dt>
                <dd>Prototype only</dd>
              </div>
              <div>
                <dt>EFT</dt>
                <dd>No account data</dd>
              </div>
            </dl>
            <ProvenanceBadge value="PROTOTYPE_DUMMY" />
          </aside>
        </section>
      </div>
    </AppShellLayout>
  )
}

export default RevenuePage
