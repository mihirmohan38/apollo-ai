import { MetaTags } from '@redwoodjs/web'

import PracticeOSCell from 'src/components/PracticeOSCell'
import AppShellLayout from 'src/layouts/AppShellLayout/AppShellLayout'

const NetworkPage = () => (
  <AppShellLayout active="network">
    <MetaTags
      title="Network"
      description="Apollo payer relationship workspace"
    />
    <PracticeOSCell surface="network" />
  </AppShellLayout>
)

export default NetworkPage
