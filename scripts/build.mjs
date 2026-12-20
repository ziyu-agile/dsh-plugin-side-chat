import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))

mkdirSync(resolve(root, 'lib'), { recursive: true })

// 1. Build Host plugin (Node ESM)
await build({
  entryPoints: [resolve(root, 'src/index.ts')],
  outfile: resolve(root, 'lib/index.js'),
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  sourcemap: true,
  external: [
    '@deepseek-ai/*',
    'node:*',
  ],
})

// 2. Build Web Client plugin (DSH __ModuleLoader__ lazy-CJS factory)
const clientResult = await build({
  entryPoints: [resolve(root, 'src/client/index.tsx')],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  jsx: 'automatic',
  sourcemap: 'linked',
  outfile: resolve(root, 'lib/client.js'),
  external: [
    'react',
    'react/jsx-runtime',
    'react-dom',
    'react-dom/client',
    '@deepseek-ai/cordis',
    'zod',
    '@tanstack/react-virtual',
    '@deepseek-ai/dsh-client-store',
    '@deepseek-ai/dsh-client-ui-slots',
    '@deepseek-ai/dsh-client-ui-primitives',
    '@deepseek-ai/dsh-client-ui-dockkit',
  ],
})

const jsFile = clientResult.outputFiles.find(f => f.path.endsWith('client.js'))
const mapFile = clientResult.outputFiles.find(f => f.path.endsWith('client.js.map'))

if (!jsFile) {
  throw new Error('esbuild did not produce lib/client.js')
}

// Strip trailing //# sourceMappingURL=... before wrapping, then re-attach outside the factory
let rawCode = jsFile.text
let mapComment = ''
const mapMatch = rawCode.match(/\n\/\/# sourceMappingURL=.*$/s)
if (mapMatch) {
  mapComment = mapMatch[0]
  rawCode = rawCode.slice(0, mapMatch.index)
}

const wrapped = [
  `window.__ModuleLoader__.load({id:${JSON.stringify(pkg.name)},factory:require=>{var module={exports:{}};var exports=module.exports;`,
  rawCode,
  `\nreturn module.exports}});`,
  mapComment,
  '\n',
].join('')

writeFileSync(resolve(root, 'lib/client.js'), wrapped, 'utf8')
if (mapFile) {
  writeFileSync(resolve(root, 'lib/client.js.map'), mapFile.text, 'utf8')
}

console.log(`[build] Built ${pkg.name}: lib/index.js & lib/client.js`)
