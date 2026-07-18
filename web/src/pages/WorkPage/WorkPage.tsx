import { MetaTags } from '@redwoodjs/web'

import PracticeOSCell from 'src/components/PracticeOSCell'
import AppShellLayout from 'src/layouts/AppShellLayout/AppShellLayout'

const WorkPage = () => (
  <AppShellLayout active="work">
    <MetaTags title="Work" description="Apollo practice custody queue" />
    <PracticeOSCell surface="work" />
  </AppShellLayout>
)

export default WorkPage
