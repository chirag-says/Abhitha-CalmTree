import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google'

// Both families are the ones calmtree.in loads (CONTENT.md §6c). next/font downloads them at build time and serves
// them from this origin, so the CSP `font-src 'self'` holds and no visitor request goes to Google.
// `subsets` is the preload list, not the coverage: the stylesheet still carries a `unicode-range` rule for every other
// subset, so the rupee sign (U+20B9, in latin-ext) is fetched on the pages that show a price and nowhere else.
export const display = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['SOFT', 'opsz'],
  variable: '--font-display',
  display: 'swap',
})

export const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const fontVariables = `${display.variable} ${sans.variable}`
