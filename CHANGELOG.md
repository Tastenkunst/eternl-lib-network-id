# @eternl/network-id

## 0.78.0

### Minor Changes

- Align this package with the 0.78.0 release of the Eternl libraries.

### Patch Changes

- Retire Guild from network selection and public testnet discovery. Keep its identifier and storage index reserved for historical records.
- Updated dependencies
  - @eternl/tools@0.78.0

## 0.77.0

### Minor Changes

- Align this package with the 0.77.0 release of the Eternl libraries.

### Patch Changes

- Updated dependencies
  - @eternl/tools@0.77.0

## 0.76.0

### Minor Changes

- Align this package with the 0.76.0 release of the Eternl libraries.

### Patch Changes

- Updated dependencies
  - @eternl/tools@0.76.0

## 0.75.0

### Minor Changes

- Validate versioned QuantumDingo profiles with a pinned first block. Expose the installed profile for transaction checks.
- List QuantumDingo alongside the Cardano testnets with its own genesis pins, clock and address metadata.

### Patch Changes

- Updated dependencies
  - @eternl/tools@0.75.0

## 0.74.0

### Minor Changes

- Validate and install versioned public testnet genesis profiles before opening wallet state. Slot conversion, epoch progress across the Byron transition and history identity use the same immutable profile.

### Patch Changes

- Updated dependencies
  - @eternl/tools@0.74.0

## 0.73.0

### Minor Changes

- Update the internal library dependencies for the 0.73.0 release.

### Patch Changes

- Updated dependencies
  - @eternl/tools@0.73.0

## 0.72.0

### Minor Changes

- Update the internal library dependencies for the 0.72.0 release.

### Patch Changes

- Updated dependencies
  - @eternl/tools@0.72.0

## 0.71.1

### Patch Changes

- Resolve calendar boundaries independently of the host time zone. Share devnet registration between import and require on Node with synchronous ESM support and on Bun.
- Updated dependencies
  - @eternl/tools@0.71.1

## 0.71.0

### Minor Changes

- Use @eternl/tools 0.71.0 for network configuration utilities.

### Patch Changes

- Updated dependencies
  - @eternl/tools@0.71.0

## 0.70.2

### Patch Changes

- Return zero-based first slots and inclusive final slots across Byron and Shelley epoch boundaries. Preserve millisecond precision for sub-second slots.
- Add `@eternl/network-id/address` for address tags, payment and stake prefixes, and protocol magic. Keep all existing import paths.
- Move `@eternl/network-id` to its own Apache-2.0 repository. Pin the public `@eternl/tools` dependency and include the package changelog and network configuration references in the archive.

## 0.70.1

- Update to `@eternl/tools@0.70.1`.

## 0.70.0

- Update to `@eternl/tools@0.70.0`.

## 0.69.0

- Update to `@eternl/tools@0.69.0`.

## 0.68.0

- Update to `@eternl/tools@0.68.0`.

## 0.67.0

- Update to `@eternl/tools@0.67.0`.

## 0.66.0

- Add opt-in registration for an isolated Dijkstra devnet with validated identity, immutable configuration and custom slot timing.
- Exclude nested tests from published entry points.
- Update to `@eternl/tools@0.65.1`.

## 0.65.1

- Update the Musashi genesis identity and timeline for the 3 December 2026 reset.

## 0.65.0

- Update to `@eternl/tools@0.65.0`.

## 0.64.0

- Update to `@eternl/tools@0.64.0`.

## 0.62.1

- Update to `@eternl/tools@0.62.1`.

## 0.62.0

- Update to `@eternl/tools@0.62.0`.

## 0.61.0

- Update to `@eternl/tools@0.61.0`.

## 0.60.0

- Update to `@eternl/tools@0.60.0`.

## 0.59.0

- Update to `@eternl/tools@0.59.0`.

## 0.55.0

- Expose genesis identities for Mainnet, Preprod, Preview, all four Apex networks, Musashi and Dijkstra.
- Update to `@eternl/tools@0.55.0`.

## 0.54.0

- Update to `@eternl/tools@0.54.0`.

## 0.53.0

- Update to `@eternl/tools@0.53.0`.

## 0.52.0

- Add the Dijkstra network ID, pinned genesis metadata, timing and public bootstrap peer.
- Update to `@eternl/tools@0.52.0`.

## 0.51.0

- Correct the Vector mainnet Shelley transition to epoch 4 at slot 86400.
- Update to `@eternl/tools@0.51.0`.

## 0.50.0

- Use `musashi` as the canonical ID and profile export path. Identify its decoder family as `dijkstra`.
- Update to `@eternl/tools@0.50.0`.

## 0.49.1

- Update to `@eternl/tools@0.49.1`.

## 0.49.0

- Update to `@eternl/tools@0.49.0`.

## 0.48.0

- Add the Musashi development network and the development-network classifier.
- Correct Byron slot-to-epoch calculations across network transitions.
- Update to `@eternl/tools@0.48.0`.

## 0.47.0

- Add immutable caller-supplied slot timelines with checked era boundaries and timestamp conversion.

## 0.46.0

- Update to `@eternl/tools@0.46.0`.

## 0.45.0

- Update to `@eternl/tools@0.45.0`.

## 0.44.0

- Update to `@eternl/tools@0.44.0`.

## 0.43.0

- Update to `@eternl/tools@0.43.0`.

## 0.42.0

- Update to `@eternl/tools@0.42.0`.

## 0.41.1

- Update to `@eternl/tools@0.41.1`.

## 0.41.0

- Update to `@eternl/tools@0.41.0`.

## 0.40.0

- Update to `@eternl/tools@0.40.0`.

## 0.39.0

- Update to `@eternl/tools@0.39.0`.

## 0.38.1

- Update to `@eternl/tools@0.38.1`.

## 0.38.0

- Update to `@eternl/tools@0.38.0`.

## 0.37.0

- Update to `@eternl/tools@0.37.0`.

## 0.36.0

- Update to `@eternl/tools@0.36.0`.

## 0.35.0

- Update to `@eternl/tools@0.35.0`.

## 0.34.0

- Update to `@eternl/tools@0.34.0`.

## 0.33.0

- Update to `@eternl/tools@0.33.0`.

## 0.32.0

- Update to `@eternl/tools@0.32.0`.

## 0.31.5

- Update to `@eternl/tools@0.31.5`.

## 0.31.4

- Update to `@eternl/tools@0.31.4`.

## 0.31.3

- Update to `@eternl/tools@0.31.3`.

## 0.31.2

- Update to `@eternl/tools@0.31.2`.

## 0.31.1

- Update to `@eternl/tools@0.31.1`.

## 0.31.0

- Update to `@eternl/tools@0.31.0`.

## 0.30.1

- Update to `@eternl/tools@0.30.1`.

## 0.30.0

- Update to `@eternl/tools@0.30.0`.

## 0.29.1

- Update to `@eternl/tools@0.29.1`.

## 0.29.0

- Update to `@eternl/tools@0.29.0`.

## 0.28.0

- Update to `@eternl/tools@0.28.0`.

## 0.27.0

- Update to `@eternl/tools@0.27.0`.

## 0.26.1

- Update to `@eternl/tools@0.26.1`.

## 0.26.0

- Update to `@eternl/tools@0.26.0`.

## 0.25.2

- Update to `@eternl/tools@0.25.2`.

## 0.25.1

- Update to `@eternl/tools@0.25.1`.

## 0.25.0

- Update to `@eternl/tools@0.25.0`.

## 0.24.3

- Update to `@eternl/tools@0.24.3`.

## 0.24.2

- Update to `@eternl/tools@0.24.2`.

## 0.24.1

- Update to `@eternl/tools@0.24.1`.

## 0.24.0

- Update to `@eternl/tools@0.24.0`.

## 0.23.0

- Update to `@eternl/tools@0.23.0`.

## 0.22.0

- Update to `@eternl/tools@0.22.0`.

## 0.20.2

- Update to `@eternl/tools@0.20.2`.

## 0.20.1

- Update to `@eternl/tools@0.20.1`.

## 0.20.0

- Update to `@eternl/tools@0.20.0`.

## 0.19.0

- Update to `@eternl/tools@0.19.0`.

## 0.18.0

- Update to `@eternl/tools@0.18.0`.

## 0.17.0

- Update to `@eternl/tools@0.17.0`.

## 0.16.2

- Update to `@eternl/tools@0.16.2`.

## 0.16.1

- Update to `@eternl/tools@0.16.1`.

## 0.16.0

- Update to `@eternl/tools@0.16.0`.

## 0.15.7

- Update to `@eternl/tools@0.15.7`.

## 0.15.4

- Update to `@eternl/tools@0.15.4`.

## 0.15.3

- Update to `@eternl/tools@0.15.3`.

## 0.15.2

- Update to `@eternl/tools@0.15.2`.

## 0.15.1

- Update to `@eternl/tools@0.15.1`.

## 0.15.0

- Update to `@eternl/tools@0.15.0`.

## 0.14.0

- Update to `@eternl/tools@0.14.0`.

## 0.12.1

- Update to `@eternl/tools@0.12.1`.

## 0.12.0

- Update to `@eternl/tools@0.12.0`.

## 0.11.0

- Update TypeScript 6 path resolution for local development.
- Update to `@eternl/tools@0.11.0`.

## 0.10.29

- Update to `@eternl/tools@0.10.29`.

## 0.10.28

- Update to `@eternl/tools@0.10.28`.

## 0.10.27

- Update to `@eternl/tools@0.10.27`.

## 0.10.26

- Update to `@eternl/tools@0.10.26`.

## 0.10.25

- Update to `@eternl/tools@0.10.25`.

## 0.10.24

- Update to `@eternl/tools@0.10.24`.

## 0.10.23

- Update to `@eternl/tools@0.10.23`.

## 0.10.22

- Update to `@eternl/tools@0.10.22`.

## 0.10.21

- Update to `@eternl/tools@0.10.21`.

## 0.10.20

- Update to `@eternl/tools@0.10.20`.

## 0.10.19

- Update to `@eternl/tools@0.10.19`.

## 0.10.18

- Update to `@eternl/tools@0.10.18`.

## 0.10.17

- Update to `@eternl/tools@0.10.17`.

## 0.10.16

- Update to `@eternl/tools@0.10.16`.

## 0.10.15

- Update to `@eternl/tools@0.10.15`.

## 0.10.14

- Update to `@eternl/tools@0.10.14`.

## 0.10.13

- Update to `@eternl/tools@0.10.13`.

## 0.10.12

- Update to `@eternl/tools@0.10.12`.

## 0.10.11

- Update to `@eternl/tools@0.10.11`.

## 0.10.10

- Update to `@eternl/tools@0.10.10`.

## 0.10.9

- Update to `@eternl/tools@0.10.9`.

## 0.10.8

- Update to `@eternl/tools@0.10.8`.

## 0.10.7

- Update to `@eternl/tools@0.10.7`.

## 0.10.6

- Update to `@eternl/tools@0.10.6`.

## 0.10.5

- Update to `@eternl/tools@0.10.5`.

## 0.10.4

- Update to `@eternl/tools@0.10.4`.

## 0.10.3

- Update to `@eternl/tools@0.10.3`.

## 0.10.2

- Update to `@eternl/tools@0.10.2`.

## 0.10.1

- Update to `@eternl/tools@0.10.1`.

## 0.10.0

- Update to `@eternl/tools@0.10.0`.

## 0.9.29

- Clean up the network metadata and refresh generated files.
- Update to `@eternl/tools@0.9.29`.

## 0.9.28

- Include the generated `llms.txt` package index in the npm archive.
- Update to `@eternl/tools@0.9.28`.

## 0.9.27

- Update to `@eternl/tools@0.9.27`.

## 0.9.26

- Update to `@eternl/tools@0.9.26`.

## 0.9.25

- Update to `@eternl/tools@0.9.25`.

## 0.9.24

- Update to `@eternl/tools@0.9.24`.

## 0.9.23

- Change the package license from Apache-2.0 to Business Source License 1.1 (`BUSL-1.1`).
- Update to `@eternl/tools@0.9.23`.

## 0.9.22

- Coordinated package release.

## 0.2.1

- Coordinated package release.

## 0.2.0

- Export `networkShelleyTransitionEpoch` for network-specific era boundaries.

## 0.1.1

- Document installation, exports and usage.

## 0.1.0

- Introduce the public Cardano network identifiers and metadata under Apache-2.0.
