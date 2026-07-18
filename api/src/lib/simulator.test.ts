import { db } from 'src/lib/db'
import { seedDemo } from 'src/lib/demoSeed'
import { advanceTime, devSubmitApplication } from 'src/lib/simulator'
import { applyEventToApplication } from 'src/lib/stateMachine'

describe('payer simulator', () => {
  beforeEach(async () => {
    await seedDemo()
  })

  it('does not duplicate a payer timeline when dev submit is retried', async () => {
    const practice = await db.practice.findFirstOrThrow()

    await devSubmitApplication(practice, 'UHC')
    const firstCount = await db.scheduledEvent.count({
      where: { payerApplication: { payerName: 'UHC' } },
    })

    await devSubmitApplication(practice, 'UHC')
    const secondCount = await db.scheduledEvent.count({
      where: { payerApplication: { payerName: 'UHC' } },
    })

    expect(firstCount).toBeGreaterThan(0)
    expect(secondCount).toBe(firstCount)
  })

  it('retries events held behind INFO_REQUESTED without backdating transitions', async () => {
    let practice = await db.practice.findFirstOrThrow()
    await devSubmitApplication(practice, 'BCBSAZ')

    await advanceTime(practice, 70)

    let app = await db.payerApplication.findUniqueOrThrow({
      where: {
        practiceId_payerName: {
          practiceId: practice.id,
          payerName: 'BCBSAZ',
        },
      },
    })
    expect(app.state).toBe('INFO_REQUESTED')

    const heldEvents = await db.scheduledEvent.findMany({
      where: {
        payerApplicationId: app.id,
        event: { in: ['BEGIN_PSV', 'CONVENE_COMMITTEE', 'OFFER_CONTRACT'] },
      },
    })
    expect(heldEvents.every((event) => !event.fired)).toBe(true)

    await applyEventToApplication(app, 'RESOLVE_INFO', {
      simDay: 70,
      actor: 'physician',
    })
    practice = await db.practice.findFirstOrThrow()
    await advanceTime(practice, 0)

    app = await db.payerApplication.findUniqueOrThrow({ where: { id: app.id } })
    expect(app.state).toBe('RATE_REVIEW')

    const resumedTransitions = await db.stateTransition.findMany({
      where: {
        payerApplicationId: app.id,
        event: { in: ['BEGIN_PSV', 'CONVENE_COMMITTEE', 'OFFER_CONTRACT'] },
      },
      orderBy: [{ createdAt: 'asc' }],
    })
    expect(resumedTransitions).toHaveLength(3)
    expect(
      resumedTransitions.every((transition) => transition.simDay === 70)
    ).toBe(true)
  })
})
