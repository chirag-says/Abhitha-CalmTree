import { test, expect, type Browser } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'

// Usage: REFERENCE_URL=http://127.0.0.1:4810/ npm run visual
// Optional: VISUAL_PAGES=/,/contact  VISUAL_WIDTHS=1440,390  VISUAL_MAX_DIFF=0.5 (percent)
const REFERENCE_URL = process.env.REFERENCE_URL
const PAGES = (process.env.VISUAL_PAGES ?? '/,/contact,/bookappointment').split(',')
const WIDTHS = (process.env.VISUAL_WIDTHS ?? '1440,1000,390').split(',').map(Number)
const MAX_DIFF = Number(process.env.VISUAL_MAX_DIFF ?? 100)
const OUT = path.resolve('visual-diff')

// Injected by Framer hosting on the original only; never part of the rebuild.
const REFERENCE_MASK = [
  '#__framer-badge-container',
  'a.__framer-badge',
  '#__framer-editorbar',
  '[data-framer-name="Template Remix Link"]',
]

async function capture(browser: Browser, url: string, width: number, mask: string[]) {
  // A fresh context per capture: the clock can be installed once per page.
  const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 })
  const page = await context.newPage()
  // A shared virtual clock: both sites reach the same animation frame and carousel slide.
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') })
  await page.goto(url, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.clock.runFor(2000)
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < height; y += 400) {
    await page.evaluate(top => window.scrollTo(0, top), y)
    await page.clock.runFor(200)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  // Network and decoding run on real time; wait for every image so neither side shows a half-loaded one.
  await page.evaluate(() =>
    Promise.all(
      [...document.images].map(img => {
        img.loading = 'eager'
        return img.decode().catch(() => undefined)
      }),
    ),
  )
  await page.clock.runFor(4000)
  for (const sel of mask) {
    await page.locator(sel).evaluateAll(els => els.forEach(e => ((e as HTMLElement).style.visibility = 'hidden')))
  }
  const png = PNG.sync.read(await page.screenshot({ fullPage: true, animations: 'disabled' }))
  await context.close()
  return png
}

function crop(img: PNG, w: number, h: number) {
  const out = new PNG({ width: w, height: h })
  PNG.bitblt(img, out, 0, 0, w, h, 0, 0)
  return out
}

test.skip(!REFERENCE_URL, 'REFERENCE_URL not set')

for (const route of PAGES) {
  for (const width of WIDTHS) {
    test(`${route} at ${width}px matches the original`, async ({ browser, baseURL }) => {
      const ref = await capture(browser, new URL(route.replace(/^\//, ''), REFERENCE_URL).href, width, REFERENCE_MASK)
      const ours = await capture(browser, new URL(route, baseURL).href, width, [])
      const w = Math.min(ref.width, ours.width)
      const h = Math.min(ref.height, ours.height)
      const a = crop(ref, w, h)
      const b = crop(ours, w, h)
      const diff = new PNG({ width: w, height: h })
      const changed = pixelmatch(a.data, b.data, diff.data, w, h, { threshold: 0.1 })
      const pct = (changed / (w * h)) * 100
      const slug = `${route === '/' ? 'home' : route.slice(1)}-${width}`
      fs.mkdirSync(OUT, { recursive: true })
      fs.writeFileSync(path.join(OUT, `${slug}-ref.png`), PNG.sync.write(a))
      fs.writeFileSync(path.join(OUT, `${slug}-ours.png`), PNG.sync.write(b))
      fs.writeFileSync(path.join(OUT, `${slug}-diff.png`), PNG.sync.write(diff))
      console.log(`${slug}: ${pct.toFixed(2)}% pixels differ; height ref ${ref.height} ours ${ours.height}`)
      expect.soft(ours.height, 'page height').toBe(ref.height)
      expect(pct).toBeLessThanOrEqual(MAX_DIFF)
    })
  }
}
