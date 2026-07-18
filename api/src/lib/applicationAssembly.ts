/**
 * Payer-specific artifact assembly from the durable practice graph.
 *
 * Public Medicare forms are represented by their real form numbers. AHCCCS and
 * commercial portal applications are explicitly labeled as gated descriptors;
 * this module does not invent proprietary form layouts or submit anything.
 */

export const SUPPORTED_APPLICATION_PAYERS = [
  'Medicare',
  'AHCCCS',
  'BCBSAZ',
  'UHC',
  'Aetna',
] as const

export type ApplicationPayer = (typeof SUPPORTED_APPLICATION_PAYERS)[number]
export type PracticeGraph = Record<string, unknown>

type ArtifactFieldValue =
  | string
  | number
  | boolean
  | null
  | ArtifactFieldValue[]
  | { [key: string]: ArtifactFieldValue }

export type AssembledForm = {
  id: string
  title: string
  sourceStatus: 'public_form' | 'gated_descriptor'
  fields: Record<string, ArtifactFieldValue>
  requiredFields: string[]
  missingFields: string[]
  notes: string[]
}

export type ApplicationArtifact = {
  schemaVersion: '1.0'
  payerName: ApplicationPayer
  generatedAt: string
  artifactType: 'enrollment_package' | 'participation_request'
  source: {
    register: 'product/artifacts/B-coverage-register.md'
    specimenStatus: 'public_forms' | 'gated_or_proprietary'
    submissionChannel: string
    endpoint: string
    honestyLabel: string
  }
  dependencies: string[]
  forms: AssembledForm[]
  missingFields: string[]
  readyToPreview: true
  readyToSubmit: boolean
  submissionIsMocked: true
}

type CommonGraphFields = {
  providerFirstName: ArtifactFieldValue
  providerLastName: ArtifactFieldValue
  providerLegalName: ArtifactFieldValue
  credential: ArtifactFieldValue
  specialty: ArtifactFieldValue
  individualNpi: ArtifactFieldValue
  dateOfBirth: ArtifactFieldValue
  ssn: ArtifactFieldValue
  licenseNumber: ArtifactFieldValue
  licenseState: ArtifactFieldValue
  licenseExpiration: ArtifactFieldValue
  deaNumber: ArtifactFieldValue
  caqhId: ArtifactFieldValue
  entityLegalName: ArtifactFieldValue
  entityType: ArtifactFieldValue
  ein: ArtifactFieldValue
  organizationNpi: ArtifactFieldValue
  address1: ArtifactFieldValue
  address2: ArtifactFieldValue
  city: ArtifactFieldValue
  state: ArtifactFieldValue
  postalCode: ArtifactFieldValue
  phone: ArtifactFieldValue
  email: ArtifactFieldValue
  malpracticeCarrier: ArtifactFieldValue
  malpracticePolicy: ArtifactFieldValue
  malpracticeExpiration: ArtifactFieldValue
  bankName: ArtifactFieldValue
  bankRoutingNumber: ArtifactFieldValue
  bankAccountNumber: ArtifactFieldValue
  ahcccsProviderId: ArtifactFieldValue
  fingerprintClearanceCard: ArtifactFieldValue
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value)

const atPath = (graph: PracticeGraph, path: string): unknown => {
  let cursor: unknown = graph
  for (const segment of path.split('.')) {
    if (!isRecord(cursor)) return undefined
    cursor = cursor[segment]
  }
  return cursor
}

const firstValue = (graph: PracticeGraph, paths: string[]): unknown => {
  for (const path of paths) {
    const value = atPath(graph, path)
    if (value !== undefined && value !== null && value !== '') return value
  }
  return null
}

const jsonValue = (value: unknown): ArtifactFieldValue => {
  if (value === null) return null
  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return value
  }
  if (Array.isArray(value)) return value.map(jsonValue)
  if (isRecord(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, jsonValue(entry)])
    )
  }
  return null
}

const value = (graph: PracticeGraph, ...paths: string[]): ArtifactFieldValue =>
  jsonValue(firstValue(graph, paths))

const nameParts = (graph: PracticeGraph): { first: string | null; last: string | null } => {
  const fullName = value(
    graph,
    'provider.legalName',
    'provider.name',
    'ownerName'
  )
  if (typeof fullName !== 'string') return { first: null, last: null }
  const cleaned = fullName.replace(/^Dr\.\s+/i, '').replace(/,.*$/, '').trim()
  const parts = cleaned.split(/\s+/)
  return {
    first: parts[0] || null,
    last: parts.length > 1 ? parts[parts.length - 1] : null,
  }
}

const commonFields = (graph: PracticeGraph): CommonGraphFields => {
  const names = nameParts(graph)
  return {
    providerFirstName: value(graph, 'provider.firstName') ?? names.first,
    providerLastName: value(graph, 'provider.lastName') ?? names.last,
    providerLegalName: value(
      graph,
      'provider.legalName',
      'provider.name',
      'ownerName'
    ),
    credential: value(graph, 'provider.credential', 'credentials.degree'),
    specialty: value(graph, 'provider.specialty', 'specialty'),
    individualNpi: value(
      graph,
      'provider.npi',
      'provider.individualNpi',
      'identifiers.individualNpi',
      'npi'
    ),
    dateOfBirth: value(graph, 'provider.dateOfBirth', 'identity.dateOfBirth'),
    ssn: value(graph, 'provider.ssn', 'identity.ssn'),
    licenseNumber: value(
      graph,
      'provider.license.number',
      'credentials.license.number',
      'license.number'
    ),
    licenseState: value(
      graph,
      'provider.license.state',
      'credentials.license.state',
      'license.state',
      'location.state'
    ),
    licenseExpiration: value(
      graph,
      'provider.license.expirationDate',
      'credentials.license.expirationDate',
      'license.expirationDate'
    ),
    deaNumber: value(
      graph,
      'provider.deaNumber',
      'credentials.dea.number',
      'dea.number'
    ),
    caqhId: value(graph, 'provider.caqhId', 'credentials.caqhId', 'caqh.id'),
    entityLegalName: value(
      graph,
      'entity.legalName',
      'practice.legalName',
      'practice.name',
      'name'
    ),
    entityType: value(graph, 'entity.type'),
    ein: value(graph, 'entity.ein', 'identifiers.ein', 'tax.ein'),
    organizationNpi: value(
      graph,
      'entity.npi',
      'entity.organizationNpi',
      'identifiers.organizationNpi'
    ),
    address1: value(
      graph,
      'location.address1',
      'practice.address.address1',
      'address.address1'
    ),
    address2: value(
      graph,
      'location.address2',
      'practice.address.address2',
      'address.address2'
    ),
    city: value(graph, 'location.city', 'practice.address.city', 'address.city'),
    state: value(
      graph,
      'location.state',
      'practice.address.state',
      'address.state'
    ),
    postalCode: value(
      graph,
      'location.postalCode',
      'location.zip',
      'practice.address.postalCode',
      'address.postalCode'
    ),
    phone: value(graph, 'contact.phone', 'practice.phone', 'provider.phone'),
    email: value(graph, 'contact.email', 'practice.email', 'provider.email'),
    malpracticeCarrier: value(
      graph,
      'malpractice.carrier',
      'insurance.malpractice.carrier'
    ),
    malpracticePolicy: value(
      graph,
      'malpractice.policyNumber',
      'insurance.malpractice.policyNumber'
    ),
    malpracticeExpiration: value(
      graph,
      'malpractice.expirationDate',
      'insurance.malpractice.expirationDate'
    ),
    bankName: value(graph, 'bank.name', 'eft.bankName'),
    bankRoutingNumber: value(graph, 'bank.routingNumber', 'eft.routingNumber'),
    bankAccountNumber: value(graph, 'bank.accountNumber', 'eft.accountNumber'),
    ahcccsProviderId: value(
      graph,
      'identifiers.ahcccsProviderId',
      'ahcccs.providerId'
    ),
    fingerprintClearanceCard: value(
      graph,
      'credentials.fingerprintClearanceCard',
      'ahcccs.fingerprintClearanceCard'
    ),
  }
}

const isMissing = (entry: ArtifactFieldValue): boolean =>
  entry === null || entry === '' || (Array.isArray(entry) && entry.length === 0)

const form = (
  id: string,
  title: string,
  sourceStatus: AssembledForm['sourceStatus'],
  fields: Record<string, ArtifactFieldValue>,
  requiredFields: string[],
  notes: string[] = []
): AssembledForm => ({
  id,
  title,
  sourceStatus,
  fields,
  requiredFields,
  missingFields: requiredFields.filter((fieldName) => isMissing(fields[fieldName])),
  notes,
})

const medicareForms = (graph: PracticeGraph, c: CommonGraphFields): AssembledForm[] => [
  form(
    'CMS-855I',
    'Medicare Enrollment Application — Individual Physician',
    'public_form',
    {
      firstName: c.providerFirstName,
      lastName: c.providerLastName,
      credential: c.credential,
      dateOfBirth: c.dateOfBirth,
      ssn: c.ssn,
      individualNpi: c.individualNpi,
      specialty: c.specialty,
      licenseNumber: c.licenseNumber,
      licenseState: c.licenseState,
      deaNumber: c.deaNumber,
      practiceAddress1: c.address1,
      practiceAddress2: c.address2,
      practiceCity: c.city,
      practiceState: c.state,
      practicePostalCode: c.postalCode,
      reassignmentToEntity: c.entityLegalName,
      reassignmentOrganizationNpi: c.organizationNpi,
    },
    [
      'firstName',
      'lastName',
      'dateOfBirth',
      'ssn',
      'individualNpi',
      'specialty',
      'licenseNumber',
      'practiceAddress1',
      'practiceCity',
      'practiceState',
      'practicePostalCode',
      'reassignmentToEntity',
      'reassignmentOrganizationNpi',
    ],
    ['CMS-855R reassignment was consolidated into CMS-855I in September 2023.']
  ),
  form(
    'CMS-855B',
    'Medicare Enrollment Application — Clinic/Group Practice',
    'public_form',
    {
      legalBusinessName: c.entityLegalName,
      entityType: c.entityType,
      ein: c.ein,
      organizationNpi: c.organizationNpi,
      practiceAddress1: c.address1,
      practiceAddress2: c.address2,
      practiceCity: c.city,
      practiceState: c.state,
      practicePostalCode: c.postalCode,
      contactPhone: c.phone,
      contactEmail: c.email,
      authorizedOfficial: c.providerLegalName,
    },
    [
      'legalBusinessName',
      'ein',
      'organizationNpi',
      'practiceAddress1',
      'practiceCity',
      'practiceState',
      'practicePostalCode',
      'contactPhone',
      'authorizedOfficial',
    ]
  ),
  form(
    'CMS-588',
    'Electronic Funds Transfer Authorization',
    'public_form',
    {
      legalBusinessName: c.entityLegalName,
      ein: c.ein,
      organizationNpi: c.organizationNpi,
      bankName: c.bankName,
      routingNumber: c.bankRoutingNumber,
      accountNumber: c.bankAccountNumber,
      authorizedSigner: c.providerLegalName,
    },
    [
      'legalBusinessName',
      'ein',
      'organizationNpi',
      'bankName',
      'routingNumber',
      'accountNumber',
      'authorizedSigner',
    ]
  ),
  form(
    'CMS-460',
    'Medicare Participating Physician or Supplier Agreement',
    'public_form',
    {
      providerName: c.providerLegalName,
      individualNpi: c.individualNpi,
      businessAddress1: c.address1,
      businessCity: c.city,
      businessState: c.state,
      businessPostalCode: c.postalCode,
      participationElection: value(
        graph,
        'payerPreferences.Medicare.participating',
        'medicare.participating'
      ),
    },
    [
      'providerName',
      'individualNpi',
      'businessAddress1',
      'businessCity',
      'businessState',
      'businessPostalCode',
      'participationElection',
    ],
    ['Signature is collected separately through the physician-touch gate.']
  ),
]

const ahcccsForms = (graph: PracticeGraph, c: CommonGraphFields): AssembledForm[] => [
  form(
    'APEP-INDIVIDUAL',
    'AHCCCS APEP Individual/Rendering Provider Enrollment',
    'gated_descriptor',
    {
      providerName: c.providerLegalName,
      credential: c.credential,
      specialty: c.specialty,
      individualNpi: c.individualNpi,
      ssn: c.ssn,
      dateOfBirth: c.dateOfBirth,
      licenseNumber: c.licenseNumber,
      licenseState: c.licenseState,
      licenseExpiration: c.licenseExpiration,
      deaNumber: c.deaNumber,
      fingerprintClearanceCard: c.fingerprintClearanceCard,
      practiceAddress1: c.address1,
      practiceCity: c.city,
      practiceState: c.state,
      practicePostalCode: c.postalCode,
    },
    [
      'providerName',
      'individualNpi',
      'ssn',
      'dateOfBirth',
      'licenseNumber',
      'licenseExpiration',
      'fingerprintClearanceCard',
      'practiceAddress1',
      'practiceCity',
      'practiceState',
      'practicePostalCode',
    ],
    ['Descriptor derived from the official APEP individual-enrollment tutorial.']
  ),
  form(
    'APEP-GROUP',
    'AHCCCS APEP Group/Billing Entity Enrollment',
    'gated_descriptor',
    {
      legalBusinessName: c.entityLegalName,
      entityType: c.entityType,
      ein: c.ein,
      organizationNpi: c.organizationNpi,
      renderingProviderNpi: c.individualNpi,
      certifiedW9Available: value(
        graph,
        'documents.certifiedW9.available',
        'ahcccs.certifiedW9Available'
      ),
      address1: c.address1,
      city: c.city,
      state: c.state,
      postalCode: c.postalCode,
      contactPhone: c.phone,
      contactEmail: c.email,
    },
    [
      'legalBusinessName',
      'ein',
      'organizationNpi',
      'renderingProviderNpi',
      'certifiedW9Available',
      'address1',
      'city',
      'state',
      'postalCode',
      'contactPhone',
    ],
    ['The group and rendering-provider records must be associated in APEP.']
  ),
  form(
    'APEP-EFT',
    'AHCCCS Electronic Funds Transfer Details',
    'gated_descriptor',
    {
      applicationId: value(graph, 'ahcccs.applicationId'),
      legalBusinessName: c.entityLegalName,
      bankName: c.bankName,
      routingNumber: c.bankRoutingNumber,
      accountNumber: c.bankAccountNumber,
    },
    [
      'applicationId',
      'legalBusinessName',
      'bankName',
      'routingNumber',
      'accountNumber',
    ],
    ['The APEP application ID is required in the EFT record.']
  ),
]

type CommercialConfig = {
  payer: 'BCBSAZ' | 'UHC' | 'Aetna'
  displayName: string
  requestId: string
  requestTitle: string
  channel: string
  endpoint: string
  payerGraphKey: string
  notes: string[]
}

const COMMERCIAL: Record<CommercialConfig['payer'], CommercialConfig> = {
  BCBSAZ: {
    payer: 'BCBSAZ',
    displayName: 'BCBS Arizona',
    requestId: 'AZBLUE-PARTICIPATION-REQUEST',
    requestTitle: 'AZ Blue Contract With Blue Participation Request',
    channel: 'Contract With Blue → AZ Blue credentialing portal',
    endpoint: 'https://credentialing.azblue.com/',
    payerGraphKey: 'BCBSAZ',
    notes: ['CAQH ID is required by AZ Blue.'],
  },
  UHC: {
    payer: 'UHC',
    displayName: 'UnitedHealthcare',
    requestId: 'UHC-ONBOARD-PRO-REQUEST',
    requestTitle: 'UnitedHealthcare Onboard Pro Participation Request',
    channel: 'UnitedHealthcare Provider Portal → Onboard Pro',
    endpoint:
      'https://www.uhcprovider.com/en/resource-library/Join-Our-Network/Medical-Provider.html',
    payerGraphKey: 'UHC',
    notes: ['Onboard Pro pulls credentialing data from CAQH.'],
  },
  Aetna: {
    payer: 'Aetna',
    displayName: 'Aetna',
    requestId: 'AETNA-JOIN-NETWORK-REQUEST',
    requestTitle: 'Aetna Join the Network Participation Request',
    channel: 'Aetna Join the Network online request',
    endpoint:
      'https://www.aetna.com/health-care-professionals/join-the-aetna-network.html',
    payerGraphKey: 'Aetna',
    notes: ['Aetna pulls the authorized, attested CAQH profile.'],
  },
}

const commercialForms = (
  graph: PracticeGraph,
  c: CommonGraphFields,
  config: CommercialConfig
): AssembledForm[] => [
  form(
    'CAQH-DATA-PULL',
    'CAQH Provider Data Profile Snapshot',
    'gated_descriptor',
    {
      caqhId: c.caqhId,
      providerName: c.providerLegalName,
      individualNpi: c.individualNpi,
      specialty: c.specialty,
      licenseNumber: c.licenseNumber,
      licenseState: c.licenseState,
      licenseExpiration: c.licenseExpiration,
      deaNumber: c.deaNumber,
      malpracticeCarrier: c.malpracticeCarrier,
      malpracticePolicy: c.malpracticePolicy,
      malpracticeExpiration: c.malpracticeExpiration,
      attested: value(graph, 'caqh.attested', 'credentials.caqhAttested'),
      authorizedPayers: value(
        graph,
        'caqh.authorizedPayers',
        'credentials.caqhAuthorizedPayers'
      ),
    },
    [
      'caqhId',
      'providerName',
      'individualNpi',
      'specialty',
      'licenseNumber',
      'licenseExpiration',
      'malpracticeCarrier',
      'malpracticePolicy',
      'malpracticeExpiration',
      'attested',
      'authorizedPayers',
    ],
    [
      'CAQH is a provider-authorized repository; this artifact is not a submitted form.',
    ]
  ),
  form(
    config.requestId,
    config.requestTitle,
    'gated_descriptor',
    {
      providerName: c.providerLegalName,
      individualNpi: c.individualNpi,
      entityLegalName: c.entityLegalName,
      organizationNpi: c.organizationNpi,
      ein: c.ein,
      specialty: c.specialty,
      caqhId: c.caqhId,
      address1: c.address1,
      city: c.city,
      state: c.state,
      postalCode: c.postalCode,
      contactPhone: c.phone,
      contactEmail: c.email,
      requestedProducts: value(
        graph,
        `payerPreferences.${config.payerGraphKey}.requestedProducts`,
        `payers.${config.payerGraphKey}.requestedProducts`
      ),
      acceptingNewPatients: value(
        graph,
        'panel.acceptingNewPatients',
        'acceptingNewPatients'
      ),
      panelTarget: value(graph, 'panel.target', 'panelTarget'),
    },
    [
      'providerName',
      'individualNpi',
      'entityLegalName',
      'organizationNpi',
      'ein',
      'specialty',
      'caqhId',
      'address1',
      'city',
      'state',
      'postalCode',
      'contactPhone',
      'contactEmail',
      'requestedProducts',
      'acceptingNewPatients',
    ],
    config.notes
  ),
]

const sourceFor = (payerName: ApplicationPayer): ApplicationArtifact['source'] => {
  if (payerName === 'Medicare') {
    return {
      register: 'product/artifacts/B-coverage-register.md',
      specimenStatus: 'public_forms',
      submissionChannel: 'Internet-based PECOS → Noridian JF',
      endpoint: 'https://pecos.cms.hhs.gov/',
      honestyLabel:
        'Assembled from public CMS form field models; submission remains mocked.',
    }
  }
  if (payerName === 'AHCCCS') {
    return {
      register: 'product/artifacts/B-coverage-register.md',
      specimenStatus: 'gated_or_proprietary',
      submissionChannel: 'Arizona Provider Enrollment Portal (APEP)',
      endpoint: 'https://apep.azahcccs.gov/',
      honestyLabel:
        'Field descriptor derived from official APEP tutorials; the live application is login-gated.',
    }
  }

  const config = COMMERCIAL[payerName]
  return {
    register: 'product/artifacts/B-coverage-register.md',
    specimenStatus: 'gated_or_proprietary',
    submissionChannel: config.channel,
    endpoint: config.endpoint,
    honestyLabel:
      'CAQH-fed participation-request descriptor; the payer application is gated and is not fabricated here.',
  }
}

export function assembleApplication({
  payerName,
  graph,
}: {
  payerName: ApplicationPayer
  graph: PracticeGraph
}): ApplicationArtifact {
  if (!SUPPORTED_APPLICATION_PAYERS.includes(payerName)) {
    throw new Error(`Unsupported payer: ${String(payerName)}`)
  }

  const common = commonFields(graph)
  const forms =
    payerName === 'Medicare'
      ? medicareForms(graph, common)
      : payerName === 'AHCCCS'
        ? ahcccsForms(graph, common)
        : commercialForms(graph, common, COMMERCIAL[payerName])
  const missingFields = forms.flatMap((assembledForm) =>
    assembledForm.missingFields.map(
      (fieldName) => `${assembledForm.id}.${fieldName}`
    )
  )

  return {
    schemaVersion: '1.0',
    payerName,
    generatedAt: new Date().toISOString(),
    artifactType:
      payerName === 'Medicare' || payerName === 'AHCCCS'
        ? 'enrollment_package'
        : 'participation_request',
    source: sourceFor(payerName),
    dependencies:
      payerName === 'Medicare'
        ? ['CMS I&A access', 'Type 1 NPI', 'Type 2 NPI', 'EIN', 'bank account']
        : payerName === 'AHCCCS'
          ? [
              'Type 1 NPI',
              'Type 2 NPI',
              'certified W-9',
              'fingerprint clearance',
              'bank account',
            ]
          : [
              'CAQH profile complete and attested',
              `CAQH authorization for ${COMMERCIAL[payerName].displayName}`,
              'Type 1 NPI',
              'Type 2 NPI',
              'malpractice coverage',
            ],
    forms,
    missingFields,
    readyToPreview: true,
    readyToSubmit: missingFields.length === 0,
    submissionIsMocked: true,
  }
}

/** Compatibility adapter for the agent-tool boundary. */
export function assembleApplicationArtifact({
  payerName,
  practiceGraph,
}: {
  payerName: string
  practiceGraph: PracticeGraph
}): ApplicationArtifact & { complete: boolean } {
  if (
    !SUPPORTED_APPLICATION_PAYERS.includes(payerName as ApplicationPayer)
  ) {
    throw new Error(`Unsupported payer: ${payerName}`)
  }
  const artifact = assembleApplication({
    payerName: payerName as ApplicationPayer,
    graph: practiceGraph,
  })
  return { ...artifact, complete: artifact.readyToSubmit }
}
