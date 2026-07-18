import {
  assembleApplication,
  type ApplicationPayer,
} from './applicationAssembly'

const completeGraph = {
  provider: {
    firstName: 'Sarah',
    lastName: 'Chen',
    legalName: 'Sarah Chen',
    credential: 'MD',
    specialty: 'Family Medicine',
    npi: '1234567890',
    dateOfBirth: '1980-01-02',
    ssn: '111-22-3333',
    deaNumber: 'AC1234567',
    caqhId: 'CAQH-123',
    license: {
      number: 'AZ-12345',
      state: 'AZ',
      expirationDate: '2028-12-31',
    },
  },
  entity: {
    legalName: 'Chen Family Medicine PLLC',
    type: 'PLLC',
    ein: '12-3456789',
    npi: '1098765432',
  },
  location: {
    address1: '100 Main Street',
    city: 'Queen Creek',
    state: 'AZ',
    postalCode: '85142',
  },
  contact: { phone: '480-555-0100', email: 'office@example.test' },
  malpractice: {
    carrier: 'MICA',
    policyNumber: 'POL-1',
    expirationDate: '2027-01-01',
  },
  bank: {
    name: 'Demo Bank',
    routingNumber: '122105155',
    accountNumber: '0001234567',
  },
  credentials: { fingerprintClearanceCard: 'FCC-123' },
  documents: { certifiedW9: { available: true } },
  ahcccs: { applicationId: 'APEP-123' },
  caqh: {
    attested: true,
    authorizedPayers: ['BCBSAZ', 'UHC', 'Aetna'],
  },
  payerPreferences: {
    Medicare: { participating: true },
    BCBSAZ: { requestedProducts: ['commercial medical'] },
    UHC: { requestedProducts: ['commercial medical'] },
    Aetna: { requestedProducts: ['commercial medical'] },
  },
  panel: { acceptingNewPatients: true, target: 2000 },
}

describe('assembleApplication', () => {
  it('assembles the public Medicare form package, including reassignment in 855I', () => {
    const artifact = assembleApplication({
      payerName: 'Medicare',
      graph: completeGraph,
    })

    expect(artifact.forms.map((form) => form.id)).toEqual([
      'CMS-855I',
      'CMS-855B',
      'CMS-588',
      'CMS-460',
    ])
    expect(artifact.forms[0].fields).toMatchObject({
      individualNpi: '1234567890',
      reassignmentToEntity: 'Chen Family Medicine PLLC',
      reassignmentOrganizationNpi: '1098765432',
    })
    expect(artifact.forms[0].notes[0]).toContain('855R')
    expect(artifact.readyToSubmit).toBe(true)
    expect(artifact.submissionIsMocked).toBe(true)
    expect(() => JSON.stringify(artifact)).not.toThrow()
  })

  it('assembles linked AHCCCS individual, group, and EFT descriptors', () => {
    const artifact = assembleApplication({
      payerName: 'AHCCCS',
      graph: completeGraph,
    })

    expect(artifact.forms.map((form) => form.id)).toEqual([
      'APEP-INDIVIDUAL',
      'APEP-GROUP',
      'APEP-EFT',
    ])
    expect(artifact.forms[1].fields).toMatchObject({
      legalBusinessName: 'Chen Family Medicine PLLC',
      renderingProviderNpi: '1234567890',
      certifiedW9Available: true,
    })
    expect(artifact.forms[2].fields.applicationId).toBe('APEP-123')
    expect(artifact.source.honestyLabel).toContain('login-gated')
    expect(artifact.readyToSubmit).toBe(true)
  })

  it.each([
    ['BCBSAZ', 'AZBLUE-PARTICIPATION-REQUEST', 'credentialing.azblue.com'],
    ['UHC', 'UHC-ONBOARD-PRO-REQUEST', 'uhcprovider.com'],
    ['Aetna', 'AETNA-JOIN-NETWORK-REQUEST', 'aetna.com'],
  ] as const)(
    'assembles an honest CAQH-fed %s request descriptor',
    (payerName, requestId, endpointHost) => {
      const artifact = assembleApplication({ payerName, graph: completeGraph })

      expect(artifact.forms.map((form) => form.id)).toEqual([
        'CAQH-DATA-PULL',
        requestId,
      ])
      expect(artifact.forms[0].fields.caqhId).toBe('CAQH-123')
      expect(artifact.forms[1].fields.entityLegalName).toBe(
        'Chen Family Medicine PLLC'
      )
      expect(artifact.source.endpoint).toContain(endpointHost)
      expect(artifact.source.honestyLabel).toContain('not fabricated')
      expect(artifact.forms.every((form) => form.sourceStatus === 'gated_descriptor')).toBe(
        true
      )
      expect(artifact.readyToSubmit).toBe(true)
    }
  )

  it('reports exact form field paths missing from an incomplete graph', () => {
    const artifact = assembleApplication({
      payerName: 'Medicare',
      graph: { provider: { name: 'Sarah Chen' } },
    })

    expect(artifact.readyToPreview).toBe(true)
    expect(artifact.readyToSubmit).toBe(false)
    expect(artifact.missingFields).toContain('CMS-855I.individualNpi')
    expect(artifact.missingFields).toContain('CMS-588.routingNumber')
  })

  it('rejects payer names outside the locked five-payer set', () => {
    expect(() =>
      assembleApplication({
        payerName: 'Other' as ApplicationPayer,
        graph: completeGraph,
      })
    ).toThrow('Unsupported payer')
  })
})
