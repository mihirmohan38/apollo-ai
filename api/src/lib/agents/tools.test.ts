import { db } from 'src/lib/db'
import { seedDemo } from 'src/lib/demoSeed'

import { APOLLO_TOOL_NAMES, createApolloTools } from './tools'

type ExecutableTool = {
  name: string
  run: (input: Record<string, unknown>) => Promise<string>
}

const toolNamed = (practiceId: string, name: string): ExecutableTool => {
  const tool = createApolloTools(practiceId).find((candidate) => candidate.name === name)
  if (!tool) throw new Error(`Missing tool: ${name}`)
  return tool as unknown as ExecutableTool
}

describe('Apollo chief-of-staff tools', () => {
  let practiceId: string

  beforeEach(async () => {
    practiceId = await seedDemo()
  })

  it('exposes exactly the eight bounded PRD tools', () => {
    const tools = createApolloTools(practiceId)
    expect(tools.map((tool) => tool.name)).toEqual(APOLLO_TOOL_NAMES)
    expect(new Set(tools.map((tool) => tool.name)).size).toBe(8)
  })

  it('merges confirmed intake data and starts payer data gathering', async () => {
    const result = JSON.parse(
      await toolNamed(practiceId, 'update_practice_graph').run({
        updates: { provider: { npi: '1234567890' } },
      })
    ) as Record<string, unknown>

    expect(result.saved).toEqual(['provider'])
    const practice = await db.practice.findUniqueOrThrow({
      where: { id: practiceId },
    })
    expect(JSON.parse(practice.graphJson)).toMatchObject({
      provider: { name: 'Sarah Chen', npi: '1234567890' },
    })
    const apps = await db.payerApplication.findMany({
      where: { practiceId },
    })
    expect(apps).toHaveLength(5)
    expect(apps.every((app) => app.state === 'DATA_GATHERING')).toBe(true)
  })

  it('persists an honest incomplete artifact without marking the app ready', async () => {
    const artifact = JSON.parse(
      await toolNamed(practiceId, 'assemble_application').run({
        payer: 'Medicare',
      })
    ) as { complete: boolean; submissionIsMocked: boolean; missingFields: string[] }

    expect(artifact.complete).toBe(false)
    expect(artifact.submissionIsMocked).toBe(true)
    expect(artifact.missingFields).toContain('CMS-855I.individualNpi')
    const app = await db.payerApplication.findUniqueOrThrow({
      where: {
        practiceId_payerName: { practiceId, payerName: 'Medicare' },
      },
    })
    expect(app.state).toBe('DATA_GATHERING')
    expect(app.artifactJson).toContain('CMS-855I')
  })

  it('refuses simulated submission until physician-touch gates are approved', async () => {
    const result = JSON.parse(
      await toolNamed(practiceId, 'submit_application').run({
        payer: 'Medicare',
      })
    ) as { submitted: boolean; missingTouches: string[] }

    expect(result.submitted).toBe(false)
    expect(result.missingTouches).toEqual(['F1', 'F2', 'F3', 'F4'])
    expect(await db.scheduledEvent.count()).toBe(0)
  })

  it('labels time travel as simulation-only', async () => {
    const result = JSON.parse(
      await toolNamed(practiceId, 'advance_time').run({ days: 7 })
    ) as { simDay: number; channel: string; safetyLabel: string }

    expect(result).toMatchObject({
      simDay: 7,
      channel: 'mocked-payer-simulator',
    })
    expect(result.safetyLabel).toContain('no real-world deadline changed')
  })
})
