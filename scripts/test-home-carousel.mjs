import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createRequire } from 'node:module'
const output = mkdtempSync(join(tmpdir(), 'voicetake-carousel-'))
try {
  execFileSync(process.execPath, [resolve('node_modules/typescript/bin/tsc'), 'src/pages/components/homeCarousel.ts', '--target', 'ES2022', '--module', 'commonjs', '--outDir', output], { stdio: 'inherit' })
  writeFileSync(join(output, 'package.json'), '{"type":"commonjs"}')
  const { carouselBoundaries } = createRequire(import.meta.url)(join(output, 'homeCarousel.js'))
  assert.deepEqual(carouselBoundaries(0, 600, 900), { atStart: true, atEnd: false })
  assert.deepEqual(carouselBoundaries(150, 600, 900), { atStart: false, atEnd: false })
  assert.deepEqual(carouselBoundaries(299.5, 600, 900), { atStart: false, atEnd: true })
  assert.deepEqual(carouselBoundaries(0, 1000, 900), { atStart: true, atEnd: true })
  assert.deepEqual(carouselBoundaries(-5, 600, 900), { atStart: true, atEnd: false })
  console.log('Home carousel checks passed: start, middle, end, fractional pixels, fitting content and overscroll.')
} finally { rmSync(output, { recursive: true, force: true }) }
