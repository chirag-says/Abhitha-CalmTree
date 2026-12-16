import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { AREA_BY_KEY } from '@/lib/content/areas'
import { PRICE, type Assessment } from '@/lib/content/assessments'
import styles from './AssessmentRow.module.css'

/** Class for the <ul> that holds rows, so every list of assessments has one layout. */
export const assessmentListClass = styles.list

/**
 * One assessment as a list row: its own picture in an oval, the name ruled across to its price, the question,
 * and two facts every assessment shares. Used wherever assessments are listed. Pictures live in
 * public/art/assessments/<slug>.webp (480x320), one per assessment.
 */
export function AssessmentRow({ assessment }: { assessment: Assessment }) {
  const { slug, name, tagline, free, area } = assessment
  return (
    <Link
      href={`/assessments/${slug}`}
      // A hundred rows would each prefetch their page as they scroll into view.
      prefetch={false}
      className={styles.row}
      style={{ '--tint': `var(--${AREA_BY_KEY[area].tint})` } as CSSProperties}
    >
      <span className={styles.picture}>
        <Image src={`/art/assessments/${slug}.webp`} alt="" width={480} height={320} sizes="(max-width: 809px) 88px, 150px" />
      </span>
      {/* Flat on purpose: the grid places the price after the rule on wide screens, beside the pills on a phone. */}
      <span className={styles.body}>
        <span className={styles.name}>{name}</span>
        <span className={styles.rule} aria-hidden="true" />
        <span className={free ? `${styles.price} ${styles.free}` : styles.price}>{free ? 'Free' : PRICE.single}</span>
        <span className={styles.tagline}>{tagline}</span>
        <span className={styles.pills}>
          <span className={styles.pill}>3–5 mins</span>
          <span className={`${styles.pill} ${styles.tinted}`}>Confidential</span>
        </span>
      </span>
    </Link>
  )
}
