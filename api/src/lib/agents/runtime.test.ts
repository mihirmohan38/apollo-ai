import { executeAgent, executeChiefOfStaffTurn } from './runtime'

describe('agent runtime', () => {
  const originalProvider = process.env.AGENT_PROVIDER

  afterEach(() => {
    process.env.AGENT_PROVIDER = originalProvider
  })

  it('runs locally without external credentials', async () => {
    process.env.AGENT_PROVIDER = 'mock'

    const result = await executeAgent({
      agentName: 'Credentialing agent',
      purpose: 'Find enrollment blockers',
      prompt: 'Review the practice profile',
      practiceContext: 'Harbor Primary Care | Charlotte, NC',
    })

    expect(result.provider).toBe('mock')
    expect(result.model).toBe('local-fixture')
    expect(result.output).toContain('No external systems were contacted')
    expect(result.output).toContain('Human approval required')
  })

  it('rejects unsupported providers', async () => {
    process.env.AGENT_PROVIDER = 'unknown-provider'

    await expect(
      executeAgent({
        agentName: 'Test agent',
        purpose: 'Test the provider boundary',
        prompt: 'Run',
        practiceContext: 'Local test',
      })
    ).rejects.toThrow('Unsupported agent provider')
  })

  it('counts malformed NPIs and advances only after exactly 10 digits', async () => {
    process.env.AGENT_PROVIDER = 'mock'

    const invalid = await executeChiefOfStaffTurn({
      practiceId: 'practice-1',
      messages: [{ role: 'user', content: 'My NPI is 12345' }],
    })
    expect(invalid.output).toContain(
      'That has 5 digits; NPI must be exactly 10'
    )

    const valid = await executeChiefOfStaffTurn({
      practiceId: 'practice-1',
      messages: [{ role: 'user', content: '1234567890' }],
    })
    expect(valid.output).toContain('exact legal name of your practice entity')
    expect(valid.output).toContain('No live verification occurred in mock mode')
  })
})
