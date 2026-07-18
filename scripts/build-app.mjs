import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const redwoodCli = join(root, 'node_modules/@redwoodjs/cli/dist/index.js')
const redwoodViteBuild = join(
  root,
  'node_modules/@redwoodjs/vite/bins/rw-vite-build.mjs'
)

const run = (label, args) => {
  const result = spawnSync(process.execPath, args, {
    cwd: root,
    env: process.env,
    stdio: 'inherit',
  })

  if (result.status !== 0) {
    console.error(label + ' build failed')
    process.exit(result.status || 1)
  }
}

run('API', [redwoodCli, 'build', 'api'])
run('Web', [redwoodViteBuild, '--webDir=' + join(root, 'web'), '--verbose=false'])
