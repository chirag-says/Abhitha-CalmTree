'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { bouncy } from '@/lib/motion'
import styles from './SectionNav.module.css'

export type NavSection = { id: string; label: string }

const GLIDE = bouncy(0, 0.5)

/**
 * Contents of the report. The section crossing a line 40% down the viewport is the current one; between sections
 * the last one stays marked.
 */
export function SectionNav({ sections }: { sections: readonly NavSection[] }) {
  const [current, setCurrent] = useState(sections[0]?.id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id)
      },
      { rootMargin: '-40% 0px -60% 0px' },
    )
    for (const { id } of sections) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [sections])

  return (
    <nav aria-label="Report sections">
      <ol className={styles.list}>
        {sections.map(section => {
          const active = section.id === current
          return (
            <li key={section.id}>
              <a href={`#${section.id}`} className={styles.link} aria-current={active ? 'location' : undefined}>
                {active && <motion.span layoutId="result-nav-mark" className={styles.mark} transition={GLIDE} />}
                {section.label}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
