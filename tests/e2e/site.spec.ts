import { expect, test } from '@playwright/test'

test('the drinks panel opens with the keyboard and Escape gives the focus back', async ({ page }) => {
  await page.goto('/noticias')
  const b = page.getByRole('button', { name: 'Desplegar Bebidas' })
  await b.focus(); await page.keyboard.press('Enter')
  await expect(b).toHaveAttribute('aria-expanded', 'true'); await expect(page.locator('#mega-bebidas')).toBeVisible()
  await page.keyboard.press('Escape'); await expect(page.locator('#mega-bebidas')).toHaveCount(0); await expect(b).toBeFocused()
})
test('the sports panel follows the pointer and the focus', async ({ page }) => {
  await page.goto('/noticias'); await page.getByRole('link', { name: 'Deportes', exact: true }).first().hover()
  await expect(page.locator('#mega-deportes')).toBeVisible()
  const line = page.locator('#mega-deportes figcaption'), before = await line.textContent()
  await page.locator('#mega-deportes').getByRole('link', { name: 'Surf' }).focus(); await expect(line).not.toHaveText(before!)
  await page.mouse.move(700, 850); await expect(page.locator('#mega-deportes')).toHaveCount(0)
})
test('search finds people without accents or capitals and opens the first with Enter', async ({ page }) => {
  await page.goto('/faq'); await page.getByRole('button', { name: 'Buscar' }).click()
  const box = page.getByRole('dialog', { name: 'Buscar en la web' })
  await box.getByRole('searchbox').fill('zzzz'); await expect(box.getByText('Nada con')).toBeVisible()
  await box.getByRole('searchbox').fill('norris'); await expect(box.getByRole('link', { name: /Lando Norris/ }).first()).toBeVisible()
  await page.keyboard.press('Enter'); await expect(page).toHaveURL(/lando-norris/); await expect(box).toBeHidden()
})
test('the cart changes quantities, removes and ends empty', async ({ page }) => {
  await page.addInitScript(() => { if (!sessionStorage.getItem('set')) { localStorage.setItem('monster-cart:1', '{"ultra-white":1,"khaotic":2}'); sessionStorage.setItem('set', '1') } })
  await page.goto('/legal'); await page.getByRole('button', { name: 'Carrito, 3 latas' }).click()
  const box = page.getByRole('dialog', { name: 'Carrito' })
  await expect(box).toBeInViewport({ ratio: 1 }); await expect(box.getByRole('heading')).toHaveText('3 latas')
  await box.getByRole('group', { name: 'Cantidad de Ultra White' }).getByRole('button', { name: 'Una más' }).click(); await expect(box.getByRole('heading')).toHaveText('4 latas')
  await box.getByRole('button', { name: 'Quitar Khaotic' }).click(); await expect(box.getByRole('heading')).toHaveText('2 latas')
  await box.getByRole('button', { name: 'Quitar Ultra White' }).click(); await expect(box.getByRole('heading')).toHaveText('Ni una lata')
  await page.keyboard.press('Escape'); await expect(box).toBeHidden(); await expect(page.getByRole('button', { name: 'Carrito, 0 latas' })).toBeFocused()
})
test('the phone menu covers the screen, closes with Escape and navigates', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), page = await c.newPage()
  await page.goto('/legal'); const open = page.getByRole('button', { name: 'Abrir el menú' }), box = page.getByRole('dialog', { name: 'Menú' })
  await open.tap(); await expect(box).toBeInViewport({ ratio: 1 }); expect((await box.boundingBox())!.height).toBeGreaterThanOrEqual(840)
  await page.keyboard.press('Escape'); await expect(box).toBeHidden(); await open.tap()
  await box.getByRole('link', { name: 'Atletas' }).tap(); await expect(page).toHaveURL(/atletas$/); await expect(box).toBeHidden(); await c.close()
})
test('the language switch lands on the same page', async ({ page }) => {
  await page.goto('/bebidas/ultra-white'); await page.getByRole('link', { name: 'Read this page in English' }).click()
  await expect(page).toHaveURL(/\/en\/drinks\/ultra-white$/); await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.getByRole('link', { name: 'Leer esta página en español' }).click(); await expect(page).toHaveURL(/\/bebidas\/ultra-white$/)
})
test('unknown addresses answer 404 with a way out, in both languages', async ({ page }) => {
  for (const [u, h, link, to] of [['/no-existe', 'Aquí no hay nada', 'Ver las bebidas', '/bebidas'], ['/en/nope', 'Nothing in here', 'See the drinks', '/en/drinks'], ['/bebidas/no-existe', 'Aquí no hay nada', 'Ver las bebidas', '/bebidas']] as const) {
    expect((await page.goto(u))!.status(), u).toBe(404)
    await expect(page.getByRole('heading', { name: h })).toBeVisible(); await expect(page.getByRole('link', { name: link })).toHaveAttribute('href', to)
  }
})
test('the first Tab offers to skip the header', async ({ page }) => {
  await page.goto('/eventos'); await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused(); await page.keyboard.press('Enter'); await expect(page).toHaveURL(/#main$/)
})
