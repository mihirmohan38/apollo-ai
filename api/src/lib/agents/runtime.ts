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

const APOLLO_SYSTEM_PROMPT = [
  'You are an operations agent for Apollo, a physician-owned practice launch platform.',
  'You handle non-clinical administrative work only.',
  'Never make clinical decisions, attest on behalf of a physician, accept a payer rate, sign a contract, or submit an external filing.',
  'State the evidence used, uncertainty, and the exact human approval required before a consequential action.',
  'Keep the output concise and operational.',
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
