import assert from 'node:assert/strict'
import test from 'node:test'
import { brief } from '../../lib/seo.ts'

test('descriptions end at a sentence, or at a word, and never pass the limit', () => {
  assert.equal(brief('Corta.'), 'Corta.')
  assert.equal(brief('Una frase entera que cabe. Otra que ya no cabe porque es larga', 40), 'Una frase entera que cabe.')
  assert.equal(brief('sin puntos, solo palabras, y más palabras', 27), 'sin puntos, solo palabras…')
  for (let n = 20; n < 200; n++) assert.ok(brief('palabra, '.repeat(40), n).length <= n + 1)
})
