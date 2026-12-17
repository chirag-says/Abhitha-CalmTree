'use client'

import { MotionConfig, motion, type Transition } from 'motion/react'

type Start = { opacity?: number; x?: number; y?: number; scale?: number }

/**
 * Plays an entrance once, matching the original's two triggers:
 * - `on="view"`: when `amount` of the element is visible (the original's threshold; 0 = any pixel).
 * - `on="load"`: at mount, regardless of position (the original's "appear" effects).
 * A visitor who asks for reduced motion gets the fade without the movement.
 */
export function Reveal({
  as = 'div',
  from,
  transition,
  on = 'view',
  amount = 0,
  className,
  style,
  children,
  ...rest
}: {
  as?: 'div' | 'section' | 'li' | 'article' | 'header' | 'p' | 'span' | 'form'
  from: Start
  transition: Transition
  on?: 'view' | 'load'
  amount?: number
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
} & Omit<React.HTMLAttributes<HTMLElement>, 'style' | 'className' | 'children' | 'onAnimationStart' | 'onDrag' | 'onDragStart' | 'onDragEnd'>) {
  const Tag = motion[as]
  const to = { opacity: 1, x: 0, y: 0, scale: 1 }
  const trigger =
    on === 'load'
      ? { animate: to }
      : { whileInView: to, viewport: { once: true, amount: amount === 0 ? ('some' as const) : amount } }
  return (
    <MotionConfig reducedMotion="user">
      <Tag
        className={className}
        style={style}
        initial={{ opacity: on === 'load' ? 0.001 : 0, x: 0, y: 0, scale: 1, ...from }}
        transition={transition}
        {...trigger}
        {...rest}
      >
        {children}
      </Tag>
    </MotionConfig>
  )
}
