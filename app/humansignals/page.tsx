import type { Metadata } from 'next'
import { SignalsBrowser } from '@/components/signals/SignalsBrowser'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Magnet } from '@/components/ui/Magnet'
import { Section, SectionHead } from '@/components/ui/Section'
import { TextEffect } from '@/components/ui/TextEffect'
import { getSignals, SIGNAL_TOPICS, SIGNALS_ALL_HREF } from '@/lib/content/signals'
import styles from './humansignals.module.css'

// Copy: calmtree.in /humansignals (CONTENT.md §3.5). Articles come from the feed in lib/content/signals.
const LEAD =
  'Short, practical and research-informed reads to help you understand yourself, build better relationships, work more effectively and live with greater balance.'

export const metadata: Metadata = { title: 'Human Signals: ideas on people, work and life', description: LEAD }

const TOPIC_NAMES = 'Mind, Choice, Money, Business and AI + Human'

export default async function HumanSignalsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const [{ category }, signals] = await Promise.all([searchParams, getSignals()])
  const initialTopic = SIGNAL_TOPICS.find(topic => topic.key === category)?.key ?? null

  return (
    <main id="main">
      <section className={styles.masthead}>
        <div className={`container ${styles.mastheadGrid}`}>
          <Eyebrow>Human Signals</Eyebrow>
          <TextEffect
            as="h1"
            text="Ideas, Insights and Perspectives on *People,* *Work* and *Life.*"
            effect="headingMount"
            className={`t-display ${styles.title}`}
          />
          <p className={`t-lead ${styles.lead}`}>{LEAD}</p>
        </div>
      </section>

      {signals.length > 0 ? (
        <SignalsBrowser signals={signals} initialTopic={initialTopic} />
      ) : (
        <section className={styles.fallback}>
          <div className="container">
            <p className={styles.down} role="status">
              The article list could not be loaded right now. Each topic below opens on HumanSignals.in in a new tab.
            </p>
            <ul className={styles.topics}>
              {SIGNAL_TOPICS.map((topic, index) => (
                <li key={topic.key}>
                  <a href={topic.href} target="_blank" rel="noopener noreferrer" className={styles.topicRow}>
                    <span className={styles.topicNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.topicName}>{topic.name}</span>
                    <span className="t-body">{topic.description}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Section tone="forest">
        <div className={styles.more}>
          <SectionHead
            className={styles.moreHead}
            title="Explore More *Insights*"
            lead={`Browse all ${signals.length > 0 ? `${signals.length} ` : ''}articles on HumanSignals, across ${TOPIC_NAMES}.`}
          />
          <div className={styles.moreAction}>
            <Magnet>
              <Button href={SIGNALS_ALL_HREF} variant="lime" size="lg" arrow>
                View All Articles
              </Button>
            </Magnet>
            <p className="t-small">Opens on HumanSignals.in</p>
          </div>
        </div>
      </Section>

      <Section>
        <div className={styles.closing}>
          <SectionHead
            className={styles.closingHead}
            title="Turn Insight into *Self-Understanding*"
            lead="Explore a relevant Calmtree assessment and get your personalised insights."
          />
          <Button href="/assessments" size="lg" arrow>
            Explore Assessments
          </Button>
        </div>
      </Section>
    </main>
  )
}
