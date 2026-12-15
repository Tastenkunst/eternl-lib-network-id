import { networkIdList }      from '../../types/NetworkId'
import { type IGenesisStore } from '../IGenesisStore'
import { type NetworkIdentity } from '../identity'

export type DevnetProfile = Readonly<{
  genesis:                    IGenesisStore
  identity:                   NetworkIdentity & { name: 'devnet', decoderProfile: 'dijkstra' }
}>

let configured: DevnetProfile | undefined

const canonical               = (value: unknown): unknown => {

  if (Array.isArray(value))   { return value.map(canonical) }
  if (!value || typeof value !== 'object') { return value }

  return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b))
    .map(([key, item]) => [key, canonical(item)]))
}

const freeze                  = <T>(value: T): T => {

  if (value && typeof value === 'object') {

    Object.values(value).forEach(freeze)
    Object.freeze(value)
  }

  return value
}

// Registration is explicit, before any wallet/backend state is opened. Public
// network identities cannot be replaced, and one process cannot retarget a DB.
export const configureDevnet = (input: DevnetProfile): DevnetProfile => {

  const { identity, genesis } = input
  const { shelley, byron }    = genesis
  const start                = Date.parse(shelley.systemStart)

  if (identity.name !== 'devnet' || identity.decoderProfile !== 'dijkstra' || identity.magic !== 424242 ||
    shelley.networkMagic !== identity.magic || byron.protocolConsts.protocolMagic !== identity.magic ||
    shelley.networkId !== 'Testnet' || !Number.isSafeInteger(start) || start <= 0 || byron.startTime * 1000 !== start ||
    !Number.isSafeInteger(shelley.epochLength) || shelley.epochLength <= 0 || shelley.epochLength > 86400 ||
    !Number.isSafeInteger(shelley.securityParam) || shelley.securityParam <= 0 || shelley.securityParam > 432 ||
    byron.protocolConsts.k !== shelley.securityParam ||
    !Number.isSafeInteger(shelley.slotLength * 1000) || shelley.slotLength <= 0 ||
    !(shelley.activeSlotsCoeff > 0 && shelley.activeSlotsCoeff <= 1) ||
    [identity.byronGenesis, identity.shelleyGenesis, identity.dijkstraGenesis].some(hash => !/^[0-9a-f]{64}$/.test(hash ?? ''))) {

    throw new Error('Invalid isolated Dijkstra devnet profile')
  }

  const normalized            = canonical({ identity, genesis }) as DevnetProfile

  if (configured && JSON.stringify(configured) !== JSON.stringify(normalized)) {

    throw new Error('Devnet is already configured for another chain')
  }

  if (!configured) {

    configured                = freeze(normalized)
    networkIdList.push('devnet')
  }

  return configured
}

export const getDevnetProfile = () => configured

export const requireDevnetProfile = (): DevnetProfile => {

  if (!configured)           { throw new Error('Devnet has not been configured') }

  return configured
}
