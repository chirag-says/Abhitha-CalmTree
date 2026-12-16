'use client'

import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import { Illustration } from '@/components/ui/Illustration'
import { TintCard } from '@/components/ui/TintCard'
import type { AreaKey, Tint } from '@/lib/content/areas'
import { EASE_OUT_QUINT } from '@/lib/motion'
import styles from './AreaMosaic.module.css'

const GLOW = 260

/**
 * One area as an illustrated card. The light that follows the pointer is Magic UI "Magic Card"
 * (magicui.design/r/magic-card.json): two motion values feed a radial gradient, so moving the pointer never
 * re-renders React. Changed here: CSS Module instead of Tailwind, a paper-coloured light over the area tint.
 */
export function AreaTile({
  area,
  href,
  name,
  count,
  tint,
  index,
}: {
  area: AreaKey
  href: string
  name: string
  count: string
  tint: Tint
  index: number
}) {
  const x = useMotionValue(-GLOW)
  const y = useMotionValue(-GLOW)
  const light = useMotionTemplate`radial-gradient(${GLOW}px circle at ${x}px ${y}px, rgba(255, 253, 247, 0.9), transparent 100%)`

  return (
    <motion.li
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      // A wave across the row, not a single block fade.
      transition={{ duration: 0.9, ease: EASE_OUT_QUINT, delay: (index % 5) * 0.07 }}
    >
      <TintCard
        href={href}
        tint={tint}
        title={name}
        meta={count}
        action="Explore"
        art={<Illustration name={area} sizes="(max-width: 809px) 46vw, (max-width: 1199px) 30vw, 240px" />}
        className={styles.tile}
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
      </TintCard>
    </motion.li>
  )
}
