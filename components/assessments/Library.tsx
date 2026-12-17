'use client'

import { useDeferredValue, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { jumpTo } from '@/components/layout/SmoothScroll'
import { Illustration } from '@/components/ui/Illustration'
import { AREAS, findArea, type Area, type AreaKey } from '@/lib/content/areas'
import { ASSESSMENTS } from '@/lib/content/assessments'
import { bouncy } from '@/lib/motion'
import { AssessmentRow } from './AssessmentRow'
import rowStyles from './AssessmentRow.module.css'
import styles from './Library.module.css'

type Price = 'all' | 'free' | 'paid'

const PATH = '/assessments'
/** Cards shown per area while every area is listed (two rows of three); the rest open with "Show all". */
const PREVIEW = 6
const FREE_COUNT = ASSESSMENTS.filter(assessment => assessment.free).length

// Labels and counts: CONTENT.md §3.11. The live site's links are `?free=true` and `?paid=true`.
const PRICES: readonly { key: Price; label: string; count: number }[] = [
  { key: 'all', label: 'All Assessments', count: ASSESSMENTS.length },
  { key: 'free', label: 'Free Assessments', count: FREE_COUNT },
  { key: 'paid', label: 'Paid Assessments', count: ASSESSMENTS.length - FREE_COUNT },
]

/** Each area with its assessments and the text a search runs against. */
const SHELVES = AREAS.map(area => ({
  area,
  entries: ASSESSMENTS.filter(assessment => assessment.area === area.key).map(assessment => ({
    assessment,
    text: [assessment.name, assessment.tagline, assessment.description, area.name, area.fullName].join(' ').toLowerCase(),
  })),
}))

const MOVE = bouncy(0, 0.5)

/**
 * The library bound to the URL: area and price are read from `?category=` (an area key or the live site's full
 * category name), `?free=true` and `?paid=true`, and written back there, so a filtered view can be linked.
 */
export function Library() {
  const params = useSearchParams()
  const price: Price = params.get('free') === 'true' ? 'free' : params.get('paid') === 'true' ? 'paid' : 'all'

  return (
    <LibraryView
      area={findArea(params.get('category'))}
      price={price}
      onFilter={(nextArea, nextPrice) => {
        const search = new URLSearchParams()
        if (nextArea) search.set('category', nextArea)
        if (nextPrice !== 'all') search.set(nextPrice, 'true')
        const queryString = search.toString()
        // Next folds native history calls into its router ("Native History API" in its linking-and-navigating
        // guide), so `useSearchParams` follows at once. `router.replace` asks the server for the page again on
        // every new query string (measured: one `_rsc` request per click) and the filter waits for the answer.
        window.history.replaceState(null, '', queryString ? `${PATH}?${queryString}` : PATH)
      }}
    />
  )
}

const IDLE = () => {}

/**
 * What the prerendered HTML holds in place of `Library` (search params are unknown at build time): the whole list,
 * unfiltered. It is replaced on hydration, before any control can be used.
 */
export function LibraryFallback() {
  return <LibraryView price="all" onFilter={IDLE} />
}

/** Search (local), area and free/paid filters over the whole library, applied in place. */
function LibraryView({
  area,
  price,
  onFilter,
}: {
  area?: Area
  price: Price
  onFilter: (area: AreaKey | null, price: Price) => void
}) {
  const [query, setQuery] = useState('')
  const [opened, setOpened] = useState<readonly AreaKey[]>([])
  const results = useRef<HTMLDivElement>(null)

  // Typing stays immediate; the list catches up a frame later.
  const words = useDeferredValue(query).toLowerCase().split(/\s+/).filter(Boolean)
  const searching = words.length > 0

  const groups = SHELVES.filter(shelf => !area || shelf.area.key === area.key)
    .map(({ area: shelfArea, entries }) => ({
      area: shelfArea,
      total: entries.length,
      items: entries.filter(
        ({ assessment, text }) =>
          (price === 'all' || assessment.free === (price === 'free')) && words.every(word => text.includes(word)),
      ),
    }))
    .filter(group => group.items.length > 0)
  const found = groups.reduce((sum, group) => sum + group.items.length, 0)
  const filtered = Boolean(area) || price !== 'all' || query.trim() !== ''

  const setFilter = (next: { area?: AreaKey | null; price?: Price }) => {
    onFilter(next.area === undefined ? (area?.key ?? null) : next.area, next.price ?? price)
    // Filtering from far down the list shortens the page; bring the top of the results back into view.
    const list = results.current
    if (list && list.getBoundingClientRect().top < 0) jumpTo(list)
  }

  const clear = () => {
    setQuery('')
    setFilter({ area: null, price: 'all' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <label className={styles.search}>
        <span className="visually-hidden">Search assessments</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="6.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="m14 14 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="Search assessments (e.g., stress, leadership, relationships...)"
          maxLength={80}
          autoComplete="off"
          enterKeyHint="search"
          className={styles.input}
        />
        {query && (
          <button type="button" className={styles.erase} onClick={() => setQuery('')} aria-label="Clear search">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="m1.5 1.5 9 9m0-9-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </label>

      <div className={styles.body}>
        <nav className={styles.areas} aria-labelledby="library-areas">
          <h2 id="library-areas" className={`t-eyebrow ${styles.areasTitle}`}>
            Browse by Category
          </h2>
          <ul className={styles.areaList}>
            <li>
              <button type="button" className={styles.area} aria-pressed={!area} onClick={() => setFilter({ area: null })}>
                {!area && <motion.span layoutId="library-area" className={styles.areaFill} transition={MOVE} />}
                <span className={styles.areaName}>All Assessments</span>
                <span className={styles.areaCount}>{ASSESSMENTS.length}</span>
              </button>
            </li>
            {SHELVES.map(shelf => {
              const active = area?.key === shelf.area.key
              return (
                <li key={shelf.area.key}>
                  <button
                    type="button"
                    className={styles.area}
                    aria-pressed={active}
                    onClick={() => setFilter({ area: shelf.area.key })}
                  >
                    {active && <motion.span layoutId="library-area" className={styles.areaFill} transition={MOVE} />}
                    <i className={styles.swatch} style={{ background: `var(--${shelf.area.tint})` }} />
                    <span className={styles.areaName}>{shelf.area.name}</span>
                    <span className={styles.areaCount}>{shelf.entries.length}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div ref={results} className={styles.results}>
          <h2 className="visually-hidden">Assessments by category</h2>
          <div className={styles.head}>
            <div className={styles.tabs} role="group" aria-label="Free or paid">
              {PRICES.map(tab => (
                <button
                  key={tab.key}
                  type="button"
                  className={styles.tab}
                  aria-pressed={price === tab.key}
                  onClick={() => setFilter({ price: tab.key })}
                >
                  {price === tab.key && <motion.span layoutId="library-tab" className={styles.tabFill} transition={MOVE} />}
                  <span>{tab.label}</span> <span>({tab.count})</span>
                </button>
              ))}
            </div>
            <div className={styles.summary}>
              <p className={styles.found} role="status">
                {filtered ? `${found} of ${ASSESSMENTS.length} assessments` : `${found} assessments`}
              </p>
              {filtered && (
                <button type="button" className={styles.clear} onClick={clear}>
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {found === 0 && (
            <div className={styles.empty}>
              <p className="t-h3">{searching ? `Nothing matches “${query.trim()}”` : 'Nothing matches these filters'}</p>
              <p className="t-body">
                Searched {area ? area.name : `all ${AREAS.length} areas`}
                {price !== 'all' && `, ${PRICES.find(tab => tab.key === price)?.label}`}. Try a shorter word, or clear the
                filters to see all {ASSESSMENTS.length} assessments.
              </p>
              <button type="button" className={styles.reset} onClick={clear}>
                Clear filters
              </button>
            </div>
          )}

          <AnimatePresence initial={false} mode="popLayout">
            {groups.map(group => {
              const key = group.area.key
              // One area, or a search, lists everything it has; the full library opens area by area.
              const open = Boolean(area) || searching || opened.includes(key)
              const rows = open ? group.items : group.items.slice(0, PREVIEW)
              const listId = `library-${key}`
              return (
                <motion.section
                  key={key}
                  layout="position"
                  className={styles.group}
                  style={{ '--tint': `var(--${group.area.tint})` } as React.CSSProperties}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={MOVE}
                >
                  <header className={styles.groupHead}>
                    <span className={styles.picture}>
                      <Illustration name={key} sizes="(max-width: 809px) 96px, 168px" />
                    </span>
                    <div className={styles.groupTitle}>
                      <h3 className="t-h3">{group.area.name}</h3>
                      {group.area.fullName !== group.area.name && <p className="t-small">{group.area.fullName}</p>}
                    </div>
                    <p className={styles.groupCount}>
                      {group.items.length === group.total ? group.total : `${group.items.length} of ${group.total}`} assessments
                    </p>
                  </header>
                  <ul id={listId} className={`${rowStyles.list} ${styles.rows}`}>
                    {/* No initial={false} here: motion passes it to every row inside, which would cancel the row's own entrance. */}
                    <AnimatePresence mode="popLayout">
                      {rows.map(({ assessment }) => (
                        <motion.li
                          key={assessment.slug}
                          // The row plays its own entrance as it comes into view; the item only moves and leaves.
                          layout="position"
                          exit={{ opacity: 0 }}
                          transition={MOVE}
                        >
                          <AssessmentRow assessment={assessment} />
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                  {!area && !searching && group.items.length > PREVIEW && (
                    <button
                      type="button"
                      className={styles.more}
                      aria-expanded={open}
                      aria-controls={listId}
                      onClick={() => setOpened(open ? opened.filter(item => item !== key) : [...opened, key])}
                    >
                      {open ? 'Show fewer' : `Show all ${group.items.length} in ${group.area.name}`}
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="m2 4.5 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  )}
                </motion.section>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  )
}
