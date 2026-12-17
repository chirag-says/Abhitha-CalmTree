import { expect, test, type Page } from '@playwright/test'
import { ASSESSMENTS, PRICE } from '../../lib/content/assessments'
import { visit } from './helpers'

const APP = 'https://www.calmtree.in'

/** The settled result the calculator announces (the large animated figures are hidden from assistive tech). */
const announced = (page: Page) => page.getByRole('status').filter({ hasText: 'Annual cost' })
const headcount = (page: Page) => page.getByRole('textbox', { name: 'Number of employees' })

test.describe('organisation price calculator', () => {
  // Published prices: calmtree.in /pricing, "Prices by organisation size" (docs/calmtree/CONTENT.md §3.8).
  const published: [string, string][] = [
    ['15', '₹12,000'],
    ['50', '₹36,000'],
    ['100', '₹68,000'],
    ['250', '₹1,60,000'],
    ['251', '₹1,50,600'],
  ]

  for (const [people, cost] of published) {
    test(`an organisation of ${people} people is quoted ${cost} a year, as the published table says`, async ({ page }) => {
      await visit(page,'/pricing')
      await headcount(page).fill(people)
      await expect(announced(page)).toContainText(`Annual cost ${cost}, GST extra`)
    })
  }

  test('typing a number with commas, spaces or words still reads as the headcount', async ({ page }) => {
    await visit(page,'/pricing')
    await headcount(page).fill(' 1 00 people')
    await expect(announced(page)).toContainText('× 100 employees')
  })

  test('letters, zero and a figure above the limit never produce a nonsense price', async ({ page }) => {
    await visit(page,'/pricing')
    await headcount(page).fill('abc')
    await expect(announced(page)).toContainText('× 50 employees')
    await headcount(page).fill('0')
    await expect(announced(page)).toContainText('× 1 employee.')
    await headcount(page).fill('99999')
    await expect(announced(page)).toContainText('× 500 employees')
    await expect(headcount(page)).toHaveValue('500')
  })

  test('the slider moves one person per arrow key and agrees with the typed field', async ({ page }) => {
    await visit(page,'/for-organizations')
    const slider = page.getByRole('slider', { name: 'Number of employees' })
    await slider.focus()
    await page.keyboard.press('ArrowRight')
    await expect(headcount(page)).toHaveValue('51')
    await expect(announced(page)).toContainText('₹170 per assessment × 4 rounds × 51 employees')
    await page.keyboard.press('Home')
    await expect(headcount(page)).toHaveValue('1')
  })
})

test.describe('contact form', () => {
  const fill = async (page: Page) => {
    await page.getByLabel('Your Name *').fill('  Asha Rao ')
    await page.getByLabel('Email Address *').fill('asha@example.com')
    await page.getByLabel('Your Message *').fill('We would like a pilot for 40 people.')
    await page.getByRole('checkbox').check()
  }

  test('sending an empty form names the four missing fields and puts the cursor in the first', async ({ page }) => {
    await visit(page,'/contact')
    await page.getByRole('button', { name: 'Send Message' }).click()
    await expect(page.getByText('4 fields need attention: Your Name, Email Address, Your Message, the consent box.')).toBeVisible()
    await expect(page.getByLabel('Your Name *')).toBeFocused()
    await expect(page.getByRole('heading', { name: 'Send Us a Message' })).toBeVisible()
  })

  test('a mistyped email or phone number is explained beside its field and nothing is sent', async ({ page }) => {
    await visit(page,'/contact')
    await fill(page)
    await page.getByLabel('Email Address *').fill('asha@')
    await page.getByLabel('Mobile Number').fill('abc')
    await page.getByRole('button', { name: 'Send Message' }).click()
    await expect(page.getByText('Enter an email address like name@example.com.')).toBeVisible()
    await expect(page.getByText('Enter a mobile number of 7 to 15 digits.')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Send Us a Message' })).toBeVisible()
  })

  test('double-clicking Send prepares one email draft, says it is not sent yet, and keeps the message for editing', async ({ page }) => {
    await visit(page,'/contact?kind=demo')
    await expect(page.getByLabel('I am reaching out for *')).toHaveValue('organisation')
    await fill(page)
    await page.getByRole('button', { name: 'Send Message' }).dblclick()
    const body = page.getByRole('textbox', { name: 'Your message' })
    await expect(body).toHaveValue(/Name: Asha Rao\r?\nEmail: asha@example\.com\r?\nReaching out for: Organisation Enquiries/)
    await expect(page.getByText('alok@calmtree.in').first()).toBeVisible()
    await expect(page.getByText(/Nothing has been sent/)).toBeVisible()
    await page.getByRole('button', { name: 'Edit message' }).click()
    await expect(page.getByLabel('Your Message *')).toHaveValue('We would like a pilot for 40 people.')
  })

  test('arriving from the Partners page pre-selects Partnerships', async ({ page }) => {
    await visit(page,'/contact?kind=partner')
    await expect(page.getByLabel('I am reaching out for *')).toHaveValue('partnerships')
  })
})

test.describe('assessment library', () => {
  const found = (page: Page) => page.getByRole('status').filter({ hasText: 'assessments' })
  const search = (page: Page) => page.getByRole('searchbox', { name: 'Search assessments' })

  test('the links calmtree.in uses (?free=true, ?paid=true, ?category=) open the library already filtered', async ({ page }) => {
    await visit(page,'/assessments?free=true')
    await expect(found(page)).toHaveText('10 of 100 assessments')
    await visit(page,'/assessments?paid=true')
    await expect(found(page)).toHaveText('90 of 100 assessments')
    await visit(page,'/assessments?category=gen-z')
    await expect(found(page)).toHaveText('10 of 100 assessments')
    await expect(page.getByRole('button', { name: /Gen Z & Digital Life/ })).toHaveAttribute('aria-pressed', 'true')
  })

  test('every one of the hundred assessments has its own picture, and a row shows it with its price', async ({ page }) => {
    for (const { slug } of ASSESSMENTS) {
      const response = await page.request.get(`/art/assessments/${slug}.webp`)
      expect(response.status(), slug).toBe(200)
    }
    await visit(page, '/assessments?free=true')
    const burnout = page.getByRole('link', { name: /Burnout Risk Check/ })
    await expect(burnout).toContainText('Free')
    await expect(burnout.locator('img')).toHaveJSProperty('complete', true)
    expect(await burnout.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
    await visit(page, '/assessments?category=emotional-strength')
    await expect(page.getByRole('link', { name: /Stress Level Check/ })).toContainText(PRICE.single)
  })

  test('searching ignores capitals and stray spaces, and a search with no match offers a way back', async ({ page }) => {
    await visit(page,'/assessments')
    await search(page).fill('  STRESS   level ')
    await expect(page.getByRole('link', { name: /Stress Level Check/ })).toBeVisible()
    await search(page).fill('zzqx')
    await expect(page.getByText('Nothing matches “zzqx”')).toBeVisible()
    await page.getByRole('button', { name: 'Clear filters' }).last().click()
    await expect(found(page)).toHaveText('100 assessments')
    await expect(search(page)).toHaveValue('')
  })

  test('double-clicking a filter leaves it on, and Back from an assessment returns to the same filtered list', async ({ page }) => {
    await visit(page,'/assessments')
    await page.getByRole('button', { name: /Free Assessments/ }).dblclick()
    await expect(found(page)).toHaveText('10 of 100 assessments')
    await expect(page).toHaveURL(/\/assessments\?free=true$/)
    await page.getByRole('link', { name: /Burnout Risk Check/ }).first().click()
    await expect(page).toHaveURL(/\/assessments\/burnout-risk-check$/)
    await page.goBack()
    await expect(found(page)).toHaveText('10 of 100 assessments')
  })

  test('a free assessment starts in the Calmtree app; a paid one asks for sign-in and comes back to the same assessment', async ({
    page,
  }) => {
    await visit(page,'/assessments/burnout-risk-check')
    await expect(page.getByRole('link', { name: 'Start Assessment' })).toHaveAttribute('href', `${APP}/assessments/burnout-risk-check`)
    await visit(page,'/assessments/leadership-dna')
    await expect(page.getByRole('link', { name: 'Sign in to continue' })).toHaveAttribute(
      'href',
      `${APP}/login?redirect=%2Fassessments%2Fleadership-dna`,
    )
    await expect(page.getByRole('link', { name: 'Start Assessment' })).toHaveCount(0)
  })
})

test.describe('sample result', () => {
  test('the page says it is a sample before anything else and never reads as the visitor’s own result', async ({ page }) => {
    await visit(page,'/sample-result')
    const banner = page.locator('main').getByText('Sample', { exact: true }).first()
    await expect(banner).toBeVisible()
    const box = await banner.boundingBox()
    const heading = await page.locator('h1').boundingBox()
    expect(box!.y).toBeLessThan(heading!.y)
    await expect(page.getByRole('link', { name: 'Take this one yourself' }).first()).toHaveAttribute('href', '/assessments/burnout-risk-check')
    await expect(page.getByRole('link', { name: /download/i })).toHaveCount(0)
  })

  test('with reduced motion the score reads 30 out of 50 at once and the library figures are not left at zero', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' })
    const page = await context.newPage()
    await visit(page,'/sample-result')
    const dial = page.getByRole('img', { name: '30 out of 50' })
    await dial.scrollIntoViewIfNeeded()
    await expect(dial).toContainText('30')
    await visit(page,'/assessments')
    await expect(page.locator('main dl').first()).toContainText('100')
    await context.close()
  })
})

test.describe('for individuals', () => {
  for (const [device, width, height] of [['phone', 390, 844], ['desktop', 1440, 900]] as const) {
    test(`on a ${device} the way to start is in the first screen, and it brings the three free assessments into view`, async ({ browser }) => {
      const context = await browser.newContext({ viewport: { width, height } })
      const page = await context.newPage()
      await visit(page, '/for-individuals')
      const start = page.getByRole('link', { name: 'Start Free Assessments' })
      const box = await start.boundingBox()
      expect(box!.y + box!.height).toBeLessThanOrEqual(height)
      await start.click()
      await expect(page.getByRole('heading', { name: 'Start with 3 free assessments' })).toBeInViewport()
      await context.close()
    })
  }

  test('each free card opens its own assessment, and the first one lands on Burnout Risk Check', async ({ page }) => {
    await visit(page, '/for-individuals')
    const free = ASSESSMENTS.filter(item => ['burnout-risk-check', 'relationship-health', 'career-satisfaction'].includes(item.slug))
    for (const assessment of free) {
      await expect(page.getByRole('link', { name: new RegExp(assessment.name) })).toHaveAttribute('href', `/assessments/${assessment.slug}`)
    }
    await page.getByRole('link', { name: /Burnout Risk Check/ }).click()
    await expect(page).toHaveURL(/\/assessments\/burnout-risk-check$/)
  })

  test('with reduced motion all ten areas are readable without waiting for an animation', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' })
    const page = await context.newPage()
    await visit(page, '/for-individuals')
    const rows = page.locator('main a[href^="/assessments?category="]')
    await expect(rows).toHaveCount(10)
    await rows.last().scrollIntoViewIfNeeded()
    for (const row of await rows.all()) await expect(row).toBeVisible()
    // The entrance is on the list item; under reduced motion it may fade but never slides.
    const item = rows.last().locator('xpath=..')
    await expect(item).toHaveCSS('opacity', '1')
    await expect(item).toHaveCSS('transform', 'none')
    await context.close()
  })
})

test.describe('human signals', () => {
  test('a topic link filters the articles, and every article opens on HumanSignals in a new tab', async ({ page }) => {
    await visit(page,'/humansignals?category=money')
    const tally = page.getByRole('status').filter({ hasText: 'articles' })
    // The list comes from calmtree.in at build time; without it the page shows its five topic links instead.
    test.skip((await tally.count()) === 0, 'the article feed was not reachable when this build was made')
    await expect(page.getByRole('button', { name: 'Money', exact: true })).toHaveAttribute('aria-pressed', 'true')
    const [shown, total] = ((await tally.textContent()) ?? '').match(/\d+/g)!.map(Number)
    expect(shown).toBeGreaterThan(0)
    expect(shown).toBeLessThan(total!)
    const article = page.locator('main a[href^="https://www.humansignals.in/"]').first()
    await expect(article).toHaveAttribute('target', '_blank')
    await expect(article).toHaveAttribute('rel', /noopener/)
  })
})
