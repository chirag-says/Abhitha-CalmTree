import { Button } from '@/components/ui/Button'
import { Section, SectionHead, type Tone } from '@/components/ui/Section'
import { ASSESSMENTS } from '@/lib/content/assessments'
import { AREA_BY_KEY } from '@/lib/content/areas'
import { FreeFan, type FreeCard } from './FreeFan'
import styles from './FreeAssessments.module.css'

// The three the live home page offers first (CONTENT.md §3.1, section 2), in its order.
// Two of the three areas share the blush tint, so the hand gets its own three colours to read as three cards.
const FREE = [
  { slug: 'burnout-risk-check', tint: 'blush' },
  { slug: 'relationship-health', tint: 'butter' },
  { slug: 'career-satisfaction', tint: 'lilac' },
] as const

const CARDS: FreeCard[] = FREE.flatMap(({ slug, tint }) => {
  const assessment = ASSESSMENTS.find(item => item.slug === slug)
  if (!assessment) return []
  const area = AREA_BY_KEY[assessment.area]
  return [{ slug, name: assessment.name, tagline: assessment.tagline, area: area.key, areaName: area.name, tint }]
})

/** The free-assessment band: a heading over three illustrated cards held like a hand of cards. */
export function FreeAssessments({
  title = 'Start with 3 *Free* Assessments',
  lead = 'Get a personal glimpse into your mindset, emotions and life patterns.',
  tone = 'deep',
}: {
  title?: string
  lead?: string
  tone?: Tone
}) {
  return (
    <Section id="free" tone={tone} className={styles.section}>
      <SectionHead eyebrow="Free to begin" title={title} lead={lead} align="center" />
      <FreeFan cards={CARDS} />
      <div className={styles.more}>
        <Button href="/assessments?free=true" variant="outline" arrow>
          Start Free Assessments
        </Button>
      </div>
    </Section>
  )
}
