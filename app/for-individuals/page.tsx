import type { Metadata } from 'next'
import { AreaMosaic } from '@/components/home/AreaMosaic'
import { FreeAssessments } from '@/components/home/FreeAssessments'
import { SamplePreview } from '@/components/individuals/SamplePreview'
import { Button } from '@/components/ui/Button'
import { Magnet } from '@/components/ui/Magnet'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHead } from '@/components/ui/Section'
import { TextEffect } from '@/components/ui/TextEffect'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import cover from '@/assets/art/scenes/individuals-cover.webp'
import styles from './individuals.module.css'

// Copy: calmtree.in /for-individuals (CONTENT.md §3.2).
const LEAD = 'Know yourself better, build inner strength and make more confident life and career choices.'

export const metadata: Metadata = { title: 'For Individuals', description: LEAD }

const BENEFITS = ['Gain Clarity on what matters', 'Build Emotional Resilience', 'Make Better Life & Career Choices', 'Grow at Your Own Pace']

const INCLUDED = ['Your Reflection Profile', 'Key Insights & Patterns', 'Your Strengths & Growth Areas', 'Practical Suggestions']

export default function ForIndividualsPage() {
  return (
    <main id="main">
      <PageHero
        layout="cover"
        eyebrow="Individuals"
        title={'For\n*Individuals*'}
        lead={LEAD}
        image={cover}
        focus="62% 40%"
        strip={BENEFITS}
      />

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
