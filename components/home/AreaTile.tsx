'use client'

import Link from 'next/link'
import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import type { Tint } from '@/lib/content/areas'
import { EASE_OUT_QUINT } from '@/lib/motion'
import styles from './AreaMosaic.module.css'

const GLOW = 260

/**
 * One area tile. The light that follows the pointer is Magic UI "Magic Card" (magicui.design/r/magic-card.json):
 * two motion values feed a radial gradient, so moving the pointer never re-renders React. Changed here: CSS Module
 * instead of Tailwind, a paper-coloured light over the area tint, and the tile is a link.
 */
export function AreaTile({
  href,
  name,
  count,
  tint,
  index,
  children,
}: {
  href: string
  name: string
  count: string
  tint: Tint
  index: number
  /** The area's illustration. */
  children: React.ReactNode
}) {
  const x = useMotionValue(-GLOW)
  const y = useMotionValue(-GLOW)
  const light = useMotionTemplate`radial-gradient(${GLOW}px circle at ${x}px ${y}px, rgba(255, 253, 247, 0.9), transparent 100%)`

  return (
    <motion.li
      className={styles.cell}
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      // A wave across the row, not a single block fade.
      transition={{ duration: 0.9, ease: EASE_OUT_QUINT, delay: (index % 4) * 0.07 }}
    >
      <Link
        href={href}
        className={`${styles.tile} ${styles[tint]}`}
        onPointerMove={event => {
          if (event.pointerType !== 'mouse') return
          const box = event.currentTarget.getBoundingClientRect()
          x.set(event.clientX - box.left)
          y.set(event.clientY - box.top)
        }}
        onPointerLeave={() => {
          x.set(-GLOW)
          y.set(-GLOW)
        }}
      >
        <motion.span className={styles.light} style={{ background: light }} aria-hidden="true" />
        <span className={styles.label}>
          <span className={`t-h3 ${styles.name}`}>{name}</span>
          <span className={styles.count}>{count}</span>
        </span>
        <span className={styles.arrow} aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 11 11 3M4.500 3H11v6.500" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className={styles.emblem}>{children}</span>
      </Link>
    </motion.li>
  )
}
