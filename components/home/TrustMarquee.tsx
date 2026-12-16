import styles from './TrustMarquee.module.css'

// The four trust notes calmtree.in repeats on its pricing and how-it-works pages (CONTENT.md §3.6, §3.9).
const WORDS = ['Secure & Private', 'Non-Clinical', 'Evidence-Informed', 'Practical & Actionable']

function Leaf() {
  return (
    <svg className={styles.leaf} width="28" height="28" viewBox="0 0 44 44" aria-hidden="true">
      <path d="M4 40C4 18 18 4 40 4c0 22-14 36-36 36Z" fill="currentColor" />
    </svg>
  )
}

/**
 * One drifting line of words. Magic UI "Marquee" (magicui.design/r/marquee.json): the list is repeated and each
 * copy slides by exactly its own width plus the gap, in CSS only. Kept: repeat count, gap variable, pause on hover.
 * Changed: CSS Module, keyframes local to it, copies after the first hidden from screen readers.
 */
export function TrustMarquee() {
  return (
    <div className={styles.marquee}>
      {[0, 1, 2, 3].map(copy => (
        <ul key={copy} className={styles.track} aria-hidden={copy > 0 || undefined}>
          {WORDS.map(word => (
            <li key={word} className={styles.word}>
              {word}
              <Leaf />
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}
