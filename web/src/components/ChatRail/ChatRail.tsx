import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

import { useMutation } from '@redwoodjs/web'

const SEND_CHAT_MESSAGE = gql`
  mutation SendChatMessageMutation($input: SendChatMessageInput!) {
    sendChatMessage(input: $input) {
      practice {
        id
      }
    }
  }
`

const DECIDE_APPROVAL_ITEM = gql`
  mutation DecideApprovalItemMutation($input: DecideApprovalItemInput!) {
    decideApprovalItem(input: $input) { practice { id } }
  }
`

export type ChatRailMessage = {
  id: string
  role: string
  content: string
  createdAt: string
}

export type ChatRailApproval = {
  id: string
  title: string
  summary: string
  evidence: string
  touchId?: string | null
  cardType: string
  minutesEst: number
}

export type ChatRailEval = {
  id: string
  title: string
  touchId?: string | null
  decision: string
  reasonCode: string
  correctedJson: string
  createdAt: string
}

type ChatRailProps = {
  practiceId: string
  messages: ChatRailMessage[]
  pendingApprovalItems: ChatRailApproval[]
  recentEvalRecords: ChatRailEval[]
}

const REASONS = [
  ['INCORRECT_DATA', 'Incorrect data'],
  ['MISSING_CONTEXT', 'Missing context'],
  ['OUTDATED_EVIDENCE', 'Outdated evidence'],
  ['UNSAFE_OR_UNAUTHORIZED', 'Unsafe or unauthorized'],
  ['PREFER_DIFFERENT_ACTION', 'Prefer a different action'],
  ['OTHER', 'Other'],
] as const

const ChatRail = ({
  practiceId,
  messages,
  pendingApprovalItems,
  recentEvalRecords,
}: ChatRailProps) => {
  const [draft, setDraft] = useState('')
  const threadRef = useRef<HTMLDivElement>(null)
  const composerRef = useRef<HTMLInputElement>(null)
  const wasLoadingRef = useRef(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [decision, setDecision] = useState<'EDIT' | 'REJECT'>('EDIT')
  const [reasonCode, setReasonCode] = useState('INCORRECT_DATA')
  const [correction, setCorrection] = useState('')
  const [sendMessage, { loading, error }] = useMutation(SEND_CHAT_MESSAGE, {
    refetchQueries: ['LaunchDashboardQuery'],
    awaitRefetchQueries: true,
  })
  const [decide, { loading: deciding, error: decisionError }] = useMutation(
    DECIDE_APPROVAL_ITEM,
    { refetchQueries: ['LaunchDashboardQuery'], awaitRefetchQueries: true }
  )
  const busy = loading || deciding
  const lastMessageId = messages.at(-1)?.id
  const lastApprovalId = pendingApprovalItems.at(-1)?.id

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    threadRef.current?.scrollTo({
      top: threadRef.current.scrollHeight,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }, [lastMessageId, lastApprovalId, busy])

  useEffect(() => {
    if (wasLoadingRef.current && !loading) composerRef.current?.focus()
    wasLoadingRef.current = loading
  }, [loading])

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const content = draft.trim()
    if (!content || loading) return
    setDraft('')
    try {
      await sendMessage({ variables: { input: { practiceId, content } } })
    } catch {
      setDraft(content)
    }
  }

  const submitDecision = async (itemId: string, choice: 'APPROVE' | 'EDIT' | 'REJECT') => {
    if (busy) return
    const input: Record<string, string> = { approvalItemId: itemId, decision: choice }
    if (choice !== 'APPROVE') input.reasonCode = reasonCode
    if (choice === 'EDIT') input.correctedJson = JSON.stringify({ correction: correction.trim() })
    await decide({ variables: { input } })
    setEditingId(null)
    setCorrection('')
  }

  return (
    <aside className="chat-rail" aria-label="Chief of staff">
      <div className="chat-rail-head">
        <div>
          <span className="chat-rail-title">Chief of staff</span>
          <small className="chat-rail-status" aria-live="polite">
            {busy ? 'Working through the next step…' : 'Ready'}
          </small>
        </div>
        <span className="chat-rail-badge">Tutorial mode</span>
      </div>

      <div
        className="chat-rail-thread"
        ref={threadRef}
        aria-live="polite"
        aria-relevant="additions"
        aria-busy={busy}
      >
        {messages.length === 0 && (
          <div className="chat-empty">
            <p>Start with the practice you want to build.</p>
            <small>
              Apollo will ask for one detail at a time, explain why it matters,
              and keep the five payer applications moving.
            </small>
          </div>
        )}

        {messages.map((message) => (
          <div
            className={`chat-bubble ${
              message.role === 'user' ? 'physician' : 'apollo'
            }`}
            key={message.id}
          >
            <span className="chat-bubble-role">
              {message.role === 'user' ? 'You' : 'Apollo'}
            </span>
            <p>{message.content}</p>
          </div>
        ))}

        {pendingApprovalItems.length > 0 && (
          <section className="chat-approvals" aria-label="Waiting for you">
            <div className="chat-approvals-title">
              <span>Waiting for you</span>
              <strong>{pendingApprovalItems.length}</strong>
            </div>
            {pendingApprovalItems.map((item) => (
              <article className="chat-approval-card" key={item.id}>
                <div className="approval-card-meta">
                  <span>{item.touchId ?? item.cardType}</span>
                  <span>~{item.minutesEst} min</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <small>{item.evidence}</small>
                <div className="approval-card-actions">
                  <button type="button" disabled={busy} onClick={() => void submitDecision(item.id, 'APPROVE')}>
                    Approve
                  </button>
                  <button type="button" disabled={busy} onClick={() => { setEditingId(item.id); setDecision('EDIT') }}>
                    Edit
                  </button>
                  <button type="button" disabled={busy} onClick={() => { setEditingId(item.id); setDecision('REJECT') }}>
                    Reject
                  </button>
                </div>
                {editingId === item.id && (
                  <form className="approval-card-editor" onSubmit={(event) => { event.preventDefault(); void submitDecision(item.id, decision) }}>
                    <label>
                      Reason
                      <select value={reasonCode} onChange={(event) => setReasonCode(event.target.value)}>
                        {REASONS.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
                      </select>
                    </label>
                    {decision === 'EDIT' && (
                      <label>
                        Corrected output
                        <textarea required value={correction} onChange={(event) => setCorrection(event.target.value)} />
                      </label>
                    )}
                    <div className="approval-card-editor-actions">
                      <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
                      <button type="submit" disabled={busy || (decision === 'EDIT' && !correction.trim())}>
                        Confirm {decision.toLowerCase()}
                      </button>
                    </div>
                  </form>
                )}
              </article>
            ))}
          </section>
        )}

        {recentEvalRecords.length > 0 && (
          <section className="chat-eval-receipts" aria-label="Recent corrections">
            <strong>Recent corrections</strong>
            {recentEvalRecords.map((record) => (
              <p key={record.id}><span>{record.touchId ?? record.title}</span> {record.decision} · {record.reasonCode.replaceAll('_', ' ').toLowerCase()}</p>
            ))}
          </section>
        )}

        {busy && (
          <div className="chat-working" role="status">
            <span className="sr-only">Apollo is working</span>
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </div>
        )}
      </div>

      <form className="chat-rail-composer" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="apollo-message">
          Message the chief of staff
        </label>
        <input
          id="apollo-message"
          ref={composerRef}
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Answer Apollo or ask what comes next…"
          disabled={busy}
          maxLength={4000}
          autoComplete="off"
          aria-describedby={error ? 'apollo-message-error' : undefined}
        />
        <button type="submit" disabled={busy || !draft.trim()}>
          Send
        </button>
      </form>
      {error && (
        <p className="chat-error" id="apollo-message-error" role="alert">
          Message wasn&apos;t sent. {error.message}
        </p>
      )}
      {decisionError && <p className="chat-error" role="alert">Decision wasn&apos;t saved. {decisionError.message}</p>}
    </aside>
  )
}

export default ChatRail
