import type { Metadata, Viewport } from 'next'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { fontVariables } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  title: 'MindCare',
  robots: { 'max-image-preview': 'large' },
}

export const viewport: Viewport = {
  width: 'device-width',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <div className="page">
          <Nav />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
