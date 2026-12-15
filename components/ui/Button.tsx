'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { spring } from '@/lib/motion'
import { RollText } from './RollText'
import styles from './Button.module.css'

const MotionLink = motion.create(Link)
const roll = spring(58, 400)

export type ButtonVariant = 'green' | 'black' | 'white'

/** Pill link button (Green / Black / White in the original), with the label roll on hover. */
export function Button({
  href,
  children,
  variant = 'green',
  className,
  onClick,
}: {
  href: string
  children: React.ReactNode
  variant?: ButtonVariant
  className?: string
  onClick?: () => void
}) {
  return (
    <MotionLink
      href={href}
      onClick={onClick}
      className={[styles.button, styles[variant], variant === 'white' && 'edge', className].filter(Boolean).join(' ')}
      initial="rest"
      animate="rest"
      whileHover="hover"
      variants={variant === 'black' ? { rest: {}, hover: { backgroundColor: 'var(--green)', boxShadow: 'none' } } : undefined}
      transition={roll}
    >
      <RollText transition={roll} hoverColor={variant === 'white' ? undefined : 'var(--ink)'}>
        {children}
      </RollText>
    </MotionLink>
  )
}
