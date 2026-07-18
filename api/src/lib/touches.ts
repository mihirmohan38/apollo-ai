// Active physician-touch definitions for the current five-lane M0/M1 demo:
// Medicare, AHCCCS enrollment, BCBSAZ, UHC, and Aetna. F8 (recurring 120-day
// CAQH re-attest) is not part of the launch count. Mercy Care contracting is a
// deferred downstream flow because it requires the AHCCCS Provider ID first.

export type CardType =
  | 'sign'
  | 'attest'
  | 'approve_rate'
  | 'resolve_info'
  | 'setup'

export type TouchGate = {
  /** Board payer this touch gates ("commercial" = all three commercial payers). */
  payer: string
  /** The lifecycle step this touch unlocks. */
  step:
    | 'identity'
    | 'surrogacy'
    | 'caqh-account'
    | 'authorization'
    | 'submit'
    | 'attest'
    | 'contract'
}

export type TouchDef = {
  touchId: string
  title: string
  cardType: CardType
  minutesEst: number
  gates: TouchGate
}

export const TOUCHES: TouchDef[] = [
  // One-time setup touches (S1–S4)
  {
    touchId: 'S1',
    title: 'Create your CMS I&A account',
    cardType: 'setup',
    minutesEst: 15,
    gates: { payer: 'Medicare', step: 'identity' },
  },
  {
    touchId: 'S2',
    title: "Approve Apollo's surrogacy connection in I&A",
    cardType: 'setup',
    minutesEst: 3,
    gates: { payer: 'Medicare', step: 'surrogacy' },
  },
  {
    touchId: 'S3',
    title: 'Create your CAQH account',
    cardType: 'setup',
    minutesEst: 10,
    gates: { payer: 'commercial', step: 'caqh-account' },
  },
  {
    touchId: 'S4',
    title: 'Sign the onboarding authorization packet',
    cardType: 'sign',
    minutesEst: 10,
    gates: { payer: 'BCBSAZ', step: 'authorization' },
  },
  // In-flow touches (F1–F12, excluding recurring F8)
  {
    touchId: 'F1',
    title: 'PECOS: e-sign CMS-855I certification',
    cardType: 'sign',
    minutesEst: 4,
    gates: { payer: 'Medicare', step: 'submit' },
  },
  {
    touchId: 'F2',
    title: 'PECOS: e-sign CMS-855B (Authorized Official)',
    cardType: 'sign',
    minutesEst: 4,
    gates: { payer: 'Medicare', step: 'submit' },
  },
  {
    touchId: 'F3',
    title: 'PECOS: sign CMS-588 EFT authorization',
    cardType: 'sign',
    minutesEst: 4,
    gates: { payer: 'Medicare', step: 'submit' },
  },
  {
    touchId: 'F4',
    title: 'PECOS: sign CMS-460 participating agreement',
    cardType: 'sign',
    minutesEst: 3,
    gates: { payer: 'Medicare', step: 'submit' },
  },
  {
    touchId: 'F5',
    title: 'APEP: attest individual application',
    cardType: 'attest',
    minutesEst: 3,
    gates: { payer: 'AHCCCS', step: 'submit' },
  },
  {
    touchId: 'F6',
    title: 'APEP: attest group application',
    cardType: 'attest',
    minutesEst: 3,
    gates: { payer: 'AHCCCS', step: 'submit' },
  },
  {
    touchId: 'F7',
    title: 'CAQH: initial attestation',
    cardType: 'attest',
    minutesEst: 5,
    gates: { payer: 'commercial', step: 'submit' },
  },
  {
    touchId: 'F9',
    title: 'BCBSAZ: credentialing application signature',
    cardType: 'sign',
    minutesEst: 5,
    gates: { payer: 'BCBSAZ', step: 'submit' },
  },
  {
    touchId: 'F10',
    title: 'BCBSAZ: sign participation agreement',
    cardType: 'approve_rate',
    minutesEst: 5,
    gates: { payer: 'BCBSAZ', step: 'contract' },
  },
  {
    touchId: 'F11',
    title: 'UHC: sign participation agreement',
    cardType: 'approve_rate',
    minutesEst: 5,
    gates: { payer: 'UHC', step: 'contract' },
  },
  {
    touchId: 'F12',
    title: 'Aetna: e-sign participation agreement',
    cardType: 'approve_rate',
    minutesEst: 5,
    gates: { payer: 'Aetna', step: 'contract' },
  },
]

/** The active review-build headline total (15). */
export const TOUCH_TOTAL = TOUCHES.length

/**
 * Deferred from the current state-machine demo. Mercy Care is an AHCCCS MCO,
 * so this contract touch becomes valid only after the AHCCCS enrollment lane
 * issues a Provider ID. It is preserved here for the later dependent flow but
 * is deliberately absent from TOUCHES, TOUCH_TOTAL, getTouch(), and seed data.
 */
export const DEFERRED_MERCY_CARE_TOUCH: TouchDef = {
  touchId: 'F13',
  title: 'Mercy Care: sign contract',
  cardType: 'approve_rate',
  minutesEst: 5,
  gates: { payer: 'Mercy Care', step: 'contract' },
}

export const SETUP_TOUCH_IDS = ['S1', 'S2', 'S3', 'S4']

export const getTouch = (touchId: string): TouchDef | undefined =>
  TOUCHES.find((t) => t.touchId === touchId)
