import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ATHLETES } from '../../content/athletes.ts'
import { PRODUCTS } from '../../content/products.ts'
import { SPORTS } from '../../content/sports.ts'
import { advance, fitted, runs, rush } from '../../lib/type.ts'

const all = (l: ReturnType<typeof rush>['letters']) => l.every(x => x.wdth >= 62 && x.wdth <= 125)

test('every word stays inside the widths the font has', () => {
  for (const w of [...PRODUCTS.flatMap(p => p.title), ...ATHLETES.map(a => a.short), ...SPORTS.flatMap(s => [s.name.es, s.name.en])]) {
    assert.ok(all(rush(w).letters), w); assert.ok(all(fitted(w, 5).letters), w); assert.ok(rush(w).em > 0, w)
  }
})
test('a word that can reach the asked length lands on it exactly, and the spacing gives way by a hair', () => {
  for (const [w, em] of [['ORIGINAL', 5], ['KHAOTIC', 4.6], ['NORRIS', 4], ['MANGO', 3.6]] as const) {
    const f = fitted(w, em)
    assert.equal(f.em, em, w); assert.ok(Math.abs(f.letters.reduce((s, l) => s + advance(l.ch, l.wdth) + f.track, 0) - em) < 1e-9, w); assert.ok(Math.abs(f.track + 0.012) <= 0.015, `${w} ${f.track}`)
  }
})
test('the pieces of a line spell the line', () => {
  const r = runs(fitted('TU MONSTER', 5.6).letters)
  assert.equal(r.map(x => x.text).join('').replaceAll('\u00a0', ' '), 'TU MONSTER'); assert.equal(new Set(r.map(x => x.wdth)).size, r.length)
})
test('the letters of all the titles share eight widths', () => {
  const used = new Set(PRODUCTS.flatMap(p => p.title.flatMap(w => [...rush(w).letters, ...fitted(w, 5).letters].map(l => l.wdth))))
  assert.ok(used.size <= 8, [...used].join())
})
test('a word that cannot reach it stops at its narrowest or widest', () => {
  assert.ok(fitted('IL', 9).letters.every(l => l.wdth > 124)); assert.ok(fitted('ULTRA STRAWBERRY DREAMS', 1).letters.every(l => l.wdth < 63))
})
