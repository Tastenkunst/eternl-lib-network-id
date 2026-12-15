import { defineConfig }       from 'tsdown'

export default defineConfig({

  clean:                      true,
  dts:                        true,
  format:                     [ 'esm', 'cjs' ],
  sourcemap:                  true,
  target:                     'es2022',
  entry:                      [
    'src/index.ts',
    'src/chain.ts',
    'src/address.ts',
    'src/network/GenesisStore.ts',
    'src/network/IGenesisStore.ts',
    'src/network/devnet/profile.ts',
    'src/network/dijkstra/profile.ts',
    'src/network/identity.ts',
    'src/network/musashi/profile.ts',
    'src/types/DateId.ts',
    'src/types/IChainTip.ts',
    'src/types/IEpochParams.ts',
    'src/types/NetworkId.ts',
    'src/timeline.ts'
  ],
  outDir:                     'dist'
})
