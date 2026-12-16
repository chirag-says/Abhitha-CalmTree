'use client'

import { useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { TextEffect } from '@/components/ui/TextEffect'
import { ORG_ROUNDS } from '@/lib/content/organisations'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap'
import styles from './OrgTeaser.module.css'

// The year as an arc. The curve M77 386 C180 60 520 60 623 386 (viewBox 700 × 540) starts at the first round and
// ends at the last; the middle two sit at t = 1/3 and 2/3. `at` is how far along the line each stop is, for the
// scroll-drawn stroke.
const VIEW = { width: 700, height: 540 }
const ARC = 'M77 386C180 60 520 60 623 386'
const STOPS = [
  { x: 77, y: 386, at: 0.01 },
  { x: 241.5, y: 168.7, at: 0.36 },
  { x: 458.5, y: 168.7, at: 0.64 },
  { x: 623, y: 386, at: 0.99 },
]

/**
 * Organisations teaser. The scroll-drawn progress line is from Aceternity "Timeline"
 * (ui.aceternity.com/registry/timeline.json), where a vertical line fills as the list scrolls. Here the line is bent
 * into one year's arc with the four survey rounds on it: the line draws with scroll, each round lights as the line
 * reaches it, and a round can also be picked by hand to read what it is.
 */
export function OrgTeaser() {
  const root = useRef<HTMLElement>(null)
  // `active` is the round being read; `reached` is how far the line has been drawn. Without scroll-linked motion
  // the whole line is drawn, so every round counts as reached.
  const [active, setActive] = useState(0)
  const [reached, setReached] = useState(STOPS.length - 1)
  const round = ORG_ROUNDS[active]

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const line = root.current?.querySelector<SVGPathElement>('[data-line]')
        if (!line) return
        gsap.set(line, { strokeDashoffset: 1 })
        setReached(0)
        let last = 0
        const trigger = ScrollTrigger.create({
          trigger: '[data-year]',
          start: 'top 70%',
          end: 'bottom 55%',
          scrub: true,
          onUpdate: self => {
            gsap.set(line, { strokeDashoffset: 1 - self.progress })
            // The furthest round the line has passed lights up and becomes the one shown.
            let furthest = 0
            STOPS.forEach((stop, index) => {
              if (self.progress >= stop.at) furthest = index
            })
            if (furthest !== last) {
              last = furthest
              setReached(furthest)
              setActive(furthest)
            }
          },
        })
        return () => trigger.kill()
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <header className={styles.copy}>
          <Eyebrow>For organisations</Eyebrow>
          <TextEffect as="h2" text="Understand your workplace. Build *stronger* teams." effect="headingBlur" className="t-h2" />
          <p className="t-lead">
            A simple, evidence-informed programme to explore workplace patterns, track progress and identify areas for
            improvement.
          </p>
          <Button href="/for-organizations#programme" variant="forest" arrow>
            Explore Workplace Programme
          </Button>
        </header>

        <div className={styles.year} data-year>
          <svg className={styles.arc} viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} fill="none" aria-hidden="true">
            <path d={ARC} className={styles.track} />
            <path d={ARC} className={styles.line} data-line pathLength={1} />
          </svg>

          <ol className={styles.stops}>
            {ORG_ROUNDS.map((item, index) => {
              const stop = STOPS[index]
              if (!stop) return null
              return (
                <li
                  key={item.name}
                  className={styles.stop}
                  style={{ left: `${(stop.x / VIEW.width) * 100}%`, top: `${(stop.y / VIEW.height) * 100}%` }}
                  data-level={index === 0 || index === 3 ? 'low' : 'high'}
                >
                  <button
                    type="button"
                    className={styles.pin}
                    aria-pressed={active === index}
                    data-reached={index <= reached || undefined}
                    onClick={() => setActive(index)}
                    onPointerEnter={event => event.pointerType === 'mouse' && setActive(index)}
                  >
                    <span className={styles.dot} aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className={styles.label}>
                      <span className={styles.name}>{item.name}</span>
                      <span className={styles.quarter}>{item.quarter}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          {round && (
            <div className={styles.detail} aria-live="polite">
              <p className={styles.step}>
                Round {active + 1} of {ORG_ROUNDS.length}
              </p>
              <p className={`t-h3 ${styles.detailName}`}>{round.name}</p>
              <p className={`t-body ${styles.detailText}`}>{round.text}</p>
              <p className={styles.questions}>{round.questions}</p>
            </div>
          )}
        </div>

        {/* Phone: the same four rounds as a plain vertical line, all text visible. */}
        <ol className={styles.list}>
          {ORG_ROUNDS.map((item, index) => (
            <li key={item.name} className={styles.row}>
              <span className={styles.dot} aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <p className={styles.rowName}>
                  {item.name} <span className={styles.quarter}>{item.quarter}</span>
                </p>
                <p className="t-body">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
