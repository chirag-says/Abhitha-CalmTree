'use client'

import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

/**
 * A large sentence whose words come up to full strength one by one as the page scrolls through it.
 * Without JS, or under reduced motion, the whole sentence is simply shown.
 */
export function Statement({ text, className }: { text: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-word]',
          { opacity: 0.24 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: { trigger: root.current, start: 'top 84%', end: 'bottom 58%', scrub: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <p ref={root} className={className}>
      {text.split(' ').map((word, index) => (
        <span key={index} data-word>
          {word}{' '}
        </span>
      ))}
    </p>
  )
}
