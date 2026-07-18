import { MetaTags } from '@redwoodjs/web'

import DashboardCell from 'src/components/DashboardCell'

const LaunchPage = () => (
  <>
    <MetaTags
      title="In-Network launch"
      description="Apollo In-Network payer credentialing board"
    />
    <DashboardCell />
  </>
)

export default LaunchPage
