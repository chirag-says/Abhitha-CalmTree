import { Reveal } from '@/components/ui/Reveal'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import styles from './Compare.module.css'

// docs/audit/home-js.md "Comparison": rows verbatim (row 2 uses an en dash).
const ROWS = [
  ['Matching Process', 'Personal human touch', 'Algorithmic & cold'],
  ['Wait Times', 'Matches in 24 hours', '1–2 weeks'],
  ['First Impression', 'Warm & welcoming', 'Clinical & sterile'],
  ['Therapist Choice', 'You choose your fit', 'Often assigned to you'],
  ['Care Approach', 'Fully personalized map', 'One-size-fits-all'],
  ['Crisis Support', '24/7 Priority chat', 'Standard email only'],
  ['Daily Tools', 'Custom habit trackers', 'Generic meditation'],
  ['Scheduling', 'One-click flexibility', 'Rigid & difficult'],
  ['Hidden Fees', '100% Transparent pricing', 'Common "extra" costs'],
] as const

// Container, header and every row slide up 40px once any pixel is in view.
const RISE = tween(1, EASE_OUT_QUINT)

/** "MindCare vs. Traditional Platforms". Not rendered on phone, as in the original. */
export function Compare() {
  return (
    <section className={styles.section}>
      <Reveal from={{ y: 40 }} transition={RISE} className={styles.container}>
        <h2 className={`t-h2 ${styles.title}`}>MindCare vs. Traditional Platforms</h2>
        <div role="table" aria-label="MindCare vs. Traditional Platforms" className={styles.table}>
          <div role="rowgroup" className={styles.header}>
            <Reveal role="row" from={{ y: 40 }} transition={RISE} className={styles.headerRow}>
              <div role="columnheader" className={styles.featureHead}>
                <span className={`t-h5 ${styles.headText}`}>Plan Features</span>
              </div>
              <div role="columnheader" className={styles.planHead}>
                <span className={`t-h5 ${styles.headText} ${styles.center}`}>MindCare (Ours)</span>
              </div>
              <div role="columnheader" className={styles.planHead}>
                <span className={`t-h5 ${styles.headText} ${styles.center}`}>Traditional Platforms</span>
              </div>
            </Reveal>
          </div>
          <div role="rowgroup" className={`${styles.plans} edge`}>
            {ROWS.map(([feature, ours, theirs]) => (
              <Reveal key={feature} role="row" from={{ y: 40 }} transition={RISE} className={`${styles.row} edge`}>
                <div role="rowheader" className={styles.cell}>
                  <span className={`t-body ${styles.cellText}`}>{feature}</span>
                </div>
                <div role="cell" className={styles.cell}>
                  <span className={styles.ours}>{ours}</span>
                </div>
                <div role="cell" className={styles.cell}>
                  <span className={`t-body ${styles.cellText} ${styles.center}`}>{theirs}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
