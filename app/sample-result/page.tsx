import type { Metadata } from 'next'
import Link from 'next/link'
import { AssessmentRow } from '@/components/assessments/AssessmentRow'
import rowStyles from '@/components/assessments/AssessmentRow.module.css'
import { ActionLine } from '@/components/result/ActionLine'
import { DimensionBars } from '@/components/result/DimensionBars'
import { ScoreDial } from '@/components/result/ScoreDial'
import { SectionNav } from '@/components/result/SectionNav'
import { Accordion } from '@/components/ui/Accordion'
import { AreaEmblem } from '@/components/ui/AreaEmblem'
import { Button } from '@/components/ui/Button'
import { Magnet } from '@/components/ui/Magnet'
import { Reveal } from '@/components/ui/Reveal'
import { TextEffect } from '@/components/ui/TextEffect'
import { ASSESSMENTS } from '@/lib/content/assessments'
import { SAMPLE_RESULT as RESULT } from '@/lib/content/sampleResult'
import { bouncy } from '@/lib/motion'
import { app } from '@/lib/site'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'A sample result',
  description: RESULT.intro,
}

/** The assessment this sample was scored from. */
const SOURCE = '/assessments/burnout-risk-check'

// The live page's in-page nav (CONTENT.md §3.13). Each label is also its section's heading.
const PARTS = {
  glance: { id: 'at-a-glance', label: 'At a Glance' },
  dimensions: { id: 'key-dimension-scores', label: 'Key Dimension Scores' },
  focus: { id: 'what-to-focus-on-next', label: 'What to Focus On Next' },
  actions: { id: 'your-growth-actions', label: 'Your Growth Actions' },
  meaning: { id: 'what-this-may-mean', label: 'What this may mean' },
  again: { id: 'when-to-check-again', label: 'When to check again' },
  related: { id: 'related-in-this-area', label: 'Related in this area' },
} as const

const NAV = Object.values(PARTS)

/** Where each recommended read lives: the two articles on the live blog (CONTENT.md §1a), the guide on this site. */
const RECOMMENDED_HREF: Record<(typeof RESULT.recommended.items)[number], string> = {
  'Article: How Your Mind Handles Stress': app('/blog/how-your-mind-handles-stress'),
  'Article: Understanding Your Emotions Without Judging Them': app('/blog/understanding-emotions-without-judging-them'),
  'Guide: Our approach': '/approach',
}

const BANDS = ['I', 'II', 'III', 'IV']
/** "Overloaded Achiever is band II of IV". */
const BAND = 'II'

const RELATED_SLUGS: readonly string[] = RESULT.related.items.map(item => item.slug)
const RELATED = ASSESSMENTS.filter(assessment => RELATED_SLUGS.includes(assessment.slug))

/** "Label: sentence" as its two halves. */
function splitLabel(text: string) {
  const at = text.indexOf(': ')
  return { label: text.slice(0, at), rest: text.slice(at + 2) }
}

/** The source prints these labels in capitals; as accordion questions they are set in sentence case. */
const sentenceCase = (text: string) => text.charAt(0) + text.slice(1).toLowerCase()

function PartHeading({ children }: { children: string }) {
  return <TextEffect as="h2" text={children} effect="headingBlur" className={`t-h3 ${styles.heading}`} />
}

export default function SampleResultPage() {
  const [first, ...lastWords] = RESULT.profileName.split(' ')
  const support = splitLabel(RESULT.support)
  const educational = splitLabel(RESULT.educational)

  return (
    <main id="main" className={styles.page}>
      <div className="container">
        <Reveal as="p" on="load" from={{ y: -16 }} transition={bouncy(0, 0.8, 0.1)} className={styles.notice}>
          <span className={styles.tag}>Sample</span>
          {RESULT.intro}
        </Reveal>

        <header className={styles.cover}>
          <div className={styles.coverBar}>
            <nav aria-label="Breadcrumb">
              <ol className={styles.crumbs}>
                <li>
                  <Link href="/assessments">Assessments</Link>
                </li>
                <li>
                  <Link href={SOURCE}>Burnout Risk Check</Link>
                </li>
                <li aria-current="page">Sample report</li>
              </ol>
            </nav>
            <Magnet>
              <Button href={SOURCE} arrow>
                Take this one yourself
              </Button>
            </Magnet>
          </div>
          <div className={styles.masthead}>
            <TextEffect as="h1" text={RESULT.title} effect="headingMount" className={`t-display ${styles.title}`} />
            <div className={styles.mastheadCopy}>
              <p className="t-eyebrow">{RESULT.eyebrow}</p>
              <p className="t-lead">{RESULT.body}</p>
            </div>
          </div>
        </header>

        <div className={styles.report}>
          <aside className={styles.rail}>
            <p className={styles.tag}>Sample report</p>
            <SectionNav sections={NAV} />
          </aside>

          <div className={styles.sheet}>
            <section id={PARTS.glance.id} className={`on-forest ${styles.glance}`}>
              <div className={styles.score}>
                <h2 className={styles.kicker}>{PARTS.glance.label}</h2>
                <ScoreDial value={RESULT.score.value} outOf={RESULT.score.outOf} label={RESULT.score.label} />
              </div>
              <div className={styles.profile}>
                <p className={styles.profileLabel}>
                  <span className={styles.tag}>Sample</span>
                  <span className={styles.kicker}>{RESULT.profileLabel}</span>
                </p>
                <p className={styles.profileName}>
                  {first} <em>{lastWords.join(' ')}</em>
                </p>
                <p className={styles.profileArea}>
                  <span className={styles.badge}>
                    <AreaEmblem area="emotional-strength" size={40} />
                  </span>
                  {RESULT.area}
                </p>
              </div>
              <div className={styles.short}>
                <h3 className={styles.kicker}>In Short</h3>
                <p className={styles.shortText}>{RESULT.inShort}</p>
              </div>
            </section>

            <section id={PARTS.dimensions.id} className={styles.dimensions}>
              <div className={styles.dimensionsCopy}>
                <PartHeading>{PARTS.dimensions.label}</PartHeading>
                <p className="t-body">{RESULT.dimensionsNote}</p>
                <p className={styles.footnote}>{RESULT.dimensionsFootnote}</p>
              </div>
              <DimensionBars items={RESULT.dimensions} />
            </section>

            <section id={PARTS.focus.id}>
              <PartHeading>{PARTS.focus.label}</PartHeading>
              <div className={styles.quotes}>
                {RESULT.focusQuestions.map((question, index) => (
                  <Reveal
                    key={question}
                    from={{ x: index % 2 ? 56 : -56 }}
                    transition={bouncy(0, 1.1)}
                    amount={0.5}
                    className={styles.quote}
                  >
                    <blockquote>{question}</blockquote>
                  </Reveal>
                ))}
              </div>
            </section>

            <section id={PARTS.actions.id} className={styles.actions}>
              <PartHeading>{PARTS.actions.label}</PartHeading>
              <ActionLine actions={RESULT.actions} />
            </section>

            <section id={PARTS.meaning.id} className={styles.meaning}>
              <PartHeading>{PARTS.meaning.label}</PartHeading>
              <div className={styles.meaningBody}>
                <ol className={styles.bands} aria-hidden="true">
                  {BANDS.map(band => (
                    <li key={band} data-current={band === BAND}>
                      {band}
                    </li>
                  ))}
                </ol>
                <p className={styles.statement}>{RESULT.meaning}</p>
              </div>
            </section>

            <section id={PARTS.again.id}>
              <PartHeading>{PARTS.again.label}</PartHeading>
              <ol className={styles.again}>
                {RESULT.checkAgain.map((note, index) => (
                  <li key={note}>
                    <span className={styles.numeral} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className={styles.statement}>{note}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section id={PARTS.related.id}>
              <div className={styles.relatedHead}>
                <PartHeading>{PARTS.related.label}</PartHeading>
                <p className="t-body">{RESULT.related.note}</p>
              </div>
              <ul className={rowStyles.list}>
                {RELATED.map(assessment => (
                  <li key={assessment.slug}>
                    <AssessmentRow assessment={assessment} />
                  </li>
                ))}
              </ul>
            </section>

            <Reveal as="div" from={{ y: 32 }} transition={bouncy(0, 1)} amount={0.4} className={`on-forest ${styles.support}`} role="note">
              <p className={styles.kicker}>{support.label}</p>
              <p className={styles.supportText}>{support.rest}</p>
            </Reveal>

            <section>
              <div className={styles.relatedHead}>
                <PartHeading>{RESULT.recommended.title}</PartHeading>
                <p className="t-body">{RESULT.recommended.note}</p>
              </div>
              <ul className={styles.rows}>
                {RESULT.recommended.items.map(item => {
                  const { label, rest } = splitLabel(item)
                  return (
                    <li key={item}>
                      <Link href={RECOMMENDED_HREF[item]} className={styles.read}>
                        <span className={styles.readKind}>{label}</span>
                        <span className={styles.readTitle}>{rest}</span>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path d="M1.5 7h11M8 2.5 12.5 7 8 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>

            <section>
              <PartHeading>How this was measured</PartHeading>
              <div className={styles.measured}>
                <Accordion
                  items={RESULT.measured.map(item => ({ question: sentenceCase(item.heading), answer: item.text }))}
                  defaultOpen={0}
                />
              </div>
            </section>

            <footer className={styles.end}>
              <p className="t-small">
                <strong>{educational.label}:</strong> {educational.rest}
              </p>
              <Button href={SOURCE} variant="outline" arrow>
                Take this one yourself
              </Button>
            </footer>
          </div>
        </div>
      </div>
    </main>
  )
}
