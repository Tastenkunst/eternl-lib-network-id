import {
  describe,
  expect,
  it,
}                             from 'vitest'

import {
  getDateIdFromSlot,
  getEpochFromSlot,
  getEpochLength,
  getNetworkCurrencyCode,
  getNetworkCurrencySymbol,
  getNetworkDecimals,
  getNetworkId,
  getNetworkMagic,
  getShelley,
  getSlotFromDateId,
  getTimestampFromSlot,
  isCustomNetwork,
  isDevelopmentNetwork,
  isSupportedNetworkId,
  isTestnetNetwork,
  NETWORK_ID,
  networkAddressPrefix,
  networkCurrencyCode,
  networkCurrencySymbol,
  networkGroups,
  networkIdList,
  networkIdx,
  networkStakeAddressPrefix,
}                             from './index'
import { DIJKSTRA }           from './network/dijkstra/profile'
import { MUSASHI }            from './network/musashi/profile'

describe('network-id', () => {

  it('defines stable network constants and list', () => {

    const allNetworkIds      = Object.values(NETWORK_ID)

    expect(allNetworkIds).toHaveLength(13)
    expect(networkIdx.guild).toBe(2)
    expect(networkGroups.Cardano).not.toContain('guild')
    expect(isSupportedNetworkId('guild')).toBe(false)
    expect(new Set(allNetworkIds.filter(id => id !== 'devnet' && id !== 'guild'))).toEqual(new Set(networkIdList))
  })

  it('has metadata maps for every supported network', () => {

    for (const networkId of networkIdList) {

      expect(networkIdx[networkId]).toBeTypeOf('number')
      expect(networkAddressPrefix[networkId]).toBeTypeOf('string')
      expect(networkStakeAddressPrefix[networkId]).toBeTypeOf('string')
      expect(networkCurrencyCode[networkId]).toBeTypeOf('string')
      expect(networkCurrencySymbol[networkId]).toBeTypeOf('string')
    }
  })

  it('validates supported network ids', () => {

    expect(isSupportedNetworkId(NETWORK_ID.MAINNET)).toBe(true)
    expect(isSupportedNetworkId(NETWORK_ID.PREVIEW)).toBe(true)
    expect(isSupportedNetworkId('unknown')).toBe(false)
    expect(isSupportedNetworkId(undefined)).toBe(false)
    expect(isSupportedNetworkId(null)).toBe(false)
  })

  it('maps network ids and throws for unknown networks', () => {

    expect(getNetworkId(NETWORK_ID.MAINNET)).toBe(1)
    expect(getNetworkId(NETWORK_ID.PREPROD)).toBe(0)
    expect(getNetworkId(NETWORK_ID.AFVM)).toBe(1)
    expect(() => getNetworkId('unknown')).toThrow('unknown network')
  })

  it('pins Musashi to its own genesis, epoch boundaries and testnet address discriminator', () => {

    const id                  = NETWORK_ID.MUSASHI

    expect(id).toBe('musashi')
    expect(MUSASHI.decoderProfile).toBe('dijkstra')
    expect(networkIdx[id]).toBe(10)
    expect(getNetworkMagic(id)).toBe(164)
    expect(getNetworkId(id)).toBe(0)
    expect(isTestnetNetwork(id)).toBe(true)
    expect(isDevelopmentNetwork(id)).toBe(true)
    expect(isDevelopmentNetwork(NETWORK_ID.PREPROD)).toBe(false)
    expect(getTimestampFromSlot(id, 0)).toBe(Date.parse('2026-12-03T00:00:00Z'))
    expect(getTimestampFromSlot(id, 21600)).toBe(Date.parse('2026-12-03T06:00:00Z'))
    expect(getEpochLength(id)).toBe(21600)
    expect(getEpochFromSlot(id, 21599)).toBe(0)
    expect(getEpochFromSlot(id, 21600)).toBe(1)
    expect(networkAddressPrefix[id]).toBe('addr_test')
    expect(networkStakeAddressPrefix[id]).toBe('stake_test')
  })

  it('returns expected network classifiers', () => {

    expect(getNetworkDecimals(NETWORK_ID.MAINNET)).toBe(6)
    expect(getNetworkDecimals(NETWORK_ID.SANCHO)).toBe(6)

    expect(isTestnetNetwork(NETWORK_ID.MAINNET)).toBe(false)
    expect(isTestnetNetwork(NETWORK_ID.PREVIEW)).toBe(true)
    expect(isTestnetNetwork(NETWORK_ID.AFVM)).toBe(false)

    expect(isCustomNetwork(NETWORK_ID.MAINNET)).toBe(false)
    expect(isCustomNetwork(NETWORK_ID.AFVM)).toBe(true)
  })

  it('returns currency metadata with fallback values', () => {

    expect(getNetworkCurrencyCode(NETWORK_ID.MAINNET)).toBe(networkCurrencyCode[NETWORK_ID.MAINNET])
    expect(getNetworkCurrencySymbol(NETWORK_ID.PREPROD)).toBe(networkCurrencySymbol[NETWORK_ID.PREPROD])

    // @ts-expect-error Unknown ids from untyped callers use the fallback.
    expect(getNetworkCurrencyCode('unknown')).toBe('-')
    // @ts-expect-error Unknown ids from untyped callers use the fallback.
    expect(getNetworkCurrencySymbol('unknown')).toBe('?')
  })

  it('computes inclusive Sydney month and year boundaries independently', () => {

    for (const [month, start, end] of [
      [0, '2025-12-31T13:00:00Z', '2026-12-31T12:59:59Z'],
      [4, '2026-03-31T13:00:00Z', '2026-04-30T13:59:59Z'],
      [10, '2026-09-30T14:00:00Z', '2026-10-31T12:59:59Z'],
    ] as const) {

      const date              = { year: 2026, month, day: 0, timezone: 'Australia/Sydney' }

      expect(getTimestampFromSlot('mainnet', getSlotFromDateId('mainnet', date))).toBe(Date.parse(start))
      expect(getTimestampFromSlot('mainnet', getSlotFromDateId('mainnet', date, true))).toBe(Date.parse(end))
    }
  })

  it('maps the reported mainnet transaction slot to its UTC timestamp', () => {

    const timestamp          = getTimestampFromSlot(NETWORK_ID.MAINNET, 194525828)

    expect(new Date(timestamp).toISOString()).toBe('2026-08-07T08:41:59.000Z')
    expect(getDateIdFromSlot(NETWORK_ID.MAINNET, 194525828, 'UTC')).toMatchObject({
      year:                 2026,
      month:                8,
      day:                  7
    })
  })

  it('registers Dijkstranet independently with daily epochs and testnet addresses', () => {

    const id                    = NETWORK_ID.DIJKSTRA

    expect(id).toBe('dijkstra')
    expect(DIJKSTRA.id).toBe(id)
    expect(DIJKSTRA.bootstrapPeers).toEqual(['dijkstra-node.play.dev.cardano.org:3001'])
    expect(networkIdx[id]).toBe(11)
    expect(networkIdx.musashi).toBe(10)
    expect(isSupportedNetworkId(id)).toBe(true)
    expect(isDevelopmentNetwork(id)).toBe(true)
    expect(isTestnetNetwork(id)).toBe(true)
    expect(getNetworkId(id)).toBe(0)
    expect(getShelley(id)).toMatchObject({ networkMagic: 6, epochLength: 86400, slotLength: 1 })
    expect(getEpochFromSlot(id, 86399)).toBe(0)
    expect(getEpochFromSlot(id, 86400)).toBe(1)
  })
})
