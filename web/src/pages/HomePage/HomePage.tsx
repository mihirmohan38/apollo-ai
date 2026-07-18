import { MetaTags } from '@redwoodjs/web'

import DashboardCell from 'src/components/DashboardCell'

const HomePage = () => {
  return (
    <>
      <MetaTags
        title="Launch room"
        description="Apollo AI practice launch operations"
      />
      <DashboardCell />
    </>
  )
}

export default HomePage
