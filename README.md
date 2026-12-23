# @eternl/network-id

Cardano network identities, address metadata, genesis parameters and slot timelines.

Guild is retired. Its ID and storage index 2 remain reserved for historical records. It is absent from the supported network list and cannot install a public testnet profile.

## Install

```sh
npm install @eternl/network-id
```

## Usage

```ts
import {
  NETWORK_ID,
  type NetworkId,
  isSupportedNetworkId,
  isTestnetNetwork,
  getNetworkCurrencyCode
} from '@eternl/network-id'

const id: NetworkId = NETWORK_ID.MAINNET

if (isSupportedNetworkId(id)) {
  console.log(isTestnetNetwork(id))
  console.log(getNetworkCurrencyCode(id))
}
```

## Network addressing and time

Use `@eternl/network-id/address` for the address tag, payment and stake prefixes
and protocol magic. Several networks share these values. Use the genesis pins
when verifying chain identity.

The registered network helpers in `/chain` use zero-based slots and Unix
milliseconds. `getEpochStart` returns the first slot and its timestamp.
`getLastSlotOfEpoch` returns the inclusive final slot. `getCalculatedSlotFromBlockTime`
rounds down to the containing slot, including on sub-second networks.

## Caller-supplied slot timelines

`@eternl/network-id/timeline` provides `createSlotTimeline` for a caller's explicit
era boundaries. It snapshots and freezes the supplied data, checks continuity,
and rejects unsafe integers. It does not register networks or select endpoints.

```ts
import { createSlotTimeline } from '@eternl/network-id/timeline'

const timeline = createSlotTimeline([
  { firstSlot: 0, startTimeMs: Date.UTC(2026, 0, 1), slotLengthMs: 1000 }
])
const time = timeline.timestampAtSlot(42)
const firstSlot = timeline.slotAtOrAfter(time + 1) // 43
```

Times are nonnegative Unix milliseconds. `slotAtOrAfter` clamps timestamps before
genesis to slot zero. It rounds up, so the inclusive last slot in `[start, end)`
is `slotAtOrAfter(end) - 1`. Results beyond the safe integer range throw.

## Network data

`GenesisStore` supplies selected Byron and Shelley parameters. `networkIdentities`
lists the supported genesis pins. Guild and Sancho have timing data but no
pinned identities here. The hashes identify the original genesis configurations.
Hashing these JSON subsets will produce different values.

| Entry | Purpose |
| --- | --- |
| Root, `/types/NetworkId` | Network IDs, groups, currency metadata and classification |
| `/address` | Address tags, Bech32 prefixes and protocol magic |
| `/chain`, `/timeline` | Registered network clocks and caller-supplied slot eras |
| `/network/identity`, `/network/GenesisStore`, `/network/IGenesisStore` | Identity pins, parameters and their types |
| `/network/dijkstra/profile`, `/network/musashi/profile` | Development network profiles and timelines |
| `/network/devnet/profile` | Explicit registration of a caller-supplied development network |
| `/types/DateId`, `/types/IChainTip`, `/types/IEpochParams` | Calendar, chain tip and epoch types |

Musashi uses the 3 December 2026 reset, magic 164 and the Dijkstra decoder.
It has one-second slots and 21,600-slot epochs. The Dijkstra profile retains
its public bootstrap peer for compatibility. The library makes no network
requests. Applications choose their own peers, service endpoints and features.

`configureDevnet` validates an isolated Dijkstra profile and registers it once
per module instance. Node with synchronous ESM support and Bun resolve
both import and require to the same module in a single installed copy.
Other runtimes can use the CommonJS fallback. When consuming that fallback,
keep registration and lookup in the same format or initialize both explicitly.
Separate package copies and workers have independent registries.

## Development

Use Node.js 24 and the pinned pnpm version.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
pnpm test
pnpm llms:check
pnpm test:package
```

## Public testnet resets

Use `testnetProfile(id, input)` to validate and reduce a version 1 profile.
`testnetProfileHash` hashes the canonical UTF-8 bytes returned by
`testnetProfileBytes` with SHA-256. Compare the digest with trusted discovery
before calling `configureTestnet` in each new browser or worker context.
The digest detects inconsistent content. The caller chooses the trusted source.
Use `compiledTestnetHashes` as the initial baseline for networks with bundled
identities. Update a baseline together with its bundled genesis parameters.

QuantumDingo profiles require Dijkstra from era 8, testnet magic 165 and the
32-byte first block hash in `firstBlock`. The digest covers this hash and all
five genesis hashes. Use `getTestnetProfile(id)` to read the immutable installed
profile. It returns `undefined` before configuration. QuantumDingo belongs to
the standard Cardano testnet group. Backend discovery determines availability.
Dedicated clients can still call `enableQuantumDingo()` without duplicating it.

The active identity is available through `networkIdentities` and the active
clock through `GenesisStore` and the chain helpers. Static network exports
remain build defaults. A second, different installation requires a fresh
context. Production networks, isolated devnets, unknown schemas, unsupported
decoders and mismatched network magic are rejected. The caller owns persistence
and cache invalidation. Run `pnpm test` to exercise these boundaries.

## License

[Apache License 2.0](LICENSE). See [NOTICE](NOTICE) for network data provenance.
Earlier npm releases retain the license included with each release.
