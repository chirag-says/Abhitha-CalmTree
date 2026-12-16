import type { Metadata } from 'next'
import { Closing } from '@/components/home/Closing'
import { StepStack } from '@/components/home/StepStack'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Magnet } from '@/components/ui/Magnet'
import { Notes } from '@/components/ui/Notes'
import { Section, SectionHead } from '@/components/ui/Section'
import { TextEffect } from '@/components/ui/TextEffect'
import { ORG_SIGNUP_HREF } from '@/lib/site'
import { OrgLine } from './OrgLine'
import styles from './how.module.css'

// Copy: calmtree.in /how-it-works (CONTENT.md §3.9).
const LEAD =
  'Take an assessment, understand your results and turn insights into positive action — for yourself or your team.'

export const metadata: Metadata = { title: 'How Calmtree Works', description: LEAD }

const INDIVIDUALS = {
  title: 'For Individuals',
  lead: 'Understand yourself better, gain clarity and take small, practical steps towards growth.',
  steps: [
    { title: 'Choose an Assessment', text: 'Pick from 100 self-reflection assessments across 10 life areas.' },
    { title: 'Take the Assessment', text: 'Answer a short set of questions (3–5 minutes).' },
    { title: 'Get Your Insights', text: 'Receive your personal reflection profile with strengths and growth areas.' },
    { title: 'Take Meaningful Steps', text: 'Use practical suggestions to build awareness and make better choices.' },
  ],
}

const ORGANISATIONS = {
  title: 'For Organisations',
  lead: 'Gain a clear, evidence-based view of your workplace and build a healthier, higher-performing team.',
  steps: [
    { title: 'Set Up Your Programme', text: 'Register your organisation and onboard your team (quick and simple).' },
    {
      title: 'Run the Assessments',
      text: 'A structured programme with four rounds — a Foundation Scan and three quarterly pulses.',
    },
    {
      title: 'Get a Consolidated Report',
      text: 'Receive department and organisation insights across 10 workplace dimensions, with trends over time.',
    },
    {
      title: 'Take Focused Action',
      text: 'Use the insights to strengthen team effectiveness, wellbeing and workplace culture.',
    },
  ],
}

const TRUST = [
  { title: 'Private & Secure', text: 'Your data is protected and used only as stated.' },
  { title: 'Non-Clinical', text: 'For self-reflection, learning and workplace insights (not a diagnostic service).' },
  { title: 'Evidence-Informed', text: 'Built on established psychological principles and best practices.' },
  { title: 'Practical & Actionable', text: 'Clear, easy-to-use insights you can apply in real life and at work.' },
]

const JUMPS = [
  { label: INDIVIDUALS.title, href: '#individuals' },
  { label: ORGANISATIONS.title, href: '#organisations' },
]

export default function HowItWorksPage() {
  return (
    <main id="main">
      <section className={`on-forest ${styles.hero}`}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <Eyebrow>How Calmtree Works</Eyebrow>
            <TextEffect
              as="h1"
              text="A simple, thoughtful process for *meaningful* *insights.*"
              effect="headingMount"
              className={`t-display ${styles.heroTitle}`}
            />
            <p className={`t-lead ${styles.heroLead}`}>{LEAD}</p>
          </div>
          <nav className={styles.jumps} aria-label="On this page">
            {JUMPS.map((jump, index) => (
              <a key={jump.href} href={jump.href} className={styles.jump}>
                <span className={styles.jumpNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={styles.jumpLabel}>{jump.label}</span>
                <span className={styles.jumpArrow} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1.500v11M2.500 8 7 12.500 11.500 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div id="individuals" className={styles.anchor}>
        <StepStack eyebrow="Four steps" title={INDIVIDUALS.title} lead={INDIVIDUALS.lead} steps={INDIVIDUALS.steps} />
      </div>

      <Section id="organisations" tone="deep" className={styles.anchor}>
        <SectionHead eyebrow="Four steps" title={ORGANISATIONS.title} lead={ORGANISATIONS.lead} />
        <OrgLine steps={ORGANISATIONS.steps} />
      </Section>

      <Section>
        <Notes items={TRUST} />
      </Section>

      <Closing title="Ready to *begin?*" lead="Explore assessments for yourself or get your organisation started.">
        <Magnet>
          <Button href="/assessments" size="lg" arrow>
            Explore Assessments
          </Button>
        </Magnet>
        <Button href={ORG_SIGNUP_HREF} variant="paper" size="lg">
          Register Your Organisation
        </Button>
      </Closing>
    </main>
  )
}
