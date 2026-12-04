import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createRequire } from 'node:module'
const output = mkdtempSync(join(tmpdir(), 'voicetake-description-'))
try {
  execFileSync(process.execPath, [resolve('node_modules/typescript/bin/tsc'), 'src/features/voices/voiceDescription.ts', '--target', 'ES2022', '--module', 'commonjs', '--outDir', output], { stdio: 'inherit' })
  writeFileSync(join(output, 'package.json'), '{"type":"commonjs"}')
  const { voiceDescription } = createRequire(import.meta.url)(join(output, 'features/voices/voiceDescription.js'))
  const voice = { id: 'local_example', name: 'My voice', age: '', sound: '', languages: ['hi'] }
  assert.equal(voiceDescription(voice, 'demo', 'hi'), 'Your saved voice')
  assert.equal(voiceDescription({ ...voice, id: 'hindi-natural-male' }, 'demo', 'hi'), 'Kokoro neural voice')
  assert.equal(voiceDescription({ ...voice, id: 'other-provider' }, 'elevenlabs', 'hi'), '')
  assert.match(voiceDescription(voice, 'demo', 'en'), /Not available for the selected language/)
  assert.match(voiceDescription({ ...voice, id: 'young-bright', age: 'Childlike', languages: [], description: 'Age-specific voices are not available in the installed model.' }, 'demo', 'hi'), /not available/);
  assert.match(voiceDescription({ ...voice, id: 'senior-soft', age: 'Older adult', languages: [], description: 'Age-specific voices are not available in the installed model.' }, 'demo', 'hinglish'), /not available/);
  console.log('Voice source descriptions passed: personal, Kokoro, hosted and language restrictions.')
} finally { rmSync(output, { recursive: true, force: true }) }
