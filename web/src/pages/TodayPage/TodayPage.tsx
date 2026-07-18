import { MetaTags } from '@redwoodjs/web'

import PracticeOSCell from 'src/components/PracticeOSCell'
import AppShellLayout from 'src/layouts/AppShellLayout/AppShellLayout'

const TodayPage = () => (
  <AppShellLayout active="today">
    <MetaTags title="Today" description="Apollo physician Relay Room" />
    <PracticeOSCell surface="today" />
  </AppShellLayout>
)

export default TodayPage
