/**
 * Live provider verification adapters for the Apollo demo.
 *
 * This module deliberately has no database dependency. The returned `records`
 * are flat and JSON-safe so the tool layer can persist them in whichever model
 * owns verification history without coupling the public-data adapters to Prisma.
 */

export type VerificationSource = 'live' | 'cache' | 'demo'

export type VerificationStatus =
  | 'verified'
  | 'clear'
  | 'potential_match'
  | 'not_found'
  | 'not_configured'
  | 'unavailable'

export type ProviderVerificationInput = {
  npi: string
  firstName?: string
  lastName?: string
  organizationName?: string
}

export type ProviderVerificationDeps = {
  fetch?: typeof fetch
  now?: () => Date
  timeoutMs?: number
  samApiKey?: string
  leieCsvUrl?: string
}

export type VerificationCheck = {
  provider: 'NPPES' | 'OIG_LEIE' | 'SAM'
  status: VerificationStatus
  source: VerificationSource
  checkedAt: string
  endpoint: string
  label: string
  data: unknown
  cachedAt: string | null
  fallbackReason: string | null
}

export type PersistReadyVerificationRecord = {
  subjectNpi: string
  verificationType: VerificationCheck['provider']
  status: VerificationStatus
  source: VerificationSource
  checkedAt: string
  label: string
  resultJson: string
}

export type ProviderVerificationResult = {
  subject: ProviderVerificationInput
  checkedAt: string
  overallStatus: 'verified_clear' | 'attention_required' | 'partial'
  liveChecksComplete: boolean
  samChecked: boolean
  checks: {
    nppes: VerificationCheck
    oigLeie: VerificationCheck
    sam: VerificationCheck
  }
  records: PersistReadyVerificationRecord[]
}

const NPPES_ENDPOINT = 'https://npiregistry.cms.hhs.gov/api/'
export const DEFAULT_LEIE_CSV_URL =
  'https://oig.hhs.gov/exclusions/downloadables/UPDATED.csv'
const SAM_ENDPOINT = 'https://api.sam.gov/entity-information/v4/exclusions'
const DEFAULT_TIMEOUT_MS = 8_000

type CachedCheck = {
  cachedAt: string
  status: VerificationStatus
  data: unknown
  label: string
}

let nppesCache = new Map<string, CachedCheck>()
let leieCache: { cachedAt: string; csv: string } | null = null
let samCache = new Map<string, CachedCheck>()

const errorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : String(error)

const normalized = (value: unknown): string =>
  String(value ?? '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')

const asObject = (value: unknown): Record<string, unknown> =>
  value !== null && typeof value === 'object'
    ? (value as Record<string, unknown>)
    : {}

const asArray = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : []

const asString = (value: unknown): string | null =>
  typeof value === 'string' && value.trim() ? value.trim() : null

async function fetchWithTimeout(
  fetchImpl: typeof fetch,
  url: string,
  timeoutMs: number,
  accept: string
): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetchImpl(url, {
      headers: { Accept: accept },
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} from ${new URL(url).hostname}`)
    }

    return response
  } finally {
    clearTimeout(timer)
  }
}

const fallbackCheck = (
  provider: VerificationCheck['provider'],
  endpoint: string,
  checkedAt: string,
  reason: string,
  cached: CachedCheck | null,
  demoLabel: string
): VerificationCheck => {
  if (cached) {
    return {
      provider,
      status: cached.status,
      source: 'cache',
      checkedAt,
      endpoint,
      label: `${cached.label} (cached result; live source unavailable)`,
      data: cached.data,
      cachedAt: cached.cachedAt,
      fallbackReason: reason,
    }
  }

  return {
    provider,
    status: 'unavailable',
    source: 'demo',
    checkedAt,
    endpoint,
    label: demoLabel,
    data: {
      matches: [],
      disclaimer: 'Fallback fixture only; no live verification is claimed.',
    },
    cachedAt: null,
    fallbackReason: reason,
  }
}

const summarizeNppesResult = (raw: unknown): Record<string, unknown> => {
  const result = asObject(raw)
  const basic = asObject(result.basic)
  const taxonomies = asArray(result.taxonomies).map((entry) => {
    const taxonomy = asObject(entry)
    return {
      code: asString(taxonomy.code),
      description: asString(taxonomy.desc),
      primary: taxonomy.primary === true,
      state: asString(taxonomy.state),
      license: asString(taxonomy.license),
    }
  })
  const addresses = asArray(result.addresses).map((entry) => {
    const address = asObject(entry)
    return {
      purpose: asString(address.address_purpose),
      address1: asString(address.address_1),
      address2: asString(address.address_2),
      city: asString(address.city),
      state: asString(address.state),
      postalCode: asString(address.postal_code),
      telephone: asString(address.telephone_number),
    }
  })

  return {
    number: asString(result.number),
    enumerationType: asString(result.enumeration_type),
    status: asString(basic.status),
    firstName: asString(basic.first_name),
    lastName: asString(basic.last_name),
    organizationName: asString(basic.organization_name),
    credential: asString(basic.credential),
    enumerationDate: asString(basic.enumeration_date),
    lastUpdated: asString(basic.last_updated),
    taxonomies,
    addresses,
  }
}

async function verifyNppes(
  input: ProviderVerificationInput,
  fetchImpl: typeof fetch,
  checkedAt: string,
  timeoutMs: number
): Promise<VerificationCheck> {
  const params = new URLSearchParams({ version: '2.1', number: input.npi })
  const endpoint = `${NPPES_ENDPOINT}?${params.toString()}`

  try {
    const response = await fetchWithTimeout(
      fetchImpl,
      endpoint,
      timeoutMs,
      'application/json'
    )
    const body = asObject(await response.json())
    const results = asArray(body.results)
    const data = {
      resultCount:
        typeof body.result_count === 'number'
          ? body.result_count
          : results.length,
      provider: results.length ? summarizeNppesResult(results[0]) : null,
    }
    const status: VerificationStatus = results.length ? 'verified' : 'not_found'
    const label = results.length
      ? 'Verified live in the CMS NPPES registry'
      : 'No NPPES record found for this NPI'

    nppesCache.set(input.npi, { cachedAt: checkedAt, status, data, label })

    return {
      provider: 'NPPES',
      status,
      source: 'live',
      checkedAt,
      endpoint,
      label,
      data,
      cachedAt: null,
      fallbackReason: null,
    }
  } catch (error) {
    return fallbackCheck(
      'NPPES',
      endpoint,
      checkedAt,
      errorMessage(error),
      nppesCache.get(input.npi) ?? null,
      'Demo fallback — live NPPES unavailable; provider is not verified'
    )
  }
}

/** Streaming CSV parser: avoids materializing the full monthly LEIE dataset. */
function* csvRows(csv: string): Generator<string[]> {
  let row: string[] = []
  let field = ''
  let quoted = false

  for (let index = 0; index < csv.length; index += 1) {
    const char = csv[index]

    if (char === '"') {
      if (quoted && csv[index + 1] === '"') {
        field += '"'
        index += 1
      } else {
        quoted = !quoted
      }
    } else if (char === ',' && !quoted) {
      row.push(field)
      field = ''
    } else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && csv[index + 1] === '\n') index += 1
      row.push(field)
      field = ''
      if (row.some((value) => value.length > 0)) yield row
      row = []
    } else {
      field += char
    }
  }

  if (field.length || row.length) {
    row.push(field)
    yield row
  }
}

type LeieMatch = {
  matchBasis: 'npi' | 'name' | 'organization'
  npi: string | null
  firstName: string | null
  lastName: string | null
  businessName: string | null
  exclusionType: string | null
  exclusionDate: string | null
  reinstatementDate: string | null
  city: string | null
  state: string | null
}

const findLeieMatches = (
  csv: string,
  input: ProviderVerificationInput
): LeieMatch[] => {
  const iterator = csvRows(csv)
  const first = iterator.next()
  if (first.done) throw new Error('OIG LEIE CSV was empty')

  const headers = first.value.map((header) => normalized(header))
  const column = (...names: string[]): number =>
    headers.findIndex((header) => names.includes(header))
  const at = (row: string[], index: number): string =>
    index >= 0 ? String(row[index] ?? '').trim() : ''

  const indexes = {
    npi: column('NPI'),
    firstName: column('FIRSTNAME', 'FIRST'),
    lastName: column('LASTNAME', 'LAST'),
    businessName: column('BUSNAME', 'BUSINESSNAME'),
    exclusionType: column('EXCLTYPE'),
    exclusionDate: column('EXCLDATE'),
    reinstatementDate: column('REINDATE'),
    city: column('CITY'),
    state: column('STATE'),
  }

  if (indexes.npi < 0 || indexes.lastName < 0) {
    throw new Error('OIG LEIE CSV did not contain the expected record layout')
  }

  const matches: LeieMatch[] = []
  for (let next = iterator.next(); !next.done; next = iterator.next()) {
    const row = next.value
    const rowNpi = normalized(at(row, indexes.npi))
    const npiMatch = rowNpi.length === 10 && rowNpi === normalized(input.npi)
    const nameMatch = Boolean(
      input.firstName &&
        input.lastName &&
        normalized(at(row, indexes.firstName)) === normalized(input.firstName) &&
        normalized(at(row, indexes.lastName)) === normalized(input.lastName)
    )
    const organizationMatch = Boolean(
      input.organizationName &&
        normalized(at(row, indexes.businessName)) ===
          normalized(input.organizationName)
    )

    if (!npiMatch && !nameMatch && !organizationMatch) continue

    matches.push({
      matchBasis: npiMatch ? 'npi' : nameMatch ? 'name' : 'organization',
      npi: asString(at(row, indexes.npi)),
      firstName: asString(at(row, indexes.firstName)),
      lastName: asString(at(row, indexes.lastName)),
      businessName: asString(at(row, indexes.businessName)),
      exclusionType: asString(at(row, indexes.exclusionType)),
      exclusionDate: asString(at(row, indexes.exclusionDate)),
      reinstatementDate: asString(at(row, indexes.reinstatementDate)),
      city: asString(at(row, indexes.city)),
      state: asString(at(row, indexes.state)),
    })

    if (matches.length === 10) break
  }

  return matches
}

const leieResultFromCsv = (
  csv: string,
  input: ProviderVerificationInput,
  source: 'live' | 'cache',
  checkedAt: string,
  endpoint: string,
  cachedAt: string | null,
  fallbackReason: string | null
): VerificationCheck => {
  const matches = findLeieMatches(csv, input)
  const status: VerificationStatus = matches.length ? 'potential_match' : 'clear'

  return {
    provider: 'OIG_LEIE',
    status,
    source,
    checkedAt,
    endpoint,
    label: matches.length
      ? 'Potential OIG LEIE match — confirm identity in the OIG Online Search'
      : source === 'live'
        ? 'No match in the live OIG LEIE active-exclusions download'
        : 'No match in the cached OIG LEIE download (live source unavailable)',
    data: {
      matches,
      matchCount: matches.length,
      identityVerificationRequired: matches.length > 0,
    },
    cachedAt,
    fallbackReason,
  }
}

async function verifyOigLeie(
  input: ProviderVerificationInput,
  fetchImpl: typeof fetch,
  checkedAt: string,
  timeoutMs: number,
  endpoint: string
): Promise<VerificationCheck> {
  try {
    const response = await fetchWithTimeout(
      fetchImpl,
      endpoint,
      timeoutMs,
      'text/csv'
    )
    const csv = await response.text()
    const check = leieResultFromCsv(
      csv,
      input,
      'live',
      checkedAt,
      endpoint,
      null,
      null
    )
    leieCache = { cachedAt: checkedAt, csv }
    return check
  } catch (error) {
    const reason = errorMessage(error)
    if (leieCache) {
      try {
        return leieResultFromCsv(
          leieCache.csv,
          input,
          'cache',
          checkedAt,
          endpoint,
          leieCache.cachedAt,
          reason
        )
      } catch {
        // A corrupt cache is treated the same as no cache.
      }
    }

    return fallbackCheck(
      'OIG_LEIE',
      endpoint,
      checkedAt,
      reason,
      null,
      'Demo fallback — live OIG LEIE unavailable; exclusion status is unknown'
    )
  }
}

const summarizeSamMatch = (raw: unknown): Record<string, unknown> => {
  const entity = asObject(raw)
  const details = asObject(entity.exclusionDetails)
  const identification = asObject(entity.exclusionIdentification)
  const address = asObject(entity.exclusionAddress)

  return {
    classification: asString(details.classificationType),
    exclusionType: asString(details.exclusionType),
    exclusionProgram: asString(details.exclusionProgram),
    excludingAgency: asString(details.excludingAgencyName),
    npi: asString(identification.npi),
    firstName: asString(identification.firstName),
    lastName: asString(identification.lastName),
    entityName:
      asString(identification.exclusionName) ?? asString(identification.name),
    city: asString(address.city),
    state: asString(address.stateOrProvinceCode),
  }
}

async function verifySam(
  input: ProviderVerificationInput,
  fetchImpl: typeof fetch,
  checkedAt: string,
  timeoutMs: number,
  apiKey: string | undefined
): Promise<VerificationCheck> {
  if (!apiKey) {
    return {
      provider: 'SAM',
      status: 'not_configured',
      source: 'demo',
      checkedAt,
      endpoint: SAM_ENDPOINT,
      label: 'SAM check not run — demo fallback (SAM_API_KEY not configured)',
      data: {
        matches: [],
        disclaimer: 'This is a labeled demo fallback, not a live SAM result.',
      },
      cachedAt: null,
      fallbackReason: 'SAM_API_KEY not configured',
    }
  }

  const params = new URLSearchParams({
    api_key: apiKey,
    npi: input.npi,
    page: '0',
    size: '10',
    includeSections:
      'exclusionIdentification,exclusionDetails,exclusionAddress',
  })
  const requestEndpoint = `${SAM_ENDPOINT}?${params.toString()}`
  // Never persist or return the API key as part of a verification record.
  const endpoint = `${SAM_ENDPOINT}?npi=${encodeURIComponent(input.npi)}`

  try {
    const response = await fetchWithTimeout(
      fetchImpl,
      requestEndpoint,
      timeoutMs,
      'application/json'
    )
    const body = asObject(await response.json())
    const excludedEntities = asArray(body.excludedEntity)
    const matches = excludedEntities.map(summarizeSamMatch)
    const status: VerificationStatus = matches.length
      ? 'potential_match'
      : 'clear'
    const data = {
      totalRecords:
        typeof body.totalRecords === 'number'
          ? body.totalRecords
          : matches.length,
      matches,
    }
    const label = matches.length
      ? 'Potential active SAM.gov exclusion match'
      : 'No active exclusion returned by the live SAM.gov API'

    samCache.set(input.npi, { cachedAt: checkedAt, status, data, label })

    return {
      provider: 'SAM',
      status,
      source: 'live',
      checkedAt,
      endpoint,
      label,
      data,
      cachedAt: null,
      fallbackReason: null,
    }
  } catch (error) {
    return fallbackCheck(
      'SAM',
      endpoint,
      checkedAt,
      errorMessage(error),
      samCache.get(input.npi) ?? null,
      'Demo fallback — live SAM.gov unavailable; exclusion status is unknown'
    )
  }
}

const overallStatus = (
  nppes: VerificationCheck,
  oigLeie: VerificationCheck,
  sam: VerificationCheck
): ProviderVerificationResult['overallStatus'] => {
  if (
    [nppes, oigLeie, sam].some(
      (check) =>
        check.status === 'potential_match' || check.status === 'not_found'
    )
  ) {
    return 'attention_required'
  }

  if (
    nppes.status === 'unavailable' ||
    oigLeie.status === 'unavailable' ||
    sam.status === 'unavailable'
  ) {
    return 'partial'
  }

  return 'verified_clear'
}

export async function verifyProvider(
  input: ProviderVerificationInput,
  deps: ProviderVerificationDeps = {}
): Promise<ProviderVerificationResult> {
  if (!/^\d{10}$/.test(input.npi)) {
    throw new Error('NPI must be exactly 10 digits')
  }

  const fetchImpl = deps.fetch ?? globalThis.fetch
  if (!fetchImpl) throw new Error('A fetch implementation is required')

  const checkedAt = (deps.now ?? (() => new Date()))().toISOString()
  const timeoutMs = deps.timeoutMs ?? DEFAULT_TIMEOUT_MS
  const subject = {
    npi: input.npi,
    ...(input.firstName ? { firstName: input.firstName } : {}),
    ...(input.lastName ? { lastName: input.lastName } : {}),
    ...(input.organizationName
      ? { organizationName: input.organizationName }
      : {}),
  }

  const [nppes, oigLeie, sam] = await Promise.all([
    verifyNppes(subject, fetchImpl, checkedAt, timeoutMs),
    verifyOigLeie(
      subject,
      fetchImpl,
      checkedAt,
      timeoutMs,
      deps.leieCsvUrl ?? DEFAULT_LEIE_CSV_URL
    ),
    verifySam(
      subject,
      fetchImpl,
      checkedAt,
      timeoutMs,
      deps.samApiKey ?? process.env.SAM_API_KEY
    ),
  ])

  const checks = { nppes, oigLeie, sam }
  const records = Object.values(checks).map((check) => ({
    subjectNpi: input.npi,
    verificationType: check.provider,
    status: check.status,
    source: check.source,
    checkedAt: check.checkedAt,
    label: check.label,
    resultJson: JSON.stringify(check.data),
  }))

  return {
    subject,
    checkedAt,
    overallStatus: overallStatus(nppes, oigLeie, sam),
    liveChecksComplete:
      ['live', 'cache'].includes(nppes.source) &&
      ['live', 'cache'].includes(oigLeie.source),
    samChecked: sam.status !== 'not_configured',
    checks,
    records,
  }
}

/** Compatibility alias used by the M1 agent-tool registry. */
export const verifyProviderIdentity = verifyProvider

/** Test isolation hook; application code should never need to clear live caches. */
export const clearVerificationCachesForTests = (): void => {
  nppesCache = new Map()
  leieCache = null
  samCache = new Map()
}
