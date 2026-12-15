# Musashi

The canonical application network ID is `musashi`. Genesis identity and decoder
family are independent: the current genesis starts 3 December 2026 at 00:00 UTC,
uses magic 164, one-second slots, 21,600-slot epochs, security parameter 108 and
Shelley testnet address header 0. Dijkstra is active from epoch zero.

The [profile](profile.ts) records the Byron, Shelley and Dijkstra hashes for
the December reset. [Byron timing](byron.json) and [Shelley parameters](shelley.json)
use the same start time. The decoder family remains Dijkstra across resets.
The previous October configuration and fixtures have a different identity.

The JSON files contain the `IGenesisStore` timing and identity fields.
A future reset must replace the genesis pins and rebuild chain-specific state.
