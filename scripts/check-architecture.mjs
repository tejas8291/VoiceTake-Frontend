import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import ts from 'typescript'

const root = resolve('src')
const files = []
function collect(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) collect(path)
    else if (/\.tsx?$/.test(entry.name)) files.push(path)
  }
}
collect(root)

for (const file of files) {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true,
    extname(file) === '.tsx' ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
  for (const statement of source.statements) {
    if (!ts.isImportDeclaration(statement) && !ts.isExportDeclaration(statement)) continue
    const specifier = statement.moduleSpecifier
    if (!specifier || !ts.isStringLiteral(specifier) || !specifier.text.startsWith('.')) continue
    const target = resolve(dirname(file), specifier.text)
    const owner = relative(root, file).split(/[\\/]/)[0]
    const dependency = relative(root, target).split(/[\\/]/)[0]
    assert.ok(!relative(root, target).startsWith('..'), `${file}: source import escapes src`)
    assert.ok(['', '.ts', '.tsx', '/index.ts', '/index.tsx'].some(suffix => existsSync(target + suffix)),
      `${file}: unresolved import ${specifier.text}`)
    if (owner === 'shared') {
      assert.equal(dependency, 'shared', `${file}: shared code cannot import ${dependency}`)
    }
    if (owner === 'features') {
      assert.ok(!['app', 'pages'].includes(dependency), `${file}: feature code cannot import ${dependency}`)
    }
  }
}
console.log(`Architecture checks passed: ${files.length} source modules; shared and feature dependency boundaries.`)
