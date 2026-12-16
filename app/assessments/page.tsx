import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Library, LibraryFallback } from '@/components/assessments/Library'
import { AreaEmblem } from '@/components/ui/AreaEmblem'
import { Button } from '@/components/ui/Button'
import { Counter } from '@/components/ui/Counter'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHead } from '@/components/ui/Section'
import { AREAS, AREA_BY_KEY, type AreaKey } from '@/lib/content/areas'
import { ASSESSMENTS } from '@/lib/content/assessments'
import { bouncy } from '@/lib/motion'
import styles from './page.module.css'

// Copy: calmtree.in /assessments (CONTENT.md §3.11).
const LEAD = 'Explore 100 self-reflection assessments across 10 life areas.'

export const metadata: Metadata = {
  title: 'Self-Reflection Assessments',
  description: LEAD,
}

const FIGURES = [
  { value: ASSESSMENTS.length, label: 'Assessments' },
  { value: AREAS.length, label: 'Categories' },
  { value: ASSESSMENTS.filter(assessment => assessment.free).length, label: 'Free Assessments' },
]

/** The three bundles the live page shows, each "10 Assessments" at the one published price. */
const BUNDLES: readonly AreaKey[] = ['emotional-strength', 'self-awareness', 'workplace']

export default function AssessmentsPage() {
  return (
    <main id="main" className={styles.page}>
      <PageHero
        eyebrow="Individuals"
        title="Assessment *Library*"
        lead={LEAD}
        art={
          <dl className={styles.figures}>
            {FIGURES.map(figure => (
              <div key={figure.label} className={styles.figure}>
                <dt>{figure.label}</dt>
                <dd>
                  <Counter value={figure.value} className={styles.count} />
                  <span className="visually-hidden">{figure.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* The ten areas stand on the line the library starts from. */}
      <div className="container" aria-hidden="true">
        <div className={styles.shelf}>
          {AREAS.map((area, index) => (
            <Reveal key={area.key} as="span" on="load" from={{ y: 48 }} transition={bouncy(0.25, 1, 0.35 + index * 0.06)}>
              <AreaEmblem area={area.key} size={84} fluid className={styles.stand} />
            </Reveal>
          ))}
        </div>
      </div>

      <section className={styles.library} aria-label="All assessments">
        <div className="container">
          {/* `useSearchParams` in a prerendered page needs a boundary; the HTML carries the unfiltered list. */}
          <Suspense fallback={<LibraryFallback />}>
            <Library />
          </Suspense>
        </div>
      </section>

      <Section tone="forest">
        <div className={styles.bundles}>
          <SectionHead
            title="Category *Bundles*"
            lead="Get a deeper understanding with a full category bundle (10 assessments)."
            className={styles.bundlesHead}
          >
            <Button href="/pricing#individuals" variant="lime" arrow>
              View All Category Bundles
            </Button>
          </SectionHead>
          <ul className={styles.bundleList}>
            {BUNDLES.map((key, index) => (
              <Reveal
                key={key}
                as="li"
                from={{ x: 40 }}
                transition={bouncy(0, 0.9, index * 0.1)}
                amount={0.4}
                className={styles.bundle}
              >
                <span className={styles.bundleArt} style={{ background: `var(--${AREA_BY_KEY[key].tint})` }}>
                  <AreaEmblem area={key} size={52} />
                </span>
                <h3 className="t-h3">{AREA_BY_KEY[key].name}</h3>
                <p className="t-small">10 Assessments</p>
                <p className={styles.price}>₹1,999</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>
    </main>
  )
}
