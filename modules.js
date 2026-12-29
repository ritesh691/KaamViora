import { createRequire } from 'node:module'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const project = createRequire(import.meta.url)
const config = new URL('./.local/module-paths.json', import.meta.url)

// Prefer the dependencies installed in this checkout. A developer with
// existing packages elsewhere can opt in to an untracked local override.
export function modules(kind) {
  const name = { client: 'vite', server: 'express', tests: 'playwright' }[kind]
  if (!name) throw new Error('Unknown module group: ' + kind)
  try {
    project.resolve(name)
    return project
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error
    const location = process.env['SEVA_' + kind.toUpperCase()] ||
      (existsSync(config) && JSON.parse(readFileSync(config, 'utf8'))[kind])
    if (!location) throw new Error('Missing ' + name + '. See the setup steps in README.md.')
    return createRequire(resolve(location, 'package.json'))
  }
}
