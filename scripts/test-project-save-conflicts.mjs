import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createRequire } from 'node:module'

const output = mkdtempSync(join(tmpdir(), 'voicetake-project-conflicts-'))
try {
  execFileSync(process.execPath, [resolve('node_modules/typescript/bin/tsc'), 'src/features/projects/projectStorage.ts', '--target', 'ES2022', '--module', 'commonjs', '--outDir', output], { stdio: 'inherit' })
  writeFileSync(join(output, 'package.json'), '{"type":"commonjs"}')
  const { createProjectWriter, ProjectSaveConflict, newProject, loadProjects } = createRequire(import.meta.url)(join(output, 'features/projects/projectStorage.js'))
  const data = new Map()
  globalThis.localStorage = { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
  const first = createProjectWriter()
  const stale = createProjectWriter()
  const project = newProject('First tab draft')
  const original = { activeId: project.id, items: [project] }
  first(original)
  const durable = data.get('voice-take.projects.v1')
  assert.throws(() => stale({ ...original, items: [{ ...project, name: 'Stale tab edit' }] }), ProjectSaveConflict)
  assert.equal(data.get('voice-take.projects.v1'), durable, 'stale tab must not overwrite newer saved work')
  const fresh = createProjectWriter()
  fresh({ ...original, items: [{ ...project, name: 'Reloaded tab edit' }] })
  assert.match(data.get('voice-take.projects.v1'), /Reloaded tab edit/)
  fresh({ ...original, items: [{ ...project, name: 'Reloaded tab edit' }] })
  const loaded = loadProjects([])
  data.set('voice-take.projects.v1', JSON.stringify({ ...original, items: [{ ...project, name: 'Changed before first save' }] }))
  assert.throws(() => createProjectWriter(loaded)(loaded), ProjectSaveConflict, 'writer must use the snapshot read during initial load')
  const failing = createProjectWriter()
  localStorage.setItem = () => { throw new Error('Quota exceeded') }
  assert.throws(() => failing(original), /Quota exceeded/)
  console.log('Project save checks passed: stale-tab protection, reload recovery, identical snapshots and storage errors.')
} finally {
  rmSync(output, { recursive: true, force: true })
}
