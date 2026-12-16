import { defineConfig, devices } from '@playwright/test'

const PORT = Number(process.env.PORT ?? 3210)

// Tests run against the production build (`npm run build` first), so they see what ships.
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  // Each headless browser draws the animated pages in software. More than four at once starve one another's main
  // thread, and a click made in a page's first second then takes many seconds to act (measured 2026-12-16).
  workers: 4,
  expect: { timeout: 10_000 },
  retries: 0,
  reporter: [['list']],
  use: { baseURL: `http://127.0.0.1:${PORT}`, ...devices['Desktop Chrome'] },
  webServer: {
    command: `npm run start -- --port ${PORT} --hostname 127.0.0.1`,
    // A static file, so readiness doesn't depend on any page rendering.
    url: `http://127.0.0.1:${PORT}/icon.png`,
    reuseExistingServer: true,
    timeout: 120_000,
  },
})
