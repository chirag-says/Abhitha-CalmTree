import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { TextEffect } from '@/components/ui/TextEffect'
import { getSignals, SIGNAL_TOPICS } from '@/lib/content/signals'
import styles from './SignalsTeaser.module.css'

/**
 * Human Signals on the home page: the feed's featured reads as a numbered editorial index, text only (no pictures,
 * Chirag 2026-12-17). With a mouse the row under the pointer slides its title aside. If the feed cannot be read,
 * the five topics are listed instead, so the section never shows an empty list or invented articles.
 */
export async function SignalsTeaser() {
  const featured = (await getSignals()).filter(signal => signal.featured).slice(0, 4)

  return (
    <section className={styles.section}>
      <div className="container">
        <header className={styles.head}>
          <div className={styles.title}>
            <Eyebrow>Human Signals</Eyebrow>
            <TextEffect
              as="h2"
              text="Ideas, Insights and Perspectives on *People,* Work and Life."
              effect="headingBlur"
              className="t-h2"
            />
          </div>
          <div className={styles.aside}>
            <p className="t-lead">
              Short, practical and research-informed reads to help you understand yourself, build better
              relationships, work more effectively and live with greater balance.
            </p>
            <Button href="/humansignals" variant="outline" arrow>
              Explore More Insights
            </Button>
          </div>
        </header>

        {featured.length > 0 ? (
          <ol className={styles.rows}>
            {featured.map((signal, index) => (
              <li key={signal.slug} className={styles.row}>
                <a href={signal.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  <span className={styles.number} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.topicChip}>{signal.category}</span>
                  <span className={styles.words}>
                    <span className={`t-h3 ${styles.headline}`}>{signal.title}</span>
                    {signal.dek && <span className={styles.dek}>{signal.dek}</span>}
                  </span>
                  <span className={styles.meta}>
                    {signal.readingMinutes} min read
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M3 11 11 3M4.500 3H11v6.500" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="visually-hidden">(opens on HumanSignals.in in a new tab)</span>
                </a>
              </li>
            ))}
          </ol>
        ) : (
          <ul className={styles.topics}>
            {SIGNAL_TOPICS.map(topic => (
              <li key={topic.key}>
                <a href={topic.href} target="_blank" rel="noopener noreferrer" className={styles.topic}>
                  <span className="t-h3">{topic.name}</span>
                  <span className="t-body">{topic.description}</span>
                  <span className="visually-hidden">(opens on HumanSignals.in in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
