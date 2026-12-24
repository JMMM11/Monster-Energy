import { expect, test, type Page } from '@playwright/test'

const tab = (p: Page, name: string) => p.getByRole('tab', { name })
const on = (p: Page, name: string) => expect(tab(p, name)).toHaveAttribute('aria-selected', 'true', { timeout: 3000 })
const hold = (p: Page) => p.getByRole('button', { name: 'Pausar el pase de latas' }).click()
/** the slider accepts wheel, keys and swipes once every 1100 ms */
const gap = (p: Page) => p.waitForTimeout(1250)

/** The slider paints the nav colour on <html> as soon as it is listening. Waiting for the load event would let the autoplay move first. */
const open = async (p: Page) => { await p.goto('/', { waitUntil: 'commit' }); await p.waitForFunction(() => document.documentElement?.style.getPropertyValue('--nav-ink')) }

test.beforeEach(({ page }) => open(page))

test('arrows wrap around and dashes jump', async ({ page }) => {
  await hold(page)
  await page.getByRole('button', { name: 'Lata siguiente' }).click(); await on(page, 'Ultra White')
  await tab(page, 'Unleash The Beast').click(); await on(page, 'Unleash The Beast')
  await page.getByRole('button', { name: 'Lata anterior' }).click(); await on(page, 'Mango Loco')
  await expect(page.locator('.slide.is-on .copy:not(.ghost) h2')).toHaveText(/Mango\s*Loco/)
})
test('keys move one slide and stop at the ends', async ({ page }) => {
  await hold(page); await page.evaluate(() => (document.activeElement as HTMLElement).blur())
  await page.keyboard.press('ArrowDown'); await on(page, 'Ultra White'); await gap(page)
  await page.keyboard.press('ArrowUp'); await on(page, 'Unleash The Beast'); await gap(page)
  await page.keyboard.press('ArrowUp'); await page.waitForTimeout(400); await on(page, 'Unleash The Beast')
})
test('the wheel goes through the cans and then lets the page scroll', async ({ page }) => {
  await hold(page); await page.mouse.move(720, 300)
  await page.mouse.wheel(0, 100); await on(page, 'Ultra White'); expect(await page.evaluate(() => scrollY)).toBe(0); await gap(page)
  await page.mouse.wheel(0, 100); await on(page, 'Mango Loco'); expect(await page.evaluate(() => scrollY)).toBe(0); await gap(page)
  for (let i = 0; i < 4; i++) { await page.mouse.wheel(0, 120); await page.waitForTimeout(260) }
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100)
})
test('it plays by itself until it is paused', async ({ page }) => {
  await expect(tab(page, 'Ultra White')).toHaveAttribute('aria-selected', 'true', { timeout: 9000 })
  await hold(page); await page.waitForTimeout(5400); await on(page, 'Ultra White')
})
test('the can flies to the cart and stays there after a reload', async ({ page }) => {
  await hold(page)
  await page.locator('.slide.is-on').getByRole('button', { name: 'Añadir al carrito' }).click()
  await expect(page.locator('.fly')).toHaveCount(1)
  await expect(page.getByRole('button', { name: 'Carrito, 1 lata' })).toBeVisible(); await expect(page.locator('.fly')).toHaveCount(0)
  await page.reload(); await expect(page.getByRole('button', { name: 'Carrito, 1 lata' })).toBeVisible()
})
test('sideways swipes change the can', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), page = await c.newPage()
  await open(page); await hold(page)
  const cdp = await c.newCDPSession(page), touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', x?: number) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y: 300 }] })
  await touch('touchStart', 320); for (const x of [280, 220, 150, 90]) await touch('touchMove', x); await touch('touchEnd')
  await on(page, 'Ultra White'); await c.close()
})
test('with reduced motion nothing plays and cans swap at once', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }), page = await c.newPage()
  await open(page); await page.waitForTimeout(6000); await on(page, 'Unleash The Beast')
  expect(await page.evaluate(() => [...document.querySelectorAll('video')].every(v => v.paused && v.currentTime === 0))).toBe(true)
  await page.getByRole('button', { name: 'Lata siguiente' }).click(); await on(page, 'Ultra White'); expect(await page.locator('.slide .ghost').count()).toBe(0)
  await page.locator('.slide.is-on').getByRole('button', { name: 'Añadir al carrito' }).click()
  await expect(page.getByRole('button', { name: 'Carrito, 1 lata' })).toBeVisible(); await c.close()
})
