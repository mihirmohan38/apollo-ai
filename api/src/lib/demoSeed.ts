// The single source of truth for the demo's starting state (PRD §1.2 persona,
// deliverable 5). Used by both `yarn rw exec seed` (scripts/seed.ts) and the
// resetDemo GraphQL mutation so a judge can re-arm the demo without a terminal.
//
// Starting state: Dr. Sarah Chen at NOT_STARTED across all five payers, with
// only the S1–S4 setup touches pre-created as PENDING approval cards. The active
// F1–F12 in-flow cards are created later by the agent flow. Deferred F13 (Mercy
// Care contracting after AHCCCS enrollment) is outside this review build.

import { db } from 'src/lib/db'
import { PAYERS } from 'src/lib/payers'
import { nextActionForState, STATE_LABELS } from 'src/lib/stateMachine'
import { getTouch, SETUP_TOUCH_IDS } from 'src/lib/touches'

const AGENT_DEFINITIONS = [
  {
    slug: 'chief-of-staff',
    name: 'Launch chief of staff',
    purpose: 'Maintains the launch plan, dependencies, and escalation queue.',
    status: 'ACTIVE',
    autonomy: 'Orchestrates',
    requiresApproval: true,
    model: 'claude-opus-4-8',
  },
  {
    slug: 'credentialing',
    name: 'Credentialing agent',
    purpose: 'Verifies provider data and advances payer enrollment packets.',
    status: 'ACTIVE',
    autonomy: 'Prepares and checks',
    requiresApproval: true,
    model: 'claude-opus-4-8',
  },
  {
    slug: 'contracting',
    name: 'Contracting agent',
    purpose: 'Benchmarks offers and prepares physician-controlled responses.',
    status: 'READY',
    autonomy: 'Analyzes only',
    requiresApproval: true,
    model: 'claude-opus-4-8',
  },
]

const SETUP_CARD_COPY: Record<string, { summary: string; evidence: string }> = {
  S1: {
    summary:
      'CMS identity proofing is personal. Apollo pre-filled everything; you create the I&A account so PECOS work can begin.',
    evidence:
      'CMS I&A registration keys off SSN/DOB — credential sharing is prohibited',
  },
  S2: {
    summary:
      "Approve Apollo's surrogacy connection in I&A so the credentialing agent can operate PECOS on your behalf.",
    evidence:
      'I&A sends no email — Apollo will nudge you to log in and click approve',
  },
  S3: {
    summary:
      'Create your CAQH account (identity-bound). Apollo maintains the profile through the Practice Manager Module afterward.',
    evidence:
      'CAQH registration keys off SSN/NPI/DEA/license — the account is yours',
  },
  S4: {
    summary:
      'One e-sign envelope: the AZ Blue consultant attestation + LOA letters + W-9 + BAA that let payers work with Apollo.',
    evidence:
      'AZ Blue works with a consultant only after the signed attestation is on file',
  },
}

export const setupApprovalData = (
  practiceId: string,
  touchId: string,
  index = SETUP_TOUCH_IDS.indexOf(touchId)
) => {
  const touch = getTouch(touchId)
  const copy = SETUP_CARD_COPY[touchId]
  return {
    practiceId,
    agentSlug: 'chief-of-staff',
    title: touch?.title ?? touchId,
    summary: copy?.summary ?? '',
    evidence: copy?.evidence ?? '',
    confidence: 100,
    priority: index === 0 ? 'HIGH' : 'NORMAL',
    status: 'PENDING',
    touchId,
    cardType: touch?.cardType ?? 'setup',
    minutesEst: touch?.minutesEst ?? 5,
    payloadJson: '{}',
  }
}

export const SEEDED_CHAT_INTRO =
  "Welcome, Dr. Chen. I’ll build your Arizona payer-enrollment workspace one dependency at a time and explain what each answer unlocks. NPPES and OIG LEIE checks use live public sources when available; SAM.gov is live only when a key is configured. Payer submissions and responses stay inside the clearly labeled demo simulator. First, what is your 10-digit individual NPI?"

/** Wipe and reseed the demo workspace. Returns the seeded practice id. */
export const seedDemo = async (): Promise<string> => {
  // Delete child → parent so the reset is clean regardless of FK cascades.
  await db.evalRecord.deleteMany()
  await db.scheduledEvent.deleteMany()
  await db.stateTransition.deleteMany()
  await db.chatMessage.deleteMany()
  await db.agentRun.deleteMany()
  await db.activityEvent.deleteMany()
  await db.approvalItem.deleteMany()
  await db.payerApplication.deleteMany()
  await db.agentDefinition.deleteMany()
  await db.practice.deleteMany()

  const practice = await db.practice.create({
    data: {
      name: 'Chen Family Medicine',
      ownerName: 'Dr. Sarah Chen, MD',
      specialty: 'Family Medicine',
      location: 'Queen Creek, AZ',
      launchPhase: 'FOUNDATION',
      daysToTarget: 120,
      simDay: 0,
      graphJson: JSON.stringify({
        provider: {
          name: 'Sarah Chen',
          credential: 'MD',
          specialty: 'Family Medicine',
        },
        entity: { type: 'PLLC', state: 'AZ' },
        location: { city: 'Queen Creek', state: 'AZ' },
        panelTarget: 2000,
      }),
    },
  })

  await db.agentDefinition.createMany({ data: AGENT_DEFINITIONS })

  await db.payerApplication.createMany({
    data: PAYERS.map((payer) => ({
      practiceId: practice.id,
      payerName: payer.name,
      state: 'NOT_STARTED',
      statusLabel: STATE_LABELS.NOT_STARTED,
      expectedDays: payer.expectedDays,
      nextAction: nextActionForState('NOT_STARTED'),
      needsAttention: false,
      slaType: payer.slaType,
      slaCredentialDays: payer.slaCredentialDays,
      slaLoadDays: payer.slaLoadDays,
    })),
  })

  await db.approvalItem.createMany({
    data: [setupApprovalData(practice.id, SETUP_TOUCH_IDS[0], 0)],
  })

  await db.chatMessage.create({
    data: {
      practiceId: practice.id,
      role: 'assistant',
      content: SEEDED_CHAT_INTRO,
    },
  })

  return practice.id
}
