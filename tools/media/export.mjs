// node tools/media/export.mjs <render folder> [cans] [hero] [labels] [sets] [og]
// Turns the Blender renders into the files the site serves. Everything goes under public/media.
import { mkdir, readdir, copyFile, access } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const [from, ...only] = process.argv.slice(2)
if (!from) throw new Error('usage: node tools/media/export.mjs <render folder> [cans] [hero] [labels] [sets] [og]')
const want = k => !only.length || only.includes(k)
const out = 'public/media'
const has = f => access(f).then(() => true, () => false)

if (want('cans')) {
  await mkdir(join(out, 'cans'), { recursive: true })
  for (const f of (await readdir(join(from, 'cut'))).filter(f => f.endsWith('.png'))) {
    const to = join(out, 'cans', f.replace('.png', '.webp'))
    const i = await sharp(join(from, 'cut', f)).webp({ quality: 90, alphaQuality: 95, effort: 6 }).toFile(to)
    console.log(to, i.width + 'x' + i.height, Math.round(i.size / 1024) + ' KB')
  }
}

if (want('hero')) {
  for (const slug of ['original-green', 'ultra-white', 'mango-loco']) {
    const dir = join(from, 'clip', slug), to = join(out, 'hero', slug)
    await mkdir(to, { recursive: true })
    // before compose_clip.py has run, the bare render of the set stands in for the plate
    const plate = (await has(join(dir, 'plate.png'))) ? join(dir, 'plate.png') : join(from, slug, 'base.png')
    for (const [name, src] of [['plate', plate], ['before', join(dir, 'before.png')]]) {
      if (!(await has(src))) continue
      const a = await sharp(src).avif({ quality: 62, effort: 5, chromaSubsampling: '4:4:4' }).toFile(join(to, name + '.avif'))
      const w = await sharp(src).webp({ quality: 86, effort: 6 }).toFile(join(to, name + '.webp'))
      console.log(slug, name, 'avif', Math.round(a.size / 1024), 'webp', Math.round(w.size / 1024), 'KB')
    }
    if (await has(join(dir, 'entrance.mp4'))) await copyFile(join(dir, 'entrance.mp4'), join(to, 'entrance.mp4'))
  }
}

if (want('labels')) {
  const labels = process.env.LABELS ?? join(from, '..', 'lab')
  await mkdir(join(out, 'labels'), { recursive: true })
  const slugs = (await readdir(join(out, 'cans'))).map(f => f.replace('.webp', ''))
  await Promise.all(slugs.map(async s => {
    const i = await sharp(join(labels, s + '.png')).resize({ width: 960, withoutEnlargement: true }).webp({ quality: 84 }).toFile(join(out, 'labels', s + '.webp'))
    console.log('label', s, i.width + 'x' + i.height, Math.round(i.size / 1024) + ' KB')
  }))
}

// where each composition leaves room for the can, as a share of the set (same numbers as studio.py and product.css)
const AT = { left: .66, right: .34, center: .5, tilt: .62 }
const { PRODUCTS } = await import('../../content/products.ts')

if (want('sets')) {
  await mkdir(join(out, 'sets'), { recursive: true })
  await Promise.all(PRODUCTS.map(async ({ slug }) => {
    const src = join(from, 'set', slug + '.png')
    if (!(await has(src))) return console.log('no set for', slug)
    const a = await sharp(src).avif({ quality: 58, effort: 5, chromaSubsampling: '4:4:4' }).toFile(join(out, 'sets', slug + '.avif'))
    const w = await sharp(src).webp({ quality: 84, effort: 6 }).toFile(join(out, 'sets', slug + '.webp'))
    // flat colours of the wall beside the can and of the floor under it, for the text that sits on them
    const mean = async (l, t, wd, h) => { const { channels } = await sharp(await sharp(src).extract({ left: l, top: t, width: wd, height: h }).png().toBuffer()).stats(); return '#' + channels.slice(0, 3).map(c => Math.round(c.mean).toString(16).padStart(2, '0')).join('') }
    console.log(slug.padEnd(26), 'avif', Math.round(a.size / 1024), 'webp', Math.round(w.size / 1024), 'KB  top', await mean(620, 0, 260, 24), 'wall', await mean(700, 420, 160, 160), 'floor', await mean(360, 960, 200, 40))
  }))
}

if (want('og')) {
  await mkdir(join(out, 'og'), { recursive: true })
  for (const { slug, layout, photo } of PRODUCTS) {
    const set = join(from, 'set', slug + '.png'), tilt = layout === 'tilt'
    let can = null
    if (photo) {
      can = sharp(join(from, 'cut', slug + '.png')).resize({ height: 630 })
      can = await (tilt ? can.rotate(12, { background: '#0000' }) : can).png().toBuffer({ resolveWithObject: true })
    }
    // 1200 x 750 frame, cropped to the 630 px that hold the can
    const frame = await sharp(set).resize(1200, 750).composite(can ? [{ input: can.data, left: Math.round(1200 * AT[layout] - can.info.width / 2), top: Math.round(375 - can.info.height / 2 - (tilt ? 45 : 0)) }].map(c => (c.top < 0 ? { ...c, top: 0 } : c)) : []).png().toBuffer()
    const i = await sharp(frame).extract({ left: 0, top: 62, width: 1200, height: 630 }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(out, 'og', slug + '.jpg'))
    console.log('og', slug, Math.round(i.size / 1024) + ' KB')
  }
}
