import { type NetworkId }     from '../types/NetworkId'
import afpmByron              from './afpm/byron.json'
import afpmShelley            from './afpm/shelley.json'
import afptByron              from './afpt/byron.json'
import afptShelley            from './afpt/shelley.json'
import afvmByron              from './afvm/byron.json'
import afvmShelley            from './afvm/shelley.json'
import afvtByron              from './afvt/byron.json'
import afvtShelley            from './afvt/shelley.json'
import dijkstraByron          from './dijkstra/byron.json'
import dijkstraShelley        from './dijkstra/shelley.json'
import { requireDevnetProfile } from './devnet/profile'
import guildByron             from './guild/byron.json'
import guildShelley           from './guild/shelley.json'
import { activeTestnet }      from './testnet/registry'
import { type IGenesisStore } from './IGenesisStore'
import mainnetByron           from './mainnet/byron.json'
import mainnetShelley         from './mainnet/shelley.json'
import musashiByron           from './musashi/byron.json'
import musashiShelley         from './musashi/shelley.json'
import preprodByron           from './preprod/byron.json'
import preprodShelley         from './preprod/shelley.json'
import previewByron           from './preview/byron.json'
import previewShelley         from './preview/shelley.json'
import quantumByron           from './quantum-dingo/byron.json'
import quantumShelley         from './quantum-dingo/shelley.json'
import sanchoByron            from './sancho/byron.json'
import sanchoShelley          from './sancho/shelley.json'

const publicGenesis: Record<Exclude<NetworkId, 'devnet'>, IGenesisStore> = {

  mainnet:                    {

    shelley:                  mainnetShelley,
    byron:                    mainnetByron
  },

  guild:                      {

    shelley:                  guildShelley,
    byron:                    guildByron
  },

  sancho:                     {

    shelley:                  sanchoShelley,
    byron:                    sanchoByron
  },

  preprod:                    {

    shelley:                  preprodShelley,
    byron:                    preprodByron
  },

  preview:                    {

    shelley:                  previewShelley,
    byron:                    previewByron
  },

  'quantum-dingo':            { byron: quantumByron, shelley: quantumShelley },

  dijkstra:                   {

    shelley:                  dijkstraShelley,
    byron:                    dijkstraByron
  },

  musashi:                    {

    shelley:                  musashiShelley,
    byron:                    musashiByron
  },

  afvt:                       {

    shelley:                  afvtShelley,
    byron:                    afvtByron
  },

  afvm:                       {

    shelley:                  afvmShelley,
    byron:                    afvmByron
  },

  afpt:                       {

    shelley:                  afptShelley,
    byron:                    afptByron
  },

  afpm:                       {

    shelley:                  afpmShelley,
    byron:                    afpmByron
  },
}

// Unconfigured development chains must not appear in ordinary network catalogs.
for (const id of Object.keys(publicGenesis) as Array<keyof typeof publicGenesis>) {

  const initial               = publicGenesis[id]

  Object.defineProperty(publicGenesis, id, { enumerable: true, get: () => activeTestnet(id)?.profile.genesis ?? initial })
}

export const GenesisStore = Object.defineProperty(publicGenesis, 'devnet', {
  get:                        () => requireDevnetProfile().genesis,
}) as Record<NetworkId, IGenesisStore>
