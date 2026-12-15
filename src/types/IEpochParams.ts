import { type NetworkId }     from './NetworkId'

export interface IProtocolVersion {

  major:                      number
  minor:                      number
}

export interface IEpochParams {

  networkId:                  NetworkId
  protocolVersion:            IProtocolVersion

  utxoCostPerSize:            number
  maxValueSize:               number
  maxTxSize:                  number
  txFeePerByte:               number
  txFeeFixed:                 number
  stakePoolDeposit:           number
  stakeAddressDeposit:        number

  isAtLeastBabbageEra?:       boolean
  isAtLeastConwayEra?:        boolean
  isAtLeastConwayEra2?:       boolean
}
