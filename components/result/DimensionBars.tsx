'use client'

import { MotionConfig, motion } from 'motion/react'
import styles from './DimensionBars.module.css'

/** One bar per dimension; each fills to its percent, one after another, when the list arrives. */
export function DimensionBars({ items }: { items: readonly { name: string; percent: number }[] }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.ul className={styles.bars} initial="empty" whileInView="filled" viewport={{ once: true, amount: 0.3 }}>
        {items.map((item, index) => (
          <li key={item.name} className={styles.bar}>
            <span className={styles.name}>{item.name}</span>
            <span className={styles.track} aria-hidden="true">
              <motion.span
                className={styles.fill}
                variants={{
                  empty: { scaleX: 0 },
                  filled: {
                    scaleX: item.percent / 100,
                    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: index * 0.07 },
                  },
                }}
              />
            </span>
            <span className={styles.value}>{item.percent}%</span>
          </li>
        ))}
      </motion.ul>
    </MotionConfig>
  )
}
