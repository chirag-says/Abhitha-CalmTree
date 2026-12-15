'use client'

import Image, { type StaticImageData } from 'next/image'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { bouncy } from '@/lib/motion'
import expertDoctorsImage from '@/assets/images/why-expert-doctors.png'
import privateImage from '@/assets/images/why-private.png'
import flexibleCareImage from '@/assets/images/why-flexible-care.png'
import customTherapyImage from '@/assets/images/why-custom-therapy.png'
import easySchedulingImage from '@/assets/images/why-easy-scheduling.png'
import careForEveryoneImage from '@/assets/images/why-care-for-everyone.png'
import styles from '../WhyChooseUs.module.css'

type Reason = { title: string; body: string; image: StaticImageData; alt: string; position?: string }

// docs/audit/home-js.md, Why Choose Us. Alt text and object-position come from the original's image props.
// The first three sit in the left column, the last three in the right; the cycle runs in this order.
const REASONS: Reason[] = [
  { title: 'Expert Doctors', body: 'Expert therapists dedicated to your mental well-being and growth.', image: expertDoctorsImage, alt: 'Expert Doctors Illustration Image' },
  { title: '100% Private', body: 'Secure, confidential sessions that protect your personal journey.', image: privateImage, alt: '100% Private Concept Image Illustration' },
  { title: 'Flexible Care', body: 'Choose between convenient online calls or in-person visits.', image: flexibleCareImage, alt: 'Flexible Care Two person Illustration Image' },
  { title: 'Custom Therapy', body: 'Personalized healing plans designed specifically for your goals.', image: customTherapyImage, alt: 'Custom Therapy Conceptual Illustration' },
  { title: 'Easy Scheduling', body: 'Quick and simple booking to get you help without the wait.', image: easySchedulingImage, alt: 'Easy Scheduling Concept Illustration', position: '51.1% 33.4%' },
  { title: 'Care for Everyone', body: 'Dedicated support for individuals, teens, and families alike.', image: careForEveryoneImage, alt: 'Care For Everyone Illustration Image', position: 'center top' },
]

// Each card stays active for 5 s, counted from the moment it became active (a click restarts the count).
const CYCLE_MS = 5000
const CARD = bouncy(0.2, 0.4)
const COLORS = { rest: 'rgb(255, 255, 255)', hover: 'rgb(230, 243, 163)', active: 'rgb(230, 244, 162)' }

/** Six reason cards around the image they select; auto-advances every 5 s and on click. */
export function WhyCards() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setActive(index => (index + 1) % REASONS.length), CYCLE_MS)
    return () => clearTimeout(timer)
  }, [active])

  const card = (reason: Reason, index: number) => {
    const selected = index === active
    return (
      <motion.button
        key={reason.title}
        type="button"
        aria-pressed={selected}
        className={`${styles.card} edge`}
        initial={false}
        animate={{ backgroundColor: selected ? COLORS.active : COLORS.rest }}
        whileHover={selected ? undefined : { backgroundColor: COLORS.hover }}
        transition={CARD}
        onClick={selected ? undefined : () => setActive(index)}
      >
        <span className={styles.cardText}>
          <span className={`t-h6 ${styles.cardTitle}`}>{reason.title}</span>
          <span className={`t-small ${styles.cardBody}`}>{reason.body}</span>
        </span>
      </motion.button>
    )
  }

  return (
    <div className={styles.board}>
      <div className={styles.column}>{REASONS.slice(0, 3).map((reason, i) => card(reason, i))}</div>
      <div className={`${styles.video} edge`}>
        <div className={styles.imageFrame}>
          {REASONS.map((reason, index) => (
            <Image
              key={reason.title}
              src={reason.image}
              alt={reason.alt}
              fill
              sizes="(max-width: 809px) calc(100vw - 56px), (max-width: 1199px) calc((100vw - 96px) / 3), 374px"
              className={`${styles.image} ${index === active ? styles.shown : ''}`}
              style={reason.position ? { objectPosition: reason.position } : undefined}
            />
          ))}
        </div>
      </div>
      <div className={styles.column}>{REASONS.slice(3).map((reason, i) => card(reason, i + 3))}</div>
    </div>
  )
}
