import Link from 'next/link'
import { Accordion } from '@/components/ui/Accordion'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { TextEffect } from '@/components/ui/TextEffect'
import { FAQ_GROUPS } from '@/lib/content/faq'
import styles from './HomeFaq.module.css'

/** The "For individuals" questions from the FAQ page, beside a heading that stays put while they are read. */
export function HomeFaq() {
  const group = FAQ_GROUPS[0]
  if (!group) return null

  return (
    <section className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <header className={styles.head}>
          <Eyebrow>Frequently asked questions</Eyebrow>
          <TextEffect as="h2" text="Questions, answered *plainly.*" effect="headingBlur" className="t-h2" />
          <p className="t-lead">For individuals, for organisations, and about your data.</p>
          <Link href="/faq" className={styles.all}>
            All questions
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1.5 7h11M8 2.5 12.5 7 8 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </header>
        <Accordion items={group.items} defaultOpen={0} />
      </div>
    </section>
  )
}
