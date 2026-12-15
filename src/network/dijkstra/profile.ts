// Stable public network identity. Genesis pins identify the current chain;
// the decoder family is independent of the network name and node release.
export const DIJKSTRA         = Object.freeze({

  id:                         'dijkstra' as const,
  name:                       'dijkstra',
  magic:                      6,
  ledgerNetworkId:            0,
  byronGenesis:              '245e5b28a31c6bc3e8b78f1223294ae09e57b6d2543b51aba7cf9dadff161238',
  shelleyGenesis:            'b47eb627b52bf9cfe5ffd865658b47b5747a088d150a9c27216de374e836c385',
  dijkstraGenesis:           'ad58e282eff1f48c241faf6319f88ed54843821627a6be69470f05d7904e4601',
  bootstrapPeers:            Object.freeze([ 'dijkstra-node.play.dev.cardano.org:3001' ]),
  decoderProfile:            'dijkstra',
  timeline:                  Object.freeze([
    Object.freeze({ firstSlot: 0, startTimeMs: 1792281600000, slotLengthMs: 1000 }),
  ]),
})
