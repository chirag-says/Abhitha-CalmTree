import Link from 'next/link'
import type { CSSProperties } from 'react'
import { AREAS, areaHref } from '@/lib/content/areas'
import { COUNT_BY_AREA } from '@/lib/content/assessments'
import { rise } from '@/lib/motion'
import { Reveal } from '@/components/ui/Reveal'
import styles from './AreaIndex.module.css'

/**
 * The ten areas as a typographic index in two columns: the area's tint, its name ruled across to its count. Each row
 * opens the library on that area. Rows enter with the shared `rise`, and draw their rule on hover like `AssessmentRow`.
 */
export function AreaIndex() {
  return (
    <ul className={styles.index}>
      {AREAS.map(area => (
        <Reveal as="li" key={area.key} {...rise()} amount={0.6}>
          <Link
            href={areaHref(area.key)}
            className={styles.row}
            style={{ '--tint': `var(--${area.tint})` } as CSSProperties}
          >
            <span className={styles.dot} aria-hidden="true" />
            <span className={styles.name}>{area.name}</span>
            <span className={styles.rule} aria-hidden="true" />
            <span className={styles.count}>
              {COUNT_BY_AREA.get(area.key) ?? 0}
              <span className={styles.countWord}> assessments</span>
            </span>
            <span className={styles.arrow} aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1.5 7h11M8 2.5 12.5 7 8 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  )
}
