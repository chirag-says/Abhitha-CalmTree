import Link from 'next/link'
import { AREA_BY_KEY } from '@/lib/content/areas'
import type { Assessment } from '@/lib/content/assessments'
import styles from './AssessmentRow.module.css'

/** One assessment as a hairline row linking to its page. Hover and focus fill the row with its area's tint. */
export function AssessmentRow({ assessment, index }: { assessment: Assessment; index: number }) {
  return (
    <Link
      href={`/assessments/${assessment.slug}`}
      // A hundred rows would each prefetch their page as they scroll into view.
      prefetch={false}
      className={styles.row}
      style={{ '--tint': `var(--${AREA_BY_KEY[assessment.area].tint})` } as React.CSSProperties}
    >
      <span className={styles.index} aria-hidden="true">
        {String(index).padStart(2, '0')}
      </span>
      <span className={styles.name}>
        {assessment.name}
        {assessment.free && <span className={styles.free}>Free</span>}
      </span>
      <span className={styles.tagline}>{assessment.tagline}</span>
      <span className={styles.time}>3–5 mins</span>
      <span className={styles.arrow} aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1.5 7h11M8 2.5 12.5 7 8 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  )
}
