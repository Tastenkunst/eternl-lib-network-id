import { expect, it }         from 'vitest'

import {
  compiledTestnetHashes,
  configureTestnet,
  createIChainTip,
  GenesisStore,
  getEpochFromSlot,
  getTimestampFromSlot,
  isPublicTestnet,
  networkIdentities,
  networkIdList,
  networkShelleyTransitionEpoch,
  testnetProfile,
  testnetProfileHash,
  updateChainTip,
}                             from '../../index'

const profile                 = {
  version:                    1,
  network:                    'musashi',
  initialEra:                 8,
  decoder:                    'dijkstra',
  shelleyTransitionEpoch:      0,
  genesisHashes:              {
    byron:                    'b94bef7ee06d12bc00d7cd0de3f456dc112d93d3a5446fbe656feef3d320f011',
    shelley:                  '58871f6880daafd25c786bb39cf837d44ea7f51947684e8740dc1b6cd94a8fec',
    alonzo:                   'a0f11e3609a551b5f6cb8feeeea30cb5b70839ec9dffcd726a5323a1e3f3b12a',
    conway:                   '78b7bfd675ae7c9839bc7bd21abd904c4fbbac0dede2cb53eefcdcf280961e6e',
    dijkstra:                 '9b64ab35e5d86db3b367cb30e95fa8833f9392dd3eecd3039da07d8d3e247b7e',
  },
  genesis:                    {
    byron:                    { ...GenesisStore.musashi.byron, startTime: 1797552000 },
    shelley:                  { ...GenesisStore.musashi.shelley, systemStart: '2026-12-18T00:00:00Z' },
  },
} as const

it('recognizes fleet testnets independently of the visible network list', () => {

  const visible               = networkIdList.slice()

  try {

    networkIdList.splice(networkIdList.indexOf('afvt'))
    expect(isPublicTestnet('afvt')).toBe(true)
    expect(isPublicTestnet('afpt')).toBe(true)
    expect(isPublicTestnet('afpm')).toBe(false)
    expect(isPublicTestnet('unknown' as any)).toBe(false)
  }
  finally {

    networkIdList.splice(0, networkIdList.length, ...visible)
  }
})

it('matches the bundled Musashi chain before installing the new profile', async () => {

  const identity              = networkIdentities.musashi!
  const original              = testnetProfile('musashi', {
    ...profile, initialEra: 7, genesis: GenesisStore.musashi,
    genesisHashes: {
      ...profile.genesisHashes,
      byron:                  identity.byronGenesis,
      shelley:                identity.shelleyGenesis,
      conway:                 '4eed0a59ce416b2312635588806088fe088d79046b24da37b3e8bd6d9e63c1f1',
      dijkstra:               identity.dijkstraGenesis,
    },
  })

  expect(await testnetProfileHash(original)).toBe(compiledTestnetHashes.musashi)
})

it('uses the Byron epoch size until the configured Shelley transition', () => {

  const genesis               = GenesisStore.preview
  const { byron, shelley, alonzo, conway } = profile.genesisHashes

  configureTestnet('preview', {
    version: 1, network: 'preview', decoder: 'pre-dijkstra', initialEra: 0, shelleyTransitionEpoch: 1,
    genesis, genesisHashes: { byron, shelley, alonzo, conway },
  })

  const tip                   = createIChainTip('preview')
  const size                  = genesis.byron.protocolConsts.k * 10

  updateChainTip('preview', tip, { ...tip, epochNo: 0, epochSlot: size / 2 })
  expect(tip.epochSlots).toBe(size)
  expect(tip.epochPercent).toBe(50)
  updateChainTip('preview', tip, { ...tip, epochNo: 1, epochSlot: 0 })
  expect(tip.epochSlots).toBe(genesis.shelley.epochLength)
})

it('limits configuration to known public testnets and supported protocols', () => {

  for (const id of ['mainnet', 'afpm', 'afvm', 'devnet'] as const) {

    expect(isPublicTestnet(id)).toBe(false)
    expect(() => configureTestnet(id, { ...profile, network: id })).toThrow()
  }

  for (const id of ['preprod', 'preview', 'afpt', 'afvt', 'guild', 'sancho', 'musashi', 'dijkstra'] as const) {

    expect(isPublicTestnet(id)).toBe(true)
  }

  for (const override of [{ version: 2 }, { network: 'preview' }, { decoder: 'pre-dijkstra' }, { initialEra: 9 },
    { genesisHashes: { ...profile.genesisHashes, conway: null } }, { initialEra: 1 }, { shelleyTransitionEpoch: 5 }, { shelleyTransitionEpoch: -1 }]) {

    expect(() => testnetProfile('musashi', { ...profile, ...override })).toThrow()
  }

  for (const override of [{ systemStart: '2026-12-03T00:00:00Z' }, { networkMagic: 165 }, { networkId: 'Mainnet' },
    { epochLength: 0 }, { slotLength: 0 }, { slotLength: Infinity }]) {

    const genesis             = { ...profile.genesis, shelley: { ...profile.genesis.shelley, ...override } }

    expect(() => configureTestnet('musashi', { ...profile, genesis })).toThrow()
  }
})

it('hashes stable, reduced data including every genesis, era and timing field', async () => {

  const hash                  = await testnetProfileHash(profile)

  expect(await testnetProfileHash(testnetProfile('musashi', JSON.parse(JSON.stringify(profile))))).toBe(hash)
  expect(await testnetProfileHash({ ...profile, genesisHashes: { ...profile.genesisHashes, conway: '1'.repeat(64) } })).not.toBe(hash)
  expect(await testnetProfileHash({ ...profile, genesis: { ...profile.genesis, shelley: { ...profile.genesis.shelley, slotLength: 2 } } })).not.toBe(hash)
})

it('installs the Musashi clock and all history pins together without changing another chain', () => {

  const mainnet               = networkIdentities.mainnet
  const previous              = getTimestampFromSlot('musashi', 0)

  expect(previous).toBe(Date.UTC(2026, 11, 3))
  configureTestnet('musashi', profile)
  configureTestnet('musashi', profile)
  expect(networkIdentities.musashi?.byronGenesis).toBe(profile.genesisHashes.byron)
  expect(networkIdentities.musashi?.shelleyGenesis).toBe(profile.genesisHashes.shelley)
  expect(networkIdentities.musashi?.dijkstraGenesis).toBe(profile.genesisHashes.dijkstra)
  expect(getTimestampFromSlot('musashi', 21600)).toBe(Date.UTC(2026, 11, 18, 6))
  expect(getEpochFromSlot('musashi', 21600)).toBe(1)
  expect(networkIdentities.mainnet).toBe(mainnet)
  expect(networkShelleyTransitionEpoch.preprod).toBe(4)
  expect(() => configureTestnet('musashi', { ...profile, initialEra: 7 })).toThrow(/Restart/)
})
