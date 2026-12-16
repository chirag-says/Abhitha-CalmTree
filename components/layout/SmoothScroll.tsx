'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { gsap, REDUCED_MOTION, ScrollTrigger } from '@/lib/gsap'

/**
 * Smooth wheel scrolling on pointer devices, driven by GSAP's ticker so ScrollTrigger reads the same position.
 * Touch devices and people who ask for reduced motion keep the browser's own scrolling.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    if (matchMedia(REDUCED_MOTION).matches || !matchMedia('(pointer: fine)').matches) return
    const lenis = new Lenis({ lerp: 0.12, anchors: true, autoRaf: false })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // A new page starts at the top (unless it was opened at an anchor), and its sections have new positions.
  useEffect(() => {
    if (!window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true, force: true })
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pathname])

  return null
}
