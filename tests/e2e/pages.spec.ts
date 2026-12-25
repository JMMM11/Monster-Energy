import { expect, test } from '@playwright/test'
import { ATHLETES } from '../../content/athletes.ts'
import { EVENTS } from '../../content/events.ts'
import { NEWS } from '../../content/news.ts'

test('the results broadcast changes channel with the arrow keys', async ({ page }) => {
  await page.goto('/deportes')
  const tabs = page.getByRole('tablist', { name: 'Resultados de 2026' }).getByRole('tab'), title = page.locator('#tv-panel h3'), before = await title.textContent()
  await tabs.first().focus(); await page.keyboard.press('ArrowRight')
  await expect(tabs.nth(1)).toBeFocused(); await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true'); await expect(title).not.toHaveText(before!)
  await page.keyboard.press('End'); await expect(tabs.last()).toBeFocused(); await page.keyboard.press('ArrowRight'); await expect(tabs.first()).toBeFocused()
  await expect(title).toHaveText(before!)
})
test('the athletes filter survives a visit to a profile', async ({ page }) => {
  const surf = ATHLETES.filter(a => a.sport === 'surf').length
  await page.goto('/atletas'); await expect(page.locator('.wall > li')).toHaveCount(ATHLETES.length)
  await page.getByRole('group', { name: 'Deporte' }).first().getByText('Surf').click()
  await expect(page).toHaveURL(/deporte=surf/); await expect(page.locator('.wall > li')).toHaveCount(surf)
  await page.locator('.wall > li a').first().click({ force: true }); await expect(page).toHaveURL(/atletas\/[a-z-]+$/) // pressed while the posters are still gliding
  await page.goBack(); await expect(page.locator('.wall > li')).toHaveCount(surf)
})
test('the blank poster prints the surname and the sport you give it', async ({ page }) => {
  await page.goto('/atletas'); const poster = page.locator('.poster.yp')
  await page.getByLabel('Tu apellido').fill('Núñez <3'); await expect(page.getByLabel('Tu apellido')).toHaveValue('Núñez 3')
  await expect(poster).toContainText('Núñez 3')
  await page.locator('.yp-form').getByText('Surf').click(); await expect(poster.locator('.po-top b')).toHaveText('Surf')
})
test('the calendar filters, says how many dates are left and hands out calendar files', async ({ page, request }) => {
  await page.goto('/eventos'); const count = page.locator('.ev-bar p[aria-live]')
  await page.locator('.ev-bar').getByText('PBR').click(); await expect(page).toHaveURL(/serie=pbr/)
  await expect(count).toContainText(`${EVENTS.filter(e => e.series === 'pbr').length} fechas`)
  await page.getByLabel('Mes').selectOption('2027-01'); await expect(count).toContainText(String(EVENTS.filter(e => e.series === 'pbr' && e.from.startsWith('2027-01')).length))
  await count.getByRole('button', { name: 'Quitar los filtros' }).click(); await expect(count).toContainText(`${EVENTS.length} fechas`); expect(new URL(page.url()).search).toBe('')
  const file = await request.get((await page.locator('.ev-do a[download]').first().getAttribute('href'))!)
  expect(file.headers()['content-type']).toContain('text/calendar'); expect(await file.text()).toMatch(/^BEGIN:VCALENDAR\r\n[\s\S]+END:VCALENDAR\r\n$/)
})
test('loading more news puts the focus on the first one that arrives', async ({ page }) => {
  await page.goto('/noticias'); await expect(page.locator('.nw')).toHaveCount(5)
  await page.getByRole('button', { name: /^Cargar \d+ más$/ }).click()
  await expect(page.locator('.nw')).toHaveCount(NEWS.length - 1); await expect(page.locator('.nw').nth(5).getByRole('link')).toBeFocused(); await expect(page).toHaveURL(/todas=1/)
  await page.locator('.nw-bar label').nth(1).click(); await expect(page).toHaveURL(/tema=/); expect(await page.locator('.nw').count()).toBeGreaterThan(0)
})
test('stickers come off when dragged and open their link when clicked', async ({ page }) => {
  await page.goto('/monster-world'); await page.waitForTimeout(700)
  const can = page.locator('.stk:has(.s-can)'), b = (await can.boundingBox())!
  await can.hover(); await expect(page.locator('.drag-tip')).toHaveAttribute('data-on', '') // the mouse is told it can drag
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await page.mouse.move(b.x + b.width / 2 - 170, b.y + b.height / 2 + 200, { steps: 8 }); await page.mouse.up()
  await expect(page).toHaveURL(/monster-world$/); const moved = (await can.boundingBox())!; expect(b.x - moved.x).toBeGreaterThan(120)
  await page.locator('.s-burst').click(); await expect(page).toHaveURL(/\/bebidas$/)
})
test('every question on the label has its answer in sight', async ({ page }) => {
  await page.goto('/faq'); const rows = page.locator('.fq-row')
  await expect(page.locator('.fq-n b')).toHaveText(String(await rows.count()))
  for (const r of await rows.all()) { await expect(r.locator('b')).toBeVisible(); await expect(r.locator('p')).toBeVisible() }
})
test('without scripts every page still shows its content', async ({ browser }) => {
  const c = await browser.newContext({ javaScriptEnabled: false }), page = await c.newPage()
  for (const [u, what] of [['/', '.slide.is-on h1'], ['/bebidas', '.cat-wall > li'], ['/bebidas/ultra-white', 'table'], ['/deportes', '.tv-tower li'], ['/atletas', '.wall > li'], ['/eventos', '.ev'], ['/noticias', '.nw']] as const) {
    await page.goto(u); const el = page.locator(what).first(); await el.scrollIntoViewIfNeeded(); await expect(el, u).toBeVisible()
    await expect.poll(() => el.evaluate(e => { let o = 1; for (let n: Element | null = e; n; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o }), { message: u }).toBeGreaterThan(.9)
  }
  await c.close()
})
