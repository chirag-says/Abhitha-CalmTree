import { expect, test } from '@playwright/test'

// Forms are UI only (docs/DECISIONS.md D6): these tests cover what a visitor sees.

test('submitting /contact without an email keeps the form and shows nothing sent', async ({ page }) => {
  await page.goto('/contact')
  const form = page.getByRole('form', { name: 'Contact' })
  await form.getByRole('button', { name: 'Submit' }).click()
  await expect(form.locator('input[name="Email"]')).toHaveJSProperty('validity.valid', false)
  await expect(form.getByRole('button')).toHaveAccessibleName('Submit')
})

test('a name of only spaces does not count as filled on /bookappointment', async ({ page }) => {
  await page.goto('/bookappointment')
  const form = page.getByRole('form', { name: 'Book an appointment' })
  await form.locator('input[name="Name"]').fill('   ')
  await form.locator('input[name="Email"]').fill('ana@example.com')
  await form.locator('textarea[name="Message"]').fill('Hello')
  await form.getByRole('button', { name: 'Submit' }).click()
  await expect(form.locator('input[name="Name"]')).toHaveJSProperty('validity.valid', false)
  await expect(form.getByRole('button')).toHaveAccessibleName('Submit')
})

test('double-clicking Submit sends once: Loading, then a single "Form Submitted!"', async ({ page }) => {
  await page.goto('/contact')
  const form = page.getByRole('form', { name: 'Contact' })
  await form.locator('input[name="Email"]').fill('ana@example.com')
  const states: string[] = []
  await page.exposeFunction('recordStatus', (text: string) => states.push(text))
  await form.getByRole('status').evaluate(node => {
    new MutationObserver(() => (window as unknown as { recordStatus: (t: string) => void }).recordStatus(node.textContent ?? '')).observe(node, {
      childList: true,
      characterData: true,
      subtree: true,
    })
  })
  await form.getByRole('button', { name: 'Submit' }).dblclick()
  await expect(form.getByRole('button')).toHaveText('Form Submitted!')
  expect(states.filter(s => s === 'Sending your message.')).toHaveLength(1)
  expect(states.filter(s => s === 'Form Submitted!')).toHaveLength(1)
  await expect(form.locator('input[name="Email"]')).toHaveValue('')
})

test('editing a field after a submission returns the button to Submit', async ({ page }) => {
  await page.goto('/contact')
  const form = page.getByRole('form', { name: 'Contact' })
  await form.locator('input[name="Email"]').fill('ana@example.com')
  await form.getByRole('button', { name: 'Submit' }).click()
  await expect(form.getByRole('button')).toHaveText('Form Submitted!')
  await form.locator('input[name="Name"]').fill('A')
  await expect(form.getByRole('button')).toHaveAccessibleName('Submit')
})

test('the Services select starts on its disabled prompt and lists the six services', async ({ page }) => {
  await page.goto('/bookappointment')
  const select = page.locator('select[name="Services List"]')
  await expect(select).toHaveValue('')
  await expect(select.locator('option:not([disabled])')).toHaveText([
    'Individual Psychotherapy',
    'Couples Counseling',
    'Teen Support',
    'Family Dynamics Therapy',
    'Mindful Wellness',
    'Workplace Mental Health',
  ])
})
