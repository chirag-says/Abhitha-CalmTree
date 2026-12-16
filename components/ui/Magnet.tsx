'use client'

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

/**
 * Pulls its child toward the pointer while the pointer is within `padding` px of it, and springs back on release.
 * Behaviour and parameter names follow React Bits "Magnet" (reactbits.dev/r/Magnet-TS-CSS.json): `padding`,
 * `magnetStrength` (higher = weaker pull), touch pointers ignored, off under reduced motion. Its own spring loop is
 * replaced by this repo's `motion` springs (its default: stiffness 170, damping 16).
 */
export function Magnet({
  children,
  padding = 70,
  magnetStrength = 3,
  className,
}: {
  children: React.ReactNode
  padding?: number
  magnetStrength?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 170, damping: 16, mass: 1 })
  const springY = useSpring(y, { stiffness: 170, damping: 16, mass: 1 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const onMove = (event: PointerEvent) => {
      const element = ref.current
      if (!element || event.pointerType === 'touch') return
      const rect = element.getBoundingClientRect()
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      const inside = Math.abs(dx) < rect.width / 2 + padding && Math.abs(dy) < rect.height / 2 + padding
      x.set(inside ? dx / magnetStrength : 0)
      y.set(inside ? dy / magnetStrength : 0)
    }
    const release = () => {
      x.set(0)
      y.set(0)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', release)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', release)
    }
  }, [padding, magnetStrength, x, y])

  return (
    <motion.span ref={ref} className={className} style={{ display: 'inline-block', x: springX, y: springY }}>
      {children}
    </motion.span>
  )
}
