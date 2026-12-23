import { activeTestnet }      from '../network/testnet/registry'

export const NETWORK_ID       = {

  MAINNET:                    'mainnet',
  // Retired. Reserve the identifier and storage index for existing records.
  GUILD:                      'guild',
  SANCHO:                     'sancho',
  PREPROD:                    'preprod',
  PREVIEW:                    'preview',
  MUSASHI:                    'musashi',
  QUANTUM_DINGO:              'quantum-dingo',
  DIJKSTRA:                   'dijkstra',
  DEVNET:                     'devnet',
  AFVT:                       'afvt',
  AFVM:                       'afvm',
  AFPT:                       'afpt',
  AFPM:                       'afpm'
} as const

export type NetworkId         = typeof NETWORK_ID[keyof typeof NETWORK_ID]

export const networkIdList    = <NetworkId[]>[
  NETWORK_ID.MAINNET,
  NETWORK_ID.PREPROD,
  NETWORK_ID.PREVIEW,
  NETWORK_ID.MUSASHI,
  NETWORK_ID.DIJKSTRA,
  NETWORK_ID.QUANTUM_DINGO,
  NETWORK_ID.SANCHO,
  NETWORK_ID.AFVT,
  NETWORK_ID.AFVM,
  NETWORK_ID.AFPT,
  NETWORK_ID.AFPM
]

// Dedicated builds can still select this network after filtering the list.
export const enableQuantumDingo = () => {

  if (!networkIdList.includes(NETWORK_ID.QUANTUM_DINGO)) {

    networkIdList.push(NETWORK_ID.QUANTUM_DINGO)
  }

  return NETWORK_ID.QUANTUM_DINGO
}

export const networkIdx: Record<NetworkId, number> = {

  [NETWORK_ID.MAINNET]:       0,
  [NETWORK_ID.SANCHO]:        1,
  [NETWORK_ID.GUILD]:         2,
  [NETWORK_ID.PREPROD]:       4,
  [NETWORK_ID.PREVIEW]:       5,
  [NETWORK_ID.MUSASHI]:       10,
  [NETWORK_ID.QUANTUM_DINGO]: 13,
  [NETWORK_ID.DIJKSTRA]:      11,
  [NETWORK_ID.DEVNET]:        12,
  [NETWORK_ID.AFVT]:          6,
  [NETWORK_ID.AFVM]:          7,
  [NETWORK_ID.AFPT]:          8,
  [NETWORK_ID.AFPM]:          9,
}

export const networkGroups: Record<string, NetworkId[]> = {

  Cardano:                    [ NETWORK_ID.MAINNET, NETWORK_ID.PREPROD, NETWORK_ID.PREVIEW, NETWORK_ID.SANCHO, NETWORK_ID.MUSASHI, NETWORK_ID.DIJKSTRA, NETWORK_ID.QUANTUM_DINGO ],
  APEX:                       [ NETWORK_ID.AFVT, NETWORK_ID.AFVM, NETWORK_ID.AFPT, NETWORK_ID.AFPM ],
}

export const networkShelleyTransitionEpoch: Record<NetworkId, number> = {

  [NETWORK_ID.MAINNET]:       208,
  [NETWORK_ID.SANCHO]:        0,
  [NETWORK_ID.GUILD]:         2,
  [NETWORK_ID.PREPROD]:       4,
  [NETWORK_ID.PREVIEW]:       0,
  [NETWORK_ID.MUSASHI]:       0,
  [NETWORK_ID.QUANTUM_DINGO]: 0,
  [NETWORK_ID.DIJKSTRA]:      0,
  [NETWORK_ID.DEVNET]:        0,
  [NETWORK_ID.AFVT]:          2,
  [NETWORK_ID.AFVM]:          4,
  [NETWORK_ID.AFPT]:          0,
  [NETWORK_ID.AFPM]:          2
}

for (const id of networkIdList) {

  const initial               = networkShelleyTransitionEpoch[id]

  Object.defineProperty(networkShelleyTransitionEpoch, id, {
    enumerable:               true,
    get:                      () => activeTestnet(id)?.profile.shelleyTransitionEpoch ?? initial,
  })
}

export const networkAddressPrefix: Record<NetworkId, string> = {

  [NETWORK_ID.MAINNET]:       'addr',
  [NETWORK_ID.SANCHO]:        'addr_test',
  [NETWORK_ID.GUILD]:         'addr_test',
  [NETWORK_ID.PREPROD]:       'addr_test',
  [NETWORK_ID.PREVIEW]:       'addr_test',
  [NETWORK_ID.MUSASHI]:       'addr_test',
  [NETWORK_ID.QUANTUM_DINGO]: 'addr_test',
  [NETWORK_ID.DIJKSTRA]:      'addr_test',
  [NETWORK_ID.DEVNET]:        'addr_test',
  [NETWORK_ID.AFVT]:          'addr',
  [NETWORK_ID.AFVM]:          'addr',
  [NETWORK_ID.AFPT]:          'addr_test',
  [NETWORK_ID.AFPM]:          'addr'
}

export const networkStakeAddressPrefix: Record<NetworkId, string> = {

  [NETWORK_ID.MAINNET]:       'stake',
  [NETWORK_ID.SANCHO]:        'stake_test',
  [NETWORK_ID.GUILD]:         'stake_test',
  [NETWORK_ID.PREPROD]:       'stake_test',
  [NETWORK_ID.PREVIEW]:       'stake_test',
  [NETWORK_ID.MUSASHI]:       'stake_test',
  [NETWORK_ID.QUANTUM_DINGO]: 'stake_test',
  [NETWORK_ID.DIJKSTRA]:      'stake_test',
  [NETWORK_ID.DEVNET]:        'stake_test',
  [NETWORK_ID.AFVT]:          'stake',
  [NETWORK_ID.AFVM]:          'stake',
  [NETWORK_ID.AFPT]:          'stake_test',
  [NETWORK_ID.AFPM]:          'stake'
}

export const networkCurrencyCode: Record<NetworkId, string> = {

  [NETWORK_ID.MAINNET]:       'ADA',
  [NETWORK_ID.SANCHO]:        'tADA',
  [NETWORK_ID.GUILD]:         'tADA',
  [NETWORK_ID.PREPROD]:       'tADA',
  [NETWORK_ID.PREVIEW]:       'tADA',
  [NETWORK_ID.MUSASHI]:       'tADA',
  [NETWORK_ID.QUANTUM_DINGO]: 'tADA',
  [NETWORK_ID.DIJKSTRA]:      'tADA',
  [NETWORK_ID.DEVNET]:        'tADA',
  [NETWORK_ID.AFVT]:          'tAP3X',
  [NETWORK_ID.AFVM]:          'AP3X',
  [NETWORK_ID.AFPT]:          'tAP3X',
  [NETWORK_ID.AFPM]:          'AP3X'
}

export const networkCurrencySymbol: Record<NetworkId, string> = {

  [NETWORK_ID.MAINNET]:       '₳',
  [NETWORK_ID.SANCHO]:        't₳',
  [NETWORK_ID.GUILD]:         't₳',
  [NETWORK_ID.PREPROD]:       't₳',
  [NETWORK_ID.PREVIEW]:       't₳',
  [NETWORK_ID.MUSASHI]:       't₳',
  [NETWORK_ID.QUANTUM_DINGO]: 't₳',
  [NETWORK_ID.DIJKSTRA]:      't₳',
  [NETWORK_ID.DEVNET]:        't₳',
  [NETWORK_ID.AFVT]:          'tÂ',
  [NETWORK_ID.AFVM]:          'Â',
  [NETWORK_ID.AFPT]:          'tÂ',
  [NETWORK_ID.AFPM]:          'Â'
}

export const isSupportedNetworkId     = (id?: string | null): id is NetworkId => networkIdList.includes(id as NetworkId)

export const getNetworkId             = (id: string): number => {

  switch (id) {

    case NETWORK_ID.MAINNET:  return 1
    case NETWORK_ID.SANCHO:   return 0
    case NETWORK_ID.GUILD:    return 0
    case NETWORK_ID.PREPROD:  return 0
    case NETWORK_ID.PREVIEW:  return 0
    case NETWORK_ID.MUSASHI:  return 0
    case NETWORK_ID.QUANTUM_DINGO: return 0
    case NETWORK_ID.DIJKSTRA: return 0
    case NETWORK_ID.DEVNET:   return 0
    case NETWORK_ID.AFVT:     return 1
    case NETWORK_ID.AFVM:     return 1
    case NETWORK_ID.AFPT:     return 0
    case NETWORK_ID.AFPM:     return 1
  }

  throw new Error('Error: INetwork.getNetworkId: unknown network: ' + id)
}

export const getNetworkDecimals       = (id: NetworkId): number => {

  switch (id) {

    case NETWORK_ID.SANCHO:   return 6
    default:                  return 6
  }
}

export const isTestnetNetwork         = (networkId: NetworkId): boolean => {

  switch (networkId) {

    case NETWORK_ID.MAINNET:  return false
    case NETWORK_ID.GUILD:    return true
    case NETWORK_ID.SANCHO:   return true
    case NETWORK_ID.PREPROD:  return true
    case NETWORK_ID.PREVIEW:  return true
    case NETWORK_ID.MUSASHI:  return true
    case NETWORK_ID.QUANTUM_DINGO: return true
    case NETWORK_ID.DIJKSTRA: return true
    case NETWORK_ID.DEVNET:   return true
    case NETWORK_ID.AFVT:     return true
    case NETWORK_ID.AFVM:     return false
    case NETWORK_ID.AFPT:     return true
    case NETWORK_ID.AFPM:     return false
    default:                  return false
  }
}

//@deprecated
export const isCustomNetwork          = (networkId: NetworkId): boolean => !isTestnetNetwork(networkId) && networkId !== NETWORK_ID.MAINNET

export const getNetworkCurrencyCode   = (id: NetworkId): string => networkCurrencyCode[id]   || '-'
export const getNetworkCurrencySymbol = (id: NetworkId): string => networkCurrencySymbol[id] || '?'

// Descriptive classification; availability follows the advertised network map.
export const isDevelopmentNetwork = (id: string): boolean => id === NETWORK_ID.QUANTUM_DINGO || id === NETWORK_ID.MUSASHI || id === NETWORK_ID.DIJKSTRA || id === NETWORK_ID.DEVNET
