'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import tree from '@/assets/art/hero/tree.webp'
import styles from './Cycle.module.css'

export type Stage = { title: string; text: string }

// Ring geometry in the 400 × 400 viewBox: radius 150, stops at 12, 4 and 8 o'clock.
const STOPS = [
  { x: 200, y: 50 },
  { x: 329.9, y: 275 },
  { x: 70.1, y: 275 },
]

/**
 * The Understand / Reflect / Grow cycle: a ring that draws itself clockwise as the section scrolls in, lighting each
 * stop and its text in turn while the tree in the middle grows. Without JS or under reduced motion the finished
 * ring is shown.
 */
export function Cycle({ stages }: { stages: readonly Stage[] }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top 78%', end: 'bottom 82%', scrub: 0.6 },
        })
        timeline
          .fromTo('[data-ring]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 3 }, 0)
          .fromTo('[data-tree]', { scale: 0.62 }, { scale: 1, duration: 3 }, 0)
        stages.forEach((_, index) => {
          timeline
            .from(`[data-stop="${index}"]`, { fill: '#14301f', color: '#cdea68', duration: 0.25 }, index)
            .from(`[data-stage="${index}"]`, { opacity: 0.32, x: 18, duration: 0.5, ease: 'power2.out' }, index)
        })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={styles.cycle}>
      <div className={styles.figure} aria-hidden="true">
        <Image src={tree} alt="" sizes="220px" className={styles.tree} data-tree />
        <svg className={styles.ring} viewBox="0 0 400 400" fill="none">
          <circle cx="200" cy="200" r="150" className={styles.track} />
          <path data-ring pathLength={1} d="M200 50a150 150 0 1 1-.01 0" className={styles.line} />
          {STOPS.map((stop, index) => (
            <g key={index} data-stop={index} className={styles.stop}>
              <circle cx={stop.x} cy={stop.y} r="24" fill="inherit" />
              <text x={stop.x} y={stop.y + 7} textAnchor="middle" fill="currentColor">
                {index + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <ol className={styles.stages}>
        {stages.map((stage, index) => (
          <li key={stage.title} className={styles.stage} data-stage={index}>
            <span className={styles.number} aria-hidden="true">
              {index + 1}
            </span>
            <h2 className={styles.title}>{stage.title}</h2>
            <p className="t-lead">{stage.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
