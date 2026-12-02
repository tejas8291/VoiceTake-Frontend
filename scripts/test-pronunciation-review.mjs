import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createRequire } from 'node:module'

const output = mkdtempSync(join(tmpdir(), 'voicetake-pronunciation-tests-'))
try {
  execFileSync(process.execPath, [resolve('node_modules/typescript/bin/tsc'),
    'src/features/pronunciation/pronunciationRisks.ts', 'src/shared/api/client.ts', '--target', 'ES2022', '--module', 'commonjs',
    '--skipLibCheck', '--outDir', output], { stdio: 'inherit' })
  writeFileSync(join(output, 'package.json'), '{"type":"commonjs"}')
  const { findPronunciationRisks } = createRequire(import.meta.url)(join(output, 'features/pronunciation/pronunciationRisks.js'))
  const scan = (texts, language = 'auto') => findPronunciationRisks(texts.map(text => ({ text, style: 'auto' })), language)
  const sample = 'आरव ने YouTube पर ₹1,499 का offer 01/12/2026 को 12:30 PM पर देखा।'
  const risks = scan([sample, 'YouTube पर ₹1,499 फिर दिखा।'])
  const term = text => risks.find(risk => risk.text === text)
  assert.ok(term('₹1,499'))
  assert.deepEqual(term('₹1,499').lines, [0, 1])
  assert.deepEqual(term('YouTube').lines, [0, 1])
  assert.ok(term('01/12/2026'))
  assert.ok(term('12:30 PM'))
  assert.ok(term('आरव'))
  for (const fragment of ['1,499', '01', '12', '2026', '30', 'PM']) assert.ok(!term(fragment), fragment)
  assert.ok(scan(['कीमत ₹१,४९९ है।']).some(risk => risk.text === '₹१,४९९'))
  assert.ok(scan(['मिलते हैं 2026-12-01 को।']).some(risk => risk.text === '2026-12-01'))
  assert.ok(scan(['API और api का pronunciation सुनो।']).find(risk => risk.key === 'api').lines.length === 1)
  assert.equal(scan(['This is a simple story.'], 'en').length, 0)
  const englishNames = scan(['Meet Rahul at NASA.'], 'en').map(risk => risk.text)
  assert.ok(englishNames.includes('Rahul') && englishNames.includes('NASA'))
  assert.ok(!scan(['आरविंद से पूछो।']).some(risk => risk.text === 'आरव'))
  assert.ok(!scan(['शब्द१२३अंत']).some(risk => risk.text === '१२३'))
  assert.ok(scan(['इस iPhone15 को सुनो।']).some(risk => risk.text === 'iPhone15'))
  assert.ok(!scan(['इस iPhone15 को सुनो।']).some(risk => risk.text === '15'))
  const unchanged = [{ text: sample, style: 'auto', speaker: 'hindi-natural-female', pause_before_ms: 400 }]
  const before = JSON.stringify(unchanged)
  findPronunciationRisks(unchanged, 'hinglish')
  assert.equal(JSON.stringify(unchanged), before)
  const repeated = scan(Array.from({ length: 200 }, () => 'आरव ने ₹1,499 कहा।'))
  assert.equal(repeated.find(risk => risk.text === '₹1,499').lines.length, 200)
  console.log('Pronunciation review checks passed: Unicode, overlaps, deduplication, language heuristics and unchanged script.')
} finally {
  rmSync(output, { recursive: true, force: true })
}
