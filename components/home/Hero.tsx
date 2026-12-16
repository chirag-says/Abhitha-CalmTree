'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Magnet } from '@/components/ui/Magnet'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import far from '@/assets/art/hero/far.webp'
import meadow from '@/assets/art/hero/meadow.webp'
import mid from '@/assets/art/hero/mid.webp'
import tree from '@/assets/art/hero/tree.webp'
import styles from './Hero.module.css'

// Copy: calmtree.in home hero (CONTENT.md §3.1).
const HEADLINE = ['Understand', 'yourself', 'better.', 'Grow', 'into', 'your', 'best']
const TICKS = ['Quick & Easy', 'Personalised Insights', 'Practical Next Steps']
const PETALS = [0, 1, 2, 3, 4, 5]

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
 * Opening scene. On load the landscape sits in a small rounded frame, its layers rise in order, the frame opens to
 * the full width and the headline un-blurs word by word (the Quietude / Calmly sequence, docs/calmtree/REFERENCES.md).
 * That sequence is CSS (Hero.module.css, "Opening sequence") so it does not wait for this script. The script adds
 * what needs the scroll position and the pointer: the layers shift at different depths.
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
          {PETALS.map(index => (
            <i key={index} className={styles.petal} style={{ '--i': index } as React.CSSProperties} />
          ))}
        </div>
        <div className={`${styles.layer} ${styles.meadow}`} data-lean="46">
          <Image src={meadow} alt="" data-art="meadow" sizes="100vw" preload className={styles.band} />
        </div>
      </div>

      <div className={styles.copy} data-copy>
        <div data-fade style={order(0)}>
          <Eyebrow>Self-awareness for everyday life</Eyebrow>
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
            <Magnet>
              <Button href="/assessments?free=true" variant="forest" size="lg" arrow>
                Start 3 Free Assessments
              </Button>
            </Magnet>
          </div>
          <div data-cta style={order(1)}>
            <Button href="/how-it-works" variant="paper" size="lg" className={styles.second}>
              See How It Works
            </Button>
          </div>
        </div>
        <ul className={styles.ticks}>
          {TICKS.map((tick, index) => (
            <li key={tick} className={styles.tick} style={{ '--i': index } as React.CSSProperties}>
              <span className={styles.float}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <circle cx="9" cy="9" r="9" fill="var(--lime)" />
                  <path d="M5.2 9.3l2.5 2.5 5-5.4" stroke="var(--forest)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {tick}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
