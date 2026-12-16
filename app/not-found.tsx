import type { Metadata } from 'next'
import { Scene } from '@/components/ui/Scene'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import styles from './not-found.module.css'

export const metadata: Metadata = { title: 'Page not found' }

// Copy: calmtree.in 404 page (CONTENT.md §1d).
export default function NotFound() {
  return (
    <main id="main" className={styles.page}>
      <Scene className={styles.scene} frame={1440} priority birds />
      <div className={`container ${styles.copy}`}>
        <Reveal as="p" className={styles.code} on="load" from={{ opacity: 0, y: 40 }} transition={tween(1.1, EASE_OUT_QUINT, 0.1)}>
          404
        </Reveal>
        <Reveal as="div" className={styles.words} on="load" from={{ opacity: 0, y: 20 }} transition={tween(0.9, EASE_OUT_QUINT, 0.35)}>
          <h1 className="t-h2">Page not found</h1>
          <p className="t-lead">The page you’re looking for doesn’t exist or has been moved.</p>
          <Button href="/" size="lg" arrow>
            Go home
          </Button>
        </Reveal>
      </div>
    </main>
  )
}
