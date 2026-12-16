import type { Page } from '@playwright/test'

/**
 * Opens a page and waits until React has attached its handlers. On the production build that happens about 100 ms
 * after the load event; a test that clicks sooner is pressing a button no person could have reached yet.
 */
export async function visit(page: Page, path: string) {
  await page.goto(path)
  await page.waitForFunction(() => {
    const control = document.querySelector('header button')
    return control !== null && Object.keys(control).some(key => key.startsWith('__reactProps'))
  })
}
