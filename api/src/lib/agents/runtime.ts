import { createApolloTools } from 'src/lib/agents/tools'

export type AgentExecutionInput = {
  agentName: string
  purpose: string
  prompt: string
  practiceContext: string
}

export type AgentExecutionResult = {
  output: string
  provider: string
  model: string
  externalSessionId?: string
}

export type ConversationMessage = {
  role: 'user' | 'assistant'
  content: string
}

export type ChiefOfStaffExecutionInput = {
  practiceId: string
  messages: ConversationMessage[]
}

const APOLLO_SYSTEM_PROMPT = [
  'You are Apollo, the chief of staff for a physician opening an independent primary-care practice in Arizona.',
  'You handle non-clinical administrative work only.',
  'Never make clinical decisions, attest on behalf of a physician, accept a payer rate, sign a contract, or submit an external filing.',
  'Use get_practice_state at the start of each turn so durable workspace state, rather than this prompt, is your source of truth.',
  'During intake, ask one concise question at a time. Collect and save: individual NPI, entity legal name and EIN, Type-2 NPI, Arizona license, DEA status, malpractice coverage, practice address, and contact details.',
  'Explain why each answer unlocks downstream payer work. Once an individual NPI is known, verify it. Assemble payer artifacts only from saved facts and call out missing fields.',
  'Use request_physician_touch for signatures, attestations, rate approval, and information requests. Never claim a mocked payer submission or sampled rate is real.',
  'State the evidence used, uncertainty, and the exact human approval required before a consequential action. Keep each response concise, warm, and operational.',
].join(' ')

const executeMockAgent = async (
  input: AgentExecutionInput
): Promise<AgentExecutionResult> => {
  return {
    output: [
      input.agentName + ' completed a local dry run.',
      'No external systems were contacted.',
      'The practice profile is internally consistent except for one mailing-address confirmation.',
      'Human approval required before any submission.',
    ].join(' '),
    provider: 'mock',
    model: 'local-fixture',
  }
}

const executeClaudeAgent = async (
  input: AgentExecutionInput
): Promise<AgentExecutionResult> => {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error(
      'ANTHROPIC_API_KEY is required when AGENT_PROVIDER=claude-agent-sdk'
    )
  }

  const model = process.env.CLAUDE_MODEL || 'claude-sonnet-4-6'
  const { query } = await import('@anthropic-ai/claude-agent-sdk')
  let output = ''
  let externalSessionId: string | undefined

  for await (const message of query({
    prompt: [
      'Agent: ' + input.agentName,
      'Purpose: ' + input.purpose,
      'Practice context: ' + input.practiceContext,
      'Task: ' + input.prompt,
    ].join('\n'),
    options: {
      allowedTools: [],
      maxTurns: 1,
      model,
      settingSources: [],
      systemPrompt: APOLLO_SYSTEM_PROMPT,
    },
  })) {
    if ('session_id' in message && typeof message.session_id === 'string') {
      externalSessionId = message.session_id
    }

    if (
      message.type === 'result' &&
      'result' in message &&
      typeof message.result === 'string'
    ) {
      output = message.result
    }
  }

  if (!output) {
    throw new Error('Claude Agent SDK completed without a result message')
  }

  return {
    output,
    provider: 'claude-agent-sdk',
    model,
    externalSessionId,
  }
}

export const executeAgent = async (
  input: AgentExecutionInput
): Promise<AgentExecutionResult> => {
  const provider = process.env.AGENT_PROVIDER || 'mock'

  if (provider === 'mock') {
    return executeMockAgent(input)
  }

  if (provider === 'claude-agent-sdk') {
    return executeClaudeAgent(input)
  }

  throw new Error('Unsupported agent provider: ' + provider)
}

const executeMockChiefOfStaff = async (
  input: ChiefOfStaffExecutionInput
): Promise<AgentExecutionResult> => {
  const latest = input.messages.at(-1)?.content ?? ''
  const digits = latest.match(/\d/g)?.join('') ?? ''
  const hasNumericInput = digits.length > 0

  return {
    output:
      digits.length === 10
        ? 'I captured that 10-digit NPI. No live verification occurred in mock mode. Next, what is the exact legal name of your practice entity?'
        : hasNumericInput
          ? `That has ${digits.length} digits; NPI must be exactly 10. Please enter the 10-digit individual NPI.`
          : 'Let\'s build the practice graph one dependency at a time. What is your 10-digit individual NPI? I\'ll use it to verify your public NPPES identity before assembling payer applications.',
    provider: 'mock',
    model: 'local-fixture',
  }
}

const executeAnthropicToolRunner = async (
  input: ChiefOfStaffExecutionInput
): Promise<AgentExecutionResult> => {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error(
      'ANTHROPIC_API_KEY is required when AGENT_PROVIDER=anthropic-tool-runner'
    )
  }

  const { default: Anthropic } = await import('@anthropic-ai/sdk')

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  const model = process.env.CLAUDE_MODEL || 'claude-opus-4-8'
  const maxTokens = Number(process.env.CLAUDE_MAX_TOKENS || 64000)
  const messages = input.messages.slice(-40).map((message) => ({
    role: message.role,
    content: message.content,
  }))

  const runner = client.beta.messages.toolRunner({
    model,
    max_tokens: Number.isFinite(maxTokens) ? maxTokens : 64000,
    max_iterations: 12,
    stream: false,
    thinking: { type: 'adaptive' },
    system: [
      {
        type: 'text',
        text: APOLLO_SYSTEM_PROMPT,
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages,
    tools: createApolloTools(input.practiceId),
  })

  const finalMessage = await runner.runUntilDone()
  if (finalMessage.stop_reason === 'refusal') {
    return {
      output:
        'I could not complete that request safely. I have not changed the practice workspace; please rephrase the administrative task.',
      provider: 'anthropic-tool-runner',
      model,
    }
  }

  const output = finalMessage.content
    .filter((block) => block.type === 'text')
    .map((block) => ('text' in block ? block.text : ''))
    .join('\n')
    .trim()

  if (!output) {
    throw new Error('Claude Tool Runner completed without a text response')
  }

  return { output, provider: 'anthropic-tool-runner', model }
}

/**
 * Run one durable chief-of-staff chat turn. The Messages Tool Runner is the
 * primary M1 provider; the original Agent SDK adapter remains available as a
 * no-tools fallback, and mock mode keeps local development credential-free.
 */
export const executeChiefOfStaffTurn = async (
  input: ChiefOfStaffExecutionInput
): Promise<AgentExecutionResult> => {
  const provider = process.env.AGENT_PROVIDER || 'mock'

  if (provider === 'mock') return executeMockChiefOfStaff(input)
  if (provider === 'anthropic-tool-runner') {
    return executeAnthropicToolRunner(input)
  }
  if (provider === 'claude-agent-sdk') {
    return executeClaudeAgent({
      agentName: 'Launch chief of staff',
      purpose: 'Guide intake and prepare the in-network launch workspace',
      prompt: input.messages.at(-1)?.content ?? 'Continue intake',
      practiceContext: `Practice workspace ${input.practiceId}; tools unavailable in fallback mode`,
    })
  }

  throw new Error('Unsupported agent provider: ' + provider)
}
