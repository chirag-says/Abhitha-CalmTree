'use client'

import Link from 'next/link'
import { motion, type Transition } from 'motion/react'
import { RollText } from './RollText'

const MotionLink = motion.create(Link)

/** Text link with the label roll on hover (nav links, footer links). External links open in a new tab. */
export function RollLink({
  href,
  children,
  transition,
  hoverColor,
  newTab = false,
  hover = true,
  className,
  onClick,
}: {
  href: string
  children: React.ReactNode
  transition: Transition
  hoverColor?: string
  newTab?: boolean
  /** Some breakpoints of the original have no hover variant. */
  hover?: boolean
  className?: string
  onClick?: () => void
}) {
  return (
    <MotionLink
      href={href}
      className={className}
      onClick={onClick}
      initial="rest"
      animate="rest"
      whileHover={hover ? 'hover' : undefined}
      {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <RollText transition={transition} hoverColor={hoverColor}>
        {children}
      </RollText>
    </MotionLink>
  )
}
