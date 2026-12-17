'use client'

import Image, { type StaticImageData } from 'next/image'
import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import styles from './PhotoHero.module.css'

/**
 * A page opening on a full-bleed photograph, after Fernway's hero: the photo holds still while the page scrolls up
 * over it (its offset follows the scroll, as Fernway's does), the copy sits on a shade, and an optional paper strip
 * at the foot carries short facts and starts the next section's surface.
 * Everything in the first view enters by CSS, never by script (MAP known trap); without JS the photo simply scrolls.
 */
export function PhotoHero({
  image,
  alt,
  focus = '50% 50%',
  strip,
  children,
}: {
  image: StaticImageData
  alt: string
  /** `object-position` that keeps the subject in frame as the hero narrows. */
  focus?: string
  /** Short facts set along the paper strip at the foot. */
  strip?: readonly string[]
  children: React.ReactNode
}) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.to('[data-hold]', {
          y: () => root.current?.offsetHeight ?? 0,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className={styles.hero}>
      <div className={styles.media} data-hold>
        <Image
          src={image}
          alt={alt}
          fill
          preload
          sizes="100vw"
          className={styles.image}
          style={{ objectPosition: focus }}
        />
      </div>
      <div className={styles.shade} aria-hidden="true" />
      <div className={`container ${styles.content}`}>{children}</div>
      {strip && (
        <div className={styles.strip}>
          <ul className={`container ${styles.facts}`}>
            {strip.map(fact => (
              <li key={fact} className={styles.fact}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <circle cx="9" cy="9" r="9" fill="var(--lime)" />
                  <path d="M5.2 9.3l2.5 2.5 5-5.4" stroke="var(--forest)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {fact}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
