export type Provenance =
  | 'LIVE_VERIFIED'
  | 'IMPORTED_VERIFIED'
  | 'IMPORTED_UNVERIFIED'
  | 'SIMULATED'
  | 'PROTOTYPE_DUMMY'
  | 'DERIVED'

export type Custodian =
  | 'APOLLO_AGENT'
  | 'APOLLO_STAFF'
  | 'EXTERNAL_PARTY'
  | 'PHYSICIAN'
  | 'PRACTICE_STAFF'

export type WorkDomain =
  | 'NETWORK'
  | 'REVENUE'
  | 'FRONT_OFFICE'
  | 'COMPLIANCE'
  | 'TEAM'
  | 'VENDORS'
  | 'GROWTH'
  | 'VBC'

export type WorkItem = {
  id: string
  domain: WorkDomain
  title: string
  summary: string
  state: string
  currentCustodian: Custodian
  nextAuthorizedActor?: Custodian
  externalParty?: string
  dueLabel?: string
  requiresApproval: boolean
  approvalReason?: string
  provenance: Provenance
  evidenceLabel?: string
}

export type DomainHealth = {
  domain: string
  status: 'ON_TRACK' | 'NEEDS_ATTENTION' | 'BLOCKED' | 'PROTOTYPE'
  headline: string
  supportingText: string
  provenance: Provenance
}

export type RevenueStep = {
  label: string
  value: string
  detail: string
}

export const prototypeWorkItems: WorkItem[] = [
  {
    id: 'clinical-appeal-01',
    domain: 'REVENUE',
    title: 'Clinical appeal needs your judgment',
    summary:
      'Apollo drafted the administrative record. Confirm whether the documented service supports the clinical rationale.',
    state: 'PHYSICIAN_REVIEW',
    currentCustodian: 'PHYSICIAN',
    nextAuthorizedActor: 'PHYSICIAN',
    dueLabel: 'Due Thursday',
    requiresApproval: true,
    approvalReason:
      'Only the treating physician can attest to clinical intent.',
    provenance: 'PROTOTYPE_DUMMY',
    evidenceLabel: 'Sample appeal packet · no source connection',
  },
  {
    id: 'co16-denial-01',
    domain: 'REVENUE',
    title: 'CO-16 denial correction',
    summary:
      'A sample claim is missing supporting information. Apollo is preparing the corrected submission.',
    state: 'APOLLO_PREPARING',
    currentCustodian: 'APOLLO_STAFF',
    nextAuthorizedActor: 'APOLLO_STAFF',
    dueLabel: 'Internal target · 4h',
    requiresApproval: false,
    provenance: 'PROTOTYPE_DUMMY',
    evidenceLabel: 'Sample 835 denial code',
  },
  {
    id: 'front-office-01',
    domain: 'FRONT_OFFICE',
    title: 'Appointment exception review',
    summary:
      'A sample appointment request needs a staff call before it can be scheduled.',
    state: 'PRACTICE_STAFF_REVIEW',
    currentCustodian: 'PRACTICE_STAFF',
    nextAuthorizedActor: 'PRACTICE_STAFF',
    dueLabel: 'Today',
    requiresApproval: false,
    provenance: 'PROTOTYPE_DUMMY',
    evidenceLabel: 'Sample scheduling event',
  },
  {
    id: 'compliance-01',
    domain: 'COMPLIANCE',
    title: 'Malpractice certificate renewal',
    summary:
      'Apollo is assembling the renewal evidence and payer distribution list.',
    state: 'APOLLO_PREPARING',
    currentCustodian: 'APOLLO_AGENT',
    nextAuthorizedActor: 'APOLLO_STAFF',
    dueLabel: '21 days',
    requiresApproval: false,
    provenance: 'PROTOTYPE_DUMMY',
    evidenceLabel: 'Sample expiry date',
  },
]

export const domainHealth: DomainHealth[] = [
  {
    domain: 'Network',
    status: 'NEEDS_ATTENTION',
    headline: 'Launch relationships are still moving',
    supportingText:
      'Current payer states come from the credentialing simulator.',
    provenance: 'SIMULATED',
  },
  {
    domain: 'Revenue',
    status: 'PROTOTYPE',
    headline: 'Revenue workflow preview',
    supportingText: 'No clearinghouse or payment connection is active.',
    provenance: 'PROTOTYPE_DUMMY',
  },
  {
    domain: 'Front office',
    status: 'PROTOTYPE',
    headline: 'Scheduling is not connected',
    supportingText: 'Sample exceptions show the intended custody model only.',
    provenance: 'PROTOTYPE_DUMMY',
  },
  {
    domain: 'Compliance',
    status: 'PROTOTYPE',
    headline: 'One sample renewal in 21 days',
    supportingText: 'Broader compliance workflows remain partially mapped.',
    provenance: 'PROTOTYPE_DUMMY',
  },
]

export const revenueSteps: RevenueStep[] = [
  { label: 'Eligibility', value: '98.1%', detail: 'confirmed' },
  { label: 'Documentation', value: 'Current', detail: 'sample state' },
  { label: 'Code review', value: '14', detail: 'for review' },
  { label: 'Claim', value: '412', detail: 'submitted' },
  { label: 'Payment', value: '$184k', detail: 'posted' },
  { label: 'Exception', value: '26', detail: 'open' },
]

export const practiceSections = [
  { slug: 'front-office', label: 'Front office' },
  { slug: 'team', label: 'Team & coverage' },
  { slug: 'compliance', label: 'Compliance' },
  { slug: 'vendors', label: 'Vendors' },
  { slug: 'facilities', label: 'Facilities' },
] as const

export const provenanceLabel = (provenance: Provenance): string => {
  switch (provenance) {
    case 'LIVE_VERIFIED':
      return 'Live verified'
    case 'IMPORTED_VERIFIED':
      return 'Imported · verified'
    case 'IMPORTED_UNVERIFIED':
      return 'Imported · not verified'
    case 'SIMULATED':
      return 'Simulator data'
    case 'DERIVED':
      return 'Derived'
    case 'PROTOTYPE_DUMMY':
      return 'Prototype data'
  }
}

export const custodianLabel = (custodian: Custodian): string => {
  if (custodian === 'EXTERNAL_PARTY') return 'Outside'
  if (custodian === 'PHYSICIAN') return 'You'
  if (custodian === 'PRACTICE_STAFF') return 'Your staff'
  return 'Apollo'
}
