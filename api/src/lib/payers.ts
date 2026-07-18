// Pure payer configuration for the Apollo In-Network demo (Arizona 5-payer set).
// No database access here — safe to import from seeds, services, and the simulator.

export type SlaType = 'statutory' | 'informational'

export type PayerConfig = {
  /** Canonical name used as PayerApplication.payerName and the board column key. */
  name: string
  /** Display name for the UI. */
  displayName: string
  slaType: SlaType
  /** SB 1291 statutory credentialing window (days from SUBMITTED). Null when informational. */
  slaCredentialDays: number | null
  /** SB 1291 statutory contract-load window (days). Null when informational. */
  slaLoadDays: number | null
  /** Coarse "typical" duration used for the seed row + non-statutory clocks. */
  expectedDays: number
  /** Short label shown under the SLA clock. */
  clockLabel: string
  /** Government enrollment (Medicare/AHCCCS) activates without a commercial contract. */
  isGovernment: boolean
  /** Commercial contract offer as a percentage of the Medicare PFS. */
  contractRatePctPfs?: number
  /** Physician contract touch that gates SIGNED (F10–F12). */
  contractTouchId?: string
}

export const PAYERS: PayerConfig[] = [
  {
    name: 'Medicare',
    displayName: 'Medicare',
    slaType: 'informational',
    slaCredentialDays: null,
    slaLoadDays: null,
    expectedDays: 90,
    clockLabel: 'typical 15–90 days',
    isGovernment: true,
  },
  {
    name: 'AHCCCS',
    displayName: 'AHCCCS',
    slaType: 'informational',
    slaCredentialDays: null,
    slaLoadDays: null,
    expectedDays: 60,
    clockLabel: 'typical ~60 days',
    isGovernment: true,
  },
  {
    name: 'BCBSAZ',
    displayName: 'BCBS Arizona',
    slaType: 'statutory',
    slaCredentialDays: 60,
    slaLoadDays: 30,
    expectedDays: 60,
    clockLabel: 'statutory SB 1291',
    isGovernment: false,
    contractRatePctPfs: 108,
    contractTouchId: 'F10',
  },
  {
    name: 'UHC',
    displayName: 'UnitedHealthcare',
    slaType: 'statutory',
    slaCredentialDays: 60,
    slaLoadDays: 30,
    expectedDays: 60,
    clockLabel: 'statutory SB 1291',
    isGovernment: false,
    contractRatePctPfs: 112,
    contractTouchId: 'F11',
  },
  {
    name: 'Aetna',
    displayName: 'Aetna',
    slaType: 'statutory',
    slaCredentialDays: 60,
    slaLoadDays: 30,
    expectedDays: 60,
    clockLabel: 'statutory SB 1291',
    isGovernment: false,
    contractRatePctPfs: 106,
    contractTouchId: 'F12',
  },
]

export const PAYER_ORDER = PAYERS.map((p) => p.name)

export const getPayerConfig = (name: string): PayerConfig | undefined =>
  PAYERS.find((p) => p.name === name)
