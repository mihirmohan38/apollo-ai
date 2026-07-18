import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const root = new URL('./fixtures/', import.meta.url)
const load = async (name) => JSON.parse(await readFile(new URL(name, root), 'utf8'))
const manifest = await load('manifest.json')
const docs = [await load('catalog.json'), await load('new-clinic-lifecycle.json'), await load('existing-clinic-readiness.json')]
const allowed = new Set(manifest.provenanceEnum)
const ids = new Map()

const walk = (value, path = '$') => {
  if (Array.isArray(value)) return value.forEach((item, index) => walk(item, `${path}[${index}]`))
  if (!value || typeof value !== 'object') return
  if (typeof value.id === 'string') {
    assert(!ids.has(value.id), `duplicate id ${value.id}`)
    assert(allowed.has(value.provenance), `${value.id} has invalid/missing provenance`)
    ids.set(value.id, { value, path })
  }
  Object.entries(value).forEach(([key, child]) => walk(child, `${path}.${key}`))
}
docs.forEach((doc, index) => walk(doc, `$doc${index}`))

const unresolved = []
const scalarIdentifierKeys = new Set(['caqhId', 'providerProgramId', 'touchId', 'memberId'])
const checkRefs = (value, path = '$') => {
  if (Array.isArray(value)) return value.forEach((item, index) => checkRefs(item, `${path}[${index}]`))
  if (!value || typeof value !== 'object') return
  for (const [key, child] of Object.entries(value)) {
    if (key !== 'id' && !scalarIdentifierKeys.has(key) && key.endsWith('Id') && typeof child === 'string' && !ids.has(child)) unresolved.push(`${path}.${key} -> ${child}`)
    if (key.endsWith('Ids') && Array.isArray(child)) child.forEach((id) => { if (typeof id === 'string' && !ids.has(id)) unresolved.push(`${path}.${key} -> ${id}`) })
    checkRefs(child, `${path}.${key}`)
  }
}
docs.forEach((doc, index) => checkRefs(doc, `$doc${index}`))
assert.deepEqual(unresolved, [], `unresolved references:\n${unresolved.join('\n')}`)

const newClinic = docs[1]
const existing = docs[2]
assert.equal(newClinic.payerRelationships.length, 6, 'new clinic must normalize AHCCCS and Mercy Care separately')
const mercy = newClinic.payerRelationships.find((r) => r.payerId === 'PAYER-DEMO-MERCY')
assert(mercy.ahcccsPrerequisiteProfileId, 'Mercy Care must depend on AHCCCS enrollment')
const caqh = newClinic.coverageProfiles.find((p) => p.system === 'CAQH')
assert.equal(caqh.status, 'COMPLETE_ATTESTED')
for (const relationship of newClinic.payerRelationships.filter((r) => ['PAYER-DEMO-BCBSAZ', 'PAYER-DEMO-UHC', 'PAYER-DEMO-AETNA', 'PAYER-DEMO-MERCY'].includes(r.payerId))) {
  assert(new Date(caqh.attestedAt) <= new Date(relationship.applicationCompleteAt), `${relationship.id} predates CAQH attestation`)
  assert(relationship.contractId && relationship.effectiveDate, `${relationship.id} active without contract/effective date`)
  for (let index = 1; index < relationship.statusHistory.length; index += 1) assert.equal(relationship.statusHistory[index].fromState, relationship.statusHistory[index - 1].toState, `${relationship.id} transition chain broken`)
}
assert(newClinic.payerRelationships.find((r) => r.id === 'REL-DEMO-NEW-BCBSAZ').informationRequestIds.length === 1)
assert.equal(newClinic.approvals.length, 16, 'headline touch set must contain 16 approvals, excluding recurring F8')
for (const approval of newClinic.approvals.filter((a) => a.decision === 'EDITED')) assert(approval.evalRecordId && approval.reasonCode && approval.correctedOutput, `${approval.id} edited without eval/correction`)
const canOpen = newClinic.snapshots.find((s) => s.beat === 'CAN_OPEN')
assert(canOpen.derivedFromIds.includes('REVENUE-READY-DEMO-NEW') && canOpen.derivedFromIds.includes('TESTCLAIM-DEMO-NEW-001'))
assert(newClinic.bankAccounts.every((b) => b.providerControlled && b.apolloNeverPayee))

assert.equal(existing.import.blockerWorkItemIds.length, 2)
assert(existing.delegatedAccess.every((a) => a.personalCredentialSharing === false))
assert(existing.bankAccounts.every((b) => b.providerControlled && b.apolloNeverPayee))
for (const remittance of existing.remittances) {
  assert(ids.has(remittance.claimId))
  assert.equal(remittance.chargeCents, remittance.paidCents + remittance.contractualAdjustmentCents + remittance.patientResponsibilityCents + remittance.deniedCents, `${remittance.id} does not reconcile`)
}
const adminAppeal = existing.appeals.find((a) => a.branch === 'ADMINISTRATIVE_CORRECTION')
const clinicalAppeal = existing.appeals.find((a) => a.branch === 'CLINICAL_NECESSITY')
assert.equal(adminAppeal.physicianApprovalRequired, false)
assert.equal(clinicalAppeal.physicianApprovalRequired, true)
assert(existing.contracts.some((c) => c.provenance === 'IMPORTED_UNVERIFIED' && c.warning))
assert.equal(docs[0].codeSystems[0].labelStyle, 'PARAPHRASED')
assert.match(docs[0].codeSystems[0].licensingCaveat, /AMA/)
assert(!JSON.stringify(docs).match(/api[_-]?key|password|secret|\bssn\b/i), 'fixture contains a secret-shaped field')
assert(JSON.stringify(docs).includes('0000000000'), 'fictional NPI sentinel missing')

console.log(`Apollo fixture validation passed: ${ids.size} unique records, 2 scenarios, 6 normalized new-clinic payer relationships.`)
