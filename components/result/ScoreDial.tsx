'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { Counter } from '@/components/ui/Counter'
import styles from './ScoreDial.module.css'

const RADIUS = 100

/**
 * The score as a ring: one tick per point, and an arc that draws round to `value / outOf` the first time the dial
 * is seen while the number counts up. Read aloud as `label` ("30 out of 50").
 */
export function ScoreDial({ value, outOf, label }: { value: number; outOf: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.6 })
  const still = useReducedMotion()

  return (
    <div ref={ref} className={styles.dial} role="img" aria-label={label}>
      <svg viewBox="0 0 240 240" className={styles.ring} aria-hidden="true">
        {Array.from({ length: outOf }, (_, point) => (
          <line
            key={point}
            x1="120"
            y1="3"
            x2="120"
            y2={point % 10 === 0 ? 11 : 7}
            transform={`rotate(${(point * 360) / outOf} 120 120)`}
            className={styles.tick}
          />
        ))}
        <circle cx="120" cy="120" r={RADIUS} className={styles.track} />
        {/* Starts at twelve o'clock. */}
        <g transform="rotate(-90 120 120)">
          <motion.circle
            cx="120"
            cy="120"
            r={RADIUS}
            className={styles.arc}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={seen ? { pathLength: value / outOf, opacity: 1 } : undefined}
            transition={still ? { duration: 0 } : { duration: 1.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          />
        </g>
      </svg>
      <p className={styles.reading} aria-hidden="true">
        <Counter value={value} className={styles.number} />
        <span className={styles.outOf}>out of {outOf}</span>
      </p>
    </div>
  )
}
