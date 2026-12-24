import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { ATHLETES } from '../../content/athletes.ts'
import { CAN_SOURCES } from '../../content/credits.ts'
import { EVENTS } from '../../content/events.ts'
import { HERO } from '../../content/hero.ts'
import { NEWS } from '../../content/news.ts'
import { PHOTOS } from '../../content/photos.ts'
import { PRODUCTS, product } from '../../content/products.ts'
import { RESULTS } from '../../content/results.ts'
import { SPORTS, sport } from '../../content/sports.ts'

const file = (p: string) => assert.ok(existsSync('public' + p), 'missing public' + p)
const unique = (name: string, keys: string[]) => assert.equal(new Set(keys).size, keys.length, 'repeated ' + name)
/** Every string inside the content files, with the path that leads to it. */
function* words(o: unknown, at = ''): Generator<[string, string]> {
  if (typeof o === 'string') yield [at, o]
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) yield* words(v, `${at}.${k}`)
}
const ALL = { ATHLETES, EVENTS, HERO, NEWS, PHOTOS, PRODUCTS, RESULTS, SPORTS }

test('addresses are unique and clean', () => {
  for (const [name, list] of Object.entries({ PRODUCTS, SPORTS, ATHLETES, NEWS })) { unique(name, list.map(x => x.slug)); for (const x of list) assert.match(x.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/) }
  unique('events', EVENTS.map(e => e.id))
})
test('every picture a page asks for is on disk', () => {
  for (const p of Object.values(PHOTOS)) file(p.src)
  for (const p of PRODUCTS) { file(`/media/sets/${p.slug}.avif`); file(`/media/sets/${p.slug}.webp`); file(`/media/og/${p.slug}.jpg`); if (p.photo) { file(`/media/cans/${p.slug}.webp`); file(`/media/labels/${p.slug}.webp`) } }
  for (const s of HERO) for (const f of ['plate.avif', 'plate.webp', 'before.avif', 'before.webp', 'entrance.mp4']) file(`/media/hero/${s.slug}/${f}`)
  for (const s of SPORTS) file(`/media/og/sport-${s.slug}.jpg`)
  for (const a of ATHLETES) if (a.photo) file(`/media/og/atleta-${a.slug}.jpg`)
  for (const n of NEWS) if (n.photo) file(`/media/og/noticia-${n.slug}.jpg`)
  for (const n of ['home', 'deportes', 'atletas', 'eventos', 'noticias', 'monster-world']) file(`/media/og/${n}.jpg`)
})
test('stories, people, sports and results point at things that exist', () => {
  for (const a of ATHLETES) { assert.ok(sport(a.sport), a.slug); assert.ok(a.photo || a.slot, `${a.slug} has neither picture nor slot`) }
  for (const n of NEWS) { if (n.sport) assert.ok(sport(n.sport), n.slug); for (const a of n.athletes ?? []) assert.ok(ATHLETES.some(x => x.slug === a), `${n.slug}: ${a}`) }
  for (const r of RESULTS) assert.ok(sport(r.sport), r.id)
  for (const c of CAN_SOURCES.flatMap(s => s.cans)) assert.ok(product(c)?.photo, c)
  for (const p of PRODUCTS) if (p.photo) assert.ok(CAN_SOURCES.some(s => s.cans.includes(p.slug)), `${p.slug} has no credit`)
})
test('no text is empty, both languages are there and nothing carries an emoji or a leftover mark', () => {
  for (const [at, s] of words(ALL)) { assert.ok(s.trim(), 'empty ' + at); assert.doesNotMatch(s, /\p{Extended_Pictographic}|\[FALTA|TODO|lorem/u, `${at}: ${s}`) }
  const pairs = (o: unknown, at = ''): void => { if (o && typeof o === 'object') { const k = Object.keys(o); assert.ok(k.includes('es') === k.includes('en'), at); for (const x of k) pairs((o as Record<string, unknown>)[x], `${at}.${x}`) } }
  pairs(ALL)
})
test('every figure names an https source', () => {
  for (const p of PRODUCTS) { assert.ok(p.facts.length, p.slug); for (const f of p.facts) { assert.match(f.source, /^https:/); if (p.sugarFree && f.sugars != null) assert.equal(f.sugars, 0, p.slug) } }
  for (const x of [...NEWS, ...RESULTS, ...EVENTS, ...SPORTS.flatMap(s => s.facts)]) assert.match(x.source, /^https:/)
  for (const a of ATHLETES) for (const s of [a.official, ...a.sources]) assert.match(s, /^https:/)
})
