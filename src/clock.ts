import { now }                from '@eternl/tools/lib/time'

import {
  getCalculatedSlotFromBlockTime,
  getEpochFromSlot,
  getEpochStart,
  getShelley,
}                             from './epochs'
import { type IChainTip }     from './types/IChainTip'
import { type NetworkId }     from './types/NetworkId'

export const getCalculatedChainTip = (id: NetworkId): number =>
  getCalculatedSlotFromBlockTime(id, now())

export const getCalculatedEpoch = (id: NetworkId): number =>
  getEpochFromSlot(id, getCalculatedChainTip(id))

export const getCalculatedEpochSlot = (id: NetworkId): number => {

  const slot                  = getCalculatedChainTip(id)
  const epoch                 = getEpochFromSlot(id, slot)

  return slot - getEpochStart(id, epoch).slotNumber
}

export const updateChainTip   = (id: NetworkId, chainTip: IChainTip, data: IChainTip): IChainTip => {

  const shelley               = getShelley(id)

  const calcTip               = getCalculatedChainTip(id)

  chainTip.blockNo            = data.blockNo
  chainTip.slotNo             = data.slotNo

  chainTip.epochNo            = data.epochNo
  chainTip.epochSlot          = data.epochSlot
  chainTip.epochSlots         = shelley.epochLength
  chainTip.epochPercent       = parseFloat(((chainTip.epochSlot / chainTip.epochSlots) * 100).toFixed(2))
  chainTip.syncProgress       = Math.round((chainTip.slotNo / calcTip) * 10000) / 100

  chainTip.onTip              = (calcTip - chainTip.slotNo) < 300 // Preserve the existing 300-slot threshold.

  return chainTip
}
