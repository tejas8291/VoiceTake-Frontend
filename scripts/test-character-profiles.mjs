import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createRequire } from 'node:module'

const output = mkdtempSync(join(tmpdir(), 'voicetake-character-tests-'))
try {
  execFileSync(process.execPath, [resolve('node_modules/typescript/bin/tsc'),
    'src/features/characters/characterProfiles.ts', 'src/shared/api/client.ts', 'src/features/projects/projectStorage.ts', '--target', 'ES2022', '--module', 'commonjs',
    '--skipLibCheck', '--outDir', output], { stdio: 'inherit' })
  writeFileSync(join(output, 'package.json'), '{"type":"commonjs"}')
  const require = createRequire(import.meta.url)
  const { applyCharacter, applyCharacterToAssigned, canApplyCharacter, loadCharacterProfiles, profileError, hasCharacterOverrides } = require(join(output, 'features/characters/characterProfiles.js'))
  const { loadProjects, saveProjects, newProject } = require(join(output, 'features/projects/projectStorage.js'))
  const profile = { id: '12345678-1234-1234-1234-123456789abc', name: 'आरव', speaker: 'hindi-natural-male-psi',
    style: 'warning', speed: 'slow', gain_db: -3, pause_before_ms: 400, pause_after_ms: 200, kind: 'dialogue' }
  assert.equal(profileError(profile, []), '')
  for (const patch of [{ name: '' }, { name: 'अ'.repeat(41) }, { name: 'आरव\nनया' }, { id: profile.id + '\n' },
    { speaker: 'unknown' }, { gain_db: Infinity }, { gain_db: 7 }, { pause_before_ms: 5001 }, { pause_after_ms: 1.5 }, { style: 'whisper' }, { speed: 'extreme' }]) {
    assert.notEqual(profileError({ ...profile, ...patch }, []), '', JSON.stringify(patch))
  }
  assert.notEqual(profileError({ ...profile, id: '00000000-0000-0000-0000-000000000000' }, [profile]), '')
  assert.equal(profileError({ ...profile, name: ' Aarav ' }, [{ ...profile, id: '00000000-0000-0000-0000-000000000000', name: 'aarav' }]).includes('exists'), true)
  const scene = Object.freeze({ text: 'आरव, दरवाज़ा मत खोलना!', style: 'auto', speaker: 'narrator', pause_after_ms: 700 })
  const applied = applyCharacter(scene, profile)
  assert.equal(applied.text, scene.text)
  assert.equal(applied.character_id, profile.id)
  assert.equal(applied.speaker, profile.speaker)
  assert.equal(applied.pause_before_ms, 400)
  assert.equal(hasCharacterOverrides(applied, profile), false)
  assert.equal(hasCharacterOverrides({ ...applied, pause_after_ms: 700 }, profile), true)
  const lines = Array.from({ length: 200 }, (_, index) => ({ ...scene, text: `लाइन ${index + 1}।`, character_id: index % 2 ? 'other' : profile.id }))
  const snapshot = JSON.stringify(lines)
  const updated = applyCharacterToAssigned(lines, profile)
  assert.equal(JSON.stringify(lines), snapshot)
  assert.deepEqual(updated.map(line => line.text), lines.map(line => line.text))
  assert.equal(updated.filter(line => line.speaker === profile.speaker).length, 100)
  assert.equal(updated[1], lines[1])
  const status = { provider: 'demo', has_local_characters: true, local_character_voices: [profile.speaker] }
  assert.equal(canApplyCharacter(profile, status, 'hi'), true)
  assert.equal(canApplyCharacter(profile, status, 'hinglish'), true)
  assert.equal(canApplyCharacter(profile, status, 'en'), false)
  assert.equal(canApplyCharacter(profile, { ...status, provider: 'elevenlabs' }, 'hi'), false)
  assert.equal(canApplyCharacter(profile, { ...status, local_character_voices: [] }, 'hi'), false)
  assert.deepEqual(loadCharacterProfiles([null, {}, profile, profile, { ...profile, gain_db: NaN }]), [profile])
  assert.deepEqual(loadCharacterProfiles(undefined), [])
  assert.equal(loadCharacterProfiles(Array.from({ length: 25 }, (_, index) => ({ ...profile,
    id: `12345678-1234-1234-1234-${String(index).padStart(12, '0')}`, name: `Character ${index}` }))).length, 24)
  assert.notEqual(profileError({ ...profile, name: 'e\u0301' }, [{ ...profile,
    id: '00000000-0000-0000-0000-000000000000', name: 'é' }]), '')
  const storage = new Map()
  globalThis.localStorage = { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) }
  const project = newProject('Episode 1', [applied])
  saveProjects({ activeId: project.id, items: [project], characterProfiles: [profile] })
  const restored = loadProjects([])
  assert.equal(restored.items[0].scenes[0].character_id, profile.id)
  assert.deepEqual(restored.characterProfiles, [profile])
  const second = newProject('Episode 2')
  saveProjects({ ...restored, activeId: second.id, items: [...restored.items, second] })
  assert.deepEqual(loadProjects([]).characterProfiles, [profile])
  saveProjects({ activeId: project.id, items: [project] })
  assert.deepEqual(loadProjects([]).characterProfiles, [])
  console.log('Character profiles passed: validation, overrides, immutable bulk apply, restrictions and cross-project persistence.')
} finally {
  rmSync(output, { recursive: true, force: true })
}
