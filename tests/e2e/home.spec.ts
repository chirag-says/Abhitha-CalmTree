import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test.describe('FAQ', () => {
  test('opening a second question closes the first', async ({ page }) => {
    const first = page.getByRole('button', { name: 'How do I get started?' })
    const second = page.getByRole('button', { name: 'Is my information private?' })
    await first.click()
    await expect(first).toHaveAttribute('aria-expanded', 'true')
    await second.click()
    await expect(second).toHaveAttribute('aria-expanded', 'true')
    await expect(first).toHaveAttribute('aria-expanded', 'false')
  })

  test('tapping the open question closes it and takes its answer out of the tab order', async ({ page }) => {
    const question = page.getByRole('button', { name: 'Can I choose my own therapist?' })
    const answer = page.locator(`#${await question.getAttribute('aria-controls')}`)
    await question.click()
    await expect(answer).not.toHaveAttribute('inert')
    await question.click()
    await expect(question).toHaveAttribute('aria-expanded', 'false')
    await expect(answer).toHaveAttribute('inert', '')
  })
})

test.describe('pricing', () => {
  test('Annually shows the yearly prices and Monthly brings back $99 and $199', async ({ page }) => {
    const pricing = page.locator('#pricing')
    const annually = pricing.getByRole('button', { name: 'Annually' })
    const monthly = pricing.getByRole('button', { name: 'Monthly' })
    await expect(monthly).toHaveAttribute('aria-pressed', 'true')

    await annually.click()
    await expect(annually).toHaveAttribute('aria-pressed', 'true')
    await expect(pricing.getByText('$74', { exact: true })).toBeVisible()
    await expect(pricing.getByText('$149', { exact: true })).toBeVisible()
    await expect(pricing.getByText('Year (Save 25%)')).toHaveCount(2)

    await monthly.click()
    await expect(pricing.getByText('$99', { exact: true })).toBeVisible()
    await expect(pricing.getByText('$199', { exact: true })).toBeVisible()
    await expect(pricing.getByText('$149', { exact: true })).toHaveCount(0)
  })

  test('double-clicking Annually stays on the yearly prices', async ({ page }) => {
    const pricing = page.locator('#pricing')
    await pricing.getByRole('button', { name: 'Annually' }).dblclick()
    await expect(pricing.getByRole('button', { name: 'Annually' })).toHaveAttribute('aria-pressed', 'true')
    await expect(pricing.getByText('$74', { exact: true })).toBeVisible()
  })
})

test.describe('services tabs', () => {
  test('clicking a tab shows that service', async ({ page }) => {
    const tab = page.getByRole('tab', { name: 'Couples Counseling' })
    await tab.click()
    await expect(tab).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('tabpanel').getByRole('heading', { name: 'Couples Counseling' })).toBeVisible()
    await expect(page.getByRole('tab', { name: 'Individual Psychotherapy' })).toHaveAttribute('aria-selected', 'false')
  })

  test('arrow keys move between tabs and wrap around', async ({ page }) => {
    const first = page.getByRole('tab', { name: 'Individual Psychotherapy' })
    await first.click()
    await page.keyboard.press('ArrowRight')
    await expect(page.getByRole('tab', { name: 'Couples Counseling' })).toBeFocused()
    await expect(page.getByRole('tab', { name: 'Couples Counseling' })).toHaveAttribute('aria-selected', 'true')
    await page.keyboard.press('Home')
    await page.keyboard.press('ArrowLeft')
    const last = page.getByRole('tab').last()
    await expect(last).toBeFocused()
    await expect(last).toHaveAttribute('aria-selected', 'true')
  })
})

test.describe('why choose us', () => {
  test('clicking a reason selects it, and the cycle moves on 5 s later', async ({ page }) => {
    const scheduling = page.getByRole('button', { name: /^Easy Scheduling/ })
    await scheduling.click()
    await expect(scheduling).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('button', { name: /^Expert Doctors/ })).toHaveAttribute('aria-pressed', 'false')
    await expect(page.getByRole('button', { name: /^Care for Everyone/ })).toHaveAttribute('aria-pressed', 'true', { timeout: 7000 })
    await expect(scheduling).toHaveAttribute('aria-pressed', 'false')
  })
})
