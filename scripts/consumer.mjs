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
