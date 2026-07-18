import { getPayerConfig } from 'src/lib/payers'

type ClockTransition = {
  toState: string
  simDay: number
}

export type ClockApplication = {
  payerName: string
  state: string
  expectedDays: number
  slaType: string
  slaCredentialDays: number | null
  slaLoadDays: number | null
  submittedAtDay: number | null
  stateTransitions: ClockTransition[]
}

export type PayerClockSnapshot = {
  type: string
  label: string
  daysRemaining: number | null
  daysElapsed: number
  overdue: boolean
}

/**
 * Compute the board clock from the durable sim timestamps.
 *
 * Arizona commercial payers have two distinct SB 1291 phases: 60 days to
 * credential from a complete submission, then 30 days to load after
 * credentialing completes. Government payers retain their published,
 * informational end-to-end estimates.
 */
export const computePayerClock = (
  app: ClockApplication,
  simDay: number
): PayerClockSnapshot => {
  const config = getPayerConfig(app.payerName)
  const type = app.slaType

  if (app.submittedAtDay == null) {
    return {
      type,
      label:
        type === 'statutory'
          ? '60-day credentialing · starts with a COMPLETE application'
          : (config?.clockLabel ?? ''),
      daysRemaining: null,
      daysElapsed: 0,
      overdue: false,
    }
  }

  const credentialed = app.stateTransitions.find(
    (transition) => transition.toState === 'CONTRACT_OFFERED'
  )
  const isLoadPhase = type === 'statutory' && credentialed != null
  const phaseStartDay = isLoadPhase ? credentialed.simDay : app.submittedAtDay
  const daysElapsed = Math.max(0, simDay - phaseStartDay)
  const targetDays = isLoadPhase
    ? (app.slaLoadDays ?? 30)
    : type === 'statutory'
      ? (app.slaCredentialDays ?? app.expectedDays)
      : app.expectedDays
  const label = isLoadPhase
    ? '30-day contract load · credentialing complete'
    : type === 'statutory'
      ? '60-day credentialing · COMPLETE application'
      : (config?.clockLabel ?? '')
  const daysRemaining = targetDays - daysElapsed

  if (app.state === 'LOADED_ACTIVE') {
    return { type, label, daysRemaining: 0, daysElapsed, overdue: false }
  }

  return { type, label, daysRemaining, daysElapsed, overdue: daysRemaining < 0 }
}
