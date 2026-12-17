import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AssessmentRow } from '@/components/assessments/AssessmentRow'
import rowStyles from '@/components/assessments/AssessmentRow.module.css'
import { AreaEmblem } from '@/components/ui/AreaEmblem'
import { Button } from '@/components/ui/Button'
import { Illustration, sceneFor } from '@/components/ui/Illustration'
import { Magnet } from '@/components/ui/Magnet'
import { Notes, type Note } from '@/components/ui/Notes'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHead } from '@/components/ui/Section'
import { TextEffect } from '@/components/ui/TextEffect'
import { AREA_BY_KEY, areaHref } from '@/lib/content/areas'
import { ASSESSMENTS, PRICE } from '@/lib/content/assessments'
import { bouncy } from '@/lib/motion'
import { app } from '@/lib/site'
import styles from './page.module.css'

// Copy: calmtree.in /assessments/<slug> (CONTENT.md §3.12). The template is the same on all 100.
const BENEFITS = [
  { title: 'Understand Yourself', text: 'Recognise your strengths, patterns and blind spots.' },
  { title: 'Gain Clarity', text: 'Make sense of your thoughts, feelings and responses.' },
  { title: 'Get Practical Insights', text: 'Simple, actionable suggestions to help you grow.' },
]

const GETS = ['Your personal profile', 'Key insights in simple language', 'Practical growth suggestions']

const REASSURANCE: readonly Note[] = [
  {
    title: 'Your Privacy Matters',
    text: 'Your responses are confidential, securely stored and used only to generate your insights.',
  },
  { title: 'Educational Only', text: 'For self-reflection and personal growth.' },
  { title: 'Not a Diagnosis', text: 'This is not a clinical or medical assessment.' },
  { title: 'A Safe Space', text: 'Take it at your own pace, anytime, anywhere.' },
  { title: 'Retake & Track', text: 'You can retake this assessment after 30 days to see your growth.' },
]

/** Other assessments of the same area listed under the page. */
const RELATED = 4

type Props = { params: Promise<{ slug: string }> }

// All 100 pages are built ahead of time; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return ASSESSMENTS.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const assessment = ASSESSMENTS.find(item => item.slug === slug)
  return assessment ? { title: assessment.name, description: assessment.description } : {}
}

function BackLink() {
  return (
    <Link href="/assessments" className={styles.back}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M12.5 7h-11M6 2.5 1.5 7 6 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Back to Assessments
    </Link>
  )
}

export default async function AssessmentPage({ params }: Props) {
  const { slug } = await params
  const assessment = ASSESSMENTS.find(item => item.slug === slug)
  if (!assessment) notFound()

  const area = AREA_BY_KEY[assessment.area]
  const siblings = ASSESSMENTS.filter(item => item.area === assessment.area)
  const position = siblings.indexOf(assessment)
  // The ones that follow it in the area, wrapping round to the start.
  const related = [...siblings.slice(position + 1), ...siblings.slice(0, position)].slice(0, RELATED)

  return (
    <main id="main" style={{ '--tint': `var(--${area.tint})` } as React.CSSProperties}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.panel}>
            <div className={styles.copy}>
              <BackLink />
              <Link href={areaHref(area.key)} className={`t-eyebrow ${styles.area}`}>
                {area.name}
              </Link>
              <TextEffect as="h1" text={assessment.name} effect="headingMount" className={`t-display ${styles.title}`} />
              <p className={styles.tagline}>{assessment.tagline}</p>
              <p className={`t-lead ${styles.description}`}>{assessment.description}</p>

              {assessment.free ? (
                <div className={styles.actions}>
                  <Magnet>
                    <Button href={app(`/assessments/${assessment.slug}`)} size="lg" arrow>
                      Start Assessment
                    </Button>
                  </Magnet>
                  <Button href="/sample-result" variant="paper" size="lg">
                    See a Sample Result
                  </Button>
                </div>
              ) : (
                <div className={styles.unlock}>
                  <h2 className="t-h4">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <rect x="3" y="8" width="12" height="8" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M5.8 8V5.7a3.2 3.2 0 0 1 6.4 0V8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                    Unlock this assessment
                  </h2>
                  <p className="t-body">
                    {PRICE.single} + GST for this one, or {PRICE.bundle} + GST for every assessment in its area, for 12 months. Sign in
                    first, so your result has somewhere to live.
                  </p>
                  <div className={styles.actions}>
                    <Button href={app(`/login?redirect=%2Fassessments%2F${assessment.slug}`)} arrow>
                      Sign in to continue
                    </Button>
                    <Button href="/sample-result" variant="outline">
                      See a Sample Result
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <Reveal on="load" from={{ y: 70, scale: 0.92 }} transition={bouncy(0.2, 1.2, 0.15)} className={styles.art} aria-hidden="true">
              <div className={styles.arch}>
                <Illustration name={sceneFor(assessment.slug, area.key)} sizes="(max-width: 809px) 92vw, 380px" preload />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.benefits}>
        <ol className="container">
          {BENEFITS.map((benefit, index) => (
            <Reveal
              key={benefit.title}
              as="li"
              from={{ y: 28 }}
              transition={bouncy(0, 0.9, index * 0.08)}
              amount={0.5}
              className={styles.benefit}
            >
              <span className={styles.benefitIndex} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2 className="t-h3">{benefit.title}</h2>
              <p className="t-lead">{benefit.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <Section tone="forest">
        <div className={styles.about}>
          <SectionHead title="About This *Assessment*" className={styles.aboutHead} />
          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt>Questions</dt>
              <dd className={styles.figure}>10</dd>
            </div>
            <div className={styles.fact}>
              <dt>Time to Complete</dt>
              <dd className={styles.figure}>
                3 to 5 <span>minutes</span>
              </dd>
            </div>
            <div className={`${styles.fact} ${styles.gets}`}>
              <dt>What You’ll Get</dt>
              <dd>
                <ul>
                  {GETS.map(item => (
                    <li key={item}>
                      <svg width="20" height="20" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <circle cx="9" cy="9" r="9" fill="var(--lime)" />
                        <path d="M5.2 9.3l2.5 2.5 5-5.4" stroke="var(--forest)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      <section className={styles.reassurance}>
        <div className="container">
          <Notes items={REASSURANCE} />
        </div>
      </section>

      <Section tone="deep">
        <div className={styles.related}>
          <div className={styles.relatedHead}>
            <AreaEmblem area={area.key} size={112} />
            <h2 className="t-h2">Related in this area</h2>
            <p className="t-body">{area.fullName}</p>
            <Link href={areaHref(area.key)} className={styles.all}>
              All {siblings.length} in {area.name}
            </Link>
          </div>
          <ul className={rowStyles.list}>
            {related.map(item => (
              <li key={item.slug}>
                <AssessmentRow assessment={item} />
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.end}>
          <BackLink />
          <Button href="/sample-result" variant="outline" arrow>
            See a Sample Result
          </Button>
        </div>
      </Section>
    </main>
  )
}
