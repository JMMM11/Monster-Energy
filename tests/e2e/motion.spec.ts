import { expect, test, type Page } from '@playwright/test'

/** Scrolls to a point of a section: 0 when its top meets the screen's, 1 when its bottom does. */
const at = (p: Page, sel: string, k = 0) => p.evaluate(([s, n]) => { const r = document.querySelector(s)!.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + (r.height - innerHeight) * n, behavior: 'instant' }) }, [sel, k] as const)
/** Remembers every element the browser moves between two states of the page. */
const spy = (p: Page) => p.evaluate(() => {
  const w = window as unknown as { moved: string[] }, start = document.startViewTransition.bind(document)
  w.moved = []
  document.startViewTransition = ((x: never) => { const v = start(x); void v.ready.then(() => { for (const a of document.getAnimations()) w.moved.push((a.effect as KeyframeEffect).pseudoElement ?? '') }, () => {}); return v }) as typeof document.startViewTransition
})
const moved = (p: Page, what: string) => expect.poll(() => p.evaluate(s => (window as unknown as { moved: string[] }).moved.filter(x => x.startsWith(`::view-transition-group(${s}`)).length, what)).toBeGreaterThan(0)

test('the header tightens past 80 px and underlines the link under the mouse', async ({ page }) => {
  await page.goto('/eventos')
  const bar = page.locator('.bar'), logo = () => page.locator('.bar .logo').evaluate(e => e.getBoundingClientRect().width), wide = await logo()
  await page.evaluate(() => scrollTo({ top: 60, behavior: 'instant' })); await expect(bar).not.toHaveAttribute('data-solid')
  await page.evaluate(() => scrollTo({ top: 200, behavior: 'instant' })); await expect(bar).toHaveAttribute('data-solid'); await expect.poll(logo).toBeLessThan(wide - 5)
  const link = page.locator('.bar-in nav a:not([aria-current])').first(), line = () => link.evaluate(e => new DOMMatrix(getComputedStyle(e, '::after').transform).a)
  expect(await line()).toBe(0); await link.hover(); await expect.poll(line).toBe(1)
})
test('the can stays put while its four chapters go by', async ({ page }) => {
  await page.goto('/')
  const read: (string | null)[] = []
  for (const k of [0, 1 / 3, 2 / 3, 1]) {
    await at(page, '.story', k); await page.waitForTimeout(700)
    expect(await page.locator('.story-pin').evaluate(e => Math.abs(e.getBoundingClientRect().top))).toBeLessThan(2); read.push(await page.locator('.story li[data-on] b').textContent())
  }
  expect(read).toEqual(['2002', '32 mg', 'Código', '97 %'])
})
test('the can travels from the catalogue to its page', async ({ page }) => {
  await page.goto('/bebidas'); await spy(page)
  await page.locator('.pc a[href="/bebidas/ultra-white"]').first().click(); await expect(page).toHaveURL(/ultra-white$/, { timeout: 15_000 }); await moved(page, 'can-ultra-white')
})
test('cards glide to their new place when a filter changes', async ({ page }) => {
  await page.goto('/bebidas'); await spy(page)
  await page.locator('.cat-set label').nth(2).click(); await moved(page, 'card-')
})
test('five quick changes of can end on the last one', async ({ page }) => {
  await page.goto('/'); await at(page, '.picker'); await page.waitForTimeout(400)
  const cans = page.locator('.pk-rail label'), name = (await cans.nth(5).getAttribute('title'))!
  for (const i of [1, 2, 3, 4, 5]) await cans.nth(i).click()
  await expect(page.locator('.pk-can.now img').first()).toHaveAttribute('alt', new RegExp(name)); await expect(page.locator('.pk-can.now')).toHaveCount(1); expect(await page.locator('.pk-can').count()).toBeLessThan(3)
})
test('entrances play once and the page goes back to the top', async ({ page }) => {
  await page.goto('/atletas')
  const walk = () => page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .7) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 90)) } })
  await walk(); await page.waitForTimeout(900); expect(await page.locator('main [data-in]:not([data-seen])').count()).toBe(0)
  await page.evaluate(() => { const w = window as unknown as { again: number }; w.again = 0; for (const k of ['animationstart', 'transitionrun']) document.addEventListener(k, e => { if ((e.target as Element).closest('[data-in]')) w.again++ }); scrollTo({ top: 0, behavior: 'instant' }) })
  await walk(); expect(await page.evaluate(() => (window as unknown as { again: number }).again)).toBe(0)
  await page.locator('.foot-up').click(); await expect.poll(() => page.evaluate(() => scrollY), { timeout: 6000 }).toBe(0)
})
test('the tape stops out of sight, and when asked to', async ({ page }) => {
  await page.goto('/')
  const state = () => page.locator('.band-run').evaluate(e => getComputedStyle(e).animationPlayState)
  await at(page, '.band', .5); await expect.poll(state).toBe('running')
  await page.locator('.band button').click(); await page.mouse.move(5, 5); await expect.poll(state).toBe('paused')
  await page.locator('.band button').click(); await page.mouse.move(5, 5); await expect.poll(state).toBe('running')
  await at(page, '.foot'); await expect.poll(state).toBe('paused')
})
for (const u of ['/', '/bebidas', '/bebidas/mango-loco', '/deportes', '/atletas', '/eventos', '/noticias', '/monster-world', '/faq'])
  test(`with reduced motion nothing moves by itself and nothing is hidden: ${u}`, async ({ browser }) => {
    const page = await browser.newPage({ reducedMotion: 'reduce' }); await page.goto(u); await page.waitForTimeout(500)
    const seen = await page.evaluate(async () => {
      const alive = new Set<string>(), faint = new Set<string>(), name = (e: Element) => `${e.tagName}.${e.className}`
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .8) {
        scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60))
        for (const a of document.getAnimations()) if (a.playState === 'running' && a.timeline instanceof DocumentTimeline && a.effect?.getComputedTiming().iterations === Infinity) alive.add(name((a.effect as KeyframeEffect).target!))
        for (const e of document.querySelectorAll('[data-in]')) { const r = e.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight && +getComputedStyle(e).opacity < 1) faint.add(name(e)) }
        for (const v of document.querySelectorAll('video')) if (!v.paused) alive.add('video')
      }
      return { alive: [...alive], faint: [...faint] }
    })
    expect(seen).toEqual({ alive: [], faint: [] }); await page.close()
  })
