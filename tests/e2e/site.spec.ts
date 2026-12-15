import { expect, test } from '@playwright/test'

const PAGES = ['/', '/contact', '/bookappointment']

for (const path of PAGES) {
  test(`${path} loads every resource from this site only`, async ({ page, baseURL }) => {
    const origin = new URL(baseURL!).origin
    const outside: string[] = []
    page.on('request', request => {
      const url = new URL(request.url())
      if (url.protocol.startsWith('http') && url.origin !== origin) outside.push(request.url())
    })
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    // Scroll through so lazy images and link prefetches fire. (networkidle never settles: Next keeps a prefetch open.)
    for (let y = 0; y < 20000; y += 800) await page.evaluate(top => window.scrollTo(0, top), y)
    await page.waitForTimeout(1500)
    expect(outside).toEqual([])
  })
}

test('an unknown address answers 404', async ({ page }) => {
  const response = await page.goto('/no-such-page')
  expect(response?.status()).toBe(404)
})

test.describe('phone menu', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the menu button opens the links and Escape closes them', async ({ page }) => {
    await page.goto('/contact')
    const toggle = page.getByRole('button', { name: 'Open menu' })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(page.locator('#site-menu')).toBeHidden()
    await toggle.click()
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
    await expect(page.locator('#site-menu').getByRole('link', { name: 'Pricing' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('#site-menu')).toBeHidden()
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused()
  })

  test('tapping a menu link closes the menu and goes there', async ({ page }) => {
    await page.goto('/contact')
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.locator('#site-menu').getByRole('link', { name: 'Contact Us' }).click()
    await expect(page.locator('#site-menu')).toBeHidden()
    await expect(page).toHaveURL(/\/contact$/)
  })
})

test('on the home page the nav bar shrinks to the 700px pill once the hero scrolls past', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main' })
  await expect.poll(async () => (await nav.boundingBox())?.width).toBe(1200)
  await page.mouse.wheel(0, 400)
  await expect.poll(async () => Math.round((await nav.boundingBox())?.width ?? 0)).toBe(700)
  await page.mouse.wheel(0, -2000)
  await expect.poll(async () => Math.round((await nav.boundingBox())?.width ?? 0)).toBe(1200)
})

test('hovering the footer credit swaps its text colours at once while the avatar zooms over half a second', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/contact')
  const credit = page.getByRole('link', { name: /Crafted By/ })
  await credit.scrollIntoViewIfNeeded()
  const label = credit.getByText('Crafted By', { exact: true })
  const avatar = credit.getByRole('img').locator('..')
  await expect(label).toHaveCSS('color', 'rgba(0, 0, 0, 0.6)')
  await credit.hover()
  // The original cannot tween its var() colours, so they change on the first frame; the avatar is still mid-zoom.
  await page.waitForTimeout(60)
  expect(await label.evaluate(el => getComputedStyle(el).color)).toBe('rgb(26, 26, 26)')
  const scale = await avatar.evaluate(el => new DOMMatrix(getComputedStyle(el).transform).a)
  expect(scale).toBeLessThan(1.4)
  await expect.poll(() => avatar.evaluate(el => new DOMMatrix(getComputedStyle(el).transform).a)).toBeCloseTo(1.4, 2)
})

test('the nav keeps its full width on /contact while scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/contact')
  await page.mouse.wheel(0, 600)
  await page.waitForTimeout(800)
  const nav = page.getByRole('navigation', { name: 'Main' })
  expect(Math.round((await nav.boundingBox())?.width ?? 0)).toBe(1200)
})
