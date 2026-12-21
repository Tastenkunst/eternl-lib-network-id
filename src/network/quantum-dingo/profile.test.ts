import { expect, it }         from 'vitest'

import {
  configureTestnet,
  enableQuantumDingo,
  GenesisStore,
  getEpochFromSlot,
  getNetworkId,
  getNetworkMagic,
  getTestnetProfile,
  getTimestampFromSlot,
  isSupportedNetworkId,
  isTestnetNetwork,
  networkGroups,
  networkIdentities,
  networkIdList,
  networkIdx,
  testnetIdentity,
  testnetProfile,
  testnetProfileHash,
}                             from '../../index'

it('lists QuantumDingo alongside the Cardano testnets and keeps its magic distinct from Musashi', () => {

  const cardano               = networkGroups.Cardano ?? []

  expect(isSupportedNetworkId('quantum-dingo')).toBe(true)
  expect(cardano.filter(isTestnetNetwork)).toEqual(expect.arrayContaining([
    'preprod', 'preview', 'musashi', 'dijkstra', 'quantum-dingo',
  ]))
  expect(networkGroups.APEX).not.toContain('quantum-dingo')

  const id                    = enableQuantumDingo()

  enableQuantumDingo()
  expect(networkIdList.filter(value => value === id)).toHaveLength(1)
  expect(cardano.filter(value => value === id)).toHaveLength(1)
  expect(networkIdx[id]).toBe(13)
  expect(getNetworkMagic(id)).toBe(165)
  expect(getNetworkId(id)).toBe(0)
  expect(networkIdentities[id]?.decoderProfile).toBe('dijkstra')
  expect(networkIdentities[id]?.shelleyGenesis).not.toBe(networkIdentities.musashi?.shelleyGenesis)
  expect(getEpochFromSlot(id, 86399)).toBe(0)
  expect(getEpochFromSlot(id, 86400)).toBe(1)
  expect(getTimestampFromSlot(id, 0)).toBe(Date.parse('2026-12-18T08:56:32Z'))
})

it('binds a compatible QuantumDingo reset to the first block, five genesis files and new slot clock', async () => {

  const id                    = 'quantum-dingo'
  const { byron, shelley }    = GenesisStore[id]
  const startTime             = byron.startTime + 86400
  const musashi               = networkIdentities.musashi
  const input                 = {
    version: 1, network: id, decoder: 'dijkstra', initialEra: 8, shelleyTransitionEpoch: 0,
    firstBlock: '01'.repeat(32),
    genesisHashes: {
      byron: '02'.repeat(32), shelley: '03'.repeat(32), alonzo: '04'.repeat(32),
      conway: '05'.repeat(32), dijkstra: '06'.repeat(32),
    },
    genesis: {
      byron: { ...byron, startTime },
      shelley: { ...shelley, systemStart: new Date(startTime * 1000).toISOString(), slotLength: 2, epochLength: 43200 },
    },
  }

  for (const change of [
    { firstBlock: undefined }, { firstBlock: 'abc' }, { initialEra: 7 }, { decoder: 'pre-dijkstra' },
    { genesisHashes: { ...input.genesisHashes, dijkstra: undefined } },
    { genesis: { ...input.genesis, shelley: { ...input.genesis.shelley, networkMagic: 166 } } },
  ]) {

    expect(() => configureTestnet(id, { ...input, ...change })).toThrow()
  }

  expect(getTestnetProfile(id)).toBeUndefined()

  const profile               = testnetProfile(id, input)
  const alternative           = { ...profile, firstBlock: '07'.repeat(32) }

  expect(await testnetProfileHash(profile)).not.toBe(await testnetProfileHash(alternative))
  configureTestnet(id, profile)
  expect(getTestnetProfile(id)).toEqual(profile)
  expect(networkIdentities[id]).toEqual(testnetIdentity(profile))
  expect(getTimestampFromSlot(id, 5)).toBe((startTime + 10) * 1000)
  expect(getEpochFromSlot(id, 43200)).toBe(1)
  expect(networkIdentities.musashi).toBe(musashi)
  expect(() => configureTestnet(id, alternative)).toThrow('Restart')
})
