import { type NetworkId }     from '../types/NetworkId'
import { DIJKSTRA }           from './dijkstra/profile'
import { getDevnetProfile }   from './devnet/profile'
import { GenesisStore }       from './GenesisStore'
import { activeTestnet }      from './testnet/registry'
import { MUSASHI }            from './musashi/profile'

export type NetworkIdentity = Readonly<{

  name:                       NetworkId
  magic:                      number
  byronGenesis:               string
  shelleyGenesis:             string
  dijkstraGenesis?:           string
  decoderProfile?:            'dijkstra'
}>

// Pins from the canonical node configurations. Network magic is deliberately
// shared by several chains, so it cannot establish chain identity on its own.
const native = (name: NetworkId, byronGenesis: string, shelleyGenesis: string): NetworkIdentity =>
  Object.freeze({ name, magic: GenesisStore[name].shelley.networkMagic, byronGenesis, shelleyGenesis })

const defaults: Partial<Record<NetworkId, NetworkIdentity | undefined>> = {

  mainnet: native('mainnet',
    '5f20df933584822601f9e3f8c024eb5eb252fe8cefb24d1317dc3d432e940ebb',
    '1a3be38bcbb7911969283716ad7aa550250226b76a61fc51cc9a9a35d9276d81'),
  preprod: native('preprod',
    'd4b8de7a11d929a323373cbab6c1a9bdc931beffff11db111cf9d57356ee1937',
    '162d29c4e1cf6b8a84f2d692e67a3ac6bc7851bc3e6e4afe64d15778bed8bd86'),
  preview: native('preview',
    '83de1d7302569ad56cf9139a41e2e11346d4cb4a31c00142557b6ab3fa550761',
    '363498d1024f84bb39d3fa9593ce391483cb40d479b87233f868d6e57c3a400d'),
  afpm: native('afpm',
    '6b91f3c3d68ebeaa8dede86ba371a56ae60547dec6a8713d1fca6e403caa4605',
    '4fad52e08057e9cbfe71411719205c14c2e61e4dd4123541d0b6fa92971c89b0'),
  afpt: native('afpt',
    'acd3e7c4cc071ae176fa253e654f0dd4e759892b16e958d8bd3c393f5c6c66d2',
    '0b67b0cb16e973478888efb1c7f69fca8e80489369afed94624a588e94a94f2b'),
  afvm: native('afvm',
    '4f0f35eb49562354c5b686e381ff6159d651616e6b83efee2f6d8bcc60d0cded',
    '6501080bf7fb440cde4ac4e35325188301c53f396b1e124a5556e9c4f333dac8'),
  afvt: native('afvt',
    'c0629408cdd5e92063e217cb0ec9c3d663203fd4a62fa4569b8d9adb80d82d9b',
    'e0cee684c016ea3bb360b48878f48c2cc5961939bca0943be9e5162b186c039c'),
  musashi:                    MUSASHI,
  'quantum-dingo':            Object.freeze({
    name:                     'quantum-dingo' as const,
    magic:                    165,
    byronGenesis:             '47c1fe107b7381b52500654c3755cd0143855ac2b0ad1d5e46eb89635a51af2a',
    shelleyGenesis:           'd69415addecb53226d4d27cd0d205b069dfc0cefafe6206dc0fc6776fc157947',
    dijkstraGenesis:          'cd9ee5313a1692e2839762048c2eada8e751ce577ef1d1fd964751a836a21ed4',
    decoderProfile:           'dijkstra' as const,
  }),
  dijkstra:                   DIJKSTRA,
  guild:                      undefined,
  sancho:                     undefined,
  get devnet()                { return getDevnetProfile()?.identity },
}

for (const id of Object.keys(defaults) as NetworkId[]) {

  if (id === 'devnet')        { continue }

  const initial               = defaults[id]

  Object.defineProperty(defaults, id, { enumerable: true, get: () => activeTestnet(id)?.identity ?? initial })
}

export const networkIdentities = Object.freeze(defaults)
