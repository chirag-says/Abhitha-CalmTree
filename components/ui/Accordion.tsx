'use client'

import { useId, useState } from 'react'
import { motion } from 'motion/react'
import { spring } from '@/lib/motion'
import styles from './Accordion.module.css'

export type AccordionItem = { question: string; answer: string }

const TOGGLE = spring(40, 380)

/** One open at a time; tapping the open item closes it. Rows are divided by hairlines, not boxed. */
export function Accordion({ items, defaultOpen = null }: { items: readonly AccordionItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const baseId = useId()

  return (
    <div className={styles.list}>
      {items.map((item, index) => {
        const isOpen = open === index
        const buttonId = `${baseId}-q${index}`
        const panelId = `${baseId}-a${index}`
        return (
          <div key={item.question} className={styles.item} data-open={isOpen}>
            <h3 className={styles.question}>
              <button
                type="button"
                id={buttonId}
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span>{item.question}</span>
                <motion.span className={styles.icon} initial={false} animate={{ rotate: isOpen ? 45 : 0 }} transition={TOGGLE} aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </motion.span>
              </button>
            </h3>
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={styles.panel}
              initial={false}
              animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
              transition={TOGGLE}
            >
              <p className={`t-body ${styles.answer}`}>{item.answer}</p>
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}
