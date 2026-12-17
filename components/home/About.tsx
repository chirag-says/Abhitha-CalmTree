'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Counter } from '@/components/ui/Counter'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { TextEffect } from '@/components/ui/TextEffect'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import tree from '@/assets/art/scenes/about-tree.webp'
import styles from './About.module.css'

// Copy: calmtree.in /about (CONTENT.md §3.20). The figures are the ones the live site states throughout.
const PILLARS = [
  {
    label: 'Our Story',
    text: 'Calmtree was created from a simple belief — that greater self-awareness can lead to better choices, stronger relationships, healthier workplaces and a more fulfilling life.',
  },
  {
    label: 'Our Mission',
    text: 'To make high-quality, practical self-reflection and workplace insights accessible, easy to use and relevant for everyday life and work.',
  },
  {
    label: 'Our Vision',
    text: 'To be a trusted, India-born platform that helps people and organisations build greater self-understanding, well-being and human effectiveness.',
  },
]

const FIGURES = [
  { value: 100, prefix: '', label: 'self-reflection assessments', spoken: '100 self-reflection assessments' },
  { value: 10, prefix: '', label: 'life areas', spoken: '10 life areas' },
  { value: 5, prefix: '3–', label: 'minutes to complete', spoken: '3 to 5 minutes to complete' },
]

const CYCLE = ['Understand', 'Reflect', 'Grow']

/**
 * About, in the Mindcare presentation the brief asks to keep: pill, statement, picture on one side with the three
 * pillars on the other, a row of figures, a closing line. The picture (a tree whose canopy carries the areas of life,
 * two people talking under it) sits in an arched window; it opens with a wipe and rises a little as the section
 * passes.
 */
export function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Both ends written out in the same long form: with `from`, GSAP read the end from the browser's shortened
        // `inset(0% round …)` and paired the numbers wrongly, so the right edge swung to 110% and hid the picture
        // until the wipe finished (Chirag saw it on first visits, 2026-12-17).
        gsap.fromTo(
          '[data-window]',
          { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 28px 28px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 999px 999px 28px 28px)',
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: { trigger: '[data-window]', start: 'top 88%', once: true },
          },
        )
        gsap.fromTo(
          '[data-drift]',
          { yPercent: 6, scale: 0.96 },
          {
            yPercent: -3,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: { trigger: '[data-window]', start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )

        gsap.from('[data-cycle]', {
          yPercent: 110,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.12,
          scrollTrigger: { trigger: '[data-cycle-line]', start: 'top 86%', once: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="about" className={styles.section}>
      <div className="container">
        <header className={styles.head}>
          <Eyebrow>About Calmtree</Eyebrow>
          <TextEffect
            as="h2"
            text="A Platform for *Self-Understanding,* Growth and Healthier Workplaces."
            effect="headingBlur"
            className={`t-h2 ${styles.title}`}
          />
        </header>

        <div className={styles.body}>
          <div className={styles.window} data-window>
            <Image
              src={tree}
              alt="Two people talking under a tree whose leaves hold symbols for the areas of life: thinking, balance, time, conversation, trust and calm."
              sizes="(max-width: 809px) 80vw, 480px"
              className={styles.tree}
              data-drift
            />
          </div>

          <div className={styles.side}>
            <p className="t-lead">
              Calmtree helps individuals and organisations gain practical, psychology-informed insights to understand
              themselves better, strengthen relationships, work more effectively and navigate life and work with
              greater clarity.
            </p>
            <dl className={styles.pillars}>
              {PILLARS.map((pillar, index) => (
                <div key={pillar.label} className={styles.pillar}>
                  <dt>
                    <span className={styles.index} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {pillar.label}
                  </dt>
                  <dd className="t-body">{pillar.text}</dd>
                </div>
              ))}
            </dl>
            <Button href="/about" variant="outline" arrow>
              About Calmtree
            </Button>
          </div>
        </div>

        <ul className={styles.figures}>
          {FIGURES.map(figure => (
            <li key={figure.label} className={styles.figure}>
              <span className="visually-hidden">{figure.spoken}</span>
              <span className={styles.number} aria-hidden="true">
                {figure.prefix}
                <Counter value={figure.value} />
              </span>
              <span className={styles.caption} aria-hidden="true">
                {figure.label}
              </span>
            </li>
          ))}
        </ul>

        <p className={styles.cycle} data-cycle-line>
          {CYCLE.map((word, index) => (
            <span key={word} className={styles.cycleWord}>
              <span data-cycle>{word}</span>
              {index < CYCLE.length - 1 && (
                <i className={styles.dot} aria-hidden="true">
                  ·
                </i>
              )}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
