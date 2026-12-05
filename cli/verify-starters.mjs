#!/usr/bin/env node
// Authoring check: every exercise's starter must FAIL at least one test
// (otherwise the learner "passes" before doing anything). Pair with `npm run verify`.
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'fj-')), 'starters.json')

spawnSync(process.execPath, [path.join(ROOT, 'node_modules/vitest/vitest.mjs'), 'run', '--reporter=json', `--outputFile=${out}`], {
  cwd: ROOT,
  stdio: 'ignore',
})

const report = JSON.parse(fs.readFileSync(out, 'utf8'))
let bad = 0
for (const file of report.testResults.sort((a, b) => a.name.localeCompare(b.name))) {
  const id = path.relative(path.join(ROOT, 'exercises'), path.dirname(file.name))
  const total = file.assertionResults.length
  const failing = file.assertionResults.filter((a) => a.status !== 'passed').length
  const ok = failing > 0 || total === 0 // total 0 = file failed to load, which also counts as "not passing"
  if (!ok) bad++
  console.log(`${ok ? '✔' : '✘'} ${id}  (${failing}/${total} failing)`)
}
console.log(bad ? `\n${bad} starter(s) already pass. Fix them.` : '\nAll starters fail as they should.')
process.exit(bad ? 1 : 0)
