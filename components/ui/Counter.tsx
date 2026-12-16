'use client'

import { useEffect, useRef } from 'react'
import { useInView, useReducedMotion, useSpring } from 'motion/react'

const FORMAT = new Intl.NumberFormat('en-IN')

/**
 * Shows 0, then springs to `value` (stiffness 59, damping 44) the first time it comes within 100px of the viewport,
 * writing whole numbers straight into the text node. With reduced motion it shows `value` at once.
 */
export function Counter({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  // Top and bottom only: a side margin would keep a number near the screen edge from ever starting.
  const inView = useInView(ref, { once: true, margin: '-100px 0px' })
  const spring = useSpring(0, { stiffness: 59, damping: 44 })
  const still = useReducedMotion()

  // Subscribed before the effect below moves the spring, so the first value is written too.
  useEffect(
    () =>
      spring.on('change', latest => {
        if (ref.current) ref.current.textContent = FORMAT.format(Math.round(latest))
      }),
    [spring],
  )

  useEffect(() => {
    if (still) spring.jump(value)
    else if (inView) spring.set(value)
  }, [inView, spring, still, value])

  return (
    <span ref={ref} className={className} aria-hidden="true">
      0
    </span>
  )
}
