'use client'

import { useEffect } from 'react'
import { motion, useReducedMotion, useSpring, useTransform } from 'motion/react'

/**
 * A whole number that springs to each new `value`, printed in the Indian grouping (1,60,000). After
 * motion-primitives "Animated Number" (.reference/components/animated-number.json): `useSpring` + `useTransform`.
 * Under reduced motion the figure changes at once.
 */
export function AnimatedNumber({ value, className }: { value: number; className?: string }) {
  const reduced = useReducedMotion()
  // Critically damped, and it stops within half a unit of the target, so a figure in lakhs settles in about half a
  // second with no long tail of last digits.
  const spring = useSpring(value, { stiffness: 220, damping: 30, restDelta: 0.5, restSpeed: 5 })
  const text = useTransform(spring, current => Math.round(current).toLocaleString('en-IN'))

  useEffect(() => {
    if (reduced) spring.jump(value)
    else spring.set(value)
  }, [spring, value, reduced])

  return <motion.span className={className}>{text}</motion.span>
}
