'use client'

import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

/**
 * A picture layer that stays still against the screen while its parent scrolls away over it, as Fernway's page
 * headers do (measured: the picture moves down exactly as far as the page scrolls). The parent must clip its overflow.
 * Reduced motion or no script: it scrolls with the page.
 */
export function HeldMedia({ className, children }: { className?: string; children: React.ReactNode }) {
  const layer = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const parent = layer.current?.parentElement
    if (!parent) return
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.to(layer.current, {
        y: () => parent.offsetHeight,
        ease: 'none',
        scrollTrigger: { trigger: parent, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
      })
    })
  })

  return (
    <div ref={layer} className={className} aria-hidden="true" data-held>
      {children}
    </div>
  )
}
