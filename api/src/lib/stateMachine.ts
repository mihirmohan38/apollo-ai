// The per-(provider × payer) credentialing state machine (PRD §2.3).
//
// NOT_STARTED → DATA_GATHERING → READY_TO_SUBMIT → SUBMITTED → UNDER_REVIEW
//   → PSV → COMMITTEE → CONTRACT_OFFERED → RATE_REVIEW → SIGNED → LOADED_ACTIVE
// Branches: INFO_REQUESTED → (card) → UNDER_REVIEW · DENIED · CLOSED_PANEL
//
// Government payers (Medicare, AHCCCS) skip the commercial contract lane and
// go COMMITTEE → LOADED_ACTIVE directly. Every applied transition writes a
// StateTransition row and updates the PayerApplication (this file owns both).

import { db } from 'src/lib/db'
import type { PayerConfig } from 'src/lib/payers'
import { getPayerConfig } from 'src/lib/payers'
import { TOUCHES } from 'src/lib/touches'

export type PayerState =
  | 'NOT_STARTED'
  | 'DATA_GATHERING'
  | 'READY_TO_SUBMIT'
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'PSV'
  | 'COMMITTEE'
  | 'CONTRACT_OFFERED'
  | 'RATE_REVIEW'
  | 'SIGNED'
  | 'LOADED_ACTIVE'
  | 'INFO_REQUESTED'
  | 'DENIED'
  | 'CLOSED_PANEL'

export type PayerEvent =
  | 'START_INTAKE' // NOT_STARTED → DATA_GATHERING
  | 'MARK_READY' // DATA_GATHERING → READY_TO_SUBMIT
  | 'SUBMIT' // READY_TO_SUBMIT → SUBMITTED (guarded by touch gates)
  | 'BEGIN_REVIEW' // SUBMITTED → UNDER_REVIEW
  | 'BEGIN_PSV' // UNDER_REVIEW → PSV
  | 'CONVENE_COMMITTEE' // PSV → COMMITTEE
  | 'OFFER_CONTRACT' // COMMITTEE → CONTRACT_OFFERED (commercial)
  | 'BEGIN_RATE_REVIEW' // CONTRACT_OFFERED → RATE_REVIEW
  | 'SIGN_CONTRACT' // RATE_REVIEW → SIGNED (guarded by contract touch)
  | 'LOAD_ACTIVE' // SIGNED → LOADED_ACTIVE · COMMITTEE → LOADED_ACTIVE (gov)
  | 'REQUEST_INFO' // UNDER_REVIEW/PSV → INFO_REQUESTED
  | 'RESOLVE_INFO' // INFO_REQUESTED → UNDER_REVIEW
  | 'DENY' // → DENIED
  | 'CLOSE_PANEL' // → CLOSED_PANEL

export const STATE_LABELS: Record<PayerState, string> = {
  NOT_STARTED: 'Not started',
  DATA_GATHERING: 'Gathering data',
  READY_TO_SUBMIT: 'Ready to submit',
  SUBMITTED: 'Application submitted',
  UNDER_REVIEW: 'Under review',
  PSV: 'Primary-source verification',
  COMMITTEE: 'Committee review',
  CONTRACT_OFFERED: 'Contract offered',
  RATE_REVIEW: 'Rate review',
  SIGNED: 'Contract signed',
  LOADED_ACTIVE: 'In-network · active',
  INFO_REQUESTED: 'Information requested',
  DENIED: 'Denied',
  CLOSED_PANEL: 'Panel closed',
}

/** States where the board should flag "needs you" (amber for INFO_REQUESTED). */
export const NEEDS_ATTENTION_STATES = new Set<PayerState>([
  'INFO_REQUESTED',
  'CONTRACT_OFFERED',
  'RATE_REVIEW',
])

export const nextActionForState = (state: PayerState): string => {
  switch (state) {
    case 'NOT_STARTED':
      return 'Apollo assembling application'
    case 'DATA_GATHERING':
      return 'Apollo gathering provider data'
    case 'READY_TO_SUBMIT':
      return 'Ready — awaiting your signatures'
    case 'SUBMITTED':
    case 'UNDER_REVIEW':
    case 'PSV':
    case 'COMMITTEE':
      return 'Apollo monitoring payer'
    case 'INFO_REQUESTED':
      return 'Needs you: resolve the request'
    case 'CONTRACT_OFFERED':
    case 'RATE_REVIEW':
      return 'Needs you: review rate & sign'
    case 'SIGNED':
      return 'Apollo loading the contract'
    case 'LOADED_ACTIVE':
      return 'Panel open — payable'
    case 'DENIED':
      return 'Denied — Apollo escalating'
    case 'CLOSED_PANEL':
      return 'Panel closed'
    default:
      return 'Apollo monitoring payer'
  }
}

export type TransitionContext = {
  /** Active touch IDs (S1–S4/F1–F12, excluding F8) approved/edited. */
  approvedTouchIds?: Set<string>
  /** Dev escape hatch: bypass the physician-touch submit/sign gates. */
  bypassGates?: boolean
}

type GuardFn = (
  payer: PayerConfig | undefined,
  ctx: TransitionContext
) => boolean

export type TransitionDef = {
  from: PayerState
  event: PayerEvent
  to: PayerState
  guard?: GuardFn
}

/**
 * Physician touches that gate a payer's SUBMIT (from product/01 §2):
 *   Medicare ⇐ F1–F4 · AHCCCS ⇐ F5–F6 · every commercial ⇐ F7 (CAQH attest)
 *   BCBSAZ additionally ⇐ S4 (authorization packet) + F9.
 * Derived from the single source of truth in touches.ts.
 */
export const requiredSubmitTouchIds = (payerName: string): string[] => {
  const payer = getPayerConfig(payerName)
  const isCommercial = payer ? !payer.isGovernment : false

  return TOUCHES.filter((t) => {
    if (t.gates.step !== 'submit' && t.gates.step !== 'authorization') {
      return false
    }
    if (t.gates.payer === payerName) return true
    if (t.gates.payer === 'commercial' && isCommercial) return true
    return false
  }).map((t) => t.touchId)
}

const submitGuard: GuardFn = (payer, ctx) => {
  if (ctx.bypassGates) return true
  if (!payer) return false
  const required = requiredSubmitTouchIds(payer.name)
  const approved = ctx.approvedTouchIds ?? new Set<string>()
  return required.every((id) => approved.has(id))
}

const signGuard: GuardFn = (payer, ctx) => {
  if (ctx.bypassGates) return true
  if (!payer?.contractTouchId) return false
  return (ctx.approvedTouchIds ?? new Set<string>()).has(payer.contractTouchId)
}

const terminalFrom: PayerState[] = ['UNDER_REVIEW', 'PSV', 'COMMITTEE']

export const TRANSITIONS: TransitionDef[] = [
  { from: 'NOT_STARTED', event: 'START_INTAKE', to: 'DATA_GATHERING' },
  { from: 'DATA_GATHERING', event: 'MARK_READY', to: 'READY_TO_SUBMIT' },
  {
    from: 'READY_TO_SUBMIT',
    event: 'SUBMIT',
    to: 'SUBMITTED',
    guard: submitGuard,
  },
  { from: 'SUBMITTED', event: 'BEGIN_REVIEW', to: 'UNDER_REVIEW' },
  { from: 'UNDER_REVIEW', event: 'BEGIN_PSV', to: 'PSV' },
  { from: 'UNDER_REVIEW', event: 'REQUEST_INFO', to: 'INFO_REQUESTED' },
  { from: 'PSV', event: 'REQUEST_INFO', to: 'INFO_REQUESTED' },
  { from: 'INFO_REQUESTED', event: 'RESOLVE_INFO', to: 'UNDER_REVIEW' },
  { from: 'PSV', event: 'CONVENE_COMMITTEE', to: 'COMMITTEE' },
  { from: 'COMMITTEE', event: 'OFFER_CONTRACT', to: 'CONTRACT_OFFERED' },
  { from: 'COMMITTEE', event: 'LOAD_ACTIVE', to: 'LOADED_ACTIVE' }, // government
  { from: 'CONTRACT_OFFERED', event: 'BEGIN_RATE_REVIEW', to: 'RATE_REVIEW' },
  {
    from: 'RATE_REVIEW',
    event: 'SIGN_CONTRACT',
    to: 'SIGNED',
    guard: signGuard,
  },
  { from: 'SIGNED', event: 'LOAD_ACTIVE', to: 'LOADED_ACTIVE' }, // commercial
  ...terminalFrom.map(
    (from): TransitionDef => ({ from, event: 'DENY', to: 'DENIED' })
  ),
  ...terminalFrom.map(
    (from): TransitionDef => ({
      from,
      event: 'CLOSE_PANEL',
      to: 'CLOSED_PANEL',
    })
  ),
]

export const findTransition = (
  from: PayerState,
  event: PayerEvent
): TransitionDef | undefined =>
  TRANSITIONS.find((t) => t.from === from && t.event === event)

export const nextState = (
  from: PayerState,
  event: PayerEvent
): PayerState | null => findTransition(from, event)?.to ?? null

export const canTransition = (
  from: PayerState,
  event: PayerEvent,
  payer: PayerConfig | undefined,
  ctx: TransitionContext = {}
): boolean => {
  const t = findTransition(from, event)
  if (!t) return false
  return !t.guard || t.guard(payer, ctx)
}

// A slim shape so callers can pass a fetched Prisma row without a type import.
export type ApplicationRow = {
  id: string
  payerName: string
  state: string
  slaType: string
  slaCredentialDays: number | null
  slaLoadDays: number | null
  expectedDays: number
  submittedAtDay: number | null
  artifactJson: string | null
}

export type ApplyOptions = {
  simDay: number
  actor: string
  ctx?: TransitionContext
  payload?: Record<string, unknown>
}

export type ApplyResult = {
  applied: boolean
  /** True when a valid transition existed but a guard blocked it. */
  blocked: boolean
  toState: PayerState
}

/**
 * Apply an event to a PayerApplication. On success this writes a StateTransition
 * row and updates the PayerApplication (state, label, attention flag, and the
 * event-specific fields submittedAtDay / effectiveDate / artifactJson).
 */
export const applyEventToApplication = async (
  app: ApplicationRow,
  event: PayerEvent,
  opts: ApplyOptions
): Promise<ApplyResult> => {
  const fromState = app.state as PayerState
  const payer = getPayerConfig(app.payerName)
  const transition = findTransition(fromState, event)

  if (!transition) {
    return { applied: false, blocked: false, toState: fromState }
  }
  if (transition.guard && !transition.guard(payer, opts.ctx ?? {})) {
    return { applied: false, blocked: true, toState: fromState }
  }

  const toState = transition.to

  const data: Record<string, unknown> = {
    state: toState,
    statusLabel: STATE_LABELS[toState],
    nextAction: nextActionForState(toState),
    needsAttention: NEEDS_ATTENTION_STATES.has(toState),
    daysInState: 0,
  }

  if (event === 'SUBMIT') {
    data.submittedAtDay = opts.simDay
  }

  if (event === 'OFFER_CONTRACT') {
    const ratePctPfs =
      (opts.payload?.ratePctPfs as number | undefined) ??
      payer?.contractRatePctPfs ??
      null
    const prior = safeParse(app.artifactJson)
    data.artifactJson = JSON.stringify({ ...prior, ratePctPfs })
  }

  if (event === 'REQUEST_INFO' && opts.payload) {
    const prior = safeParse(app.artifactJson)
    data.artifactJson = JSON.stringify({ ...prior, infoRequest: opts.payload })
  }

  if (toState === 'LOADED_ACTIVE') {
    data.effectiveDate = new Date()
  }

  await db.stateTransition.create({
    data: {
      payerApplicationId: app.id,
      fromState,
      event,
      toState,
      simDay: opts.simDay,
      actor: opts.actor,
    },
  })

  await db.payerApplication.update({ where: { id: app.id }, data })

  return { applied: true, blocked: false, toState }
}

const safeParse = (json: string | null): Record<string, unknown> => {
  if (!json) return {}
  try {
    return JSON.parse(json) as Record<string, unknown>
  } catch {
    return {}
  }
}

/** Approved touch IDs for a practice (drives the SUBMIT/SIGN guards). */
export const approvedTouchIdsForPractice = async (
  practiceId: string
): Promise<Set<string>> => {
  const items = await db.approvalItem.findMany({
    where: {
      practiceId,
      touchId: { not: null },
      decision: 'approved',
    },
    select: { touchId: true },
  })
  return new Set(items.map((i) => i.touchId).filter((id): id is string => !!id))
}
