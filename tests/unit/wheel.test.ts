import assert from 'node:assert/strict'
import { test } from 'node:test'
import { wheelGate } from '../../components/hero/engine.ts'

/** Feeds deltas every `every` ms and returns how many slides the hero would move, with its 1100 ms window. */
function play(deltas: number[], every = 16) {
  const gate = wheelGate()
  let steps = 0, stepAt = -Infinity
  deltas.forEach((d, i) => { const now = 1000 + i * every; if (gate(d, now, now - stepAt).step && now - stepAt >= 1100) { steps++; stepAt = now } })
  return steps
}
test('one notch of a mouse wheel is one slide', () => { assert.equal(play([100]), 1) })
test('one trackpad flick with its long tail is one slide', () => {
  assert.equal(play([2, 6, 14, 30, 48, 60, ...Array.from({ length: 50 }, (_, i) => 58 * 0.94 ** i)]), 1)
})
test('two flicks a second and a half apart are two slides', () => {
  const flick = [4, 20, 50, 40, 30, 20, 12, 7, 4, 2], gap = Array<number>(0)
  const gate = wheelGate(); let steps = 0, at = -Infinity
  for (const start of [0, 1500]) [...flick, ...gap].forEach((d, i) => { const now = start + i * 16; if (gate(d, now, now - at).step && now - at >= 1100) { steps++; at = now } })
  assert.equal(steps, 2)
})
test('holding a steady scroll keeps stepping, one slide per window', () => { assert.equal(play(Array(150).fill(30)), 3) })
