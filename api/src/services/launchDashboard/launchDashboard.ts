import type { MutationResolvers, QueryResolvers } from 'types/graphql'

import { executeAgent } from 'src/lib/agents/runtime'
import { db } from 'src/lib/db'

export const launchDashboard: QueryResolvers['launchDashboard'] = async () => {
  const practice = await db.practice.findFirst()

  if (!practice) {
    throw new Error('No practice workspace exists. Run the database seed.')
  }

  const [agents, payerApplications, approvalItems, recentRuns, activityEvents] =
    await Promise.all([
      db.agentDefinition.findMany({
        orderBy: [{ status: 'asc' }, { name: 'asc' }],
      }),
      db.payerApplication.findMany({
        where: { practiceId: practice.id },
        orderBy: [{ needsAttention: 'desc' }, { payerName: 'asc' }],
      }),
      db.approvalItem.findMany({
        where: { practiceId: practice.id, status: 'PENDING' },
        orderBy: [{ priority: 'asc' }, { dueAt: 'asc' }],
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
    ])

  return {
    practice,
    agents,
    payerApplications,
    approvalItems,
    recentRuns,
    activityEvents,
  }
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
