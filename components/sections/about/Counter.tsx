'use client'

import { useEffect, useRef } from 'react'
import { useInView, useSpring } from 'motion/react'

const FORMAT = new Intl.NumberFormat('en-US')

/**
 * The original's counter code component: shows 0, then springs to `value` (stiffness 59, damping 44) the first time
 * it comes within 100px of the viewport, writing whole numbers straight into the text node.
 */
export function Counter({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const spring = useSpring(0, { stiffness: 59, damping: 44 })

  useEffect(() => {
    if (inView) spring.set(value)
  }, [inView, spring, value])

  useEffect(
    () =>
      spring.on('change', latest => {
        if (ref.current) ref.current.textContent = FORMAT.format(Math.round(latest))
      }),
    [spring],
  )

  return (
    <span ref={ref} className={className} aria-hidden="true">
      0
    </span>
  )
}
