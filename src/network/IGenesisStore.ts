export interface IShelley {

  activeSlotsCoeff:           number
  epochLength:                number
  maxKESEvolutions:           number
  maxLovelaceSupply:          number
  networkId:                  string
  networkMagic:               number
  securityParam:              number
  slotLength:                 number
  slotsPerKESPeriod:          number
  systemStart:                string
  updateQuorum:               number
}

export interface IBlockVersionData {

  slotDuration:               string
  maxBlockSize:               string
  maxHeaderSize:              string
  maxTxSize:                  string
  maxProposalSize:            string
}

export interface IProtocolConsts {

  k:                          number
  protocolMagic:              number
}

export interface IByron {

  startTime:                  number
  blockVersionData:           IBlockVersionData
  protocolConsts:             IProtocolConsts
}

export interface IGenesisStore {

  shelley:                    IShelley
  byron:                      IByron
}
