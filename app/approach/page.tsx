import type { Metadata } from 'next'
import { Scene } from '@/components/ui/Scene'
import { Cycle } from '@/components/approach/Cycle'
import { Notes } from '@/components/ui/Notes'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHead } from '@/components/ui/Section'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import styles from './approach.module.css'

// Copy: calmtree.in /approach (CONTENT.md §3.10).
const LEAD =
  'We combine psychological principles, real-life relevance and practical insights to help individuals and organisations understand, reflect and grow.'

export const metadata: Metadata = { title: 'Our Approach', description: LEAD }

const PILLARS = [
  { title: 'Rooted in Psychology', text: 'Built on established psychological concepts and research.', tint: 'sage' },
  {
    title: 'Real-Life & Relatable',
    text: 'Designed for everyday challenges at home, work and life transitions.',
    tint: 'blush',
  },
  { title: 'Insight to Action', text: 'Gives you clear, practical steps for personal and team growth.', tint: 'butter' },
  {
    title: 'Non-Clinical & Educational',
    text: 'A self-reflection platform for learning, awareness and positive change.',
    tint: 'mist',
  },
]

const STAGES = [
  { title: 'Understand', text: 'Gain awareness of your patterns' },
  { title: 'Reflect', text: 'See your strengths and growth areas' },
  { title: 'Grow', text: 'Take small, meaningful steps forward' },
]

const DIFFERENCE = [
  { word: 'Comprehensive', text: '100 self-reflection assessments across 10 life areas.' },
  { word: 'Practical', text: 'Easy to use, clear insights and actionable suggestions.' },
  { word: 'Workplace Ready', text: 'A structured programme for teams and organisations.' },
  { word: 'Privacy First', text: 'Your data is protected and used only as stated.' },
  { word: 'Built for India', text: 'Culturally relevant, inclusive and applicable across diverse settings.' },
]

const COMMITMENT = [
  { title: 'Your Privacy', text: 'Respected and protected' },
  { title: 'Your Growth', text: 'Supported with meaningful insights' },
  { title: 'Wellbeing for All', text: 'Individuals, teams and workplaces' },
]

export default function ApproachPage() {
  return (
    <main id="main">
      <PageHero
        layout="center"
        eyebrow="Our Approach"
        title="A Human-Centred, *Evidence-Informed* Approach"
        lead={LEAD}
        art={<Scene className={styles.panorama} frame={1240} priority birds />}
      />

      <section className={styles.pillars}>
        <ul className={`container ${styles.pillarRow}`}>
          {PILLARS.map((pillar, index) => (
            <Reveal
              as="li"
              key={pillar.title}
              className={styles.pillar}
              data-tint={pillar.tint}
              from={{ opacity: 0, y: 72 }}
              transition={tween(1, EASE_OUT_QUINT, index * 0.09)}
              amount={0.25}
            >
              <span className={styles.pillarNumber} aria-hidden="true">
                {index + 1}
              </span>
              <h2 className="t-h3">{pillar.title}</h2>
              <p className={`t-body ${styles.pillarText}`}>{pillar.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <Section tone="forest">
        <Cycle stages={STAGES} />
      </Section>

      <Section>
        <SectionHead title="The Calmtree *Difference*" />
        <ol className={styles.index}>
          {DIFFERENCE.map((item, index) => (
            <li key={item.word} className={styles.row}>
              <span className={styles.rowNumber} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className={styles.rowWord}>{item.word}</h3>
              <p className={`t-lead ${styles.rowText}`}>{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="deep">
        <SectionHead title="Our Commitment" />
        <Notes items={COMMITMENT} />
      </Section>
    </main>
  )
}
