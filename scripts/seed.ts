import { db } from 'api/src/lib/db'

// Manually apply seeds via the `yarn rw prisma db seed` command.
//
// Seeds automatically run the first time you run the `yarn rw prisma migrate dev`
// command and every time you run the `yarn rw prisma migrate reset` command.
//
// See https://redwoodjs.com/docs/database-seeds for more info

export default async () => {
  try {
    await db.agentRun.deleteMany()
    await db.activityEvent.deleteMany()
    await db.approvalItem.deleteMany()
    await db.payerApplication.deleteMany()
    await db.agentDefinition.deleteMany()
    await db.practice.deleteMany()

    const practice = await db.practice.create({
      data: {
        name: 'Harbor Primary Care',
        ownerName: 'Dr. Maya Chen',
        specialty: 'Family medicine',
        location: 'Charlotte, NC',
        launchPhase: 'CREDENTIALING',
        daysToTarget: 96,
      },
    })

    const agents = await Promise.all([
      db.agentDefinition.create({
        data: {
          slug: 'chief-of-staff',
          name: 'Launch chief of staff',
          purpose:
            'Maintains the launch plan, dependencies, and escalation queue.',
          status: 'ACTIVE',
          autonomy: 'Orchestrates',
          requiresApproval: true,
          model: 'claude-sonnet-4-6',
        },
      }),
      db.agentDefinition.create({
        data: {
          slug: 'credentialing',
          name: 'Credentialing agent',
          purpose:
            'Verifies provider data and advances payer enrollment packets.',
          status: 'ACTIVE',
          autonomy: 'Prepares and checks',
          requiresApproval: true,
          model: 'claude-sonnet-4-6',
        },
      }),
      db.agentDefinition.create({
        data: {
          slug: 'contracting',
          name: 'Contracting agent',
          purpose:
            'Benchmarks offers and prepares physician-controlled responses.',
          status: 'READY',
          autonomy: 'Analyzes only',
          requiresApproval: true,
          model: 'claude-sonnet-4-6',
        },
      }),
      db.agentDefinition.create({
        data: {
          slug: 'practice-setup',
          name: 'Practice setup agent',
          purpose:
            'Tracks entity, insurance, facilities, and compliance dependencies.',
          status: 'READY',
          autonomy: 'Prepares and tracks',
          requiresApproval: true,
          model: 'claude-sonnet-4-6',
        },
      }),
    ])

    await db.payerApplication.createMany({
      data: [
        {
          practiceId: practice.id,
          payerName: 'Blue Cross NC',
          state: 'PRIMARY_SOURCE_VERIFICATION',
          statusLabel: 'Primary-source verification',
          daysInState: 19,
          expectedDays: 30,
          nextAction: 'Apollo monitoring payer response',
        },
        {
          practiceId: practice.id,
          payerName: 'Aetna',
          state: 'INFO_REQUESTED',
          statusLabel: 'Needs updated coverage letter',
          daysInState: 2,
          expectedDays: 5,
          nextAction: 'Physician approval needed',
          needsAttention: true,
        },
        {
          practiceId: practice.id,
          payerName: 'UnitedHealthcare',
          state: 'COMMITTEE',
          statusLabel: 'Committee review',
          daysInState: 11,
          expectedDays: 21,
          nextAction: 'Apollo checking status Friday',
        },
        {
          practiceId: practice.id,
          payerName: 'NC Medicaid',
          state: 'SUBMITTED',
          statusLabel: 'Application received',
          daysInState: 7,
          expectedDays: 45,
          nextAction: 'No action due',
        },
      ],
    })

    await db.approvalItem.createMany({
      data: [
        {
          practiceId: practice.id,
          agentSlug: 'credentialing',
          title: 'Approve updated malpractice letter',
          summary:
            'Aetna asked for a coverage letter naming the new practice entity.',
          evidence: 'Aetna portal request received today at 9:42 AM',
          confidence: 98,
          priority: 'HIGH',
          dueAt: new Date(Date.now() + 36 * 60 * 60 * 1000),
        },
        {
          practiceId: practice.id,
          agentSlug: 'practice-setup',
          title: 'Confirm practice mailing address',
          summary:
            'The Type 2 NPI packet is ready once the mailing address is confirmed.',
          evidence: 'Address differs between entity filing and intake response',
          confidence: 82,
          priority: 'NORMAL',
          dueAt: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        },
      ],
    })

    await db.activityEvent.createMany({
      data: [
        {
          practiceId: practice.id,
          actor: 'Credentialing agent',
          action: 'Verified provider record',
          detail: 'NPPES record matched the intake profile.',
          createdAt: new Date(Date.now() - 18 * 60 * 1000),
        },
        {
          practiceId: practice.id,
          actor: 'Launch chief of staff',
          action: 'Changed launch plan',
          detail: 'Moved NC Medicaid submission ahead of the facilities task.',
          createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
        },
        {
          practiceId: practice.id,
          actor: 'Dr. Maya Chen',
          action: 'Approved CAQH attestation',
          detail: 'Attestation recorded with an audit event.',
          createdAt: new Date(Date.now() - 22 * 60 * 60 * 1000),
        },
      ],
    })

    await db.agentRun.create({
      data: {
        practiceId: practice.id,
        agentDefinitionId: agents[1].id,
        status: 'COMPLETED',
        prompt: 'Check the provider profile for credentialing blockers.',
        result:
          'Provider identity matched. One address discrepancy requires confirmation.',
        provider: 'mock',
        model: 'local-fixture',
        startedAt: new Date(Date.now() - 21 * 60 * 1000),
        completedAt: new Date(Date.now() - 18 * 60 * 1000),
      },
    })

    console.info('\n  Seeded Apollo launch workspace.\n')
  } catch (error) {
    console.error(error)
    throw error
  }
}
