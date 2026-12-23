import {
  type NetworkId,
  isTestnetNetwork,
}                             from '../../types/NetworkId'
import { GenesisStore }       from '../GenesisStore'
import { type NetworkIdentity } from '../identity'
import { type IGenesisStore } from '../IGenesisStore'

import {
  activeTestnet,
  registerTestnet,
}                             from './registry'

export type TestnetProfile = Readonly<{
  version:                    1
  network:                    NetworkId
  decoder:                    'pre-dijkstra' | 'dijkstra'
  initialEra:                 number
  shelleyTransitionEpoch:      number
  firstBlock?:                string
  genesisHashes:              Readonly<{ byron: string, shelley: string, alonzo: string, conway: string, dijkstra?: string }>
  genesis:                    IGenesisStore
}>

export const isPublicTestnet  = (id: NetworkId) =>
  id !== 'devnet' && id !== 'guild' && isTestnetNetwork(id)

// SHA-256 of the canonical v1 profile shipped with each pinned public testnet.
// Networks without a compiled identity always require discovery on first use.
export const compiledTestnetHashes: Readonly<Partial<Record<NetworkId, string>>> = Object.freeze({
  preprod:                    '1fc993c40479887b5fb4fd31f2fc4dad1e6183f5e4f36146ba9519a570289841',
  preview:                    'e5104bc22188a75f4f2721a03a360f95058d66eea58de9ce163a6f6145d1e560',
  musashi:                    '4a6862d6141b146990a81d280da67742aac45398836d31f77e2137eaefe03935',
  'quantum-dingo':            '749c67e56687720afabf50469a9652f200a218b6360f9ea02bc70db5d8329b84',
  dijkstra:                   'eff0dded726befc2d9cc298c31dfd4a0e1cee4d37f08dc753299c9b3e416313e',
  afpt:                       'e58c52a1607c8d68ad9eb5b9e64304a38db82743a24b6fb71552d2c6c94590c2',
  afvt:                       '33e4f7f441f1903a9ba9d238e7903b96cfc3ec6526b2c37365d1d3048f457e74',
})

const invalid                 = (): never => { throw new Error('Invalid or unsupported testnet genesis profile') }

const positive                = (value: number, max = Number.MAX_SAFE_INTEGER) =>
  Number.isSafeInteger(value) && value > 0 && value <= max ? value : invalid()

const decimal                 = (value: string) =>
  typeof value === 'string' && /^[1-9][0-9]{0,14}$/.test(value) ? value : invalid()

const digest                  = (value?: string) =>
  typeof value === 'string' && /^[0-9a-f]{64}$/.test(value) ? value : invalid()

// Project only fields consumed by the wallet. Fixed field order is also the v1
// wire encoding for the digest, independently of upstream JSON key order.
export const testnetProfile   = (id: NetworkId, input: unknown): TestnetProfile => {

  const data                  = input as TestnetProfile
  const byron                 = data?.genesis?.byron
  const shelley               = data?.genesis?.shelley
  const sizes                 = byron?.blockVersionData
  const hashes                = data?.genesisHashes

  if (!isPublicTestnet(id) || data?.version !== 1 || data.network !== id || !byron || !shelley || !sizes || !hashes) return invalid()

  const expected              = GenesisStore[id].shelley
  const quantum               = id === 'quantum-dingo'
  const dijkstra              = quantum || id === 'musashi' || id === 'dijkstra'
  const start                 = byron.startTime
  const transition            = data.shelleyTransitionEpoch

  if (data.decoder !== (dijkstra ? 'dijkstra' : 'pre-dijkstra') || (!dijkstra && hashes.dijkstra !== undefined) ||
    (quantum ? data.initialEra !== 8 : data.firstBlock !== undefined) ||
    !Number.isSafeInteger(data.initialEra) || data.initialEra < 0 || data.initialEra === 1 || data.initialEra > (dijkstra ? 8 : 7) ||
    !Number.isSafeInteger(transition) || transition < 0 || transition > 10000 || (transition > 0) !== (data.initialEra === 0) ||
    Number(sizes.slotDuration) > 3600000 ||
    !Number.isSafeInteger(start * 1000 + transition * byron.protocolConsts?.k * 10 * Number(sizes.slotDuration)) ||
    shelley.networkId !== expected.networkId || shelley.networkMagic !== expected.networkMagic ||
    byron.protocolConsts?.protocolMagic !== expected.networkMagic ||
    !Number.isSafeInteger(start) || start <= 0 || typeof shelley.systemStart !== 'string' ||
    Date.parse(shelley.systemStart) !== start * 1000 ||
    typeof shelley.activeSlotsCoeff !== 'number' || !(shelley.activeSlotsCoeff > 0 && shelley.activeSlotsCoeff <= 1) ||
    typeof shelley.slotLength !== 'number' || !Number.isSafeInteger(shelley.slotLength * 1000) ||
    shelley.slotLength <= 0 || shelley.slotLength > 3600 ||
    typeof shelley.maxLovelaceSupply !== 'number' || !Number.isInteger(shelley.maxLovelaceSupply) ||
    shelley.maxLovelaceSupply <= 0 || shelley.maxLovelaceSupply > 1e20) return invalid()

  return Object.freeze({
    version:                  1,
    network:                  id,
    decoder:                  data.decoder,
    initialEra:               data.initialEra,
    shelleyTransitionEpoch:    transition,
    ...(quantum ? { firstBlock: digest(data.firstBlock) } : {}),
    genesisHashes:            Object.freeze({
      byron:                  digest(hashes.byron),
      shelley:                digest(hashes.shelley),
      alonzo:                 digest(hashes.alonzo),
      conway:                 digest(hashes.conway),
      ...(dijkstra ? { dijkstra: digest(hashes.dijkstra) } : {}),
    }),
    genesis:                  Object.freeze({
      byron:                  Object.freeze({
        startTime:            start,
        protocolConsts:       Object.freeze({ k: positive(byron.protocolConsts.k, 100000), protocolMagic: expected.networkMagic }),
        blockVersionData:     Object.freeze({
          slotDuration:       decimal(sizes.slotDuration),
          maxBlockSize:       decimal(sizes.maxBlockSize),
          maxHeaderSize:      decimal(sizes.maxHeaderSize),
          maxTxSize:          decimal(sizes.maxTxSize),
          maxProposalSize:    decimal(sizes.maxProposalSize),
        }),
      }),
      shelley:                Object.freeze({
        activeSlotsCoeff:     shelley.activeSlotsCoeff,
        epochLength:          positive(shelley.epochLength, 100000000),
        maxKESEvolutions:     positive(shelley.maxKESEvolutions),
        maxLovelaceSupply:    shelley.maxLovelaceSupply,
        networkId:            shelley.networkId,
        networkMagic:         shelley.networkMagic,
        securityParam:        positive(shelley.securityParam, 100000),
        slotLength:           shelley.slotLength,
        slotsPerKESPeriod:    positive(shelley.slotsPerKESPeriod),
        systemStart:          new Date(start * 1000).toISOString(),
        updateQuorum:         positive(shelley.updateQuorum),
      }),
    }),
  })
}

export const testnetIdentity  = (profile: TestnetProfile): NetworkIdentity => Object.freeze({
  name:                       profile.network,
  magic:                      profile.genesis.shelley.networkMagic,
  byronGenesis:               profile.genesisHashes.byron,
  shelleyGenesis:             profile.genesisHashes.shelley,
  ...(profile.decoder === 'dijkstra' ? {
    decoderProfile:           'dijkstra' as const,
    dijkstraGenesis:          profile.genesisHashes.dijkstra!,
  } : {}),
})

export const testnetProfileBytes = (profile: TestnetProfile) =>
  new TextEncoder().encode(JSON.stringify(testnetProfile(profile.network, profile)))

export const testnetProfileHash = async (profile: TestnetProfile) =>
  Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', testnetProfileBytes(profile))),
    byte => byte.toString(16).padStart(2, '0')).join('')

export const configureTestnet = (network: NetworkId, input: unknown) => {

  const profile               = testnetProfile(network, input)

  registerTestnet(profile, testnetIdentity(profile))
  return profile
}

// Only the validated, immutable profile installed in this realm can override
// a consumer's bundled launch parameters.
export const getTestnetProfile = (network: NetworkId) => activeTestnet(network)?.profile
