'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { AreaEmblem } from '@/components/ui/AreaEmblem'
import type { AreaKey, Tint } from '@/lib/content/areas'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import { spring } from '@/lib/motion'
import styles from './FreeAssessments.module.css'

export type FreeCard = { slug: string; name: string; tagline: string; area: AreaKey; areaName: string; tint: Tint }

const lift = spring(26, 260)

/**
 * Three cards fanned like a hand. Hover and focus behaviour is Aceternity "Focus Cards"
 * (ui.aceternity.com/registry/focus-cards.json): the card under the pointer stays sharp while the others soften.
 * Added here: the fan itself, the card straightening as it lifts, and the cards dealing out of one stack on arrival.
 */
export function FreeFan({ cards }: { cards: readonly FreeCard[] }) {
  const root = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const middle = (cards.length - 1) / 2

  useGSAP(
    () => {
      gsap.matchMedia().add(`${MOTION_OK} and (min-width: 810px)`, () => {
        // Dealt from one pile: each card starts over the middle one, upright, and slides out to its place.
        gsap.from('[data-card]', {
          x: index => (middle - index) * 260,
          y: 90,
          rotation: index => (middle - index) * 5,
          autoAlpha: 0,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.09,
          scrollTrigger: { trigger: root.current, start: 'top 78%', once: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <ul ref={root} className={styles.fan} data-focused={active !== null || undefined}>
      {cards.map((card, index) => {
        const offset = index - middle
        const isActive = active === index
        return (
          <li
            key={card.slug}
            className={styles.slot}
            data-card
            style={{ '--turn': `${offset * 5}deg`, '--drop': `${Math.abs(offset) * 26}px`, zIndex: isActive ? 3 : 2 - Math.abs(offset) } as React.CSSProperties}
          >
            <motion.div
              className={styles.lift}
              animate={{
                rotate: isActive ? -offset * 5 : 0,
                y: isActive ? -22 - Math.abs(offset) * 20 : 0,
                scale: isActive ? 1.035 : active === null ? 1 : 0.975,
              }}
              transition={lift}
            >
              <Link
                href={`/assessments/${card.slug}`}
                className={`${styles.card} ${styles[card.tint]}`}
                data-dimmed={(active !== null && !isActive) || undefined}
                onPointerEnter={event => event.pointerType === 'mouse' && setActive(index)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
              >
                <span className={styles.top}>
                  <span className={styles.free}>Free</span>
                  <span className={styles.area}>{card.areaName}</span>
                </span>
                <span className={styles.art}>
                  <AreaEmblem area={card.area} size={190} />
                </span>
                <span className={styles.text}>
                  <span className={`t-h3 ${styles.name}`}>{card.name}</span>
                  <span className={styles.question}>{card.tagline}</span>
                </span>
                <span className={styles.start}>
                  Start Free
                  <span className={styles.disc} aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M1.5 7h11M8 2.5 12.5 7 8 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
              </Link>
            </motion.div>
          </li>
        )
      })}
    </ul>
  )
}
