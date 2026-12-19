import { type NetworkId }     from '../../types/NetworkId'
import { type NetworkIdentity } from '../identity'
import { type TestnetProfile } from './profile'

// One immutable snapshot per realm. A new chain requires a new realm so callers
// cannot silently switch the meaning of an in-flight slot or history request.
const profiles                = new Map<NetworkId, { profile: TestnetProfile, identity: NetworkIdentity }>()

export const activeTestnet    = (id: NetworkId) => profiles.get(id)

export const registerTestnet  = (profile: TestnetProfile, identity: NetworkIdentity) => {

  const previous              = profiles.get(profile.network)

  if (previous && JSON.stringify(previous.profile) !== JSON.stringify(profile)) {

    throw new Error('Testnet profile changed. Restart the network context.')
  }

  profiles.set(profile.network, { profile, identity })
}
