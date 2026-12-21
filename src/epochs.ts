import { GenesisStore }       from './network/GenesisStore'
import {
  type IByron,
  type IGenesisStore,
  type IShelley,
}                             from './network/IGenesisStore'
import {
  type NetworkId,
  networkShelleyTransitionEpoch,
}                             from './types/NetworkId'

export const getGenesis       = (networkId: NetworkId): IGenesisStore => GenesisStore[networkId]
export const getByron         = (networkId: NetworkId): IByron        => GenesisStore[networkId].byron
export const getShelley       = (networkId: NetworkId): IShelley      => GenesisStore[networkId].shelley
export const getEpochLength   = (networkId: NetworkId, epochNo?: number): number =>
  epochNo !== undefined && epochNo < networkShelleyTransitionEpoch[networkId]
    ? GenesisStore[networkId].byron.protocolConsts.k * 10
    : GenesisStore[networkId].shelley.epochLength
export const getNumEpochBlocks= (networkId: NetworkId): number        => getEpochLength(networkId) * GenesisStore[networkId].shelley.activeSlotsCoeff

// Calculate the transition in milliseconds. Both eras can have sub-second slots.
const timing                  = (id: NetworkId) => {

  const { byron, shelley }    = GenesisStore[id]
  const transition            = networkShelleyTransitionEpoch[id]
  const byronEpochLength      = byron.protocolConsts.k * 10
  const byronSlots            = transition * byronEpochLength
  const byronSlotMs           = Number(byron.blockVersionData.slotDuration)
  const startMs               = byron.startTime * 1000
  const transitionMs          = startMs + byronSlots * byronSlotMs
  const shelleySlotMs         = shelley.slotLength * 1000

  return { startMs, byronEpochLength, byronSlotMs, byronSlots, transition, transitionMs, shelleySlotMs, epochLength: shelley.epochLength }
}

export const getTimestampFromSlot = (networkId: NetworkId, slotNo: number): number => {

  const era                   = timing(networkId)

  if (slotNo < era.byronSlots && era.byronSlots > 0) {

    return era.startMs + slotNo * era.byronSlotMs
  }

  return era.transitionMs + (slotNo - era.byronSlots) * era.shelleySlotMs
}

/** Slot containing the timestamp. Dates before genesis retain signed offsets. */
export const getCalculatedSlotFromBlockTime = (networkId: NetworkId, timestamp: number | string | Date): number => {

  const ms                    = typeof timestamp === 'number' ? timestamp : new Date(timestamp).getTime()
  const era                   = timing(networkId)

  if (ms < era.transitionMs && era.byronSlots > 0) {

    return Math.floor((ms - era.startMs) / era.byronSlotMs)
  }

  return era.byronSlots + Math.floor((ms - era.transitionMs) / era.shelleySlotMs)
}

export const getEpochFromSlot = (networkId: NetworkId, slotNo: number): number => {

  const era                   = timing(networkId)

  if (slotNo < era.byronSlots && era.byronSlots > 0) {

    return Math.floor(slotNo / era.byronEpochLength)
  }

  return era.transition + Math.floor((slotNo - era.byronSlots) / era.epochLength)
}

const firstSlotOfEpoch        = (id: NetworkId, epoch: number) => {

  const era                   = timing(id)

  if (epoch < era.transition && era.transition > 0) {

    return epoch * era.byronEpochLength
  }

  return era.byronSlots + (epoch - era.transition) * era.epochLength
}

export const getLastSlotOfEpoch = (id: NetworkId, epochNo: number): number =>
  firstSlotOfEpoch(id, epochNo + 1) - 1

export const getEpochStart    = (id: NetworkId, epochNo: number) => {

  const slotNumber            = firstSlotOfEpoch(id, epochNo)

  return { slotNumber, timestamp: getTimestampFromSlot(id, slotNumber) }
}
