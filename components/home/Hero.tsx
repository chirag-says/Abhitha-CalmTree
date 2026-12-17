'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import far from '@/assets/art/hero/far.webp'
import meadow from '@/assets/art/hero/meadow.webp'
import mid from '@/assets/art/hero/mid.webp'
import tree from '@/assets/art/hero/tree.webp'
import styles from './Hero.module.css'

// Copy: calmtree.in home hero (CONTENT.md §3.1).
const HEADLINE = ['Understand', 'yourself', 'better.', 'Grow', 'into', 'your', 'best']

/**
 * Blossom falling from the underside of the canopy and settling on the hill round the trunk. Places are in percent of
 * the tree picture (it is square): `x`, `y` where it lets go, `dx` how far the wind carries it, `land` the height it
 * comes to rest at, `axis` the way it tumbles, `size` its width in thousandths of the tree (so it shrinks with the
 * tree on phones). `flower` is a whole five-petal blossom, otherwise a single petal.
 */
const BLOSSOM = [
  { x: 24, y: 62, dx: 10, land: 90, size: 58, dur: 9, delay: 0.4, axis: '1 0.4 0.2', flower: true },
  { x: 38, y: 70, dx: 16, land: 94, size: 38, dur: 7.5, delay: 2.1, axis: '0.3 1 0.1', flower: false },
  { x: 55, y: 66, dx: 22, land: 92, size: 52, dur: 10, delay: 3.4, axis: '1 0.2 0.6', flower: true },
  { x: 70, y: 60, dx: 18, land: 89, size: 34, dur: 8, delay: 1.2, axis: '0.6 1 0.3', flower: false },
  { x: 82, y: 56, dx: 26, land: 93, size: 48, dur: 11, delay: 4.6, axis: '1 0.5 0', flower: true },
  { x: 16, y: 52, dx: 6, land: 88, size: 32, dur: 8.5, delay: 5.8, axis: '0.2 1 0.5', flower: false },
  { x: 46, y: 58, dx: 30, land: 95, size: 40, dur: 9.5, delay: 6.9, axis: '1 0.7 0.2', flower: false },
  { x: 64, y: 72, dx: 12, land: 96, size: 55, dur: 8, delay: 8.1, axis: '0.5 1 0.4', flower: true },
  { x: 90, y: 64, dx: 20, land: 91, size: 34, dur: 7, delay: 9.3, axis: '1 0.3 0.7', flower: false },
  { x: 32, y: 54, dx: 24, land: 93, size: 48, dur: 10.5, delay: 10.4, axis: '0.4 1 0.2', flower: true },
]

/** Petals thrown out of the canopy as the grown tree blooms, once: `a` the direction, `r` how far, in % of the tree. */
const BURST = [
  { a: -172, r: 58 },
  { a: -148, r: 50 },
  { a: -124, r: 62 },
  { a: -100, r: 48 },
  { a: -78, r: 60 },
  { a: -56, r: 52 },
  { a: -32, r: 64 },
  { a: -10, r: 54 },
  { a: 12, r: 60 },
  { a: 168, r: 50 },
]

/** `--n` on a piece of the hero is its place in line for the opening sequence. */
const order = (n: number) => ({ '--n': n }) as React.CSSProperties

function Bird({ className, order: n }: { className: string; order: number }) {
  return (
    <svg className={className} style={order(n)} viewBox="0 0 44 18" fill="none" aria-hidden="true">
      <path className={styles.wing} d="M1 12C7 2 16 1 22 11 28 1 37 2 43 12 36 7.500 28 10 22 17 16 10 8 7.500 1 12Z" fill="currentColor" />
    </svg>
  )
}

/**
 * Opening scene, a sunrise: the sky starts at dawn blue and warms to paper while a sun glow climbs behind the hills,
 * the hills rise in order, the tree grows up from its trunk and blooms with a throw of petals, the birds cross, and
 * the headline slides up word by word through a mask. That sequence is CSS (Hero.module.css, "Opening sequence") so
 * it does not wait for this script. The script adds what needs the scroll position and the pointer: the layers shift
 * at different depths.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = root.current
      if (!section) return
      const media = gsap.matchMedia()

      media.add(MOTION_OK, () => {
        // Depth on scroll: far things move least against the page, so they are pushed down the most.
        const scroll = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
        })
        scroll
          .to('[data-depth="far"]', { yPercent: 26 }, 0)
          .to('[data-depth="mid"]', { yPercent: 14 }, 0)
          .to('[data-depth="tree"]', { yPercent: 7, scale: 1.05 }, 0)
          .to('[data-depth="sky"]', { yPercent: 60, xPercent: 30 }, 0)
          .to('[data-copy]', { yPercent: -18, autoAlpha: 0 }, 0)
      })

      // The landscape leans a few pixels with the pointer; nearer layers lean further.
      media.add(`${MOTION_OK} and (pointer: fine)`, () => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-lean]', section).map(element => {
          const amount = Number(element.dataset.lean)
          return {
            amount,
            x: gsap.quickTo(element, 'x', { duration: 0.9, ease: 'power3.out' }),
            y: gsap.quickTo(element, 'y', { duration: 0.9, ease: 'power3.out' }),
          }
        })
        const onMove = (event: PointerEvent) => {
          const nx = event.clientX / window.innerWidth - 0.5
          const ny = event.clientY / window.innerHeight - 0.5
          for (const layer of layers) {
            layer.x(-nx * layer.amount)
            layer.y(-ny * layer.amount * 0.5)
          }
        }
        section.addEventListener('pointermove', onMove)
        return () => section.removeEventListener('pointermove', onMove)
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className={styles.hero}>
      <div className={styles.scene} aria-hidden="true">
        <span className={styles.dawn} />
        <span className={styles.sun} />
        <div className={`${styles.layer} ${styles.far}`} data-depth="far" data-lean="10">
          <Image src={far} alt="" data-art="far" sizes="100vw" preload className={styles.band} />
        </div>
        <div className={styles.sky} data-depth="sky" data-lean="16">
          <Bird className={`${styles.bird} ${styles.birdOne}`} order={0} />
          <Bird className={`${styles.bird} ${styles.birdTwo}`} order={1} />
        </div>
        <div className={`${styles.layer} ${styles.mid}`} data-depth="mid" data-lean="20">
          <Image src={mid} alt="" data-art="mid" sizes="(max-width: 1512px) 100vw, 1512px" preload className={styles.midArt} />
        </div>
        <div className={`${styles.layer} ${styles.tree}`} data-depth="tree" data-lean="34">
          <div className={styles.sway}>
            <Image src={tree} alt="" data-art="tree" sizes="(max-width: 809px) 300px, 36vw" preload className={styles.treeArt} />
          </div>
          <svg width="0" height="0" className={styles.defs}>
            <defs>
              <radialGradient id="blossom-tint" cx="50%" cy="85%" r="85%">
                <stop offset="0" stopColor="#e57a96" />
                <stop offset="0.45" stopColor="#f6b3c4" />
                <stop offset="1" stopColor="#fde6ec" />
              </radialGradient>
              {/* One cherry petal: wide at the tip with the small notch, narrowing to its base at (12, 22). */}
              <path id="blossom-petal" d="M12 22C6 18 3.5 11 5 5.5 6.6 2 9.4 1.5 11 4.2L12 5.8 13 4.2C14.6 1.5 17.4 2 19 5.5 20.5 11 18 18 12 22Z" />
            </defs>
          </svg>
          {BURST.map(({ a, r }) => (
            <svg
              key={a}
              className={styles.burst}
              viewBox="0 0 24 24"
              style={{ '--a': `${a}deg`, '--r': r } as React.CSSProperties}
            >
              <use href="#blossom-petal" fill="url(#blossom-tint)" />
            </svg>
          ))}
          {BLOSSOM.map(({ x, y, dx, land, size, dur, delay, axis, flower }, index) => (
            <svg
              key={index}
              className={styles.blossom}
              viewBox={flower ? '-24 -24 48 48' : '0 0 24 24'}
              style={
                {
                  '--x': x,
                  '--y': y,
                  '--dx': dx,
                  '--land': land,
                  '--size': size,
                  '--dur': `${dur}s`,
                  '--delay': `${delay}s`,
                  '--axis': axis,
                } as React.CSSProperties
              }
            >
              {flower ? (
                <g fill="url(#blossom-tint)">
                  {[0, 72, 144, 216, 288].map(turn => (
                    <use key={turn} href="#blossom-petal" transform={`rotate(${turn}) translate(-12 -23)`} />
                  ))}
                  <circle r="3.2" fill="#d9577a" />
                  <circle r="1.4" fill="#f7d36b" />
                </g>
              ) : (
                <use href="#blossom-petal" fill="url(#blossom-tint)" />
              )}
            </svg>
          ))}
        </div>
        <div className={`${styles.layer} ${styles.meadow}`} data-lean="46">
          <Image src={meadow} alt="" data-art="meadow" sizes="100vw" preload className={styles.band} />
        </div>
      </div>

      <div className={styles.copy} data-copy>
        <div data-fade style={order(0)}>
          <Eyebrow className={styles.label}>Self-awareness for everyday life</Eyebrow>
        </div>
        <h1 className={`t-display ${styles.title}`}>
          <span className="visually-hidden">Understand yourself better. Grow into your best self.</span>
          <span aria-hidden="true">
            {HEADLINE.map((word, index) => (
              <span key={word} className={styles.word} style={order(index)}>
                {word}{' '}
              </span>
            ))}
            <span className={`${styles.word} ${styles.self} t-em`} style={order(HEADLINE.length)}>
              self.
              <svg className={styles.stroke} viewBox="0 0 120 14" preserveAspectRatio="none">
                <path pathLength={1} d="M3 9C24 3 46 12 66 7s36-4 51 1" />
              </svg>
            </span>
          </span>
        </h1>
        <p className={`t-lead ${styles.lead}`} data-fade style={order(1)}>
          Thoughtful self-reflection assessments to help you understand your emotions, relationships and everyday
          behaviour — and make more intentional choices.
        </p>
        <div className={styles.actions}>
          <div data-cta style={order(0)}>
            <Button href="/assessments?free=true" variant="forest" size="lg" swap>
              Start 3 Free Assessments
            </Button>
          </div>
          <div data-cta style={order(1)}>
            <Button href="/how-it-works" variant="paper" size="lg" className={styles.second}>
              See How It Works
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
