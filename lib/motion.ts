import type { Transition } from 'motion/react'

// The original defines every transition in one of three shapes. These keep the numbers readable at the call site.

/** Physics spring: `spring(58, 400)` = damping 58, stiffness 400. */
export const spring = (damping: number, stiffness: number, mass = 1, delay = 0): Transition => ({
  type: 'spring',
  damping,
  stiffness,
  mass,
  delay,
})

/** Duration-based spring, as Framer's "bounce / duration" spring. */
export const bouncy = (bounce: number, duration: number, delay = 0): Transition => ({
  type: 'spring',
  bounce,
  duration,
  delay,
})

export const tween = (duration: number, ease: [number, number, number, number], delay = 0): Transition => ({
  type: 'tween',
  duration,
  ease,
  delay,
})

/**
 * Fernway's entrance for a block (read from its Framer bundle): up 32px out of transparent on a 0.9s spring with no
 * bounce, once, as it comes into view. Spread into `Reveal`: `<Reveal {...rise()}>`.
 */
export const rise = (delay = 0) => ({ from: { opacity: 0, y: 32 }, transition: bouncy(0, 0.9, delay) })

/** The tween used by every "slide up 40px" reveal in the original. */
export const EASE_OUT_QUINT: [number, number, number, number] = [0.22, 1, 0.36, 1]
