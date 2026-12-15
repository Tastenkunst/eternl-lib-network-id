import { GenesisStore }       from './network/GenesisStore'
import { type NetworkId }     from './types/NetworkId'

export {
  type NetworkId,
  getNetworkId,
  NETWORK_ID,
  networkAddressPrefix,
  networkStakeAddressPrefix,
}                             from './types/NetworkId'

export const getNetworkMagic  = (networkId: NetworkId): number => GenesisStore[networkId].shelley.networkMagic
