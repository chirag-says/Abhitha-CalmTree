'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { SAMPLE_RESULT } from '@/lib/content/sampleResult'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import styles from './SamplePreview.module.css'

const BARS = SAMPLE_RESULT.dimensions.slice(0, 3)
const { value, outOf } = SAMPLE_RESULT.score

/**
 * A small look at the sample result (lib/content/sampleResult): profile name, score and three of its bars, on a
 * sheet that sits at a tilt. Labelled "Sample" and linked to the full sample, so it cannot be read as a real result.
 */
export function SamplePreview() {
  return (
    <motion.div className={styles.wrap} initial="rest" whileInView="seen" viewport={{ once: true, amount: 0.45 }}>
      <span className={styles.sheet} aria-hidden="true" />
      <Link href="/sample-result" className={styles.card}>
        <span className={styles.tag}>Sample</span>
        <span className={styles.label}>{SAMPLE_RESULT.profileLabel}</span>
        <span className={styles.name}>{SAMPLE_RESULT.profileName}</span>
        <span className={styles.area}>{SAMPLE_RESULT.area}</span>

        <span className={styles.score}>
          <svg viewBox="0 0 64 64" className={styles.dial} aria-hidden="true">
            <circle cx="32" cy="32" r="27" className={styles.dialTrack} />
            <motion.circle
              cx="32"
              cy="32"
              r="27"
              className={styles.dialValue}
              variants={{ rest: { pathLength: 0 }, seen: { pathLength: value / outOf } }}
              transition={tween(1.4, EASE_OUT_QUINT, 0.2)}
            />
          </svg>
          <span className={styles.scoreText}>{SAMPLE_RESULT.score.label}</span>
        </span>

        <span className={styles.bars}>
          {BARS.map((bar, index) => (
            <span key={bar.name} className={styles.bar}>
              <span>{bar.name}</span>
              <span className={styles.percent}>{bar.percent}%</span>
              <span className={styles.track} aria-hidden="true">
                <motion.span
                  className={styles.fill}
                  variants={{ rest: { width: '0%' }, seen: { width: `${bar.percent}%` } }}
                  transition={tween(1.1, EASE_OUT_QUINT, 0.35 + index * 0.12)}
                />
              </span>
            </span>
          ))}
        </span>

        <span className={styles.more}>
          See a Sample Result
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1.5 7h11M8 2.5 12.5 7 8 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </Link>
    </motion.div>
  )
}
