'use client'

import { useEffect, useState } from 'react'
import styles from './faq.module.css'

export type GroupLink = { id: string; title: string; count: number }

/** The list of FAQ groups. It stays in view beside the questions on desktop and marks the group being read. */
export function GroupIndex({ groups }: { groups: readonly GroupLink[] }) {
  const [active, setActive] = useState(groups[0]?.id)

  useEffect(() => {
    // A group counts as "being read" while it crosses a band a third of the way down the viewport.
    const observer = new IntersectionObserver(
      entries => {
        const entered = entries.find(entry => entry.isIntersecting)
        if (entered) setActive(entered.target.id)
      },
      { rootMargin: '-34% 0px -64% 0px' },
    )
    for (const group of groups) {
      const section = document.getElementById(group.id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [groups])

  return (
    <nav className={styles.index} aria-label="Question groups">
      <ol>
        {groups.map((group, position) => (
          <li key={group.id}>
            <a href={`#${group.id}`} className={styles.indexLink} aria-current={active === group.id ? 'true' : undefined}>
              <span className={styles.indexNumber} aria-hidden="true">
                {String(position + 1).padStart(2, '0')}
              </span>
              <span>{group.title}</span>
              <span className={styles.indexCount}>
                {group.count}
                <span className="visually-hidden"> questions</span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
