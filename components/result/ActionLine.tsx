'use client'

import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import styles from './ActionLine.module.css'

/**
 * The growth actions down a time line. The gold line draws from stop to stop with the scroll and each stop lights
 * as the line reaches it. Without motion (or JS) the line is drawn and every stop is lit: the CSS defaults.
 */
export function ActionLine({ actions }: { actions: readonly { when: string; text: string }[] }) {
  const root = useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      const list = root.current
      if (!list) return
      gsap.matchMedia().add(MOTION_OK, () => {
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: list, start: 'top 72%', end: 'bottom 62%', scrub: 0.5 },
        })
        // One unit of the timeline per stop: the dot lights, then the line runs on to the next one.
        gsap.utils.toArray<HTMLElement>('[data-stop]', list).forEach((stop, index, stops) => {
          timeline.fromTo(stop, { '--lit': 0 }, { '--lit': 1, duration: 0.1 }, index)
          if (index < stops.length - 1) {
            timeline.fromTo(stop, { '--drawn': 0 }, { '--drawn': 1, duration: 0.9 }, index + 0.1)
          }
        })
      })
    },
    { scope: root },
  )

  return (
    <ol ref={root} className={styles.line}>
      {actions.map(action => (
        <li key={action.when} className={styles.stop} data-stop>
          <h3 className={styles.when}>{action.when}</h3>
          <i className={styles.dot} aria-hidden="true" />
          <p className={styles.text}>{action.text}</p>
        </li>
      ))}
    </ol>
  )
}
