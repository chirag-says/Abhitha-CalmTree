'use client'

import { useRef } from 'react'
import { SectionHead } from '@/components/ui/Section'
import { ORG_ROUNDS } from '@/lib/content/organisations'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import { PHONE } from '@/lib/useMediaQuery'
import styles from './Programme.module.css'

// The same condition as the sticky rule in Programme.module.css: wide and tall enough to hold the whole stage.
const PINNED = `${MOTION_OK} and (min-width: 810px) and (min-height: 720px)`

/**
 * "How the Programme Works": the four rounds on a year line. On wide screens the band holds still (CSS sticky)
 * while the line advances with the scroll and each round lights up as the line reaches it; on phones the line is
 * vertical and fills as the list is read. Without JS or under reduced motion the year is simply shown complete.
 */
export function Programme() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const track = root.current
      if (!track) return

      gsap.matchMedia().add({ motion: MOTION_OK, pinned: PINNED, phone: PHONE }, context => {
        const { motion, pinned, phone } = context.conditions as { motion: boolean; pinned: boolean; phone: boolean }
        const line = track.querySelector<HTMLElement>('[data-line]')
        if (!motion || !line) return

        const length = phone ? line.offsetHeight : line.offsetWidth
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: pinned
            ? { trigger: track, start: 'top top', end: 'bottom bottom', scrub: 0.6 }
            : { trigger: line.parentElement, start: 'top 72%', end: 'bottom 58%', scrub: 0.6 },
        })

        timeline.fromTo('[data-fill]', phone ? { scaleY: 0 } : { scaleX: 0 }, { scaleX: 1, scaleY: 1, duration: 1 }, 0)
        gsap.utils.toArray<HTMLElement>('[data-stop]', track).forEach((stop, index) => {
          // The first round is where the year starts, so it is lit from the beginning.
          if (index === 0) return
          const at = (phone ? stop.offsetTop : stop.offsetLeft) / length
          timeline
            .fromTo(
              stop.querySelector('[data-copy]'),
              { autoAlpha: 0.5, y: 20 },
              { autoAlpha: 1, y: 0, duration: 0.1, ease: 'power2.out' },
              at - 0.02,
            )
            .fromTo(stop.querySelector('[data-dot]'), { scale: 0 }, { scale: 1, duration: 0.06, ease: 'back.out(2)' }, at - 0.02)
        })
        // A short hold at the end, so the finished year is seen before the band lets go.
        timeline.to({}, { duration: 0.12 })
      })
    },
    { scope: root },
  )

  return (
    <section id="programme" ref={root} className={`${styles.track} on-forest`}>
      <div className={styles.stage}>
        <div className="container">
          <SectionHead
            title="How the Programme Works"
            lead="A simple, four-round annual programme to create a meaningful and ongoing view of your workplace."
            className={styles.head}
          />

          <div className={styles.year}>
            <div className={styles.line} data-line aria-hidden="true">
              <span className={styles.fill} data-fill />
            </div>
            <ol className={styles.stops}>
              {ORG_ROUNDS.map(round => {
                const [figure, ...unit] = round.questions.split(' ')
                return (
                  <li key={round.name} className={styles.stop} data-stop>
                    <span className={styles.dot} aria-hidden="true">
                      <i data-dot />
                    </span>
                    {/* Only the copy dims and rises; the dot stays on the line. */}
                    <div className={styles.copy} data-copy>
                      <p className={styles.quarter}>{round.quarter}</p>
                      <h3 className="t-h3">{round.name}</h3>
                      <p className={`t-body ${styles.text}`}>{round.text}</p>
                      <p className={styles.count}>
                        <span className={styles.figure}>{figure}</span> {unit.join(' ')}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
