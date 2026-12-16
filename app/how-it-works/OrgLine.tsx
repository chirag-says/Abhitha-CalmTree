'use client'

import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import styles from './how.module.css'

/**
 * The organisation steps as stops on one line: a wave across the band on wide screens, a rail down the side on a
 * phone. The line draws with the scroll and each stop lights as the line reaches it. Without JS or under reduced
 * motion the whole line is drawn and every stop is lit.
 */
export function OrgLine({ steps }: { steps: readonly { title: string; text: string }[] }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top 78%', end: 'bottom 72%', scrub: 0.6 },
        })
        timeline
          .fromTo('[data-wave]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: steps.length }, 0)
          .fromTo('[data-rail]', { scaleY: 0 }, { scaleY: 1, duration: steps.length }, 0)
        steps.forEach((_, index) => {
          timeline.from(`[data-stop="${index}"]`, { backgroundColor: '#f2ecdf', scale: 0.78, duration: 0.3, ease: 'back.out(2.4)' }, index * 0.86 + 0.02)
        })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={styles.line}>
      {/* Stretched to the band's width; the stops sit at the columns' left edges (26, 283, 541, 799 of 1000). */}
      <svg className={styles.wave} viewBox="0 0 1000 120" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path data-wave pathLength={1} d="M26 36C155 36 155 84 283 84 412 84 412 36 541 36 670 36 670 84 799 84 900 84 930 55 1000 48" />
      </svg>
      <span className={styles.rail} data-rail aria-hidden="true" />
      <ol className={styles.stops}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles.stop}>
            <span className={styles.disc} data-stop={index}>
              <span className="visually-hidden">Step </span>
              {index + 1}
            </span>
            <h3 className="t-h3">{step.title}</h3>
            <p className="t-body">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
