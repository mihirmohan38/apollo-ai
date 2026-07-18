import {
  clearVerificationCachesForTests,
  verifyProvider,
} from './providerVerification'

const FIXED_NOW = new Date('2026-07-18T20:00:00.000Z')

const jsonResponse = (body: unknown): Response =>
  ({
    ok: true,
    status: 200,
    json: async () => body,
    text: async () => JSON.stringify(body),
  }) as Response

const csvResponse = (body: string): Response =>
  ({
    ok: true,
    status: 200,
    json: async () => body,
    text: async () => body,
  }) as Response

const LEIE_HEADER =
  'LASTNAME,FIRSTNAME,MIDNAME,BUSNAME,GENERAL,SPECIALTY,UPIN,NPI,DOB,ADDRESS,CITY,STATE,ZIP,EXCLTYPE,EXCLDATE,REINDATE,WAIVERDATE,WVRSTATE\n'

const nppesBody = {
  result_count: 1,
  results: [
    {
      number: '1234567890',
      enumeration_type: 'NPI-1',
      basic: {
        status: 'A',
        first_name: 'SARAH',
        last_name: 'CHEN',
        credential: 'MD',
        enumeration_date: '2020-01-01',
        last_updated: '2026-07-01',
      },
      taxonomies: [
        {
          code: '207Q00000X',
          desc: 'Family Medicine',
          primary: true,
          state: 'AZ',
          license: 'AZ1234',
        },
      ],
      addresses: [
        {
          address_purpose: 'LOCATION',
          address_1: '100 Main St',
          city: 'Queen Creek',
          state: 'AZ',
          postal_code: '85142',
        },
      ],
    },
  ],
}

describe('verifyProvider', () => {
  beforeEach(() => {
    clearVerificationCachesForTests()
  })

  it('uses live NPPES and OIG data and labels unconfigured SAM honestly', async () => {
    const fetchMock = jest.fn(async (request: string | URL | Request) => {
      const url = String(request)
      if (url.includes('npiregistry.cms.hhs.gov')) return jsonResponse(nppesBody)
      if (url.includes('oig.hhs.gov')) {
        return csvResponse(
          `${LEIE_HEADER}OTHER,PERSON,,,1128a1,,,,,1 Main St,Phoenix,AZ,85001,1128a1,20200101,,,\n`
        )
      }
      throw new Error(`Unexpected URL: ${url}`)
    }) as unknown as typeof fetch

    const result = await verifyProvider(
      { npi: '1234567890', firstName: 'Sarah', lastName: 'Chen' },
      { fetch: fetchMock, now: () => FIXED_NOW, samApiKey: '' }
    )

    expect(result.overallStatus).toBe('verified_clear')
    expect(result.liveChecksComplete).toBe(true)
    expect(result.checks.nppes).toMatchObject({
      status: 'verified',
      source: 'live',
    })
    expect(result.checks.oigLeie).toMatchObject({
      status: 'clear',
      source: 'live',
    })
    expect(result.checks.sam).toMatchObject({
      status: 'not_configured',
      source: 'demo',
    })
    expect(result.records).toHaveLength(3)
    expect(() => JSON.stringify(result)).not.toThrow()
    result.records.forEach((record) => expect(() => JSON.parse(record.resultJson)).not.toThrow())
  })

  it('flags potential OIG and keyed SAM matches for human identity review', async () => {
    const fetchMock = jest.fn(async (request: string | URL | Request) => {
      const url = String(request)
      if (url.includes('npiregistry.cms.hhs.gov')) return jsonResponse(nppesBody)
      if (url.includes('oig.hhs.gov')) {
        return csvResponse(
          `${LEIE_HEADER}CHEN,SARAH,,,1128a1,,,1234567890,,1 Main St,Queen Creek,AZ,85142,1128a1,20240101,,,\n`
        )
      }
      if (url.includes('api.sam.gov')) {
        return jsonResponse({
          totalRecords: 1,
          excludedEntity: [
            {
              exclusionDetails: {
                classificationType: 'Individual',
                exclusionType: 'Ineligible (Proceedings Completed)',
                exclusionProgram: 'Reciprocal',
                excludingAgencyName: 'HHS',
              },
              exclusionIdentification: {
                npi: '1234567890',
                firstName: 'Sarah',
                lastName: 'Chen',
              },
            },
          ],
        })
      }
      throw new Error(`Unexpected URL: ${url}`)
    }) as unknown as typeof fetch

    const result = await verifyProvider(
      { npi: '1234567890', firstName: 'Sarah', lastName: 'Chen' },
      { fetch: fetchMock, now: () => FIXED_NOW, samApiKey: 'test-key' }
    )

    expect(result.overallStatus).toBe('attention_required')
    expect(result.checks.oigLeie.status).toBe('potential_match')
    expect(result.checks.oigLeie.label).toContain('confirm identity')
    expect(result.checks.sam.status).toBe('potential_match')
    expect(result.checks.sam.endpoint).not.toContain('test-key')
    expect(
      (fetchMock as unknown as jest.Mock).mock.calls.some(([url]) =>
        String(url).includes('api_key=test-key')
      )
    ).toBe(true)
  })

  it('uses the last successful same-NPI and LEIE results when live sources fail', async () => {
    const liveFetch = jest.fn(async (request: string | URL | Request) => {
      const url = String(request)
      if (url.includes('npiregistry.cms.hhs.gov')) return jsonResponse(nppesBody)
      if (url.includes('oig.hhs.gov')) return csvResponse(LEIE_HEADER)
      throw new Error(`Unexpected URL: ${url}`)
    }) as unknown as typeof fetch

    await verifyProvider(
      { npi: '1234567890', firstName: 'Sarah', lastName: 'Chen' },
      { fetch: liveFetch, now: () => FIXED_NOW, samApiKey: '' }
    )

    const offlineFetch = jest.fn(async () => {
      throw new Error('demo wifi offline')
    }) as unknown as typeof fetch
    const result = await verifyProvider(
      { npi: '1234567890', firstName: 'Sarah', lastName: 'Chen' },
      {
        fetch: offlineFetch,
        now: () => new Date('2026-07-18T20:05:00.000Z'),
        samApiKey: '',
      }
    )

    expect(result.checks.nppes.source).toBe('cache')
    expect(result.checks.nppes.cachedAt).toBe(FIXED_NOW.toISOString())
    expect(result.checks.oigLeie.source).toBe('cache')
    expect(result.checks.oigLeie.fallbackReason).toBe('demo wifi offline')
    expect(result.liveChecksComplete).toBe(true)
  })

  it('returns a labeled non-verification demo fallback when no cache exists', async () => {
    const offlineFetch = jest.fn(async () => {
      throw new Error('offline')
    }) as unknown as typeof fetch

    const result = await verifyProvider(
      { npi: '1234567890' },
      { fetch: offlineFetch, now: () => FIXED_NOW, samApiKey: '' }
    )

    expect(result.overallStatus).toBe('partial')
    expect(result.liveChecksComplete).toBe(false)
    expect(result.checks.nppes).toMatchObject({
      status: 'unavailable',
      source: 'demo',
    })
    expect(result.checks.oigLeie.label).toContain('exclusion status is unknown')
  })

  it('rejects malformed NPIs before making external requests', async () => {
    const fetchMock = jest.fn() as unknown as typeof fetch
    await expect(
      verifyProvider({ npi: '123' }, { fetch: fetchMock })
    ).rejects.toThrow('NPI must be exactly 10 digits')
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
