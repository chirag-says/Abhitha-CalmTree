import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const ROUTES = [
  '/',
  '/assessments',
  '/assessments/burnout-risk-check',
  '/assessments/leadership-dna',
  '/sample-result',
  '/for-individuals',
  '/for-organizations',
  '/partners',
  '/humansignals',
  '/pricing',
  '/how-it-works',
  '/approach',
  '/about',
  '/faq',
  '/contact',
]

/** Scrolls the whole page so content that appears on view is on screen before it is judged. */
async function scrollThrough(page: Page) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let top = 0; top < total; top += 500) {
    await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), top)
    await page.waitForTimeout(120)
  }
  await page.waitForTimeout(1500)
}

for (const width of [1440, 390]) {
  for (const route of ROUTES) {
    test(`${route} at ${width}px passes the WCAG 2.2 A and AA checks (contrast, names, labels, landmarks)`, async ({ page }) => {
      test.setTimeout(90_000)
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 })
      await page.goto(route)
      await page.waitForTimeout(2500)
      await scrollThrough(page)
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
      const found = result.violations.map(violation => `${violation.id}: ${violation.nodes.map(node => node.target.join(' ')).join(', ')}`)
      expect(found).toEqual([])
    })
  }
}
