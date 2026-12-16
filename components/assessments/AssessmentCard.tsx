import { TintCard } from '@/components/ui/TintCard'
import { AREA_BY_KEY } from '@/lib/content/areas'
import type { Assessment } from '@/lib/content/assessments'

/** One assessment as a card in its area's tint, linking to its page. Used wherever assessments are listed. */
export function AssessmentCard({ assessment }: { assessment: Assessment }) {
  return (
    <TintCard
      href={`/assessments/${assessment.slug}`}
      // A hundred cards would each prefetch their page as they scroll into view.
      prefetch={false}
      tint={AREA_BY_KEY[assessment.area].tint}
      title={assessment.name}
      badge={assessment.free ? 'Free' : undefined}
      text={assessment.tagline}
      meta="3–5 mins"
    />
  )
}
