import type { Metadata } from 'next'
import { Scene } from '@/components/ui/Scene'
import { AreaMosaic } from '@/components/home/AreaMosaic'
import { FreeAssessments } from '@/components/home/FreeAssessments'
import { SamplePreview } from '@/components/individuals/SamplePreview'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Magnet } from '@/components/ui/Magnet'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHead } from '@/components/ui/Section'
import { TextEffect } from '@/components/ui/TextEffect'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import styles from './individuals.module.css'

// Copy: calmtree.in /for-individuals (CONTENT.md §3.2).
const LEAD = 'Know yourself better, build inner strength and make more confident life and career choices.'

export const metadata: Metadata = { title: 'For Individuals', description: LEAD }

const BENEFITS = ['Gain Clarity on what matters', 'Build Emotional Resilience', 'Make Better Life & Career Choices', 'Grow at Your Own Pace']

const INCLUDED = ['Your Reflection Profile', 'Key Insights & Patterns', 'Your Strengths & Growth Areas', 'Practical Suggestions']

export default function ForIndividualsPage() {
  return (
    <main id="main">
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <Eyebrow>Individuals</Eyebrow>
            <TextEffect as="h1" text="For *Individuals*" effect="headingMount" className={`t-display ${styles.heroTitle}`} />
            <p className={`t-lead ${styles.heroLead}`}>{LEAD}</p>
          </div>
          <div className={styles.heroArt}>
            <Scene className={styles.arch} frame={420} priority birds />
            <ul className={styles.benefits}>
              {BENEFITS.map((benefit, index) => (
                <Reveal
                  as="li"
                  key={benefit}
                  className={styles.benefit}
                  on="load"
                  from={{ opacity: 0, y: 24, scale: 0.85 }}
                  transition={tween(0.9, EASE_OUT_QUINT, 0.5 + index * 0.12)}
                  style={{ '--i': index } as React.CSSProperties}
                >
                  <span className={styles.chip}>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <circle cx="9" cy="9" r="9" fill="var(--lime)" />
                      <path d="M5.2 9.3l2.5 2.5 5-5.4" stroke="var(--forest)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {benefit}
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FreeAssessments
        title="Start with 3 *Free* Introductory Assessments"
        lead="Explore key aspects of yourself with three carefully chosen assessments."
      />

      <Section tone="forest">
        <div className={styles.included}>
          <div>
            <SectionHead title="What You Get with *Every* Assessment" />
            <ol className={styles.items}>
              {INCLUDED.map((item, index) => (
                <Reveal
                  as="li"
                  key={item}
                  className={styles.item}
                  from={{ opacity: 0, x: -24 }}
                  transition={tween(0.8, EASE_OUT_QUINT, index * 0.08)}
                  amount={0.5}
                >
                  <span className={styles.itemNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className={styles.itemTitle}>{item}</h3>
                </Reveal>
              ))}
            </ol>
          </div>
          <SamplePreview />
        </div>
      </Section>

      <Section>
        <SectionHead title="Explore Our Assessment *Categories*" />
        <AreaMosaic />
      </Section>

      <section className={styles.closing}>
        <div className={`container ${styles.closingInner}`}>
          <div className={styles.closingPanel}>
            <TextEffect
              as="h2"
              text="Complete each assessment in *3–5* *minutes*"
              effect="headingBlur"
              className={`t-h2 ${styles.closingTitle}`}
            />
            <div className={styles.closingSide}>
              <p className={styles.closingLead}>Get personalised insights you can use.</p>
              <Magnet>
                <Button href="/assessments" size="lg" arrow>
                  Explore Assessments
                </Button>
              </Magnet>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
