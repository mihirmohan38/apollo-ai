// The scripted payer simulator (PRD §2.2). At submit time each payer gets a
// per-payer timeline of ScheduledEvent rows (offsets are days after submit).
// advanceTime() bumps the sim clock and fires every due, unfired event through
// the same state machine the real product would use.
//
// Notable scripted beats:
//   · BCBSAZ throws INFO_REQUESTED ("missing COI") ~day 30 post-submit.
//   · Commercial contracts arrive with rates 105–118% of Medicare (varied);
//     the SIGN/LOAD steps are physician touches (Wave 2), so commercial apps
//     rest at RATE_REVIEW until the contract card is signed.
//   · Government payers (Medicare, AHCCCS) auto-load to LOADED_ACTIVE.

import { db } from 'src/lib/db'
import type { PayerEvent } from 'src/lib/stateMachine'
import {
  applyEventToApplication,
  approvedTouchIdsForPractice,
} from 'src/lib/stateMachine'

type ScriptStep = {
  /** Days after submit that this event becomes due. */
  offset: number
  event: PayerEvent
  payload?: Record<string, unknown>
}

// Staggered, plausible timelines keyed by canonical payer name.
const PAYER_SCRIPTS: Record<string, ScriptStep[]> = {
  Medicare: [
    { offset: 5, event: 'BEGIN_REVIEW' },
    { offset: 12, event: 'BEGIN_PSV' },
    { offset: 20, event: 'CONVENE_COMMITTEE' },
    { offset: 28, event: 'LOAD_ACTIVE' }, // PTAN issued
  ],
  AHCCCS: [
    { offset: 7, event: 'BEGIN_REVIEW' },
    { offset: 18, event: 'BEGIN_PSV' },
    { offset: 35, event: 'CONVENE_COMMITTEE' },
    { offset: 50, event: 'LOAD_ACTIVE' }, // AHCCCS Provider ID
  ],
  BCBSAZ: [
    { offset: 10, event: 'BEGIN_REVIEW' },
    {
      offset: 30,
      event: 'REQUEST_INFO',
      payload: {
        reason: 'Missing certificate of insurance (COI)',
        docType: 'COI',
      },
    },
    // Continuation, fires only once the INFO_REQUESTED branch is resolved
    // (Wave 2) and the app is back in UNDER_REVIEW by these sim days.
    { offset: 48, event: 'BEGIN_PSV' },
    { offset: 58, event: 'CONVENE_COMMITTEE' },
    { offset: 66, event: 'OFFER_CONTRACT', payload: { ratePctPfs: 108 } },
    { offset: 68, event: 'BEGIN_RATE_REVIEW' },
  ],
  UHC: [
    { offset: 8, event: 'BEGIN_REVIEW' },
    { offset: 20, event: 'BEGIN_PSV' },
    { offset: 36, event: 'CONVENE_COMMITTEE' },
    { offset: 48, event: 'OFFER_CONTRACT', payload: { ratePctPfs: 112 } },
    { offset: 50, event: 'BEGIN_RATE_REVIEW' },
  ],
  Aetna: [
    { offset: 9, event: 'BEGIN_REVIEW' },
    { offset: 22, event: 'BEGIN_PSV' },
    { offset: 40, event: 'CONVENE_COMMITTEE' },
    { offset: 52, event: 'OFFER_CONTRACT', payload: { ratePctPfs: 106 } },
    { offset: 54, event: 'BEGIN_RATE_REVIEW' },
  ],
}

type ApplicationRecord = {
  id: string
  payerName: string
}

/** Write the payer's scheduled-event timeline, relative to the submit day. */
export const scheduleSubmitTimeline = async (
  app: ApplicationRecord,
  submitDay: number
): Promise<void> => {
  const script = PAYER_SCRIPTS[app.payerName] ?? []
  if (script.length === 0) return

  await db.scheduledEvent.createMany({
    data: script.map((step) => ({
      payerApplicationId: app.id,
      atSimDay: submitDay + step.offset,
      event: step.event,
      payloadJson: JSON.stringify(step.payload ?? {}),
    })),
  })
}

type PracticeRecord = {
  id: string
  simDay: number
}

/**
 * Advance the sim clock by `days`, firing every due, unfired scheduled event
 * (in chronological order) through the state machine. Returns the new sim day.
 */
export const advanceTime = async (
  practice: PracticeRecord,
  days: number
): Promise<number> => {
  const newSimDay = practice.simDay + Math.max(0, days)

  await db.practice.update({
    where: { id: practice.id },
    data: { simDay: newSimDay },
  })

  const due = await db.scheduledEvent.findMany({
    where: {
      fired: false,
      atSimDay: { lte: newSimDay },
      payerApplication: { practiceId: practice.id },
    },
    orderBy: [{ atSimDay: 'asc' }, { createdAt: 'asc' }],
  })

  const ctx = {
    approvedTouchIds: await approvedTouchIdsForPractice(practice.id),
  }

  for (const event of due) {
    // Reload each app since prior events in this loop may have moved it.
    const app = await db.payerApplication.findUnique({
      where: { id: event.payerApplicationId },
      include: {
        stateTransitions: {
          orderBy: [{ simDay: 'desc' }, { createdAt: 'desc' }],
          take: 1,
        },
      },
    })

    if (app) {
      // A branch can hold an application past a later event's scheduled day
      // (BCBSAZ's INFO_REQUESTED beat is the demo example). When that branch is
      // resolved, replay the overdue event at the application's current logical
      // day so the transition log never travels backward in simulated time.
      const latestTransitionDay = app.stateTransitions[0]?.simDay ?? 0
      const result = await applyEventToApplication(
        app,
        event.event as PayerEvent,
        {
          simDay: Math.max(event.atSimDay, latestTransitionDay),
          actor: 'payer-sim',
          ctx,
          payload: parsePayload(event.payloadJson),
        }
      )

      // Invalid/guarded events are deliberately left pending. A temporary
      // branch (or physician gate) may make the same event valid on the next
      // advance. Marking it fired here would silently discard the rest of a
      // payer timeline.
      if (result.applied) {
        await db.scheduledEvent.update({
          where: { id: event.id },
          data: { fired: true },
        })
      }
    }
  }

  return newSimDay
}

/**
 * Dev-only fast-forward: walk NOT_STARTED → SUBMITTED (bypassing the physician
 * touch gates) and schedule the payer timeline. Lets the simulator be exercised
 * before the Wave-2 approval cards exist. Idempotent once submitted.
 */
export const devSubmitApplication = async (
  practice: PracticeRecord,
  payerName: string
): Promise<void> => {
  let app = await db.payerApplication.findUnique({
    where: {
      practiceId_payerName: { practiceId: practice.id, payerName },
    },
  })

  if (!app) {
    throw new Error(`Unknown payer: ${payerName}`)
  }

  const ctx = { bypassGates: true }
  const path: PayerEvent[] = ['START_INTAKE', 'MARK_READY', 'SUBMIT']

  for (const event of path) {
    const result = await applyEventToApplication(app, event, {
      simDay: practice.simDay,
      actor: 'dev',
      ctx,
    })
    if (result.applied) {
      app = await db.payerApplication.findUnique({ where: { id: app.id } })
      if (!app) return
    }
  }

  const existingTimeline = await db.scheduledEvent.count({
    where: { payerApplicationId: app.id },
  })

  if (app.state === 'SUBMITTED' && existingTimeline === 0) {
    await scheduleSubmitTimeline(app, practice.simDay)
  }
}

const parsePayload = (json: string): Record<string, unknown> => {
  try {
    return JSON.parse(json) as Record<string, unknown>
  } catch {
    return {}
  }
}
