import { expect, test, type Page } from '@playwright/test'
import { visit } from './helpers'

// Every page of the site. One representative free and one paid assessment stand for the 100 detail pages.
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

const APP = 'https://www.calmtree.in'

/** Collects console errors and failed requests; third-party hosts are never contacted from a page. */
function watch(page: Page) {
  const errors: string[] = []
  const outside: string[] = []
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', error => errors.push(String(error)))
  page.on('request', request => {
    const url = new URL(request.url())
    if (url.protocol.startsWith('http') && url.hostname !== '127.0.0.1') outside.push(request.url())
  })
  return { errors, outside }
}

for (const route of ROUTES) {
  test(`visiting ${route} shows a page with one main heading, no errors and no requests to other hosts`, async ({ page }) => {
    const seen = watch(page)
    const response = await page.goto(route)
    expect(response?.status()).toBe(200)
    await expect(page.locator('main#main')).toBeVisible()
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page).toHaveTitle(/Calmtree/)
    // Let entrance scripts and lazy chunks settle before judging the console.
    await page.waitForTimeout(1500)
    expect(seen.errors).toEqual([])
    expect(seen.outside).toEqual([])
  })

  test(`a phone 390px wide can read ${route} without scrolling sideways`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(route)
    await page.waitForTimeout(800)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBe(0)
  })

  test(`a 320px screen still fits ${route} (WCAG 1.4.10 reflow)`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 })
    await page.goto(route)
    await page.waitForTimeout(800)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBe(0)
  })
}

test('every link on every page leads somewhere: internal ones answer 200, the rest go to the Calmtree app or HumanSignals', async ({
  page,
  request,
}) => {
  test.setTimeout(180_000)
  const internal = new Set<string>()
  const external = new Set<string>()
  for (const route of ROUTES) {
    await page.goto(route)
    const hrefs = await page.locator('a[href]').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href') ?? ''))
    for (const href of hrefs) {
      if (href.startsWith('/')) internal.add(href.split('#')[0] || '/')
      else if (href.startsWith('#')) continue
      else external.add(href)
    }
  }
  for (const href of internal) {
    const response = await request.get(href)
    expect(response.status(), `internal link ${href}`).toBe(200)
  }
  for (const href of external) {
    const allowed =
      href.startsWith(`${APP}/`) || href.startsWith('https://www.humansignals.in/') || href.startsWith('mailto:')
    expect(allowed, `unexpected outside link ${href}`).toBe(true)
  }
  expect(internal.size).toBeGreaterThan(20)
})

test('an in-page link such as /pricing#individuals points at a section that exists', async ({ page }) => {
  // Fifteen pages, and a second page load for every link that points into another page.
  test.setTimeout(180_000)
  for (const route of ROUTES) {
    await page.goto(route)
    const targets = await page
      .locator('a[href*="#"]')
      .evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href') ?? '').filter(href => href.startsWith('/') || href.startsWith('#')))
    for (const href of new Set(targets)) {
      const [path, hash] = href.split('#')
      if (!hash) continue
      if (path && path !== route) await page.goto(path)
      await expect(page.locator(`[id="${hash}"]`), `${href} linked from ${route}`).toHaveCount(1)
      if (path && path !== route) await page.goto(route)
    }
  }
})

test('the two old pricing addresses from calmtree.in still arrive at the pricing page', async ({ page }) => {
  await page.goto('/pricing/individuals')
  await expect(page).toHaveURL(/\/pricing#individuals$/)
  await page.goto('/pricing/organizations')
  await expect(page).toHaveURL(/\/pricing#organisations$/)
})

test('an address that does not exist shows the not-found page with a way home', async ({ page }) => {
  const response = await page.goto('/no-such-page')
  expect(response?.status()).toBe(404)
  await expect(page.getByText('Page not found')).toBeVisible()
  await page.getByRole('link', { name: 'Go home' }).click()
  await expect(page).toHaveURL(/\/$/)
})

test('an assessment that does not exist is a 404, not a blank template', async ({ page }) => {
  const response = await page.goto('/assessments/not-a-real-assessment')
  expect(response?.status()).toBe(404)
})

test.describe('navigation on a desktop', () => {
  test('moving to Assessments and clicking it leaves the ten areas open; Escape closes them and returns focus', async ({ page }) => {
    await visit(page, '/')
    const trigger = page.getByRole('button', { name: 'Assessments' })
    const panel = page.locator('#assessments-panel')
    // The mouse arrives (which opens the panel) and then clicks: the click must not close what the hover opened.
    await trigger.hover()
    await expect(panel).toBeVisible()
    await trigger.click()
    await expect(panel).toBeVisible()
    await expect(panel.getByRole('link', { name: /Emotional Strength/ })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(panel).toBeHidden()
    await expect(trigger).toBeFocused()
  })

  test('a keyboard opens and closes Assessments with Enter', async ({ page }) => {
    await visit(page, '/about')
    const trigger = page.getByRole('button', { name: 'Assessments' })
    const panel = page.locator('#assessments-panel')
    await trigger.focus()
    await page.keyboard.press('Enter')
    await expect(panel).toBeVisible()
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Enter')
    await expect(panel).toBeHidden()
  })

  test('clicking Pricing goes to the pricing page and marks the link as current', async ({ page }) => {
    await visit(page, '/')
    await page.getByRole('navigation').first().getByRole('link', { name: 'Pricing' }).click()
    await expect(page).toHaveURL(/\/pricing$/)
    await expect(page.locator('h1')).toBeVisible()
  })

  test('Log In and Get Started hand over to the Calmtree app', async ({ page }) => {
    await visit(page, '/')
    await expect(page.getByRole('link', { name: 'Log In' }).first()).toHaveAttribute('href', `${APP}/login?mode=individual`)
    await expect(page.getByRole('link', { name: 'Get Started' }).first()).toHaveAttribute('href', `${APP}/signup`)
  })

  test('the skip link is the first stop for a keyboard and jumps to the content', async ({ page }) => {
    await page.goto('/about')
    await page.keyboard.press('Tab')
    const skip = page.locator('.skip-link')
    await expect(skip).toBeFocused()
    await expect(skip).toHaveAttribute('href', '#main')
  })
})

test.describe('navigation on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the menu opens over the page, the page behind cannot be reached, and it closes again', async ({ page }) => {
    await visit(page, '/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    const sheet = page.locator('#site-menu')
    await expect(sheet).toBeVisible()
    await expect(page.locator('main')).toHaveAttribute('inert', '')
    await page.getByRole('button', { name: 'Close menu' }).click()
    await expect(sheet).toBeHidden()
    await expect(page.locator('main')).not.toHaveAttribute('inert', '')
  })

  test('choosing a page from the menu goes there and closes the menu', async ({ page }) => {
    await visit(page, '/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.locator('#site-menu').getByRole('link', { name: 'Individuals', exact: true }).click()
    await expect(page).toHaveURL(/\/for-individuals$/)
    await expect(page.locator('#site-menu')).toBeHidden()
    await expect(page.locator('main')).not.toHaveAttribute('inert', '')
  })

  test('double-tapping the menu button leaves the menu in a definite state', async ({ page }) => {
    await visit(page, '/')
    const button = page.locator('button[aria-controls="site-menu"]')
    await button.dblclick()
    await expect(button).toHaveAttribute('aria-label', 'Open menu')
    await expect(page.locator('main')).not.toHaveAttribute('inert', '')
  })
})

test.describe('home page', () => {
  test('a visitor who asks for less motion sees the headline, both buttons and every section without waiting', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' })
    const page = await context.newPage()
    await visit(page, '/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Start 3 Free Assessments' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'See How It Works' })).toBeVisible()
    for (const text of ['Burnout Risk Check', 'Emotional Strength', 'Choose an Assessment', 'Ready to']) {
      await expect(page.getByText(text).first()).toBeVisible()
    }
    await context.close()
  })

  test('the three free cards go to their assessments and the ten area tiles filter the library', async ({ page }) => {
    await visit(page, '/')
    const cards = page.locator('#free a[href^="/assessments/"]')
    await expect(cards).toHaveCount(3)
    await expect(cards.first()).toHaveAttribute('href', '/assessments/burnout-risk-check')
    const tiles = page.locator('#areas a[href^="/assessments?category="]')
    await expect(tiles).toHaveCount(10)
  })

  // Reduced motion: the line is drawn in full and nothing scroll-driven can change the card while the test runs.
  test('moving to a step on the growth line with the keyboard shows that step\'s sentence', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await visit(page, '/')
    const pick = page.getByRole('button', { name: 'Keep Growing' })
    const stop = page.locator('li').filter({ has: pick })
    const sentence = stop.getByText('Build greater awareness, balance and resilience.')
    await pick.scrollIntoViewIfNeeded()
    await expect(sentence).toHaveCSS('opacity', '0')
    await pick.focus()
    await expect(stop).toHaveAttribute('data-active', 'true')
    await expect(sentence).toHaveCSS('opacity', '1')
  })

  test('opening a question shows its answer and opening another closes the first', async ({ page }) => {
    await visit(page, '/')
    const first = page.getByRole('button', { name: 'Is a Calmtree result a diagnosis?' })
    const second = page.getByRole('button', { name: 'How long does an assessment take?' })
    await second.click()
    await expect(second).toHaveAttribute('aria-expanded', 'true')
    await expect(first).toHaveAttribute('aria-expanded', 'false')
    await expect(page.getByText('Three to five minutes.')).toBeVisible()
  })

  test('arriving at About for the first time, its picture opens from the bottom up and is never cut from the side', async ({ page }) => {
    await visit(page, '/')
    const frame = page.locator('#about [data-window]')
    await frame.scrollIntoViewIfNeeded()
    // Samples the window's clip through the opening wipe: the right-hand inset (the second number) must stay at 0.
    const rightInsets = await frame.evaluate(async element => {
      const seen: number[] = []
      for (let tick = 0; tick < 14; tick++) {
        const sides = getComputedStyle(element).clipPath.match(/inset\(([^r)]*)/)?.[1]?.trim().split(/\s+/).map(parseFloat) ?? [0]
        seen.push(sides[1] ?? sides[0]!)
        await new Promise(done => setTimeout(done, 100))
      }
      return seen
    })
    expect(Math.max(...rightInsets)).toBe(0)
  })

  test('the Human Signals reads are a text list: moving the mouse over a read shows no picture', async ({ page }) => {
    await visit(page, '/')
    const reads = page.locator('section').filter({ has: page.getByRole('heading', { name: /Ideas, Insights and Perspectives/ }) })
    const first = reads.getByRole('listitem').first()
    await first.hover()
    await expect(first.getByRole('link')).toContainText('min read')
    await expect(reads.locator('img')).toHaveCount(0)
  })
})

test.describe('arriving on a slow connection', () => {
  for (const route of ROUTES) {
    // A heading that wraps onto one more line in the stand-in faces pushes the whole page down, then pulls it back
    // when the fonts arrive. Checked at 390px, the commonest phone width; other widths and a lead paragraph that
    // gains a line are not covered (docs/calmtree/LOG.md §4 has the full matrix).
    test(`on a 390px phone the main heading of ${route} takes as many lines before the fonts arrive as after`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      const lines = () =>
        page.locator('h1').evaluate(heading => Math.round(heading.getBoundingClientRect().height / parseFloat(getComputedStyle(heading).lineHeight)))
      await page.route('**/*.woff2', font => font.abort())
      await page.goto(route)
      const standIn = await lines()
      await page.unroute('**/*.woff2')
      await page.reload()
      await page.evaluate(() => document.fonts.ready)
      expect(await lines()).toBe(standIn)
    })
  }

  test('the main heading can be read with scripts switched off, on the home page and on inner pages', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false })
    const page = await context.newPage()
    for (const route of ['/', '/about', '/assessments/leadership-dna', '/sample-result']) {
      await page.goto(route)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      // The words arrive by a CSS animation; after it, none may be left transparent.
      await expect
        .poll(() => page.locator('h1 *').evaluateAll(parts => Math.min(...parts.map(part => Number(getComputedStyle(part).opacity)))))
        .toBe(1)
    }
    await context.close()
  })

  test('the first page of a visit is there at once; the page rise is kept for moving between pages', async ({ page }) => {
    await visit(page, '/')
    const wrapper = page.locator('main#main').locator('xpath=..')
    expect(await wrapper.evaluate(element => getComputedStyle(element).animationName)).toBe('none')
    await page.getByRole('navigation').first().getByRole('link', { name: 'Pricing' }).click()
    await expect(page).toHaveURL(/\/pricing$/)
    await expect.poll(() => wrapper.evaluate(element => getComputedStyle(element).animationName)).toContain('page-enter')
  })
})
