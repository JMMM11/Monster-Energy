import { expect, test } from '@playwright/test'

test('a filter goes to the address, survives a product visit and can be shared', async ({ page }) => {
  await page.goto('/bebidas')
  await expect(page.locator('.cat-wall > li')).toHaveCount(19)
  await page.locator('.cat-bar').getByText('Monster Ultra').click()
  await expect(page).toHaveURL(/familia=ultra/)
  await expect(page.locator('.cat-count b')).not.toHaveText('19') // the count changes with the cards, a moment after the address
  const n = Number(await page.locator('.cat-count b').textContent()); expect(n).toBeLessThan(19)
  await expect(page.locator('.cat-wall > li')).toHaveCount(n)
  await page.locator('.cat-wall').getByRole('link', { name: 'Ultra Red' }).click(); await expect(page).toHaveURL(/bebidas\/ultra-red/)
  await page.goBack(); await expect(page).toHaveURL(/familia=ultra/); await expect(page.locator('.cat-wall > li')).toHaveCount(n)
  await page.reload(); await expect(page.locator('.cat-wall > li')).toHaveCount(n)
})
test('an impossible combination says so and offers the way back', async ({ page }) => {
  await page.goto('/bebidas?familia=java&sabor=berry')
  await expect(page.getByRole('heading', { name: 'Ninguna lata cumple todo eso' })).toBeVisible()
  await page.locator('.cat-none').getByRole('button', { name: 'Quitar los filtros' }).click()
  await expect(page.locator('.cat-wall > li')).toHaveCount(19); expect(new URL(page.url()).search).toBe('')
})
test('quick view opens over the wall and gives the focus back', async ({ page }) => {
  await page.goto('/bebidas')
  const open = page.getByRole('button', { name: 'Vista rápida de Ultra White' })
  await open.focus(); await page.keyboard.press('Enter')
  const box = page.getByRole('dialog', { name: 'Monster Ultra White' })
  await expect(box).toBeInViewport({ ratio: 1 }); await expect(box.getByRole('link', { name: 'Ficha completa' })).toHaveAttribute('href', '/bebidas/ultra-white')
  await page.keyboard.press('Escape'); await expect(box).toBeHidden(); await expect(open).toBeFocused()
})
test('on a phone the filters live in a sheet and stay after closing it', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), page = await c.newPage()
  await page.goto('/bebidas'); await page.getByRole('button', { name: /^Filtrar/ }).tap()
  const box = page.getByRole('dialog', { name: 'Filtros' }); await expect(box).toBeInViewport({ ratio: .9 })
  await box.getByText('Sin azúcares').tap(); await box.getByRole('button', { name: /^Ver \d+ latas/ }).tap()
  await expect(box).toBeHidden(); await expect(page).toHaveURL(/sin-azucares=1/)
  await expect(page.locator('.cat-wall > li')).toHaveCount(9); await c.close()
})
test('a product page buys, spells out its facts and leads to the next can', async ({ page }) => {
  await page.goto('/bebidas/mango-loco')
  await page.getByRole('button', { name: 'Añadir al carrito Mango Loco' }).first().click()
  await expect(page.getByRole('button', { name: 'Carrito, 1 lata' })).toBeVisible()
  await expect(page.getByRole('table').first()).toBeVisible()
  const next = page.getByRole('link', { name: /^Siguiente: / }), to = await next.getAttribute('href')
  await next.click(); await expect(page).toHaveURL(new RegExp(to!.replace(/\//g, '\\/') + '$'))
})
