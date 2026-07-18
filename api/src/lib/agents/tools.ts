import { betaZodTool } from '@anthropic-ai/sdk/helpers/beta/zod'
import { z } from 'zod'

import { assembleApplicationArtifact } from 'src/lib/applicationAssembly'
import { db } from 'src/lib/db'
import { PAYERS, getPayerConfig } from 'src/lib/payers'
import { verifyProviderIdentity } from 'src/lib/providerVerification'
import {
  advanceTime as advanceSim,
  scheduleSubmitTimeline,
} from 'src/lib/simulator'
import {
  applyEventToApplication,
  approvedTouchIdsForPractice,
  requiredSubmitTouchIds,
} from 'src/lib/stateMachine'
import { getTouch } from 'src/lib/touches'

type JsonObject = Record<string, unknown>

const parseObject = (value: string | null | undefined): JsonObject => {
  if (!value) return {}
  try {
    const parsed = JSON.parse(value) as unknown
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as JsonObject)
      : {}
  } catch {
    return {}
  }
}

const mergeObjects = (base: JsonObject, patch: JsonObject): JsonObject => {
  const merged: JsonObject = { ...base }
  for (const [key, value] of Object.entries(patch)) {
    const current = merged[key]
    merged[key] =
      current &&
      value &&
      typeof current === 'object' &&
      typeof value === 'object' &&
      !Array.isArray(current) &&
      !Array.isArray(value)
        ? mergeObjects(current as JsonObject, value as JsonObject)
        : value
  }
  return merged
}

const requirePractice = async (practiceId: string) => {
  const practice = await db.practice.findUnique({ where: { id: practiceId } })
  if (!practice) throw new Error('Practice workspace not found')
  return practice
}

const compactPracticeState = async (practiceId: string) => {
  const practice = await db.practice.findUnique({
    where: { id: practiceId },
    include: {
      payerApps: { orderBy: { createdAt: 'asc' } },
      approvalItems: {
        where: { status: 'PENDING' },
        orderBy: { createdAt: 'asc' },
      },
    },
  })
  if (!practice) throw new Error('Practice workspace not found')

  return {
    practice: {
      id: practice.id,
      name: practice.name,
      ownerName: practice.ownerName,
      specialty: practice.specialty,
      location: practice.location,
      simDay: practice.simDay,
      graph: parseObject(practice.graphJson),
    },
    applications: practice.payerApps.map((app) => ({
      payer: app.payerName,
      state: app.state,
      nextAction: app.nextAction,
      artifactAssembled: Boolean(app.artifactJson),
    })),
    pendingTouches: practice.approvalItems.map((item) => ({
      id: item.id,
      touchId: item.touchId,
      title: item.title,
      type: item.cardType,
    })),
  }
}

const PAYER_NAMES = PAYERS.map((payer) => payer.name) as [
  string,
  ...string[],
]

export const APOLLO_TOOL_NAMES = [
  'get_practice_state',
  'update_practice_graph',
  'verify_provider',
  'assemble_application',
  'request_physician_touch',
  'submit_application',
  'advance_time',
  'benchmark_rates',
] as const

export const createApolloTools = (practiceId: string) => [
  betaZodTool({
    name: 'get_practice_state',
    description:
      'Read the current durable practice graph, payer states, and pending physician touches. Call this first on every turn.',
    inputSchema: z.object({}),
    run: async () => JSON.stringify(await compactPracticeState(practiceId)),
  }),

  betaZodTool({
    name: 'update_practice_graph',
    description:
      'Merge confirmed intake facts into the durable practice graph. Never infer identity, license, DEA, tax, or insurance values.',
    inputSchema: z.object({
      updates: z.record(z.string(), z.unknown()),
    }),
    run: async ({ updates }) => {
      const practice = await requirePractice(practiceId)
      const graph = mergeObjects(parseObject(practice.graphJson), updates)
      await db.practice.update({
        where: { id: practiceId },
        data: { graphJson: JSON.stringify(graph) },
      })

      const notStarted = await db.payerApplication.findMany({
        where: { practiceId, state: 'NOT_STARTED' },
      })
      for (const app of notStarted) {
        // eslint-disable-next-line no-await-in-loop
        await applyEventToApplication(app, 'START_INTAKE', {
          simDay: practice.simDay,
          actor: 'agent',
        })
      }

      return JSON.stringify({ saved: Object.keys(updates), graph })
    },
  }),

  betaZodTool({
    name: 'verify_provider',
    description:
      'Run live public-source provider verification: CMS NPPES and OIG LEIE, plus SAM.gov when configured. Persists the labeled result in the practice graph.',
    inputSchema: z.object({
      npi: z.string().regex(/^\d{10}$/),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
    }),
    run: async (input) => {
      const practice = await requirePractice(practiceId)
      const result = await verifyProviderIdentity(input)
      const graph = mergeObjects(parseObject(practice.graphJson), {
        verification: result,
        provider: { npi: input.npi },
      })
      await db.practice.update({
        where: { id: practiceId },
        data: { graphJson: JSON.stringify(graph) },
      })
      return JSON.stringify(result)
    },
  }),

  betaZodTool({
    name: 'assemble_application',
    description:
      'Assemble and persist a payer-specific application artifact from confirmed practice-graph facts. Returns filled fields and missing required fields.',
    inputSchema: z.object({ payer: z.enum(PAYER_NAMES) }),
    run: async ({ payer }) => {
      const practice = await requirePractice(practiceId)
      const app = await db.payerApplication.findUnique({
        where: {
          practiceId_payerName: { practiceId, payerName: payer },
        },
      })
      if (!app) throw new Error(`Unknown payer: ${payer}`)

      const artifact = assembleApplicationArtifact({
        payerName: payer,
        practiceGraph: parseObject(practice.graphJson),
      })
      await db.payerApplication.update({
        where: { id: app.id },
        data: { artifactJson: JSON.stringify(artifact) },
      })

      if (app.state === 'NOT_STARTED') {
        await applyEventToApplication(app, 'START_INTAKE', {
          simDay: practice.simDay,
          actor: 'agent',
        })
      }
      const refreshed = await db.payerApplication.findUnique({
        where: { id: app.id },
      })
      if (refreshed?.state === 'DATA_GATHERING' && artifact.complete) {
        await applyEventToApplication(refreshed, 'MARK_READY', {
          simDay: practice.simDay,
          actor: 'agent',
        })
      }

      return JSON.stringify(artifact)
    },
  }),

  betaZodTool({
    name: 'request_physician_touch',
    description:
      'Create a pending physician approval card for a signature, attestation, rate approval, or information request. This is the human-in-the-loop gate.',
    inputSchema: z.object({
      touchId: z.string().min(1),
      title: z.string().min(1),
      type: z.enum(['sign', 'attest', 'approve_rate', 'resolve_info', 'setup']),
      summary: z.string().min(1),
      evidence: z.string().min(1),
      payer: z.string().optional(),
      minutesEstimated: z.number().int().min(1).max(60).optional(),
    }),
    run: async (input) => {
      const existing = await db.approvalItem.findFirst({
        where: { practiceId, touchId: input.touchId },
      })
      if (existing) {
        return JSON.stringify({
          id: existing.id,
          status: existing.status.toLowerCase(),
        })
      }
      const touch = getTouch(input.touchId)
      const item = await db.approvalItem.create({
        data: {
          practiceId,
          agentSlug: 'chief-of-staff',
          title: input.title,
          summary: input.summary,
          evidence: input.evidence,
          confidence: 100,
          priority: input.type === 'resolve_info' ? 'HIGH' : 'NORMAL',
          status: 'PENDING',
          touchId: input.touchId,
          cardType: input.type,
          minutesEst: input.minutesEstimated ?? touch?.minutesEst ?? 5,
          payloadJson: JSON.stringify({ payer: input.payer }),
        },
      })
      return JSON.stringify({ id: item.id, status: 'pending' })
    },
  }),

  betaZodTool({
    name: 'submit_application',
    description:
      'Submit a payer application to the labeled simulator only after the required physician touches are approved. Never represents a real external submission.',
    inputSchema: z.object({ payer: z.enum(PAYER_NAMES) }),
    run: async ({ payer }) => {
      const practice = await requirePractice(practiceId)
      const app = await db.payerApplication.findUnique({
        where: { practiceId_payerName: { practiceId, payerName: payer } },
      })
      if (!app) throw new Error(`Unknown payer: ${payer}`)
      const approvedTouchIds = await approvedTouchIdsForPractice(practiceId)
      const missingTouches = requiredSubmitTouchIds(payer).filter(
        (id) => !approvedTouchIds.has(id)
      )
      if (missingTouches.length > 0) {
        return JSON.stringify({ submitted: false, missingTouches })
      }
      if (app.state !== 'READY_TO_SUBMIT') {
        return JSON.stringify({
          submitted: false,
          reason: `Application is ${app.state}, not READY_TO_SUBMIT`,
        })
      }
      const result = await applyEventToApplication(app, 'SUBMIT', {
        simDay: practice.simDay,
        actor: 'agent',
        ctx: { approvedTouchIds },
      })
      if (result.applied) await scheduleSubmitTimeline(app, practice.simDay)
      return JSON.stringify({
        submitted: result.applied,
        channel: 'mocked-payer-simulator',
        safetyLabel: 'No external payer system was contacted',
      })
    },
  }),

  betaZodTool({
    name: 'advance_time',
    description:
      'Advance the labeled demo simulation clock and fire due mocked payer events through the real state machine.',
    inputSchema: z.object({ days: z.number().int().min(0).max(120) }),
    run: async ({ days }) => {
      const practice = await requirePractice(practiceId)
      const simDay = await advanceSim(practice, days)
      return JSON.stringify({
        simDay,
        channel: 'mocked-payer-simulator',
        safetyLabel: 'Simulation time only; no real-world deadline changed',
      })
    },
  }),

  betaZodTool({
    name: 'benchmark_rates',
    description:
      'Return a clearly labeled sampled commercial rate benchmark versus Medicare PFS and a messenger-model-safe physician review note.',
    inputSchema: z.object({ payer: z.enum(PAYER_NAMES) }),
    run: async ({ payer }) => {
      const config = getPayerConfig(payer)
      if (!config || config.isGovernment) {
        return JSON.stringify({
          payer,
          available: false,
          reason: 'Commercial contract benchmark not applicable',
        })
      }
      return JSON.stringify({
        payer,
        source: 'MOCKED / sampled demo benchmark',
        licenseNote:
          'CPT references are illustrative demo labels; CPT is maintained and licensed by the AMA.',
        offerPctMedicarePfs: config.contractRatePctPfs,
        sample: [
          { cpt: '99203', medicare: 100, offer: config.contractRatePctPfs },
          { cpt: '99213', medicare: 100, offer: config.contractRatePctPfs },
          { cpt: '99214', medicare: 100, offer: config.contractRatePctPfs },
        ],
        physicianDecisionRequired: true,
        draft:
          'Apollo can relay your requested terms and supporting rationale; you decide whether to accept or counter the payer offer.',
      })
    },
  }),
]
