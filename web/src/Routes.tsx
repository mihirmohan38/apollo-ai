// In this file, all Page components from 'src/pages` are auto-imported. Nested
// directories are supported, and should be uppercase. Each subdirectory will be
// prepended onto the component name.
//
// Examples:
//
// 'src/pages/HomePage/HomePage.js'         -> HomePage
// 'src/pages/Admin/BooksPage/BooksPage.js' -> AdminBooksPage

import { Router, Route } from '@redwoodjs/router'

const Routes = () => {
  return (
    <Router>
      <Route path="/" page={HomePage} name="home" />
      <Route path="/start" page={HomePage} name="start" />
      <Route path="/launch" page={LaunchPage} name="launch" />
      <Route path="/import" page={ImportPage} name="import" />
      <Route path="/today" page={TodayPage} name="today" />
      <Route path="/work" page={WorkPage} name="work" />
      <Route path="/network" page={NetworkPage} name="network" />
      <Route path="/revenue" page={RevenuePage} name="revenue" />
      <Route path="/practice/{section}" page={PracticePage} name="practice" />
      <Route path="/growth" page={GrowthPage} name="growth" />
      <Route path="/records" page={RecordsPage} name="records" />
      <Route notfound page={NotFoundPage} />
    </Router>
  )
}

export default Routes
