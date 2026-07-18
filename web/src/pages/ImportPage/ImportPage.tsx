import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

import { Link, routes } from '@redwoodjs/router'
import { MetaTags } from '@redwoodjs/web'

import {
  PrototypeNotice,
  ProvenanceBadge,
} from 'src/components/PracticeOS/PracticeOS'

type ReadinessKey =
  | 'payerLetters'
  | 'delegatedAccess'
  | 'claimAuthority'
  | 'eraEft'

const readinessLabels: Record<ReadinessKey, string> = {
  payerLetters: 'Payer contracts or welcome letters are available',
  delegatedAccess: 'Apollo can receive its own delegated seats',
  claimAuthority: 'Standing claim-certification authority is on file',
  eraEft: 'EDI, ERA, and EFT enrollment state is documented',
}

const ImportPage = () => {
  const [checks, setChecks] = useState<Record<ReadinessKey, boolean>>({
    payerLetters: true,
    delegatedAccess: false,
    claimAuthority: false,
    eraEft: true,
  })
  const [hasResult, setHasResult] = useState(false)
  const resultRef = useRef<HTMLDivElement>(null)
  const blockers = Object.values(checks).filter((value) => !value).length

  useEffect(() => {
    if (hasResult) resultRef.current?.focus()
  }, [hasResult])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setHasResult(true)
  }

  return (
    <>
      <MetaTags
        title="Bring in an operating clinic"
        description="Apollo existing-clinic readiness prototype"
      />
      <main className="import-page" id="main-content">
        <header className="entry-header">
          <Link className="os-brand" to={routes.home()}>
            <span aria-hidden="true">A</span>
            <strong>Apollo</strong>
          </Link>
          <Link to={routes.home()}>Change starting point</Link>
        </header>

        <div className="import-page__layout">
          <section className="import-page__intro">
            <span className="os-kicker">Existing-clinic readiness</span>
            <h1>Show Apollo the practice you run today</h1>
            <p>
              This review identifies access, authority, network, and revenue
              gaps. It does not connect to a payer, clearinghouse, or EHR.
            </p>
            <PrototypeNotice>
              This import is a browser-only prototype. Information is not saved,
              verified, uploaded, or sent to an external system.
            </PrototypeNotice>
          </section>

          <form className="import-form" onSubmit={onSubmit}>
            <fieldset>
              <legend>Practice identity</legend>
              <label>
                Legal practice name
                <input defaultValue="Chen Family Medicine PLLC" required />
              </label>
              <div className="import-form__pair">
                <label>
                  TIN
                  <input
                    inputMode="numeric"
                    placeholder="XX-XXXXXXX"
                    required
                  />
                </label>
                <label>
                  Group NPI
                  <input inputMode="numeric" placeholder="10 digits" required />
                </label>
              </div>
              <div className="import-form__pair">
                <label>
                  Practice system
                  <select defaultValue="athena">
                    <option value="athena">athenahealth</option>
                    <option value="ecw">eClinicalWorks</option>
                    <option value="epic">Epic</option>
                    <option value="other">Other / not listed</option>
                  </select>
                </label>
                <label>
                  Clearinghouse
                  <select defaultValue="availity">
                    <option value="availity">Availity</option>
                    <option value="change">Change Healthcare</option>
                    <option value="other">Other / unknown</option>
                  </select>
                </label>
              </div>
              <label>
                Optional source packet
                <input type="file" accept=".csv,.xlsx,.pdf" />
                <small>
                  Selected files stay in this browser and are not parsed.
                </small>
              </label>
            </fieldset>

            <fieldset>
              <legend>Authority and connection check</legend>
              <p>
                Mark only what you can support with an agreement, enrollment
                response, or current system record.
              </p>
              {Object.entries(readinessLabels).map(([key, label]) => (
                <label className="import-check" key={key}>
                  <input
                    type="checkbox"
                    checked={checks[key as ReadinessKey]}
                    onChange={(event) => {
                      setHasResult(false)
                      setChecks((current) => ({
                        ...current,
                        [key]: event.target.checked,
                      }))
                    }}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>

            <button className="os-button" type="submit">
              Run readiness check
            </button>
          </form>

          {hasResult && (
            <section
              className={`readiness-result ${blockers > 0 ? 'has-blockers' : ''}`}
              ref={resultRef}
              tabIndex={-1}
              aria-live="polite"
            >
              <ProvenanceBadge value="PROTOTYPE_DUMMY" />
              <span className="os-kicker">Readiness result</span>
              <h2>
                {blockers === 0
                  ? 'Ready for Apollo'
                  : `${blockers} ${blockers === 1 ? 'blocker' : 'blockers'} before Apollo can operate`}
              </h2>
              <p>
                {blockers === 0
                  ? 'The represented payer, connection, and authority setup is sufficient to preview ongoing management.'
                  : 'Apollo can preview the workspace, but the unchecked authority or connection items require remediation first.'}
              </p>
              {blockers > 0 && (
                <ul>
                  {Object.entries(readinessLabels)
                    .filter(([key]) => !checks[key as ReadinessKey])
                    .map(([key, label]) => (
                      <li key={key}>{label}</li>
                    ))}
                </ul>
              )}
              <Link
                className="os-button os-button--secondary"
                to={routes.today()}
              >
                Preview ongoing workspace
              </Link>
            </section>
          )}
        </div>
      </main>
    </>
  )
}

export default ImportPage
