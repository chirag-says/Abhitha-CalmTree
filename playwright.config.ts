import { defineConfig, devices } from '@playwright/test'

const PORT = Number(process.env.PORT ?? 3210)

export default defineConfig({
  testDir: './tests',
  testIgnore: ['**/unit/**'],
  fullyParallel: true,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: `http://127.0.0.1:${PORT}` },
  webServer: {
    command: `npm run start -- --port ${PORT} --hostname 127.0.0.1`,
    // A static file, so readiness doesn't depend on any page rendering.
    url: `http://127.0.0.1:${PORT}/icon.png`,
    reuseExistingServer: true,
    timeout: 120_000,
  },
  projects: [
    { name: 'e2e', testDir: './tests/e2e', use: { ...devices['Desktop Chrome'] } },
    // Compares against the original site. Needs REFERENCE_URL; skipped otherwise, so the app's own suite never
    // depends on the original being present.
    {
      name: 'visual',
      testDir: './tests/visual',
      timeout: 240_000,
      fullyParallel: false,
      use: { ...devices['Desktop Chrome'] },
    },
  ],
})
