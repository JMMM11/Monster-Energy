import { expect, test } from '@playwright/test'

test.use({ trace: 'off' }) // hundreds of measurements per page: recording them takes longer than taking them

// the fourteen widths of the brief, four phones on their side and a small window
const SIZES = [...[320, 360, 375, 390, 412, 430, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560].map(w => [w, w < 768 ? 800 : 900] as const), [667, 375], [740, 360], [844, 390], [932, 430], [900, 700]] as const
const PAGES = ['/', '/bebidas', '/bebidas/mango-loco', '/bebidas/ultra-white', '/deportes', '/deportes/automovilismo', '/atletas', '/atletas/lando-norris', '/eventos', '/noticias', '/noticias/medina-cuarto-titulo', '/monster-world', '/faq', '/contacto', '/legal', '/creditos', '/en/drinks/pipeline-punch', '/no-existe']

const PICTURES = /\.(mp4|avif|webp|jpe?g|png)\b|_next\/image/

/** Words that leave the screen. What bleeds on purpose is marked data-bleed; words nobody can see yet do not count. */
const cut = () => {
  const out: string[] = [], W = document.documentElement.clientWidth
  if (document.documentElement.scrollWidth > W) out.push(`page scrolls sideways: ${document.documentElement.scrollWidth}`)
  const walk = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT), range = document.createRange()
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const el = n.parentElement!
    if (!n.textContent!.trim() || el.closest('[aria-hidden="true"], .vh, [inert], [data-bleed], script, style, dialog:not([open])')) continue
    range.selectNodeContents(n); const b = range.getBoundingClientRect()
    if (!b.width || !b.height || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue
    let box: Element | null = el, free = false // a row that scrolls sideways may hold more than fits
    for (; box; box = box.parentElement) if (/auto|scroll/.test(getComputedStyle(box).overflowX) && box !== document.documentElement && box !== document.body) { free = true; break }
    if (!free && (b.left < -1 || b.right > W + 1)) out.push(`${el.tagName.toLowerCase()}.${el.className} «${n.textContent!.trim().slice(0, 28)}» ${Math.round(b.left)}..${Math.round(b.right)}`)
  }
  return [...new Set(out)].slice(0, 6)
}
for (const u of PAGES)
  test(`nothing is cut at 19 sizes: ${u}`, async ({ browser }) => {
    test.setTimeout(60_000)
    // still pages, because a slide passing by is not a cut word, and no pictures, because only the words are measured
    const page = await browser.newPage({ reducedMotion: 'reduce' }), bad: string[] = []
    await page.route(PICTURES, r => r.abort()); await page.goto(u)
    // Chrome applies media queries on the next frame, late on a busy computer: this mark changes together with the page's own
    await page.addStyleTag({ content: SIZES.map(([w, h]) => `@media (width: ${w}px) and (height: ${h}px) { :root { --size: ${w}x${h} } }`).join('') })
    for (const [width, height] of SIZES) {
      await page.setViewportSize({ width, height })
      await page.waitForFunction(s => getComputedStyle(document.documentElement).getPropertyValue('--size').trim() === s, `${width}x${height}`); await page.waitForTimeout(100)
      let now = await page.evaluate(cut) // a resize settles over a few frames: cut means still cut after three seconds
      for (let i = 0; now.length && i < 15; i++) { await page.waitForTimeout(200); now = await page.evaluate(cut) }
      for (const b of now) bad.push(`${width}x${height}: ${b}`)
    }
    expect(bad).toEqual([]); await page.close()
  })

/** Everything a finger can press is at least 44 x 44, counting the invisible margin around it. Links inside a sentence are exempt (WCAG 2.5.8). */
for (const u of PAGES)
  test(`fingers fit: ${u}`, async ({ browser }) => {
    const c = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' }), page = await c.newPage()
    await page.route(PICTURES, r => r.abort()); await page.goto(u); await page.waitForTimeout(400)
    const bad = await page.evaluate(async () => {
      const out: string[] = []
      for (const el of document.querySelectorAll<HTMLElement>('a[href], button, input:not([type="hidden"]), select, summary')) {
        if (el.closest('[inert], [aria-hidden="true"], dialog:not([open]), details:not([open]) > :not(summary)') || el.matches(':disabled')) continue
        const t = el.matches('input[type="radio"], input[type="checkbox"]') ? (el.closest('label') ?? el) : el
        let b = t.getBoundingClientRect()
        if (!b.width || !b.height || getComputedStyle(t).visibility === 'hidden' || (b.width >= 43.5 && b.height >= 43.5)) continue
        if (getComputedStyle(el).display === 'inline' && el.closest('p, li, dd, address')?.textContent!.trim() !== el.textContent!.trim()) continue
        t.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise(r => requestAnimationFrame(r)); b = t.getBoundingClientRect()
        const cx = b.left + b.width / 2, cy = b.top + b.height / 2, hit = (x: number, y: number) => { const e = document.elementFromPoint(x, y); return !!e && (t.contains(e) || e.contains(t) === false && e.closest('a, button, label, summary') === t) }
        const h = t.matches('.rail [role="tab"]') ? 19 : 21 // the hero's dashes: 34 px wide and 7 apart by specification, so 41 is all there is
        const tall = b.height >= 43.5 || (hit(cx, cy - h) && hit(cx, cy + h)), wide = b.width >= 43.5 || (hit(cx - h, cy) && hit(cx + h, cy))
        if (!tall || !wide) out.push(`${t.tagName.toLowerCase()}.${t.className} «${(t.textContent || t.getAttribute('aria-label') || '').trim().slice(0, 24)}» ${Math.round(b.width)}x${Math.round(b.height)}`)
      }
      return [...new Set(out)].slice(0, 10)
    })
    expect(bad).toEqual([]); await c.close()
  })
