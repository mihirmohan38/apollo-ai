import type { ApprovalItem, Prisma } from '@prisma/client'

import { db } from 'src/lib/db'
import {
  applyEventToApplication,
  approvedTouchIdsForPractice,
} from 'src/lib/stateMachine'
import { getTouch } from 'src/lib/touches'

export const APPROVAL_DECISIONS = ['APPROVE', 'EDIT', 'REJECT'] as const
export type ApprovalDecisionInput = (typeof APPROVAL_DECISIONS)[number]

export const APPROVAL_REASON_CODES = [
  'INCORRECT_DATA',
  'MISSING_CONTEXT',
  'OUTDATED_EVIDENCE',
  'UNSAFE_OR_UNAUTHORIZED',
  'PREFER_DIFFERENT_ACTION',
  'OTHER',
] as const
export type ApprovalReasonCode = (typeof APPROVAL_REASON_CODES)[number]

export type ValidatedApprovalDecision = {
  decision: 'approved' | 'edited' | 'rejected'
  status: 'APPROVED' | 'NEEDS_REGENERATION' | 'REJECTED'
  reasonCode: ApprovalReasonCode | null
  correctedOutput: Record<string, unknown> | null
}

export const validateApprovalDecision = (input: {
  decision: string
  reasonCode?: string | null
  correctedJson?: string | null
}): ValidatedApprovalDecision => {
  if (!APPROVAL_DECISIONS.includes(input.decision as ApprovalDecisionInput)) {
    throw new Error('Decision must be APPROVE, EDIT, or REJECT')
  }

  const decision = input.decision as ApprovalDecisionInput
  const reasonCode = input.reasonCode?.trim() || null
  const correctedJson = input.correctedJson?.trim() || null

  if (decision === 'APPROVE') {
    if (reasonCode || correctedJson) {
      throw new Error('Approve does not accept a reason code or correction')
    }
    return {
      decision: 'approved',
      status: 'APPROVED',
      reasonCode: null,
      correctedOutput: null,
    }
  }

  if (
    !reasonCode ||
    !APPROVAL_REASON_CODES.includes(reasonCode as ApprovalReasonCode)
  ) {
    throw new Error('Edit and reject require a valid structured reason code')
  }

  if (decision === 'EDIT') {
    if (!correctedJson) {
      throw new Error('Edit requires a corrected JSON payload')
    }
    let correctedOutput: unknown
    try {
      correctedOutput = JSON.parse(correctedJson)
    } catch {
      throw new Error('Corrected payload must be valid JSON')
    }
    if (
      !correctedOutput ||
      typeof correctedOutput !== 'object' ||
      Array.isArray(correctedOutput)
    ) {
      throw new Error('Corrected payload must be a JSON object')
    }
    return {
      decision: 'edited',
      status: 'NEEDS_REGENERATION',
      reasonCode: reasonCode as ApprovalReasonCode,
      correctedOutput: correctedOutput as Record<string, unknown>,
    }
  }

  if (correctedJson) {
    throw new Error('Reject does not accept a corrected payload')
  }
  return {
    decision: 'rejected',
    status: 'REJECTED',
    reasonCode: reasonCode as ApprovalReasonCode,
    correctedOutput: null,
  }
}

const parseObject = (value: string): Record<string, unknown> => {
  try {
    const parsed = JSON.parse(value) as unknown
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {}
  } catch {
    return {}
  }
}

export const originalApprovalOutput = (item: ApprovalItem) => ({
  title: item.title,
  summary: item.summary,
  evidence: item.evidence,
  touchId: item.touchId,
  cardType: item.cardType,
  payload: parseObject(item.payloadJson),
})

export const evalRecordData = (
  item: ApprovalItem,
  validated: ValidatedApprovalDecision
): Prisma.EvalRecordUncheckedCreateInput | null => {
  if (validated.decision === 'approved' || !validated.reasonCode) return null

  return {
    approvalItemId: item.id,
    surface: 'launch.approval.physician',
    agentOutputJson: JSON.stringify(originalApprovalOutput(item)),
    correctedJson: JSON.stringify({
      actorRole: 'physician',
      decision: validated.decision,
      output: validated.correctedOutput,
    }),
    reasonCode: validated.reasonCode,
  }
}

const payerForApproval = (item: ApprovalItem): string | null => {
  const payloadPayer = parseObject(item.payloadJson).payer
  if (typeof payloadPayer === 'string' && payloadPayer.trim()) {
    return payloadPayer
  }
  const touchPayer = item.touchId ? getTouch(item.touchId)?.gates.payer : null
  return touchPayer && touchPayer !== 'commercial' ? touchPayer : null
}

/**
 * Apply the narrow state consequence of an approved/edited card. This function
 * never writes a payer state directly; the existing state-machine transition
 * and touch guards remain authoritative.
 */
export const applyApprovalStateEffect = async (
  item: ApprovalItem,
  simDay: number,
  decision: ValidatedApprovalDecision['decision']
) => {
  if (decision !== 'approved') {
    return { applied: false, blocked: false, effect: null }
  }

  const payerName = payerForApproval(item)
  if (!payerName) return { applied: false, blocked: false, effect: null }

  const app = await db.payerApplication.findUnique({
    where: {
      practiceId_payerName: { practiceId: item.practiceId, payerName },
    },
  })
  if (!app) return { applied: false, blocked: false, effect: null }

  if (item.cardType === 'resolve_info') {
    const result = await applyEventToApplication(app, 'RESOLVE_INFO', {
      simDay,
      actor: 'physician',
    })
    return { ...result, effect: 'RESOLVE_INFO' as const }
  }

  if (item.cardType === 'approve_rate') {
    const approvedTouchIds = await approvedTouchIdsForPractice(item.practiceId)
    const result = await applyEventToApplication(app, 'SIGN_CONTRACT', {
      simDay,
      actor: 'physician',
      ctx: { approvedTouchIds },
    })
    return { ...result, effect: 'SIGN_CONTRACT' as const }
  }

  return { applied: false, blocked: false, effect: null }
}
