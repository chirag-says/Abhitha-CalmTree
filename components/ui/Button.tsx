'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { spring } from '@/lib/motion'
import { RollText } from './RollText'
import styles from './Button.module.css'

const MotionLink = motion.create(Link)
const roll = spring(58, 400)

export type ButtonVariant = 'forest' | 'lime' | 'paper' | 'outline' | 'outlineOnForest'
export type ButtonSize = 'sm' | 'md' | 'lg'

/** Arrow in a small disc; it slides out to the right and back in from the left on hover. */
function Arrow() {
  return (
    <span className={styles.arrow} aria-hidden="true">
      <motion.svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        variants={{ rest: { x: 0 }, hover: { x: [0, 16, -16, 0], transition: { duration: 0.45, times: [0, 0.45, 0.45, 1] } } }}
      >
        <path d="M1.5 7h11M8 2.5 12.5 7 8 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
    </span>
  )
}

/**
 * `swap` (calmly.framer.website's hero button): a worried face leads the label; on hover it spins away, the label
 * slides over and a smiling face spins in at the other end. The padding moves the other way, so the button keeps its
 * size and place. The faces are outline rings in the button's ink. The motion is CSS (Button.module.css, "Swap").
 */
function Face({ mouth }: { mouth: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <circle cx="12" cy="12" r="10.6" />
      <circle cx="8.6" cy="9.6" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="15.4" cy="9.6" r="1.15" fill="currentColor" stroke="none" />
      <path d={mouth} strokeLinejoin="round" />
    </svg>
  )
}

const WORRIED = 'M7.2 16.4c.8-1.3 1.6-1.3 2.4 0s1.6 1.3 2.4 0 1.6-1.3 2.4 0 1.6 1.3 2.4 0'
const SMILING = 'M7.8 13.6c2.1 3.4 6.3 3.4 8.4 0'

function Swap({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className={`${styles.disc} ${styles.leading}`} aria-hidden="true">
        <Face mouth={WORRIED} />
      </span>
      <span>{children}</span>
      <span className={`${styles.disc} ${styles.trailing}`} aria-hidden="true">
        <Face mouth={SMILING} />
      </span>
    </>
  )
}

/**
 * Pill button with the label roll on hover. With `href` it is a link (other origins, such as the CalmTree app, are
 * plain anchors); without one it is a `<button>` of the given `type`, for forms.
 */
export function Button({
  href,
  type = 'button',
  children,
  variant = 'forest',
  size = 'md',
  arrow = false,
  swap = false,
  className,
  onClick,
}: {
  href?: string
  type?: 'button' | 'submit'
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  arrow?: boolean
  /** Calmly's icon swap instead of the label roll and arrow. */
  swap?: boolean
  className?: string
  onClick?: () => void
}) {
  const shared = {
    onClick,
    className: [styles.button, styles[variant], styles[size], arrow && styles.withArrow, swap && styles.swap, className]
      .filter(Boolean)
      .join(' '),
    initial: 'rest',
    animate: 'rest',
    whileHover: 'hover',
    whileTap: { scale: 0.97 },
    transition: roll,
  }
  const content = swap ? (
    <Swap>{children}</Swap>
  ) : (
    <>
      <RollText transition={roll}>{children}</RollText>
      {arrow && <Arrow />}
    </>
  )
  return href === undefined ? (
    <motion.button type={type} {...shared}>
      {content}
    </motion.button>
  ) : (
    <MotionLink href={href} {...shared}>
      {content}
    </MotionLink>
  )
}
