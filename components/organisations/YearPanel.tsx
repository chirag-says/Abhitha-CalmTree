import Image from 'next/image'
import { ORG_ROUNDS } from '@/lib/content/organisations'
import tree from '@/assets/art/hero/tree.webp'
import styles from './YearPanel.module.css'

// The four stops sit at the corners of the panel, clockwise from top left; these are their points on the ring
// (viewBox 200, radius 88, at 45° to the axes).
const POINTS = [
  { x: 37.8, y: 37.8 },
  { x: 162.2, y: 37.8 },
  { x: 162.2, y: 162.2 },
  { x: 37.8, y: 162.2 },
]

/**
 * Hero art of /for-organizations: the programme year as a ring around the tree, with its four rounds as stops.
 * The ring draws once on load (CSS only); the rounds themselves are real text.
 */
export function YearPanel() {
  return (
    <div className={`${styles.panel} on-forest`}>
      <div className={styles.ring}>
        <svg viewBox="0 0 200 200" className={styles.dial} aria-hidden="true">
          <circle cx="100" cy="100" r="88" className={styles.track} />
          {/* Rotated so the stroke starts at the first stop (top left) and runs clockwise through the year. */}
          <circle cx="100" cy="100" r="88" pathLength={1} className={styles.year} transform="rotate(-135 100 100)" />
          {POINTS.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r={index === 0 ? 7 : 5}
              className={styles.dot}
              style={{ '--i': index } as React.CSSProperties}
            />
          ))}
        </svg>
        <Image src={tree} alt="" sizes="(max-width: 809px) 150px, 220px" priority className={styles.tree} />
      </div>

      <ol className={styles.stops}>
        {ORG_ROUNDS.map((round, index) => (
          <li key={round.name} className={styles.stop} style={{ '--i': index } as React.CSSProperties}>
            <span className={styles.quarter}>{round.quarter}</span>
            <span className={styles.name}>{round.name}</span>
            <span className={styles.count}>{round.questions}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
