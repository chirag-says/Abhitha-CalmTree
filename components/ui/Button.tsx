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
  className,
  onClick,
}: {
  href?: string
  type?: 'button' | 'submit'
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  arrow?: boolean
  className?: string
  onClick?: () => void
}) {
  const shared = {
    onClick,
    className: [styles.button, styles[variant], styles[size], arrow && styles.withArrow, className].filter(Boolean).join(' '),
    initial: 'rest',
    animate: 'rest',
    whileHover: 'hover',
    whileTap: { scale: 0.97 },
    transition: roll,
  }
  const content = (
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
