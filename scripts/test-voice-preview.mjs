import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createRequire } from 'node:module'

const output = mkdtempSync(join(tmpdir(), 'voicetake-preview-tests-'))
try {
  execFileSync(process.execPath, [resolve('node_modules/typescript/bin/tsc'),
    'src/features/myVoice/components/VoicePreviewComparison.tsx',
    '--target', 'ES2022', '--module', 'commonjs', '--jsx', 'react-jsx',
    '--skipLibCheck', '--outDir', output], { stdio: 'inherit' })
  writeFileSync(join(output, 'package.json'), '{"type":"commonjs"}')
  symlinkSync(resolve('node_modules'), join(output, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir')
  const require = createRequire(import.meta.url)
  const { createElement } = require('react')
  const { renderToStaticMarkup } = require('react-dom/server')
  const { VoicePreviewComparison } = require(join(output, 'features/myVoice/components/VoicePreviewComparison.js'))
  const profile = {
    id: 'qa-profile', name: 'QA voice', language: 'hi', state: 'previewed',
    created_at: '2026-12-03', error: null,
    quality: { duration: 35, level_dbfs: -18, active_seconds: 30,
      warnings: [], reference_start: 0, reference_seconds: 12 },
    preview: { id: 'qa-preview', text: 'यह एक छोटी कहानी है।', language: 'hi',
      duration: 1.6, generation_seconds: 32, engine: 'VoxCPM2', sample_rate: 48000 },
  }
  const render = value => renderToStaticMarkup(createElement(VoicePreviewComparison, {
    profile: value, configured: true, disabled: false,
    onPreview() {}, onApprove() {},
  }))
  const field = html => html.match(/<textarea[^>]*>(.*?)<\/textarea>/s)?.[1]
  assert.equal(field(render(profile)), 'यह एक छोटी कहानी है।', 'Reopening a saved preview must restore its actual sentence')
  const english = render({ ...profile, preview: { ...profile.preview, text: 'A different sentence.', language: 'en' } })
  assert.equal(field(english), 'A different sentence.')
  assert.match(english, /<option value="en" selected="">/, 'The saved preview language takes precedence over the reference language')
  const draft = render({ ...profile, state: 'draft', preview: null })
  assert.ok(field(draft)?.length > 5, 'A new profile still receives a sample sentence')
  assert.match(draft, /<option value="hi" selected="">/)
  console.log('Voice preview checks passed: restored sentence, preview language and new-profile defaults.')
} finally {
  rmSync(output, { recursive: true, force: true })
}
