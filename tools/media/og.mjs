// node tools/media/og.mjs   (Node 24 reads the .ts content files as they are)
// Share pictures, 1200x630: the page's own photograph and a slanted plate with the logo. No words, so both languages share them.
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'
import { ATHLETES } from '../../content/athletes.ts'
import { NEWS } from '../../content/news.ts'
import { photo } from '../../content/photos.ts'
import { SPORTS } from '../../content/sports.ts'

const W = 1200, H = 630, out = 'public/media/og'
await mkdir(out, { recursive: true })
const clear = { r: 0, g: 0, b: 0, alpha: 0 }
const slab = (w, h, background) => sharp({ create: { width: w, height: h, channels: 4, background } }).affine([[1, -.1763], [0, 1]], { background: clear }).png().toBuffer()
const plate = await slab(430, 176, '#050604'), edge = await slab(18, 176, '#95d600')
const logo = await sharp('public/media/brand/monster-energy.webp').resize({ height: 128 }).png().toBuffer()

/** Same crop as object-fit: cover with that object-position. */
async function card(name, src, focus) {
  const file = 'public' + src, { width, height } = await sharp(file).metadata(), k = Math.max(W / width, H / height), w = Math.ceil(width * k), h = Math.ceil(height * k)
  const [x, y] = focus.split(' ').map(v => parseFloat(v) / 100)
  const { size } = await sharp(file).resize(w, h).extract({ left: Math.round((w - W) * x), top: Math.round((h - H) * y), width: W, height: H })
    .composite([{ input: plate, left: -40, top: H - 176 }, { input: edge, left: 404, top: H - 176 }, { input: logo, left: 56, top: H - 152 }])
    .jpeg({ quality: 80, mozjpeg: true }).toFile(`${out}/${name}.jpg`)
  return `${name} ${Math.round(size / 1024)} KB`
}
// an upright photograph needs its own window at 1200x630
const FOCUS = { skate: '55% 74%' }
const from = (name, id) => { const p = photo(id); return card(name, p.src, FOCUS[id] ?? p.focus) }
const done = await Promise.all([
  card('home', '/media/hero/original-green/plate.webp', '50% 34%'),
  from('deportes', 'fmx'), from('atletas', ATHLETES.find(a => a.photo).photo), from('eventos', 'supercross'), from('noticias', NEWS.find(n => n.cover).cover.photo), from('monster-world', 'st-stage'),
  ...SPORTS.map(s => from('sport-' + s.slug, s.photo)),
  ...ATHLETES.filter(a => a.photo).map(a => from('atleta-' + a.slug, a.photo)),
  ...NEWS.map(n => (n.photo ? from('noticia-' + n.slug, n.photo) : Promise.resolve(`no photo: ${n.slug}`))),
])
console.log(done.join('\n'))
