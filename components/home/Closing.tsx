'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { TextEffect } from '@/components/ui/TextEffect'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import far from '@/assets/art/hero/far.webp'
import meadow from '@/assets/art/hero/meadow.webp'
import mid from '@/assets/art/hero/mid.webp'
import styles from './Closing.module.css'

/**
 * The last band before the footer: a centred call over the hero's hills. The hills rise into place as the band
 * scrolls in, nearest layer travelling furthest, so the page ends where it began.
 */
export function Closing({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const rise = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
        })
        rise
          .from('[data-rise="far"]', { yPercent: 38 }, 0)
          .from('[data-rise="mid"]', { yPercent: 55 }, 0)
          .from('[data-rise="meadow"]', { yPercent: 90 }, 0)
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className={styles.closing}>
      <div className={`container ${styles.copy}`}>
        <TextEffect as="h2" text={title} effect="headingBlur" className={`t-display ${styles.title}`} />
        <p className={`t-lead ${styles.lead}`}>{lead}</p>
        <div className={styles.actions}>{children}</div>
      </div>
      <div className={styles.land} aria-hidden="true">
        <Image src={far} alt="" sizes="100vw" className={styles.far} data-rise="far" />
        <Image src={mid} alt="" sizes="100vw" className={styles.mid} data-rise="mid" />
        <Image src={meadow} alt="" sizes="100vw" className={styles.meadow} data-rise="meadow" />
      </div>
    </section>
  )
}
