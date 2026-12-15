// Stable public network identity. Genesis pins identify the current chain;
// the decoder family is independent of the network name and node release.
export const MUSASHI         = Object.freeze({

  id:                         'musashi' as const,
  name:                       'musashi',
  magic:                      164,
  ledgerNetworkId:            0,
  byronGenesis:              '10d7ef74da351f6cd10fe0ecc9ba1f47bcc8090546554dc0c6f8b0f21c53dd4a',
  shelleyGenesis:            'a0aac062aed85247f04533125d9863e8a1d6c919626b4c8689cde7ca9363a79b',
  dijkstraGenesis:           '62db904f6b629c4958faf8b322e25a273b2da0a176f351924437af7e9f141f23',
  decoderProfile:            'dijkstra',
  timeline:                  Object.freeze([
    Object.freeze({ firstSlot: 0, startTimeMs: 1796256000000, slotLengthMs: 1000 }),
  ]),
})
