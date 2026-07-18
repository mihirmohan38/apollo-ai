import { Link, routes } from '@redwoodjs/router'
import { MetaTags } from '@redwoodjs/web'

const HomePage = () => {
  return (
    <>
      <MetaTags
        title="Choose your starting point"
        description="Start a new clinic or bring an operating practice into Apollo"
      />
      <main className="journey-page" id="main-content">
        <header className="journey-page__brand">
          <span aria-hidden="true">A</span>
          <strong>Apollo</strong>
          <small>Practice operating system</small>
        </header>

        <section className="journey-choice" aria-labelledby="journey-title">
          <div className="journey-choice__intro">
            <span className="os-kicker">
              Choose the practice you have today
            </span>
            <h1 id="journey-title">How are you starting?</h1>
            <p>
              Apollo adapts the operating room to your clinic’s current state.
            </p>
          </div>

          <div className="journey-choice__paths">
            <article>
              <span className="journey-choice__number">New clinic</span>
              <h2>Build from the first dependency</h2>
              <p>
                Form the practice, join payer networks, and get ready for the
                first paid visit.
              </p>
              <div className="journey-baton" aria-hidden="true">
                <span className="is-active" />
                <span />
                <span />
              </div>
              <Link className="os-button" to={routes.launch()}>
                Start my clinic
              </Link>
            </article>

            <article>
              <span className="journey-choice__number">Operating clinic</span>
              <h2>Bring the practice you already run</h2>
              <p>
                Review payer relationships and revenue readiness, then see what
                needs attention before Apollo begins work.
              </p>
              <div
                className="journey-baton journey-baton--outside"
                aria-hidden="true"
              >
                <span />
                <span className="is-active" />
                <span />
              </div>
              <Link
                className="os-button os-button--secondary"
                to={routes.import()}
              >
                Bring in my clinic
              </Link>
            </article>
          </div>

          <p className="journey-choice__safety">
            Apollo will not change submissions, payment accounts, or payer
            access during this review.
          </p>
        </section>
      </main>
    </>
  )
}

export default HomePage
