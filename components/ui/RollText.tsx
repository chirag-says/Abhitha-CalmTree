'use client'

import { motion, type Transition } from 'motion/react'
import styles from './RollText.module.css'

/**
 * The original's hover effect for buttons and links: two stacked copies of the label; on hover the first rolls up
 * out of view and the second rolls in. Driven by the parent's `rest` / `hover` variants, so the parent decides
 * when it is hovered.
 */
export function RollText({
  children,
  transition,
  hoverColor,
}: {
  children: React.ReactNode
  transition: Transition
  /** Colour of the incoming copy, where the original changes it. */
  hoverColor?: string
}) {
  return (
    <span className={styles.clip}>
      <motion.span
        className={styles.stack}
        variants={{ rest: { y: '0%' }, hover: { y: '-100%' } }}
        transition={transition}
      >
        <span className={styles.line}>{children}</span>
        <span className={styles.line} aria-hidden="true" style={hoverColor ? { color: hoverColor } : undefined}>
          {children}
        </span>
      </motion.span>
    </span>
  )
}
