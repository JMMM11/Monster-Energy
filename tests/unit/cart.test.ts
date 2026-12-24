import assert from 'node:assert/strict'
import { test } from 'node:test'
import { count, parseCart } from '../../lib/cart.ts'

test('a stored cart keeps known drinks with whole quantities and drops the rest', () => {
  assert.deepEqual(parseCart('{"ultra-white":2,"mango-loco":1}'), { 'ultra-white': 2, 'mango-loco': 1 })
  assert.deepEqual(parseCart('{"ultra-white":0,"mango-loco":-3,"khaotic":1.5,"monarch":100,"nope":4,"ultra-red":"2"}'), {})
})
test('broken storage is an empty cart, never an error', () => {
  for (const raw of [null, '', '{', 'null', '7', '[1,2]', '"x"', '{"__proto__":{"a":1}}']) assert.deepEqual(parseCart(raw), {})
})
test('count adds quantities', () => { assert.equal(count({ 'ultra-white': 2, 'mango-loco': 3 }), 5); assert.equal(count({}), 0) })
