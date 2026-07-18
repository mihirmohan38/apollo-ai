import { MetaTags } from '@redwoodjs/web'

import PracticeOSCell from 'src/components/PracticeOSCell'
import AppShellLayout from 'src/layouts/AppShellLayout/AppShellLayout'

const RecordsPage = () => (
  <AppShellLayout active="records">
    <MetaTags
      title="Records"
      description="Apollo practice evidence and history"
    />
    <PracticeOSCell surface="records" />
  </AppShellLayout>
)

export default RecordsPage
