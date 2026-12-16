'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { SIGNAL_TOPICS, type Signal, type SignalTopicKey } from '@/lib/content/signals'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import styles from './SignalsBrowser.module.css'

const NEW_TAB_NOTE = '(opens on HumanSignals.in in a new tab)'
const FOLLOW = { stiffness: 260, damping: 28, mass: 0.6 }

const readingTime = (signal: Signal) => `${signal.readingMinutes} min read`

function External() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M4 10 10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Topic chips, search, the featured reads and the full index. Filtering happens in place; the chosen topic is kept
 * in the address (`?category=mind`) so a filtered view can be shared, as on calmtree.in.
 */
export function SignalsBrowser({ signals, initialTopic }: { signals: readonly Signal[]; initialTopic: SignalTopicKey | null }) {
  const [topic, setTopic] = useState<SignalTopicKey | null>(initialTopic)
  const [query, setQuery] = useState('')
  const [hovered, setHovered] = useState<string | null>(null)
  // The floating picture is only mounted once a mouse has moved over the index, so touch devices never load it.
  const [hasMouse, setHasMouse] = useState(false)
  const x = useSpring(useMotionValue(0), FOLLOW)
  const y = useSpring(useMotionValue(0), FOLLOW)

  const chooseTopic = (next: SignalTopicKey | null) => {
    setTopic(next)
    const url = new URL(window.location.href)
    if (next) url.searchParams.set('category', next)
    else url.searchParams.delete('category')
    window.history.replaceState(null, '', url)
  }

  const topicName = SIGNAL_TOPICS.find(item => item.key === topic)?.name
  const needle = query.trim().toLowerCase()
  const shown = signals.filter(
    signal =>
      (!topicName || signal.category === topicName) &&
      (!needle || `${signal.title} ${signal.dek} ${signal.category}`.toLowerCase().includes(needle)),
  )
  const featured = shown.filter(signal => signal.featured)
  const groups = SIGNAL_TOPICS.map(item => ({ ...item, signals: shown.filter(signal => signal.category === item.name) })).filter(
    group => group.signals.length > 0,
  )
  const pictured = signals.filter(signal => signal.image)
  const hoveredHasPicture = pictured.some(signal => signal.slug === hovered)

  const onPointerMove = (event: React.PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    // Below and to the right of the cursor, so the picture never covers the title being read.
    if (!hasMouse) {
      x.jump(event.clientX + 32)
      y.jump(event.clientY + 28)
      setHasMouse(true)
    }
    x.set(event.clientX + 32)
    y.set(event.clientY + 28)
  }

  return (
    <div className={styles.browser}>
      <div className={`container ${styles.toolbar}`}>
        <div className={styles.chips} role="group" aria-label="Filter by topic">
          {SIGNAL_TOPICS.map(item => (
            <button key={item.key} type="button" className={styles.chip} aria-pressed={topic === item.key} onClick={() => chooseTopic(item.key)}>
              {item.name}
            </button>
          ))}
          <button type="button" className={styles.chip} aria-pressed={topic === null} onClick={() => chooseTopic(null)}>
            All Topics
          </button>
        </div>
        <label className={styles.search}>
          <span className="visually-hidden">Search articles</span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.6" />
            <path d="m12 12 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search articles, topics or keywords"
            maxLength={80}
          />
        </label>
        <p className={styles.tally} role="status">
          {shown.length} of {signals.length} articles
        </p>
      </div>

      {featured.length > 0 && (
        <section className={`container ${styles.featured}`} aria-labelledby="featured-reads">
          <h2 id="featured-reads" className="t-h2">
            Featured Reads
          </h2>
          <div className={styles.features}>
            {featured.map((signal, index) => (
              <article key={signal.slug} className={styles.feature}>
                {signal.image && (
                  // The frame is what is watched: a box clipped to nothing never counts as in view.
                  // The first picture can be on screen when the page opens (it is on a phone), so it is preloaded and
                  // shown at once; the wipe is for the ones a reader scrolls to.
                  <motion.div
                    className={styles.featureArt}
                    initial={index === 0 ? false : 'covered'}
                    whileInView="shown"
                    viewport={{ once: true, amount: 0.2 }}
                  >
                    <motion.div
                      className={styles.featureWipe}
                      variants={{ covered: { clipPath: 'inset(0% 0% 100% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
                      transition={tween(1.1, EASE_OUT_QUINT)}
                    >
                      {/* The picture's only alt text in the feed is the title, which is printed beside it. */}
                      <Image
                        src={signal.image.src}
                        alt=""
                        fill
                        sizes="(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 700px"
                        preload={index === 0}
                      />
                    </motion.div>
                  </motion.div>
                )}
                <div className={styles.featureCopy}>
                  <p className={styles.meta}>
                    <span className={styles.topic}>{signal.category}</span>
                    <span>{readingTime(signal)}</span>
                  </p>
                  <h3 className={styles.featureTitle}>{signal.title}</h3>
                  {signal.dek && <p className="t-lead">{signal.dek}</p>}
                  <p className={styles.read}>
                    <a href={signal.url} target="_blank" rel="noopener noreferrer" className={styles.readLink}>
                      Read Insight
                      <span className="visually-hidden">: {signal.title}</span>
                      <External />
                    </a>
                    <span className={styles.note}>{NEW_TAB_NOTE}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {groups.length > 0 ? (
        <section
          className={`container ${styles.index}`}
          aria-label="All articles by topic"
          onPointerMove={onPointerMove}
          onPointerLeave={() => setHovered(null)}
        >
          <p className={styles.indexNote}>Every article opens on HumanSignals.in in a new tab.</p>
          {groups.map(group => (
            <div key={group.key} className={styles.group}>
              <header className={styles.groupHead}>
                <h2 className="t-h2">{group.name}</h2>
                <p className="t-body">{group.description}</p>
                <a href={group.href} target="_blank" rel="noopener noreferrer" className={styles.groupLink}>
                  {group.name} on HumanSignals
                  <span className="visually-hidden"> {NEW_TAB_NOTE}</span>
                  <External />
                </a>
              </header>
              <ol className={styles.rows}>
                {group.signals.map((signal, position) => (
                  <li key={signal.slug}>
                    <a
                      href={signal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.row}
                      onPointerEnter={event => event.pointerType === 'mouse' && setHovered(signal.slug)}
                    >
                      <span className={styles.rowNumber} aria-hidden="true">
                        {String(position + 1).padStart(2, '0')}
                      </span>
                      <span className={styles.rowCopy}>
                        <span className={styles.rowTitle}>{signal.title}</span>
                        {signal.dek && <span className={styles.rowDek}>{signal.dek}</span>}
                      </span>
                      <span className={styles.rowMeta}>
                        {readingTime(signal)}
                        <span className="visually-hidden"> {NEW_TAB_NOTE}</span>
                        <External />
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
          {hasMouse && (
            <motion.div
              className={styles.follower}
              style={{ x, y }}
              initial={false}
              animate={hoveredHasPicture ? { opacity: 1, scale: 1, rotate: -3 } : { opacity: 0, scale: 0.8, rotate: 0 }}
              transition={tween(0.35, EASE_OUT_QUINT)}
              aria-hidden="true"
            >
              {pictured.map(
                signal =>
                  signal.image && (
                    <Image key={signal.slug} src={signal.image.src} alt="" fill sizes="280px" data-on={signal.slug === hovered} />
                  ),
              )}
            </motion.div>
          )}
        </section>
      ) : (
        <div className={`container ${styles.empty}`}>
          <p className="t-h3">
            No articles {needle ? `match “${query.trim()}”` : 'found'}
            {topicName ? ` in ${topicName}` : ''}.
          </p>
          <button
            type="button"
            className={styles.chip}
            onClick={() => {
              setQuery('')
              chooseTopic(null)
            }}
          >
            Show all articles
          </button>
        </div>
      )}
    </div>
  )
}
