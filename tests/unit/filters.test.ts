import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PRODUCTS } from '../../content/products.ts'
import { matches, read, wides, write } from '../../lib/filters.ts'

test('filters survive a round trip through the address', () => {
  const f = { family: 'ultra', taste: 'citrus', free: true, market: 'ES' } as const
  for (const lang of ['es', 'en'] as const) assert.deepEqual(read(new URLSearchParams(write(f, lang)), lang), f)
  assert.equal(write({}, 'es'), '')
})
test('unknown or hostile values are ignored', () => {
  assert.deepEqual(read(new URLSearchParams('familia=__proto__&sabor=constructor&mercado=xx&sin-azucares=2'), 'es'), {})
})
test('each filter narrows on real data', () => {
  const n = (f: Parameters<typeof matches>[1]) => PRODUCTS.filter(p => matches(p, f)).length
  assert.equal(n({}), PRODUCTS.length)
  assert.equal(n({ family: 'ultra' }), PRODUCTS.filter(p => p.family === 'ultra').length)
  assert.ok(n({ free: true }) > 0 && n({ free: true }) < PRODUCTS.length)
  assert.ok(n({ market: 'ES' }) > 0 && n({ market: 'ES' }) < PRODUCTS.length)
  assert.equal(n({ family: 'java', taste: 'berry' }), 0)
})
test('the wall of cards always closes its last row', () => {
  for (let n = 3; n <= 24; n++) assert.equal((n + wides(n).size) % 4, 0, `${n} cards`)
  assert.equal(wides(1).size, 1); assert.equal(wides(0).size, 0)
})
