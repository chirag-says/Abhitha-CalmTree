'use client'

import { useRef, useState } from 'react'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap'
import styles from './GrowBand.module.css'

// Copy: calmtree.in home, the three-up band (CONTENT.md §3.1, section 4). `*word*` marks the italic word.
const LINES = [
  { phrase: 'Know *Yourself* Better', text: 'Gain clarity on your strengths and patterns.' },
  { phrase: 'Make *Meaningful* Choices', text: 'Apply insights at work, in relationships and life.' },
  { phrase: 'Keep *Growing*', text: 'Build greater awareness, balance and resilience.' },
]

// How far the line has to be drawn to reach each stop: the stops sit at the middles of three equal columns.
const AT = [1 / 6, 1 / 2, 5 / 6]

/**
 * Forest band: the three statements as stops on one line that draws to the right as the page scrolls. A stop lights
 * when the line reaches it and shows its sentence in a card; a stop can also be pointed at, focused or tapped to read
 * it (the same mechanics the Organisations page uses for its survey rounds). All three sentences stay in the page
 * for screen readers. On phones the line runs down the side and every sentence shows.
 */
export function GrowBand() {
  const root = useRef<HTMLElement>(null)
  // `reached` is the last stop the line has passed; `active` the one whose card shows. Without scroll-linked
  // motion the line is drawn in full, so every stop counts as reached.
  const [reached, setReached] = useState(LINES.length - 1)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      gsap.matchMedia().add(`${MOTION_OK} and (min-width: 810px)`, () => {
        const line = root.current?.querySelector('[data-line]')
        if (!line) return
        gsap.set(line, { scaleX: 0 })
        setReached(-1)
        let last = -1
        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top 75%',
          end: 'bottom 55%',
          scrub: true,
          onUpdate: self => {
            gsap.set(line, { scaleX: self.progress })
            const furthest = AT.reduce((found, at, index) => (self.progress >= at ? index : found), -1)
            if (furthest !== last) {
              last = furthest
              setReached(furthest)
              if (furthest >= 0) setActive(furthest)
            }
          },
        })
        return () => {
          trigger.kill()
          setReached(LINES.length - 1)
        }
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className={`on-forest ${styles.band}`}>
      <div className={`container ${styles.track}`}>
        <span className={styles.rail} aria-hidden="true">
          <span className={styles.line} data-line />
          <svg className={styles.tip} width="22" height="22" viewBox="0 0 44 44">
            <path d="M4 40C4 18 18 4 40 4c0 22-14 36-36 36Z" />
          </svg>
        </span>
        <ol className={styles.stops}>
          {LINES.map((line, index) => (
            <li
              key={line.phrase}
              className={styles.stop}
              data-reached={index <= reached || undefined}
              data-active={index === active || undefined}
            >
              <span className={styles.dot} aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 44 44">
                  <path d="M4 40C4 18 18 4 40 4c0 22-14 36-36 36Z" />
                </svg>
              </span>
              <h3 className={styles.phrase}>
                <button
                  type="button"
                  className={styles.pick}
                  aria-describedby={`grow-${index}`}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onPointerEnter={event => event.pointerType === 'mouse' && setActive(index)}
                >
                  {line.phrase.split(/(\*[^*]+\*)/).map((part, partIndex) =>
                    part.startsWith('*') ? (
                      <em key={partIndex} className={styles.em}>
                        {part.slice(1, -1)}
                      </em>
                    ) : (
                      part
                    ),
                  )}
                </button>
              </h3>
              <p id={`grow-${index}`} className={styles.note}>
                {line.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
