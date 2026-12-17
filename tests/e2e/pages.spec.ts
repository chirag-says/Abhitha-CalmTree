import { expect, test, type Page } from '@playwright/test'
import { ASSESSMENTS, PRICE } from '../../lib/content/assessments'
import { visit } from './helpers'

const APP = 'https://www.calmtree.in'

/** The settled result the calculator announces (the large animated figures are hidden from assistive tech). */
const announced = (page: Page) => page.getByRole('status').filter({ hasText: 'Annual cost' })
const headcount = (page: Page) => page.getByRole('textbox', { name: 'Number of employees' })

test('on a desktop the three individual prices show in the first screen of the pricing page, without scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await visit(page, '/pricing')
  const plans = page.locator('#individuals')
  for (const price of ['Free', PRICE.single, PRICE.bundle]) {
    // Polled: the cards rise into place as the page opens.
    await expect
      .poll(async () => {
        const box = await plans.getByText(price, { exact: true }).first().boundingBox()
        return box ? box.y + box.height : Infinity
      }, { message: `${price} ends inside the first 900px` })
      .toBeLessThanOrEqual(900)
  }
})

test('on a desktop the picture on every page opening ends where the Individuals one does, with no intro text and its buttons under the heading on the left', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  // Where the page's paper starts over the picture: the strip of points, or the rounded cap drawn as `::after`.
  const paperTop = () =>
    page.locator('main h1').evaluate(heading => {
      const cover = heading.closest('section')!
      const strip = cover.querySelector(':scope > div > ul')?.parentElement
      if (strip) return Math.round(strip.getBoundingClientRect().top + scrollY)
      const cap = parseFloat(getComputedStyle(cover, '::after').height)
      return Math.round(cover.getBoundingClientRect().bottom + scrollY - cap)
    })
  await visit(page, '/for-individuals')
  const individuals = await paperTop()
  const openings = [
    { path: '/for-individuals' },
    { path: '/for-organizations', button: 'Explore Workplace Programme' },
    { path: '/partners', button: 'Become a Partner' },
    { path: '/humansignals' },
  ]
  for (const { path, button } of openings) {
    await visit(page, path)
    expect(await paperTop(), `${path} paper starts where Individuals' does`).toBe(individuals)
    // The heading names the page; no intro paragraph beside or under it (Chirag, 2026-12-17).
    await expect(page.locator('main h1 ~ p'), `${path} has no intro text in its opening`).toHaveCount(0)
    if (!button) continue
    // The first button starts on the heading's left edge and sits below it. Polled: the page opens with motion.
    await expect
      .poll(async () => {
        const heading = await page.locator('main h1').boundingBox()
        const box = await page.locator('main').getByRole('link', { name: button }).first().boundingBox()
        return box && heading ? [Math.round(box.x - heading.x), box.y > heading.y] : null
      }, { message: `${path}: "${button}" under the heading, on the left` })
      .toEqual([0, true])
  }
})

test('on a desktop an assessment page shows all of its opening, picture and the way to start in the first screen', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  const longest = (list: typeof ASSESSMENTS) => [...list].sort((a, b) => b.name.length - a.name.length)[0]!
  const cases = [
    { assessment: longest(ASSESSMENTS.filter(item => item.free)), start: 'Start Assessment' },
    { assessment: longest(ASSESSMENTS.filter(item => !item.free)), start: 'Sign in to continue' },
  ]
  for (const { assessment, start } of cases) {
    await visit(page, `/assessments/${assessment.slug}`)
    // Polled: the picture rises into place as the page opens.
    await expect
      .poll(
        () =>
          page.locator('main h1').evaluate(heading => {
            const panel = heading.closest('section')!.getBoundingClientRect()
            const picture = heading.closest('section')!.querySelector('img')!.getBoundingClientRect()
            return { panelInScreen: panel.bottom <= innerHeight, pictureInPanel: picture.bottom <= panel.bottom }
          }),
        { message: `${assessment.slug}: panel and picture inside the first screen` },
      )
      .toEqual({ panelInScreen: true, pictureInPanel: true })
    const button = await page.locator('main').getByRole('link', { name: start }).boundingBox()
    expect(button!.y + button!.height, `${assessment.slug}: "${start}" without scrolling`).toBeLessThanOrEqual(900)
  }
})

test('every assessment page opens with one layout: the picture in the same place, two buttons in a row, a paid price as a tag', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  const free = ASSESSMENTS.filter(item => item.free)
  const pages = [
    { assessment: free.find(item => item.slug === 'burnout-risk-check')!, start: 'Start Assessment' },
    { assessment: [...free].sort((a, b) => b.name.length - a.name.length)[0]!, start: 'Start Assessment' },
    { assessment: ASSESSMENTS.find(item => !item.free)!, start: 'Sign in to continue' },
  ]
  const pictureTops = new Set<number>()
  for (const { assessment, start } of pages) {
    await visit(page, `/assessments/${assessment.slug}`)
    const main = page.locator('main')
    // Polled: the picture rises into place as the page opens.
    await expect
      .poll(() => main.locator('section').first().locator('img').evaluate(picture => Math.round(picture.getBoundingClientRect().top)))
      .toBeLessThan(400)
    pictureTops.add(await main.locator('section').first().locator('img').evaluate(picture => Math.round(picture.getBoundingClientRect().top)))
    const [first, second] = await Promise.all([
      main.getByRole('link', { name: start }).boundingBox(),
      main.getByRole('link', { name: 'See a Sample Result' }).boundingBox(),
    ])
    expect(Math.round(first!.y), `${assessment.slug}: both buttons in one row`).toBe(Math.round(second!.y))
    const priceTag = page.getByRole('list', { name: 'About this assessment' }).getByText(`${PRICE.single} + GST`)
    await expect(priceTag).toHaveCount(assessment.free ? 0 : 1)
    await expect(main.getByRole('heading', { name: 'Unlock this assessment' })).toHaveCount(0)
  }
  expect([...pictureTops], 'the picture stands at the same height on every page').toHaveLength(1)
})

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

test.describe('page openings', () => {
  // Fernway's page header (REFERENCES: fernway.framer.website/experiences): a band, not a full screen.
  const BENEFITS = ['Gain Clarity on what matters', 'Build Emotional Resilience', 'Make Better Life & Career Choices', 'Grow at Your Own Pace']
  const COVERS = [
    { path: '/for-organizations', heading: 'Understand your workplace. Build stronger teams.', actions: ['Explore Workplace Programme'] },
    { path: '/partners', heading: 'Grow with Calmtree.', actions: ['Become a Partner', 'Enquire Now'] },
    { path: '/humansignals', heading: 'Ideas, Insights and Perspectives on People, Work and Life.', actions: [] },
  ]

  for (const viewport of [
    { name: 'phone', width: 390, height: 844 },
    { name: 'desktop', width: 1440, height: 900 },
  ]) {
    for (const { path, heading, actions } of COVERS) {
      test(`on a ${viewport.name}, ${path} opens on a band shorter than the screen with its buttons in view`, async ({ page }) => {
        await page.setViewportSize(viewport)
        await visit(page, path)
        const opening = page.locator('main > section').first()
        await expect(opening.getByRole('heading', { level: 1, name: heading })).toBeVisible()
        expect((await opening.boundingBox())!.height).toBeLessThan(viewport.height)
        for (const action of actions) await expect(opening.getByRole('link', { name: action })).toBeInViewport()
      })
    }
  }

  test('on a desktop the Individuals opening ends before the fold, with all four benefits along its foot', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await visit(page, '/for-individuals')
    const opening = page.locator('main > section').first()
    await expect(opening.getByRole('heading', { level: 1, name: 'For Individuals' })).toBeVisible()
    const box = await opening.boundingBox()
    expect(box!.height).toBeLessThan(800)
    for (const benefit of BENEFITS) await expect(opening.getByRole('listitem').filter({ hasText: benefit })).toBeInViewport()
  })

  test('with reduced motion the opening picture scrolls away with the page instead of holding still', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } })
    const page = await context.newPage()
    await visit(page, '/for-individuals')
    await page.evaluate(() => window.scrollTo(0, 400))
    await expect.poll(() => page.locator('[data-held]').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(-400)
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
