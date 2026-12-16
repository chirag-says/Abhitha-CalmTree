'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring } from 'motion/react'
import type { Signal } from '@/lib/content/signals'
import styles from './SignalsTeaser.module.css'

/**
 * Numbered editorial rows. With a mouse, the row under the pointer slides its title aside and the article's picture
 * follows the pointer on a spring (the "Experiences" rows on fernway.framer.website). On touch screens the picture
 * sits in the row instead, so nothing depends on hover.
 */
export function SignalRows({ signals }: { signals: readonly Signal[] }) {
  const list = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 26, mass: 0.6 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 26, mass: 0.6 })

  const follow = (event: React.PointerEvent) => {
    if (event.pointerType !== 'mouse' || !list.current) return
    const box = list.current.getBoundingClientRect()
    // The picture keeps to the right-hand side, clear of the headline, and only leans a little towards the pointer.
    x.set(((event.clientX - box.left) / box.width - 0.5) * 40)
    y.set(event.clientY - box.top)
  }

  const shown = active === null ? null : signals[active]

  return (
    <div ref={list} className={styles.rows} onPointerMove={follow} onPointerLeave={() => setActive(null)}>
      <ol>
        {signals.map((signal, index) => (
        <li key={signal.slug} className={styles.row}>
          <a
            href={signal.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
            onPointerEnter={event => event.pointerType === 'mouse' && setActive(index)}
          >
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className={styles.topicChip}>{signal.category}</span>
            <span className={styles.words}>
              <span className={`t-h3 ${styles.headline}`}>{signal.title}</span>
              {signal.dek && <span className={styles.dek}>{signal.dek}</span>}
            </span>
            {signal.image && (
              <span className={styles.thumb}>
                <Image src={signal.image.src} alt="" fill sizes="120px" />
              </span>
            )}
            <span className={styles.meta}>
              {signal.readingMinutes} min read
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 11 11 3M4.500 3H11v6.500" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="visually-hidden">(opens on HumanSignals.in in a new tab)</span>
          </a>
        </li>
        ))}
      </ol>

      <motion.div
        className={styles.preview}
        style={{ x, y }}
        initial={false}
        animate={{ opacity: shown?.image ? 1 : 0, scale: shown?.image ? 1 : 0.86, rotate: shown?.image ? -3 : 4 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        aria-hidden="true"
      >
        {signals.map(
          (signal, index) =>
            signal.image && (
              <Image
                key={signal.slug}
                src={signal.image.src}
                alt=""
                fill
                sizes="320px"
                className={styles.previewImage}
                data-on={active === index || undefined}
              />
            ),
        )}
      </motion.div>
    </div>
  )
}
