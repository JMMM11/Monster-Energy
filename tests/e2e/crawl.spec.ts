import { expect, test } from '@playwright/test'

/** Reads every address of the sitemap from inside the browser, so the HTML is parsed for real. */
test('every page of the sitemap is complete and every link inside the site works', async ({ page }) => {
  test.setTimeout(90_000)
  await page.goto('/robots.txt')
  const r = await page.evaluate(async () => {
    const at = (u: string) => new URL(u, location.origin).pathname + new URL(u, location.origin).search
    const xml = new DOMParser().parseFromString(await (await fetch('/sitemap.xml')).text(), 'text/xml'), pages = [...xml.querySelectorAll('url > loc')].map(l => new URL(l.textContent!).pathname)
    let gaps = 0 // facts nobody has published, marked as such on the page
    const bad: string[] = [], links = new Set<string>(), files = new Set<string>(), titles = new Map<string, string>()
    const each = async <T,>(list: T[], f: (x: T) => Promise<void>) => { const q = [...list]; await Promise.all(Array.from({ length: 8 }, async () => { for (let x = q.shift(); x !== undefined; x = q.shift()) await f(x) })) }
    await each(pages, async u => {
      const res = await fetch(u), html = await res.text(), d = new DOMParser().parseFromString(html, 'text/html'), say = (m: string) => bad.push(`${u}: ${m}`)
      const get = (s: string, a = 'content') => d.querySelector(s)?.getAttribute(a) ?? ''
      if (res.status !== 200) say(`status ${res.status}`)
      if (d.querySelectorAll('h1').length !== 1) say(`${d.querySelectorAll('h1').length} h1`)
      const title = d.title, desc = get('meta[name="description"]')
      if (title.length < 10 || title.length > 70) say(`title of ${title.length}: ${title}`)
      if (desc.length < 50 || desc.length > 175) say(`description of ${desc.length}`)
      const key = d.documentElement.lang + title; if (titles.has(key)) say(`same title as ${titles.get(key)}`); else titles.set(key, u)
      if (at(get('link[rel="canonical"]', 'href')) !== u) say(`canonical ${get('link[rel="canonical"]', 'href')}`)
      if (d.querySelectorAll('link[rel="alternate"][hreflang]').length !== 3) say('hreflang')
      if (d.documentElement.lang !== (u.startsWith('/en') ? 'en' : 'es')) say(`lang ${d.documentElement.lang}`)
      const og = get('meta[property="og:image"]'); if (og) files.add(at(og)); else say('no og:image')
      const seen = html.replace(/<script[\s\S]*?<\/script>/g, ''); if (/<svg|undefined|NaN(?!a)|\[object/.test(seen)) say('leftover in the HTML'); if (/\[(FALTA|MISSING)/.test(seen)) gaps++
      d.querySelectorAll('img:not([alt])').forEach(i => say(`img without alt ${i.getAttribute('src')}`))
      const ids = [...d.querySelectorAll('[id]')].map(e => e.id), twice = ids.filter((x, i) => ids.indexOf(x) !== i); if (twice.length) say(`repeated id ${twice}`)
      let level = 0; d.querySelectorAll('h1,h2,h3,h4').forEach(h => { const n = +h.tagName[1]!; if (n > level + 1 && level) say(`h${level} then h${n}: ${h.textContent!.slice(0, 30)}`); level = n })
      d.querySelectorAll('script[type="application/ld+json"]').forEach(s => { try { JSON.parse(s.textContent!) } catch { say('broken JSON-LD') } })
      d.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(a => {
        const h = a.getAttribute('href')!
        if (h === '#' || h === '') say(`empty link ${a.textContent}`)
        else if (h.startsWith('#')) { if (!d.getElementById(h.slice(1))) say(`no target ${h}`) } else if (h.startsWith('/')) links.add(h.split('#')[0]!)
        else if (a.target === '_blank' && !/noreferrer|noopener/.test(a.rel)) say(`rel ${h}`)
        if (!(a.ariaHidden || a.textContent!.trim() || a.getAttribute('aria-label') || a.querySelector('img[alt]:not([alt=""])'))) say(`link without a name ${h}`)
      })
    })
    await each([...links, ...files], async u => { const s = (await fetch(u, { method: 'HEAD' })).status; if (s !== 200) bad.push(`link ${u}: ${s}`) })
    return { pages: pages.length, links: links.size, files: files.size, gaps, bad }
  })
  console.log(`${r.pages} pages, ${r.links} links, ${r.files} share pictures, ${r.gaps} pages with a missing fact`)
  expect(r.bad).toEqual([]); expect(r.pages).toBeGreaterThan(100)
})

/** One page of each kind, opened and walked to the end. */
for (const u of ['/', '/bebidas', '/bebidas/original-green', '/bebidas/ultra-white', '/deportes', '/deportes/automovilismo', '/atletas', '/atletas/lando-norris', '/eventos', '/noticias', '/noticias/medina-cuarto-titulo', '/monster-world', '/faq', '/contacto', '/legal', '/creditos', '/en', '/en/drinks/mango-loco'])
  test(`no errors in the console: ${u}`, async ({ page }) => {
    const log: string[] = []
    // "preloaded using link preload": Next fetches the stylesheet of the pages it links to, and Chrome remarks on it when nobody goes there
    page.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && !/GPU stall|WebGL|preloaded using link preload/.test(m.text()))) log.push(m.text()) })
    page.on('pageerror', e => log.push(String(e))); page.on('response', r => { if (r.status() >= 400) log.push(`${r.status()} ${r.url()}`) })
    // idle first and a pause at the foot, as somebody who reads: Next learns routes from the first links and may then ask for the last ones wrong
    await page.goto(u, { waitUntil: 'networkidle' })
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 130)) } })
    await page.waitForTimeout(2000); expect(log).toEqual([])
  })
