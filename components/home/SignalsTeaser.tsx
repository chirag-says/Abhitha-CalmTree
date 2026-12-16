import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { TextEffect } from '@/components/ui/TextEffect'
import { getSignals, SIGNAL_TOPICS } from '@/lib/content/signals'
import { SignalRows } from './SignalRows'
import styles from './SignalsTeaser.module.css'

/**
 * Human Signals on the home page: the feed's featured reads as an editorial index. If the feed cannot be read,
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
          <SignalRows signals={featured} />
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
