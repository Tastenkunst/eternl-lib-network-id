import {
  describe,
  expect,
  it,
}                             from 'vitest'

import {
  getCalculatedSlotFromBlockTime,
  getEpochFromSlot,
  getEpochStart,
  getLastSlotOfEpoch,
  getTimestampFromSlot,
}                             from './chain'
import {
  NETWORK_ID,
  networkIdList,
  networkShelleyTransitionEpoch,
}                             from './types/NetworkId'

describe('inclusive epoch boundaries', () => {

  it.each(networkIdList)('round trips the first and last slot on %s', network => {

    const transition          = networkShelleyTransitionEpoch[network]

    for (const epoch of new Set([0, Math.max(0, transition - 1), transition, transition + 1, 500])) {

      const { slotNumber, timestamp } = getEpochStart(network, epoch)
      const end               = getLastSlotOfEpoch(network, epoch)

      expect(getEpochFromSlot(network, slotNumber)).toBe(epoch)
      expect(getEpochFromSlot(network, end)).toBe(epoch)
      expect(getEpochFromSlot(network, end + 1)).toBe(epoch + 1)
      expect(getCalculatedSlotFromBlockTime(network, timestamp)).toBe(slotNumber)
      expect(getCalculatedSlotFromBlockTime(network, timestamp - 1)).toBe(slotNumber - 1)
      expect(getTimestampFromSlot(network, slotNumber)).toBe(timestamp)
    }
  })

  it('keeps the last Byron slot immediately before the first Shelley slot', () => {

    expect(getLastSlotOfEpoch('mainnet', 207)).toBe(4492799)
    expect(getEpochStart('mainnet', 208)).toEqual({ slotNumber: 4492800, timestamp: 1596059091000 })
    expect(getLastSlotOfEpoch('mainnet', 208)).toBe(4924799)
    expect(getCalculatedSlotFromBlockTime('mainnet', new Date(1596059090999))).toBe(4492799)
    expect(getCalculatedSlotFromBlockTime('mainnet', '2020-07-29T21:44:51Z')).toBe(4492800)
  })
})

describe('historical slot epochs', () => {

  it.each([
    [0, 0],
    [1, 0],
    [21599, 0],
    [21600, 1],
    [4492799, 207],
    [4492800, 208],
    [4924799, 208],
    [4924800, 209],
    [53308799, 320],
    [53308800, 321],
  ])('maps mainnet slot %i to epoch %i', (slot, epoch) => {

    expect(getEpochFromSlot(NETWORK_ID.MAINNET, slot)).toBe(epoch)
  })

  it('handles the shorter preprod Byron prefix', () => {

    expect(getEpochFromSlot(NETWORK_ID.PREPROD, 86399)).toBe(3)
    expect(getEpochFromSlot(NETWORK_ID.PREPROD, 86400)).toBe(4)
    expect(getEpochFromSlot(NETWORK_ID.PREPROD, 518400)).toBe(5)
  })

  it('keeps networks that start in Shelley on their own epoch length', () => {

    expect(getEpochFromSlot(NETWORK_ID.MUSASHI, 21599)).toBe(0)
    expect(getEpochFromSlot(NETWORK_ID.MUSASHI, 21600)).toBe(1)
    expect(getEpochFromSlot(NETWORK_ID.PREVIEW, 86400)).toBe(1)
  })

  it('uses Vector mainnet epoch four and keeps Vector testnet at epoch two', () => {

    // Public relay transition pairs captured on 9 November 2026:
    // AFVM last Byron slot 85717 -> first Shelley slot 86412.
    // AFVT last Byron slot 43199 -> first Shelley slot 43200.
    for (const [slot, epoch] of [[43199, 1], [43200, 2], [64800, 3], [85717, 3],
      [86399, 3], [86400, 4], [86412, 4], [172799, 4], [172800, 5]] as const) {

      expect(getEpochFromSlot(NETWORK_ID.AFVM, slot)).toBe(epoch)
    }

    for (const [slot, epoch] of [[43199, 1], [43200, 2], [129599, 2], [129600, 3]] as const) {

      expect(getEpochFromSlot(NETWORK_ID.AFVT, slot)).toBe(epoch)
    }
  })
})
