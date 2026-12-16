import type { Metadata, Viewport } from 'next'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { SITE } from '@/lib/site'
import { fontVariables } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.calmtree.in'),
  title: { default: 'Calmtree | Understand yourself better. Bring out your best.', template: '%s | Calmtree' },
  description:
    'Short self-reflection assessments across ten areas of life, practical insights and a Journey Book for individuals, and a confidential workplace programme for organisations.',
  openGraph: {
    siteName: SITE.name,
    title: 'Calmtree | Understand yourself better.',
    description: SITE.blurb,
    type: 'website',
    locale: 'en_IN',
  },
  robots: { 'max-image-preview': 'large' },
}

export const viewport: Viewport = {
  width: 'device-width',
  themeColor: '#14301f',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={fontVariables}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll />
        <div className="page">
          <Nav />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
