import type { MutationResolvers, QueryResolvers } from 'types/graphql'

import { executeAgent, executeChiefOfStaffTurn } from 'src/lib/agents/runtime'
import { computePayerClock } from 'src/lib/clocks'
import { db } from 'src/lib/db'
import { seedDemo, setupApprovalData } from 'src/lib/demoSeed'
import {
  applyApprovalStateEffect,
  evalRecordData,
  validateApprovalDecision,
} from 'src/lib/approvalDecisions'
import {
  advanceTime as advanceSim,
  devSubmitApplication as devSubmit,
} from 'src/lib/simulator'
import { TOUCH_TOTAL } from 'src/lib/touches'
import { SETUP_TOUCH_IDS } from 'src/lib/touches'

const parseJsonObject = (value: string): Record<string, unknown> => {
  try {
    const parsed = JSON.parse(value) as unknown
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {}
  } catch {
    return {}
  }
}

/** Assemble the full board snapshot shared by the query and every mutation. */
const buildDashboard = async () => {
  const practice = await db.practice.findFirst()

  if (!practice) {
    throw new Error('No practice workspace exists. Run the database seed.')
  }

  const [
    agents,
    payerApps,
    approvalItems,
    recentRuns,
    activityEvents,
    transitions,
    chatMessages,
    evalRecords,
  ] = await Promise.all([
    db.agentDefinition.findMany({
      orderBy: [{ status: 'asc' }, { name: 'asc' }],
    }),
    db.payerApplication.findMany({
      where: { practiceId: practice.id },
      include: {
        stateTransitions: {
          orderBy: [{ simDay: 'asc' }, { createdAt: 'asc' }],
        },
      },
      orderBy: [{ createdAt: 'asc' }],
    }),
    db.approvalItem.findMany({
      where: { practiceId: practice.id },
      orderBy: [{ priority: 'asc' }, { createdAt: 'asc' }],
    }),
    db.agentRun.findMany({
      where: { practiceId: practice.id },
      include: { agentDefinition: true },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    db.activityEvent.findMany({
      where: { practiceId: practice.id },
      orderBy: { createdAt: 'desc' },
      take: 8,
    }),
    db.stateTransition.findMany({
      where: { payerApplication: { practiceId: practice.id } },
      include: { payerApplication: { select: { payerName: true } } },
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),
    db.chatMessage.findMany({
      where: { practiceId: practice.id },
      orderBy: { createdAt: 'desc' },
      take: 100,
    }),
    db.evalRecord.findMany({
      where: { approvalItem: { practiceId: practice.id } },
      include: { approvalItem: true },
      orderBy: { createdAt: 'desc' },
      take: 8,
    }),
  ])

  // The query fetches the newest bounded window; GraphQL returns it in chat
  // order so a 2-second polling client never gets stuck on the oldest 100.
  chatMessages.reverse()

  const payerApplications = payerApps.map((app) => {
    const lastTransition = app.stateTransitions.at(-1)
    const enteredDay = lastTransition?.simDay ?? 0
    return {
      id: app.id,
      payerName: app.payerName,
      state: app.state,
      statusLabel: app.statusLabel,
      daysInState: Math.max(0, practice.simDay - enteredDay),
      expectedDays: app.expectedDays,
      nextAction: app.nextAction,
      needsAttention: app.needsAttention,
      slaType: app.slaType,
      submittedAtDay: app.submittedAtDay,
      artifactJson: app.artifactJson,
      pastStates: app.stateTransitions.map((t) => t.fromState),
      clock: computePayerClock(app, practice.simDay),
    }
  })

  const pendingApprovalItems = approvalItems.filter(
    (item) => item.status === 'PENDING'
  )

  const doneItems = approvalItems.filter((item) => item.decision === 'approved')
  const touchMeter = {
    touchesDone: doneItems.length,
    touchesTotal: TOUCH_TOTAL,
    minutesSpent: doneItems.reduce((sum, item) => sum + item.minutesEst, 0),
  }

  const recentTransitions = transitions.map((t) => ({
    id: t.id,
    payerName: t.payerApplication.payerName,
    fromState: t.fromState,
    event: t.event,
    toState: t.toState,
    simDay: t.simDay,
    actor: t.actor,
    createdAt: t.createdAt,
  }))

  const latestChatRun = recentRuns.find(
    (run) => run.agentDefinition.slug === 'chief-of-staff'
  )
  const practiceGraph = parseJsonObject(practice.graphJson)

  return {
    practice,
    agents,
    payerApplications,
    approvalItems,
    pendingApprovalItems,
    touchMeter,
    recentTransitions,
    recentRuns,
    activityEvents,
    chatMessages,
    recentEvalRecords: evalRecords.map((record) => ({
      ...record,
      title: record.approvalItem.title,
      touchId: record.approvalItem.touchId,
      decision: record.approvalItem.decision ?? 'unknown',
    })),
    verificationJson: JSON.stringify(practiceGraph.verification ?? null),
    chatStatus: {
      running: recentRuns.some(
        (run) =>
          run.agentDefinition.slug === 'chief-of-staff' &&
          run.status === 'RUNNING'
      ),
      lastRunId: latestChatRun?.id ?? null,
      lastRunStatus: latestChatRun?.status ?? null,
    },
  }
}

export const launchDashboard: QueryResolvers['launchDashboard'] = () =>
  buildDashboard()

export const advanceTime: MutationResolvers['advanceTime'] = async ({
  days,
}) => {
  const practice = await db.practice.findFirst()
  if (!practice) {
    throw new Error('No practice workspace exists. Run the database seed.')
  }
  await advanceSim(practice, days)
  return buildDashboard()
}

export const resetDemo: MutationResolvers['resetDemo'] = async () => {
  await seedDemo()
  return buildDashboard()
}

export const devSubmitApplication: MutationResolvers['devSubmitApplication'] =
  async ({ payer }) => {
    const practice = await db.practice.findFirst()
    if (!practice) {
      throw new Error('No practice workspace exists. Run the database seed.')
    }
    await devSubmit(practice, payer)
    return buildDashboard()
  }

export const sendChatMessage: MutationResolvers['sendChatMessage'] = async ({
  input,
}) => {
  const content = input.content.trim()
  if (!content) throw new Error('Message cannot be empty')
  if (content.length > 4000) throw new Error('Message is too long')

  const [practice, agent] = await Promise.all([
    db.practice.findUnique({ where: { id: input.practiceId } }),
    db.agentDefinition.findUnique({ where: { slug: 'chief-of-staff' } }),
  ])
  if (!practice) throw new Error('Practice not found')
  if (!agent) throw new Error('Chief-of-staff agent definition not found')

  const runningTurn = await db.agentRun.findFirst({
    where: {
      practiceId: practice.id,
      agentDefinitionId: agent.id,
      status: 'RUNNING',
    },
    select: { id: true },
  })
  if (runningTurn) {
    throw new Error('Apollo is already working on a chat turn')
  }

  await db.chatMessage.create({
    data: { practiceId: practice.id, role: 'user', content },
  })

  const run = await db.agentRun.create({
    data: {
      practiceId: practice.id,
      agentDefinitionId: agent.id,
      status: 'RUNNING',
      prompt: content,
      provider: process.env.AGENT_PROVIDER || 'mock',
      model: process.env.CLAUDE_MODEL || 'local-fixture',
      startedAt: new Date(),
    },
  })

  try {
    const history = await db.chatMessage.findMany({
      where: { practiceId: practice.id },
      orderBy: { createdAt: 'desc' },
      take: 100,
    })
    const result = await executeChiefOfStaffTurn({
      practiceId: practice.id,
      messages: history
        .reverse()
        .filter(
          (message) => message.role === 'user' || message.role === 'assistant'
        )
        .map((message) => ({
          role: message.role as 'user' | 'assistant',
          content: message.content,
        })),
    })

    await db.$transaction([
      db.chatMessage.create({
        data: {
          practiceId: practice.id,
          role: 'assistant',
          content: result.output,
        },
      }),
      db.agentRun.update({
        where: { id: run.id },
        data: {
          status: 'COMPLETED',
          result: result.output,
          provider: result.provider,
          model: result.model,
          externalSessionId: result.externalSessionId,
          completedAt: new Date(),
        },
      }),
      db.activityEvent.create({
        data: {
          practiceId: practice.id,
          actor: agent.name,
          action: 'Completed chat turn',
          detail: result.output,
        },
      }),
    ])
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unknown agent runtime error'
    const safeReply =
      'I could not finish that turn. No payer submission, attestation, signature, or rate decision was completed. Check the agent configuration and try again.'
    await db.$transaction([
      db.agentRun.update({
        where: { id: run.id },
        data: { status: 'FAILED', result: message, completedAt: new Date() },
      }),
      db.chatMessage.create({
        data: {
          practiceId: practice.id,
          role: 'assistant',
          content: safeReply,
        },
      }),
      db.activityEvent.create({
        data: {
          practiceId: practice.id,
          actor: agent.name,
          action: 'Chat turn failed safely',
          detail: safeReply,
        },
      }),
    ])
  }

  return buildDashboard()
}

export const decideApprovalItem: MutationResolvers['decideApprovalItem'] =
  async ({ input }) => {
    const validated = validateApprovalDecision(input)
    const item = await db.approvalItem.findUnique({
      where: { id: input.approvalItemId },
      include: { practice: true },
    })
    if (!item) throw new Error('Approval item not found')

    const agent = await db.agentDefinition.findUnique({
      where: { slug: 'chief-of-staff' },
    })
    if (!agent) throw new Error('Chief-of-staff agent definition not found')

    const reason = validated.reasonCode ? ` (${validated.reasonCode})` : ''
    const content = `Physician ${validated.decision} approval card ${item.touchId ?? item.id}${reason}. Continue from this decision.`
    const evaluation = evalRecordData(item, validated)

    const run = await db.$transaction(async (tx) => {
      const running = await tx.agentRun.findFirst({
        where: {
          practiceId: item.practiceId,
          agentDefinitionId: agent.id,
          status: 'RUNNING',
        },
        select: { id: true },
      })
      if (running) throw new Error('Apollo is already working on a chat turn')

      const updated = await tx.approvalItem.updateMany({
        where: { id: item.id, status: 'PENDING' },
        data: {
          status: validated.status,
          decision: validated.decision,
          decidedAtDay: item.practice.simDay,
        },
      })
      if (updated.count !== 1) throw new Error('Approval item was already decided')
      if (evaluation) await tx.evalRecord.create({ data: evaluation })
      const setupIndex = item.touchId
        ? SETUP_TOUCH_IDS.indexOf(item.touchId)
        : -1
      const nextTouchId = SETUP_TOUCH_IDS[setupIndex + 1]
      if (validated.decision === 'approved' && nextTouchId) {
        const exists = await tx.approvalItem.count({
          where: { practiceId: item.practiceId, touchId: nextTouchId },
        })
        if (!exists) {
          await tx.approvalItem.create({
            data: setupApprovalData(item.practiceId, nextTouchId, setupIndex + 1),
          })
        }
      }
      await tx.activityEvent.create({
        data: {
          practiceId: item.practiceId,
          actor: 'Physician',
          action: `Approval item ${validated.decision}`,
          detail: `${item.title}${reason}`,
        },
      })
      await tx.chatMessage.create({
        data: { practiceId: item.practiceId, role: 'user', content },
      })
      return tx.agentRun.create({
        data: {
          practiceId: item.practiceId,
          agentDefinitionId: agent.id,
          status: 'RUNNING',
          prompt: content,
          provider: process.env.AGENT_PROVIDER || 'mock',
          model: process.env.CLAUDE_MODEL || 'local-fixture',
          startedAt: new Date(),
        },
      })
    })

    await applyApprovalStateEffect(item, item.practice.simDay, validated.decision)

    try {
      const history = await db.chatMessage.findMany({
        where: { practiceId: item.practiceId },
        orderBy: { createdAt: 'asc' },
        take: 100,
      })
      const result = await executeChiefOfStaffTurn({
        practiceId: item.practiceId,
        messages: history
          .filter((message) => message.role === 'user' || message.role === 'assistant')
          .map((message) => ({
            role: message.role as 'user' | 'assistant',
            content: message.content,
          })),
      })
      await db.$transaction([
        db.chatMessage.create({
          data: { practiceId: item.practiceId, role: 'assistant', content: result.output },
        }),
        db.agentRun.update({
          where: { id: run.id },
          data: {
            status: 'COMPLETED', result: result.output, provider: result.provider,
            model: result.model, externalSessionId: result.externalSessionId,
            completedAt: new Date(),
          },
        }),
      ])
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown agent runtime error'
      await db.agentRun.update({
        where: { id: run.id },
        data: { status: 'FAILED', result: message, completedAt: new Date() },
      })
    }
    return buildDashboard()
  }

export const launchAgent: MutationResolvers['launchAgent'] = async ({
  input,
}) => {
  const [practice, agent] = await Promise.all([
    db.practice.findUnique({ where: { id: input.practiceId } }),
    db.agentDefinition.findUnique({ where: { slug: input.agentSlug } }),
  ])

  if (!practice) {
    throw new Error('Practice not found')
  }

  if (!agent) {
    throw new Error('Agent definition not found')
  }

  const run = await db.agentRun.create({
    data: {
      practiceId: practice.id,
      agentDefinitionId: agent.id,
      status: 'RUNNING',
      prompt: input.prompt,
      provider: process.env.AGENT_PROVIDER || 'mock',
      model: process.env.CLAUDE_MODEL || 'local-fixture',
      startedAt: new Date(),
    },
  })

  try {
    const result = await executeAgent({
      agentName: agent.name,
      purpose: agent.purpose,
      prompt: input.prompt,
      practiceContext: [
        practice.name,
        practice.ownerName,
        practice.specialty,
        practice.location,
        practice.launchPhase,
      ].join(' | '),
    })

    const completedRun = await db.agentRun.update({
      where: { id: run.id },
      data: {
        status: 'COMPLETED',
        result: result.output,
        provider: result.provider,
        model: result.model,
        externalSessionId: result.externalSessionId,
        completedAt: new Date(),
      },
      include: { agentDefinition: true },
    })

    await db.activityEvent.create({
      data: {
        practiceId: practice.id,
        actor: agent.name,
        action: 'Completed agent run',
        detail: result.output,
      },
    })

    return completedRun
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unknown agent runtime error'

    await db.agentRun.update({
      where: { id: run.id },
      data: {
        status: 'FAILED',
        result: message,
        completedAt: new Date(),
      },
    })

    throw error
  }
}
