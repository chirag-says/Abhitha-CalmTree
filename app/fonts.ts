import localFont from 'next/font/local'

// Only the families and weights the pages render (docs/audit/html-css.md §1c). Latin subsets only: every glyph
// on the site is inside the Inter latin range.
export const playfair = localFont({
  src: [
    { path: './fonts/playfair-display-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/playfair-display-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-playfair',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
})

export const inter = localFont({
  src: [
    { path: './fonts/inter-400-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/inter-600-latin.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
  adjustFontFallback: 'Arial',
})

// Used by one field on tablet (home contact form, Name input).
export const interDisplay = localFont({
  src: './fonts/inter-display-400-latin.woff2',
  weight: '400',
  variable: '--font-inter-display',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Arial',
})

// FAQ answers and the pricing toggle.
export const openSauce = localFont({
  src: './fonts/open-sauce-two-500.woff2',
  weight: '500',
  variable: '--font-open-sauce',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Arial',
})

// About counters below 1200px.
export const clashDisplay = localFont({
  src: './fonts/clash-display-400.woff2',
  weight: '400',
  variable: '--font-clash',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Arial',
})

export const fontVariables = [playfair, inter, interDisplay, openSauce, clashDisplay].map(f => f.variable).join(' ')
