import { type NetworkId }     from './NetworkId'

export interface IChainTip {

  networkId:                  NetworkId | null
  network:                    NetworkId | null

  blockNo:                    number
  slotNo:                     number

  epochNo:                    number
  epochSlot:                  number
  epochSlots:                 number
  epochPercent:               number

  syncProgress:               number
  onTip:                      boolean
  serverTime:                 number
}

export const createIChainTip = (networkId: NetworkId | null): IChainTip => {

  return {

    networkId:                networkId,
    network:                  networkId,

    blockNo:                  0,
    slotNo:                   0,

    epochNo:                  0,
    epochSlot:                0,
    epochSlots:               0,
    epochPercent:             0.0,

    syncProgress:             0.0,
    onTip:                    false,
    serverTime:               0
  }
}
