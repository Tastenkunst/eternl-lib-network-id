import assert                 from 'node:assert/strict'
import { execFileSync }       from 'node:child_process'
import { access, copyFile, mkdir, mkdtemp, readFile, readdir, realpath, rename, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir }             from 'node:os'
import { join }               from 'node:path'

const scratch                 = await mkdtemp(join(tmpdir(), 'eternl-network-id-packed-'))
const modules                 = join(scratch, 'node_modules')
const packed                  = join(modules, '@eternl/network-id')
const readManifest            = async root => JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))
const entries                 = [
  '@eternl/network-id',
  '@eternl/network-id/address',
  '@eternl/network-id/chain',
  '@eternl/network-id/network/GenesisStore',
  '@eternl/network-id/network/IGenesisStore',
  '@eternl/network-id/network/devnet/profile',
  '@eternl/network-id/network/dijkstra/profile',
  '@eternl/network-id/network/identity',
  '@eternl/network-id/network/musashi/profile',
  '@eternl/network-id/types/DateId',
  '@eternl/network-id/types/IChainTip',
  '@eternl/network-id/types/IEpochParams',
  '@eternl/network-id/types/NetworkId',
  '@eternl/network-id/timeline',
]

try {

  execFileSync('pnpm', [ 'pack', '--pack-destination', scratch ])

  const tarball               = (await readdir(scratch)).find(name => name.endsWith('.tgz'))

  assert.ok(tarball, 'Missing package tarball')
  execFileSync('tar', [ '-xzf', join(scratch, tarball), '-C', scratch ])
  await mkdir(join(modules, '@eternl'), { recursive: true })
  await rename(join(scratch, 'package'), packed)

  const manifest              = await readManifest(packed)
  const source                = await readManifest('.')

  const index                 = await readFile(join(packed, 'llms.txt'), 'utf8')

  for (const [, link] of index.matchAll(/\]\((\.\/[^)#]+)(?:#[^)]*)?\)/g)) {

    await access(join(packed, link))
  }

  assert.deepEqual(await readFile(join(packed, 'CHANGELOG.md')), await readFile('CHANGELOG.md'))
  assert.equal(manifest.name, '@eternl/network-id')
  assert.equal(manifest.publishConfig.access, 'public')
  assert.equal(manifest.license, 'Apache-2.0')
  assert.deepEqual(manifest.dependencies, source.dependencies)
  assert.deepEqual(Object.keys(manifest.dependencies), [ '@eternl/tools' ])
  assert.deepEqual(Object.keys(manifest.exports).map(key => manifest.name + key.slice(1)).sort(), entries.toSorted())
  assert.match(await readFile(join(packed, 'LICENSE'), 'utf8'), /Apache License\s+Version 2\.0/)
  assert.deepEqual((await readdir(packed)).sort(), [ 'CHANGELOG.md', 'LICENSE', 'NOTICE', 'README.md', 'dist', 'llms.txt', 'package.json' ])

  for (const file of [ 'LICENSE', 'NOTICE', 'llms.txt' ]) {

    assert.deepEqual(await readFile(join(packed, file)), await readFile(file), file)
  }

  for (const file of await readdir(join(packed, 'dist'), { recursive: true })) {

    assert.doesNotMatch(file, /\.test[.\w]*$|\.json$/)

    if (file.endsWith('.map')) {

      const map               = JSON.parse(await readFile(join(packed, 'dist', file), 'utf8'))

      for (const path of map.sources) {

        assert.match(path, /^(\.\.\/)+src\//)
        assert.doesNotMatch(path, /\.test\.|node_modules|\bsrc\/.*\.\.\//)
      }
    }
  }

  // Resolve only the declared dependencies and Node types from the installed checkout.
  const dependencies          = { ...manifest.dependencies, '@types/node': source.devDependencies['@types/node'] }

  for (const [name, version] of Object.entries(dependencies)) {

    assert.match(version, /^\d+\.\d+\.\d+$/, name)
    await mkdir(join(modules, name, '..'), { recursive: true })
    await symlink(await realpath(join('node_modules', name)), join(modules, name), 'junction')
  }

  await copyFile(new URL('./consumer.mjs', import.meta.url), join(scratch, 'consumer.mjs'))

  for (const flags of [ [], ['--no-experimental-require-module'] ]) {

    execFileSync(process.execPath, [ ...flags, 'consumer.mjs', ...entries ], { cwd: scratch, stdio: 'inherit' })
  }

  const consumer              = [
    ...entries.map((name, index) => `import type * as Entry${index} from '${name}'`),
    "import { type NetworkId, getEpochStart, getCalculatedSlotFromBlockTime } from '@eternl/network-id'",
    "import { getNetworkMagic } from '@eternl/network-id/address'",
    "import { createSlotTimeline } from '@eternl/network-id/timeline'",
    "const id: NetworkId = 'mainnet'",
    "const magic: number = getNetworkMagic(id)",
    "const start: { slotNumber: number, timestamp: number } = getEpochStart(id, 208)",
    "const slot: number = getCalculatedSlotFromBlockTime(id, start.timestamp)",
    "const era = createSlotTimeline([{ firstSlot: 0, startTimeMs: 0, slotLengthMs: 500 }])",
    "const ms: number = era.timestampAtSlot(slot)",
    "// @ts-expect-error unknown networks cannot be passed to the timing helpers",
    "getEpochStart('unregistered', 0)"
  ]

  await writeFile(join(scratch, 'consumer.mts'), consumer.join('\n'))
  execFileSync('tsc', [ '--ignoreConfig', '--noEmit', '--strict', '--module', 'NodeNext', '--target', 'ES2022', '--types', 'node', 'consumer.mts' ],
    { cwd: scratch, stdio: 'inherit' })

  console.log(`Verified ${entries.length} packed entry points in ESM, CommonJS and TypeScript.`)
}

finally {

  await rm(scratch, { recursive: true, force: true })
}
