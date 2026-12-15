'use client'

import { useEffect, useState } from 'react'
import Image, { type StaticImageData } from 'next/image'
import { motion } from 'motion/react'
import { bouncy } from '@/lib/motion'
import individual from '@/assets/images/service-individual.png'
import couples from '@/assets/images/service-couples.png'
import teen from '@/assets/images/service-teen.png'
import family from '@/assets/images/service-family.png'
import styles from '../Hero.module.css'

const SLIDES: { label: string; image: StaticImageData; alt: string }[] = [
  { label: 'Individual Psychotherapy', image: individual, alt: 'Individual Psychotherapy Illustration Person Image' },
  { label: 'Couples Counseling', image: couples, alt: 'Couples Counseling Illustration Image' },
  { label: 'Teen Support', image: teen, alt: 'Teen Support image one teen riding on bycycle' },
  { label: 'Family Therapy', image: family, alt: 'Happy Family Illustration Image . A Couple With Two Kids' },
]

// docs/audit/home-js.md "Hero": each slide holds 5 s; thumbnail and border opacity move on this spring.
const SLIDE_MS = 5000
const SWAP = bouncy(0.2, 0.4)
const TRACE = { duration: SLIDE_MS / 1000, ease: 'linear' } as const

/**
 * The original's "Image" component: four slides that advance every 5 s (1 → 2 → 3 → 4 → 1). The big image and its
 * label swap instantly; the active thumbnail dims to 0.5 and a 1px border traces around it over the 5 s.
 * Thumbnails take no input, as in the original.
 */
export function HeroCarousel() {
  const [active, setActive] = useState(0)

  // A fresh 5 s per slide, re-armed on every change (the original's delay helper clears on variant change).
  useEffect(() => {
    const timer = setTimeout(() => setActive(i => (i + 1) % SLIDES.length), SLIDE_MS)
    return () => clearTimeout(timer)
  }, [active])

  return (
    <div className={styles.carousel}>
      <div className={styles.stage}>
        <div className={styles.cardRow}>
          <div className={`${styles.back} ${styles.backGreen}`} />
          <div className={`${styles.back} ${styles.backLime}`} />
          <div className={styles.frame}>
            <div className={`${styles.photo} edge`}>
              {SLIDES.map((slide, i) => (
                <Image
                  key={slide.label}
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 809.98px) 68vw, (max-width: 1199.98px) 33vw, 385px"
                  aria-hidden={i !== active}
                  className={i === active ? styles.cover : `${styles.cover} ${styles.off}`}
                />
              ))}
            </div>
            <div className={`${styles.label} edge`}>
              <p className={`t-h5 ${styles.labelText}`}>{SLIDES[active]?.label}</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.thumbs} aria-hidden="true">
        {SLIDES.map((slide, i) => (
          <div key={slide.label} className={styles.thumb}>
            <motion.div
              className={styles.thumbImage}
              initial={false}
              animate={{ opacity: i === active ? 0.5 : 1 }}
              transition={SWAP}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="(max-width: 809.98px) 20vw, (max-width: 1199.98px) 10vw, 102px"
                className={styles.cover}
              />
            </motion.div>
            <motion.div
              className={styles.progress}
              initial={false}
              animate={{ opacity: i === active ? 1 : 0 }}
              transition={SWAP}
            >
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                <motion.rect
                  key={active}
                  x="1"
                  y="1"
                  width="98"
                  height="98"
                  rx="10"
                  ry="10"
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={TRACE}
                />
              </svg>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  )
}
