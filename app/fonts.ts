import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google'

// Both families are the ones calmtree.in loads (CONTENT.md §6c). next/font downloads them at build time and serves
// them from this origin, so the CSP `font-src 'self'` holds and no visitor request goes to Google.
// `latin-ext` carries the rupee sign (U+20B9); the browser fetches that file only on pages that show a price.
export const display = Fraunces({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  axes: ['SOFT', 'opsz'],
  variable: '--font-display',
  display: 'swap',
})

export const sans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
})

export const fontVariables = `${display.variable} ${sans.variable}`
