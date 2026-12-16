'use client'

import { useId, useState } from 'react'
import { ORG_DIMENSIONS } from '@/lib/content/organisations'
import styles from './Dimensions.module.css'

/**
 * The ten workplace dimensions as a numbered index. Each row is a button: its line shows on hover, on keyboard
 * focus, and stays open after a tap or click (touch screens have no hover).
 */
export function Dimensions() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <ol className={styles.index}>
      {ORG_DIMENSIONS.map((dimension, index) => {
        const isOpen = open === index
        const lineId = `${baseId}-${index}`
        return (
          <li key={dimension.name} className={styles.row} data-open={isOpen}>
            <h3 className={styles.heading}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={lineId}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={styles.name}>{dimension.name}</span>
                <svg className={styles.plus} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </h3>
            <div className={styles.body}>
              <p id={lineId} className={styles.line}>
                {dimension.text}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
