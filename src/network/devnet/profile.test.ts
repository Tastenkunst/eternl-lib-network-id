import { beforeEach, expect, it, vi } from 'vitest'

beforeEach(() => vi.resetModules())

const fixture                 = async () => {

  const api                   = await import('../../index')
  const genesis               = structuredClone(api.GenesisStore.dijkstra)
  genesis.byron.startTime      = 1796803200
  genesis.byron.protocolConsts = { k: 5, protocolMagic: 424242 }
  Object.assign(genesis.shelley, { systemStart: '2026-12-09T08:00:00Z', networkMagic: 424242,
    securityParam: 5, epochLength: 600, slotLength: 0.5, activeSlotsCoeff: 0.2 })
  const profile               = { genesis, identity: { name: 'devnet' as const, magic: 424242,
    byronGenesis: '11'.repeat(32), shelleyGenesis: '22'.repeat(32), dijkstraGenesis: '33'.repeat(32), decoderProfile: 'dijkstra' as const } }
  return { api, profile }
}

it('keeps devnet unavailable until explicit registration, preserving public pins', async () => {

  const { api, profile }       = await fixture()
  const publicPin             = api.networkIdentities.dijkstra
  expect(api.networkIdList).not.toContain('devnet')
  expect(api.networkIdentities.devnet).toBeUndefined()
  expect(() => api.requireDevnetProfile()).toThrow('not been configured')
  api.configureDevnet(profile)
  expect(api.networkIdList).toContain('devnet')
  expect(api.networkIdentities.devnet).toEqual(profile.identity)
  expect(api.networkIdentities.dijkstra).toBe(publicPin)
  expect(api.getTimestampFromSlot('devnet', 600)).toBe(Date.parse('2026-12-09T08:05:00Z'))
  expect(api.getEpochFromSlot('devnet', 600)).toBe(1)
})

it('retains millisecond precision for devnet clocks and date boundaries', async () => {

  const { api, profile }      = await fixture()
  const start                 = Date.parse(profile.genesis.shelley.systemStart)
  const date                  = { year: 2026, month: 12, day: 9, timezone: 'UTC' }

  api.configureDevnet(profile)
  expect(api.getCalculatedSlotFromBlockTime('devnet', start + 499)).toBe(0)
  expect(api.getCalculatedSlotFromBlockTime('devnet', start + 500)).toBe(1)
  expect(api.getLastSlotOfEpoch('devnet', 0)).toBe(599)
  expect(api.getEpochStart('devnet', 1)).toEqual({ slotNumber: 600, timestamp: start + 300000 })
  expect(api.getSlotFromDateId('devnet', date, true)).toBe(16 * 7200 - 1)

  vi.useFakeTimers()

  try {

    vi.setSystemTime(start + 300500)
    expect(api.getCalculatedChainTip('devnet')).toBe(601)
    expect(api.getCalculatedEpoch('devnet')).toBe(1)
    expect(api.getCalculatedEpochSlot('devnet')).toBe(1)
  }
  finally {

    vi.useRealTimers()
  }
})

it('allows identical registration regardless of key order and rejects retargeting', async () => {

  const { api, profile }       = await fixture()
  const registered            = api.configureDevnet(profile)
  expect(api.configureDevnet({ identity: profile.identity, genesis: profile.genesis })).toBe(registered)
  expect(api.networkIdList.filter(id => id === 'devnet')).toHaveLength(1)
  profile.genesis.shelley.slotLength = 1
  expect(registered.genesis.shelley.slotLength).toBe(0.5)
  expect(Object.isFrozen(registered.genesis.byron.protocolConsts)).toBe(true)
  expect(() => api.configureDevnet(profile)).toThrow('another chain')
})

it('rejects public magic, inconsistent timing, unsupported rules and malformed hashes', async () => {

  const { api, profile }       = await fixture()
  for (const change of [
    (p: typeof profile) => { p.identity.magic = 6 },
    (p: typeof profile) => { p.genesis.byron.startTime++ },
    (p: typeof profile) => { p.genesis.shelley.securityParam = 1000 },
    (p: typeof profile) => { p.identity.shelleyGenesis = 'invalid' },
  ]) {

    const invalid             = structuredClone(profile)
    change(invalid)
    expect(() => api.configureDevnet(invalid)).toThrow('Invalid isolated')
    expect(api.getDevnetProfile()).toBeUndefined()
  }
})
