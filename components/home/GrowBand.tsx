'use client'

import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import styles from './GrowBand.module.css'

// Copy: calmtree.in home, the three-up band (CONTENT.md §3.1, section 4). `*word*` marks the italic word.
const LINES = [
  { phrase: 'Know *Yourself* Better', text: 'Gain clarity on your strengths and patterns.' },
  { phrase: 'Make *Meaningful* Choices', text: 'Apply insights at work, in relationships and life.' },
  { phrase: 'Keep *Growing*', text: 'Build greater awareness, balance and resilience.' },
]

/**
 * Forest band. The three statements are set as display type that lights up word by word as the page scrolls
 * through, which is React Bits "Scroll Reveal" (reactbits.dev/r/ScrollReveal-TS-CSS.json): opacity and blur per
 * word on a scrubbed ScrollTrigger. Changed: its whole-block rotation is dropped, the words stay real text for
 * screen readers, and a stem with three pairs of leaves grows down the side at the same pace.
 */
export function GrowBand() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const scrub = { trigger: root.current, start: 'top 72%', end: 'bottom 62%', scrub: true }
        gsap.fromTo(
          '[data-word]',
          { opacity: 0.16, filter: 'blur(5px)' },
          { opacity: 1, filter: 'blur(0px)', ease: 'none', stagger: 0.12, scrollTrigger: scrub },
        )
        gsap.fromTo('[data-stem]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: scrub })
        gsap.fromTo(
          '[data-leaf]',
          { scale: 0, transformOrigin: '0% 100%' },
          { scale: 1, ease: 'back.out(2)', stagger: 0.33, scrollTrigger: scrub },
        )
        gsap.from('[data-note]', {
          autoAlpha: 0,
          x: 28,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.18,
          scrollTrigger: { trigger: root.current, start: 'top 55%', once: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className={`on-forest ${styles.band}`}>
      <div className={`container ${styles.inner}`}>
        <svg className={styles.stem} viewBox="0 0 60 600" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <path data-stem pathLength={1} d="M30 0C12 90 48 150 30 240S12 390 30 480s8 80 0 120" />
        </svg>
        <ul className={styles.lines}>
          {LINES.map(line => (
            <li key={line.phrase} className={styles.line}>
              <svg className={styles.leaf} width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
                <path data-leaf d="M4 40C4 18 18 4 40 4c0 22-14 36-36 36Z" fill="var(--lime)" />
              </svg>
              <h3 className={styles.phrase}>
                {line.phrase.split(' ').map((word, index) => {
                  const emphasised = word.startsWith('*')
                  return (
                    <span key={index}>
                      {index > 0 && ' '}
                      <span data-word className={emphasised ? styles.em : undefined}>
                        {word.replace(/\*/g, '')}
                      </span>
                    </span>
                  )
                })}
              </h3>
              <p className={styles.note} data-note>
                {line.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
