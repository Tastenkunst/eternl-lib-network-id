import { expect, it }         from 'vitest'

import {
  enableQuantumDingo,
  getEpochFromSlot,
  getNetworkId,
  getNetworkMagic,
  getTimestampFromSlot,
  isSupportedNetworkId,
  networkIdentities,
  networkIdList,
  networkIdx,
}                             from '../../index'

it('requires explicit selection and keeps the magic-165 launch distinct from Musashi', () => {

  expect(isSupportedNetworkId('quantum-dingo')).toBe(false)

  const id                    = enableQuantumDingo()

  enableQuantumDingo()
  expect(networkIdList.filter(value => value === id)).toHaveLength(1)
  expect(networkIdx[id]).toBe(13)
  expect(getNetworkMagic(id)).toBe(165)
  expect(getNetworkId(id)).toBe(0)
  expect(networkIdentities[id]?.decoderProfile).toBe('dijkstra')
  expect(networkIdentities[id]?.shelleyGenesis).not.toBe(networkIdentities.musashi?.shelleyGenesis)
  expect(getEpochFromSlot(id, 86399)).toBe(0)
  expect(getEpochFromSlot(id, 86400)).toBe(1)
  expect(getTimestampFromSlot(id, 0)).toBe(Date.parse('2026-12-18T08:56:32Z'))
})
