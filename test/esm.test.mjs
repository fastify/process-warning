import { test } from 'node:test'
import processWarning, { createWarning, createDeprecation, spyWarning } from '../index.js'

test('supports ESM named imports', t => {
  t.plan(4)

  t.assert.strictEqual(typeof createWarning, 'function')
  t.assert.strictEqual(typeof createDeprecation, 'function')
  t.assert.strictEqual(typeof spyWarning, 'function')
  t.assert.strictEqual(processWarning.createWarning, createWarning)
})
