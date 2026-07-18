import { executeChiefOfStaffTurn } from 'src/lib/agents/runtime'
import { db } from 'src/lib/db'
import { seedDemo, SEEDED_CHAT_INTRO } from 'src/lib/demoSeed'

import {
  decideApprovalItem,
  launchDashboard,
  sendChatMessage,
} from './launchDashboard'

jest.mock('src/lib/agents/runtime', () => ({
  executeAgent: jest.fn(),
  executeChiefOfStaffTurn: jest.fn(),
}))

const executeTurnMock = executeChiefOfStaffTurn as jest.MockedFunction<
  typeof executeChiefOfStaffTurn
>

type DashboardResult = {
  chatMessages: Array<{ role: string; content: string }>
  chatStatus: {
    running: boolean
    lastRunId: string | null
    lastRunStatus: string | null
  }
  verificationJson: string
}

const queryDashboard = launchDashboard as unknown as () => Promise<DashboardResult>
const sendMessage = sendChatMessage as unknown as (args: {
  input: { practiceId: string; content: string }
}) => Promise<DashboardResult>
const decide = decideApprovalItem as unknown as (args: {
  input: {
    approvalItemId: string
    decision: 'APPROVE' | 'EDIT' | 'REJECT'
    reasonCode?: string
    correctedJson?: string
  }
}) => Promise<DashboardResult>

describe('launch dashboard chat integration', () => {
  let practiceId: string

  beforeEach(async () => {
    jest.clearAllMocks()
    process.env.AGENT_PROVIDER = 'mock'
    practiceId = await seedDemo()
  })

  it('seeds an honest tutorial intro and polling status', async () => {
    const dashboard = await queryDashboard()

    expect(dashboard.chatMessages).toEqual([
      expect.objectContaining({ role: 'assistant', content: SEEDED_CHAT_INTRO }),
    ])
    expect(dashboard.chatStatus).toEqual({
      running: false,
      lastRunId: null,
      lastRunStatus: null,
    })
    expect(JSON.parse(dashboard.verificationJson)).toBeNull()
    expect(
      await db.approvalItem.findMany({
        where: { practiceId, status: 'PENDING' },
        select: { touchId: true },
      })
    ).toEqual([{ touchId: 'S1' }])
  })

  it('persists both sides of a completed chief-of-staff turn', async () => {
    executeTurnMock.mockResolvedValue({
      output: 'Thanks. What is the exact legal name of the PLLC?',
      provider: 'mock',
      model: 'local-fixture',
    })

    const dashboard = await sendMessage({
      input: { practiceId, content: 'My NPI is 1234567890' },
    })

    expect(executeTurnMock).toHaveBeenCalledWith(
      expect.objectContaining({
        practiceId,
        messages: expect.arrayContaining([
          expect.objectContaining({ role: 'user', content: 'My NPI is 1234567890' }),
        ]),
      })
    )
    expect(dashboard.chatMessages.map((message) => message.role)).toEqual([
      'assistant',
      'user',
      'assistant',
    ])
    expect(dashboard.chatStatus.lastRunStatus).toBe('COMPLETED')
    expect(await db.agentRun.count({ where: { status: 'COMPLETED' } })).toBe(1)
  })

  it('persists a safe reply and failed run instead of losing the turn', async () => {
    executeTurnMock.mockRejectedValue(new Error('upstream connection failed'))

    const dashboard = await sendMessage({
      input: { practiceId, content: 'Continue' },
    })

    expect(dashboard.chatMessages.at(-1)?.content).toContain(
      'No payer submission, attestation, signature, or rate decision was completed'
    )
    expect(dashboard.chatStatus.lastRunStatus).toBe('FAILED')
    const failed = await db.agentRun.findFirstOrThrow({
      where: { status: 'FAILED' },
    })
    expect(failed.result).toBe('upstream connection failed')
  })

  it('atomically approves a pending card and resumes the durable turn', async () => {
    executeTurnMock.mockResolvedValue({
      output: 'Decision received. Moving to the next dependency.',
      provider: 'mock',
      model: 'local-fixture',
    })
    const item = await db.approvalItem.findFirstOrThrow({
      where: { practiceId, status: 'PENDING' },
    })

    const dashboard = await decide({
      input: { approvalItemId: item.id, decision: 'APPROVE' },
    })

    expect(await db.approvalItem.findUnique({ where: { id: item.id } })).toEqual(
      expect.objectContaining({ status: 'APPROVED', decision: 'approved', decidedAtDay: 0 })
    )
    expect(await db.evalRecord.count()).toBe(0)
    expect(await db.activityEvent.findFirst({ where: { actor: 'Physician' } })).toBeTruthy()
    expect(dashboard.chatStatus.lastRunStatus).toBe('COMPLETED')
    expect(
      await db.approvalItem.findFirst({
        where: { practiceId, status: 'PENDING' },
        select: { touchId: true },
      })
    ).toEqual({ touchId: 'S2' })
  })

  it('captures physician correction evidence and rejects duplicate decisions', async () => {
    executeTurnMock.mockResolvedValue({ output: 'Correction recorded.', provider: 'mock', model: 'local-fixture' })
    const original = await db.approvalItem.findFirstOrThrow({ where: { practiceId } })
    const item = await db.approvalItem.update({
      where: { id: original.id },
      data: { cardType: 'resolve_info', payloadJson: JSON.stringify({ payer: 'BCBSAZ' }) },
    })
    await db.payerApplication.update({
      where: { practiceId_payerName: { practiceId, payerName: 'BCBSAZ' } },
      data: { state: 'INFO_REQUESTED' },
    })

    await decide({
      input: {
        approvalItemId: item.id,
        decision: 'EDIT',
        reasonCode: 'INCORRECT_DATA',
        correctedJson: JSON.stringify({ correction: 'Use the updated legal name' }),
      },
    })
    const evaluation = await db.evalRecord.findFirstOrThrow()
    expect(evaluation.reasonCode).toBe('INCORRECT_DATA')
    expect(JSON.parse(evaluation.correctedJson)).toEqual(
      expect.objectContaining({ actorRole: 'physician', decision: 'edited' })
    )
    expect(await db.approvalItem.findUnique({ where: { id: item.id } })).toEqual(
      expect.objectContaining({ status: 'NEEDS_REGENERATION', decision: 'edited' })
    )
    expect(
      await db.payerApplication.findUnique({
        where: { practiceId_payerName: { practiceId, payerName: 'BCBSAZ' } },
        select: { state: true },
      })
    ).toEqual({ state: 'INFO_REQUESTED' })
    expect(await db.approvalItem.count({ where: { practiceId } })).toBe(1)
    await expect(
      decide({ input: { approvalItemId: item.id, decision: 'APPROVE' } })
    ).rejects.toThrow('already decided')
  })

  it('requires a structured reason and corrected object for edits', async () => {
    const item = await db.approvalItem.findFirstOrThrow({ where: { practiceId } })
    await expect(
      decide({ input: { approvalItemId: item.id, decision: 'REJECT' } })
    ).rejects.toThrow('structured reason code')
    await expect(
      decide({
        input: {
          approvalItemId: item.id,
          decision: 'EDIT',
          reasonCode: 'OTHER',
          correctedJson: '[]',
        },
      })
    ).rejects.toThrow('JSON object')
  })
})
