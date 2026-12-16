'use client'

import { useRef } from 'react'
import Image, { type StaticImageData } from 'next/image'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { TextEffect } from '@/components/ui/TextEffect'
import type { Tint } from '@/lib/content/areas'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap'
import sapling from '@/assets/art/growth/sapling.webp'
import seed from '@/assets/art/growth/seed.webp'
import sprout from '@/assets/art/growth/sprout.webp'
import tree from '@/assets/art/growth/tree.webp'
import styles from './StepStack.module.css'

// A step is a stage of growth: seed, sprout, sapling, tree. A fifth step would reuse the tree.
const STAGES: readonly { art: StaticImageData; tint: Tint; height: number }[] = [
  { art: seed, tint: 'butter', height: 96 },
  { art: sprout, tint: 'sage', height: 150 },
  { art: sapling, tint: 'mist', height: 236 },
  { art: tree, tint: 'blush', height: 300 },
]

export type Step = { title: string; text: string }

/**
 * A heading that stays put while its step cards arrive, stick and pile up with their top edges showing.
 * The behaviour is React Bits "Scroll Stack" (reactbits.dev/r/ScrollStack-TS-CSS.json). Rebuilt here: the sticking
 * is CSS `position: sticky` (the original moves every card with JS on each frame and runs its own Lenis), and one
 * scrubbed ScrollTrigger per card shrinks it as the next one covers it. Without JS or with reduced motion the cards
 * still stack; they just do not shrink.
 */
export function StepStack({
  eyebrow,
  title,
  lead,
  steps,
  tone = 'paper',
}: {
  eyebrow: string
  title: string
  lead?: string
  steps: readonly Step[]
  tone?: 'paper' | 'deep'
}) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-step]', root.current)
        cards.forEach((card, index) => {
          const next = cards[index + 1]
          const inner = card.firstElementChild
          if (!next || !inner) return
          const behind = cards.length - 1 - index
          gsap.to(inner, {
            scale: 1 - behind * 0.035,
            ease: 'none',
            scrollTrigger: {
              trigger: next,
              start: 'top bottom',
              // Until the next card reaches its own sticking line.
              end: () => `top ${parseFloat(getComputedStyle(next).top) || 0}px`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
        })
      })

      // The count beside the heading follows whichever card is at the front. Not gated on motion: it is a label
      // changing, and the cards stack with or without animation.
      const count = root.current?.querySelector('[data-count]')
      if (!count) return
      gsap.utils.toArray<HTMLElement>('[data-step]', root.current).forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 62%',
          onEnter: () => (count.textContent = String(index + 1).padStart(2, '0')),
          onLeaveBack: () => (count.textContent = String(Math.max(index, 1)).padStart(2, '0')),
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className={`${styles.section} ${tone === 'deep' ? styles.deep : ''}`}>
      <div className={`container ${styles.layout}`}>
        <header className={styles.head}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <TextEffect as="h2" text={title} effect="headingBlur" className="t-h2" />
          {lead && <p className="t-lead">{lead}</p>}
          <p className={styles.count} aria-hidden="true">
            <span data-count>01</span>
            <span className={styles.of}>/ {String(steps.length).padStart(2, '0')}</span>
          </p>
        </header>

        <ol className={styles.stack}>
          {steps.map((step, index) => {
            const stage = STAGES[Math.min(index, STAGES.length - 1)]
            return (
              <li key={step.title} className={styles.step} data-step style={{ '--i': index } as React.CSSProperties}>
                <div className={`${styles.card} ${stage ? styles[stage.tint] : ''}`}>
                  <div className={styles.text}>
                    <p className={styles.number}>
                      <span className="visually-hidden">Step </span>
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="t-h3">{step.title}</h3>
                    <p className={`t-body ${styles.body}`}>{step.text}</p>
                  </div>
                  {stage && (
                    <Image
                      src={stage.art}
                      alt=""
                      sizes="320px"
                      className={styles.art}
                      style={{ '--art-height': `${stage.height}px` } as React.CSSProperties}
                    />
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
