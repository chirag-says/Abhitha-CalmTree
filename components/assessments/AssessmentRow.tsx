'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MotionConfig, motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { AREA_BY_KEY } from '@/lib/content/areas'
import { PRICE, type Assessment } from '@/lib/content/assessments'
import { bouncy } from '@/lib/motion'
import styles from './AssessmentRow.module.css'

const MotionLink = motion.create(Link)

// Fernway's experience rows (fernway.framer.website/experiences, read from its bundle): each row rises 32px into
// place on a 0.9s spring with no bounce, once, as it scrolls into view. The hover is in the CSS.
const ENTER = bouncy(0, 0.9)

/**
 * One assessment as a list row: its own picture in an oval, the name ruled across to its price, the question,
 * and two facts every assessment shares. Used wherever assessments are listed; the list itself takes `list`
 * from AssessmentRow.module.css. Pictures live in public/art/assessments/<slug>.webp (480x320), one per assessment.
 */
export function AssessmentRow({ assessment }: { assessment: Assessment }) {
  const { slug, name, tagline, free, area } = assessment
  return (
    // Visitors who ask for less motion get the fade without the rise.
    <MotionConfig reducedMotion="user">
      <MotionLink
        href={`/assessments/${slug}`}
        // A hundred rows would each prefetch their page as they scroll into view.
        prefetch={false}
        className={styles.row}
        style={{ '--tint': `var(--${AREA_BY_KEY[area].tint})` } as CSSProperties}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={ENTER}
      >
        <span className={styles.picture}>
          <Image src={`/art/assessments/${slug}.webp`} alt="" width={480} height={320} sizes="(max-width: 809px) 104px, 176px" />
          <span className={styles.veil} />
          <span className={styles.badge}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M4 10 10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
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
      </MotionLink>
    </MotionConfig>
  )
}
