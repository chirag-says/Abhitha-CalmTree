'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { gsap, REDUCED_MOTION, ScrollTrigger } from '@/lib/gsap'

let lenis: Lenis | null = null

/**
 * Puts `target` at the top of the window at once (its `scroll-margin-top` is kept). A plain `scrollIntoView` is
 * overwritten while Lenis is still gliding from a wheel flick, so jumps made by code go through here.
 */
export function jumpTo(target: HTMLElement) {
  if (lenis) lenis.scrollTo(target, { immediate: true, force: true })
  else target.scrollIntoView()
}

/**
 * Smooth wheel scrolling on pointer devices, driven by GSAP's ticker so ScrollTrigger reads the same position.
 * Touch devices and people who ask for reduced motion keep the browser's own scrolling.
 */
export function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (matchMedia(REDUCED_MOTION).matches || !matchMedia('(pointer: fine)').matches) return
    const instance = new Lenis({ lerp: 0.12, anchors: true, autoRaf: false })
    lenis = instance
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      lenis = null
    }
  }, [])

  // A new page starts at the top (unless it was opened at an anchor), and its sections have new positions.
  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true })
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pathname])

  return null
}
