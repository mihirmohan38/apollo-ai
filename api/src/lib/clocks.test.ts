import { computePayerClock } from './clocks'

const statutoryApp = {
  payerName: 'UHC',
  state: 'SUBMITTED',
  expectedDays: 60,
  slaType: 'statutory',
  slaCredentialDays: 60,
  slaLoadDays: 30,
  submittedAtDay: 4,
  stateTransitions: [] as { toState: string; simDay: number }[],
}

describe('computePayerClock', () => {
  it('labels the pre-submit statutory clock as starting with a complete application', () => {
    const clock = computePayerClock(
      { ...statutoryApp, state: 'READY_TO_SUBMIT', submittedAtDay: null },
      4
    )

    expect(clock.daysRemaining).toBeNull()
    expect(clock.label).toContain('COMPLETE application')
  })

  it('counts the 60-day credentialing phase from submit', () => {
    const clock = computePayerClock(statutoryApp, 24)

    expect(clock.daysElapsed).toBe(20)
    expect(clock.daysRemaining).toBe(40)
    expect(clock.label).toContain('60-day credentialing')
  })

  it('switches to the 30-day load phase when credentialing completes', () => {
    const clock = computePayerClock(
      {
        ...statutoryApp,
        state: 'RATE_REVIEW',
        stateTransitions: [
          { toState: 'CONTRACT_OFFERED', simDay: 52 },
          { toState: 'RATE_REVIEW', simDay: 54 },
        ],
      },
      64
    )

    expect(clock.daysElapsed).toBe(12)
    expect(clock.daysRemaining).toBe(18)
    expect(clock.label).toContain('30-day contract load')
  })

  it('keeps government clocks informational', () => {
    const clock = computePayerClock(
      {
        payerName: 'Medicare',
        state: 'UNDER_REVIEW',
        expectedDays: 90,
        slaType: 'informational',
        slaCredentialDays: null,
        slaLoadDays: null,
        submittedAtDay: 0,
        stateTransitions: [],
      },
      12
    )

    expect(clock.type).toBe('informational')
    expect(clock.daysRemaining).toBe(78)
    expect(clock.label).toBe('typical 15–90 days')
  })
})
