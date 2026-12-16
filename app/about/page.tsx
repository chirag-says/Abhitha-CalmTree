import type { Metadata } from 'next'
import Link from 'next/link'
import { Scene } from '@/components/ui/Scene'
import { Statement } from '@/components/about/Statement'
import { AreaEmblem } from '@/components/ui/AreaEmblem'
import { Button } from '@/components/ui/Button'
import { Magnet } from '@/components/ui/Magnet'
import { Notes } from '@/components/ui/Notes'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHead } from '@/components/ui/Section'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import { SIGNUP_HREF } from '@/lib/site'
import styles from './about.module.css'

// Copy: calmtree.in /about (CONTENT.md §3.20).
const LEAD =
  'Calmtree helps individuals and organisations gain practical, psychology-informed insights to understand themselves better, strengthen relationships, work more effectively and navigate life and work with greater clarity.'

export const metadata: Metadata = { title: 'About Calmtree', description: LEAD }

const STORY = {
  belief:
    'Calmtree was created from a simple belief — that greater self-awareness can lead to better choices, stronger relationships, healthier workplaces and a more fulfilling life.',
  experience:
    'It brings together our experience in psychology, people, organisations and building practical, scalable digital solutions for today’s needs.',
}

const AIMS = [
  {
    title: 'Our Mission',
    text: 'To make high-quality, practical self-reflection and workplace insights accessible, easy to use and relevant for everyday life and work.',
  },
  {
    title: 'Our Vision',
    text: 'To be a trusted, India-born platform that helps people and organisations build greater self-understanding, well-being and human effectiveness.',
  },
]

const AUDIENCES = [
  {
    title: 'For Individuals',
    text: 'Self-reflection assessments, personalised insights and practical resources to help you understand yourself better, make informed choices and grow at your own pace.',
    href: '/for-individuals',
    area: 'self-awareness',
    tint: 'sage',
  },
  {
    title: 'For Organisations',
    text: 'A structured workplace programme that provides insights on people, teams and workplace experience to build more engaged, collaborative and effective organisations.',
    href: '/for-organizations',
    area: 'workplace',
    tint: 'butter',
  },
] as const

const FOUNDATIONS = [
  'People-Centred Design',
  'Practical & Actionable Insights',
  'Privacy & Confidentiality',
  'Educational & Non-Clinical',
  'Relevant to Indian Context',
  'Continuous Improvement',
]

// No photographs are available (docs/calmtree/PLAN.md A8), so each person is shown by initials.
const TEAM = [
  { name: 'Alok Jha', initials: 'AJ', role: 'Founder & CEO', focus: 'Psychology and business strategy', tint: 'sage' },
  {
    name: 'Dr. Omkar Mate',
    initials: 'OM',
    role: 'Psychiatrist · Clinical Safety Advisor',
    focus: 'Sensitive content and safety language',
    tint: 'mist',
  },
  { name: 'Apurva Jha', initials: 'AJ', role: 'Product Design Lead', focus: 'User journeys and report design', tint: 'blush' },
  {
    name: 'Chirag',
    initials: 'C',
    role: 'Lead Engineer',
    focus: 'Platform architecture and the assessment engine',
    tint: 'butter',
  },
  {
    name: 'Hemal Jobanputra',
    initials: 'HJ',
    role: 'Workplace & HR Advisory Lead',
    focus: 'Workplace assessments and organisational reports',
    tint: 'lilac',
  },
]

const COMMITMENT = [
  { title: 'Ethical & Responsible Use' },
  { title: 'Clear Communication' },
  { title: 'User Privacy' },
  { title: 'Meaningful Impact' },
]

export default function AboutPage() {
  return (
    <main id="main">
      <div className={styles.hero}>
        <PageHero
          eyebrow="About Calmtree"
          title="A Platform for Self-Understanding, Growth and *Healthier* *Workplaces.*"
          lead={LEAD}
          art={<Scene className={styles.arch} frame={460} priority birds />}
        >
          <Magnet>
            <Button href={SIGNUP_HREF} arrow>
              Get Started
            </Button>
          </Magnet>
          <Button href="/assessments" variant="outline">
            Explore Assessments
          </Button>
        </PageHero>
      </div>

      <section className={styles.story}>
        <div className={`container ${styles.storyGrid}`}>
          <h2 className={`t-eyebrow ${styles.label}`}>Our Story</h2>
          <Reveal as="p" className={styles.belief} from={{ opacity: 0, y: 28 }} transition={tween(1, EASE_OUT_QUINT)} amount={0.3}>
            {STORY.belief}
          </Reveal>
          <Reveal
            as="p"
            className={`t-lead ${styles.experience}`}
            from={{ opacity: 0, y: 20 }}
            transition={tween(0.9, EASE_OUT_QUINT, 0.15)}
            amount={0.3}
          >
            {STORY.experience}
          </Reveal>
        </div>
      </section>

      <Section tone="forest">
        <div className={styles.aims}>
          {AIMS.map(aim => (
            <div key={aim.title} className={styles.aim}>
              <h2 className="t-eyebrow">{aim.title}</h2>
              <Statement text={aim.text} className={styles.aimText} />
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead title="What We Do" />
        <div className={styles.doors}>
          {AUDIENCES.map(audience => (
            <Link key={audience.href} href={audience.href} className={styles.door} data-tint={audience.tint}>
              <div className={styles.doorCopy}>
                <h3 className={styles.doorTitle}>{audience.title}</h3>
                <p className={`t-body ${styles.doorText}`}>{audience.text}</p>
              </div>
              <span className={styles.doorArrow} aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
                  <path d="M1.5 7h11M8 2.5 12.5 7 8 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <AreaEmblem area={audience.area} size={220} className={styles.doorArt} />
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="deep">
        <SectionHead title="Our Foundations" align="center" />
        <ol className={styles.run}>
          {FOUNDATIONS.map((foundation, index) => (
            <Reveal
              as="li"
              key={foundation}
              className={styles.runItem}
              from={{ opacity: 0, y: 18 }}
              transition={tween(0.8, EASE_OUT_QUINT, index * 0.07)}
              amount={0.6}
            >
              <span className={styles.runIndex} aria-hidden="true">
                {index + 1}
              </span>
              {foundation}
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section>
        <div className={styles.team}>
          <SectionHead
            className={styles.teamHead}
            title="Our Team"
            lead="A small, experienced and passionate team bringing together expertise in psychology, mental health, product design, technology and people practices."
          />
          <ul className={styles.people}>
            {TEAM.map((person, index) => (
              <Reveal
                as="li"
                key={person.name}
                className={styles.person}
                from={{ opacity: 0, x: 32 }}
                transition={tween(0.8, EASE_OUT_QUINT, index * 0.06)}
                amount={0.4}
              >
                <span className={styles.disc} data-tint={person.tint} aria-hidden="true">
                  {person.initials}
                </span>
                <div className={styles.who}>
                  <h3 className="t-h3">{person.name}</h3>
                  <p className={styles.role}>{person.role}</p>
                </div>
                <p className={`t-body ${styles.focus}`}>{person.focus}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section flush>
        <SectionHead title="Our Commitment" />
        <Notes items={COMMITMENT} />
      </Section>
    </main>
  )
}
