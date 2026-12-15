import assert                 from 'node:assert/strict'
import { createRequire }      from 'node:module'

const require                 = createRequire(import.meta.url)

for (const name of process.argv.slice(2)) {

  assert.deepEqual(Object.keys(await import(name)).sort(), Object.keys(require(name)).sort(), name)
}

for (const load of [require, name => import(name)]) {

  const api                   = await load('@eternl/network-id')
  const address               = await load('@eternl/network-id/address')
  const chain                 = await load('@eternl/network-id/chain')
  const profile               = await load('@eternl/network-id/network/devnet/profile')
  const { GenesisStore }      = await load('@eternl/network-id/network/GenesisStore')
  const { networkIdentities } = await load('@eternl/network-id/network/identity')
  const { createSlotTimeline } = await load('@eternl/network-id/timeline')

  assert.equal(GenesisStore, api.GenesisStore)
  assert.equal(networkIdentities, api.networkIdentities)
  assert.equal(profile.configureDevnet, api.configureDevnet)
  assert.equal(profile.getDevnetProfile(), undefined)
  assert.equal(address.getNetworkMagic, chain.getNetworkMagic)
  assert.equal(address.getNetworkMagic('preview'), 2)
  assert.equal(address.networkAddressPrefix.afvt, 'addr')
  assert.equal(chain.getEpochStart('mainnet', 208).slotNumber, 4492800)
  assert.equal(api.getLastSlotOfEpoch('mainnet', 208), 4924799)

  const timeline              = createSlotTimeline([{ firstSlot: 0, startTimeMs: 0, slotLengthMs: 500 }])

  assert.equal(timeline.slotAtOrAfter(501), 2)
}

const esm                     = await import('@eternl/network-id')
const cjs                     = require('@eternl/network-id')
const genesis                 = structuredClone(esm.GenesisStore.dijkstra)

genesis.byron.startTime       = 1796803200
genesis.byron.protocolConsts  = { k: 5, protocolMagic: 424242 }
Object.assign(genesis.shelley, { systemStart: '2026-12-09T08:00:00Z', networkMagic: 424242,
  securityParam: 5, epochLength: 600, slotLength: 0.5, activeSlotsCoeff: 0.2 })

const input                   = { genesis, identity: { name: 'devnet', magic: 424242,
  byronGenesis: '11'.repeat(32), shelleyGenesis: '22'.repeat(32), dijkstraGenesis: '33'.repeat(32), decoderProfile: 'dijkstra' } }
const profile                 = esm.configureDevnet(input)

if (process.features.require_module || process.versions.bun) {

  assert.equal(cjs.requireDevnetProfile(), profile)
  assert.equal(cjs.configureDevnet(input), profile)
  assert.equal(cjs.networkIdList, esm.networkIdList)
  assert.throws(() => cjs.configureDevnet({ ...input, identity: { ...input.identity, byronGenesis: '44'.repeat(32) } }), /another chain/)
}

else {

  assert.equal(cjs.getDevnetProfile(), undefined)
  cjs.configureDevnet(input)
}

assert.equal(require('@eternl/network-id/address').getNetworkMagic('devnet'), 424242)
assert.equal(require('@eternl/network-id/chain').getEpochFromSlot('devnet', 600), 1)
