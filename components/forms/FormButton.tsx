'use client'

import { motion } from 'motion/react'
import { RollText } from '@/components/ui/RollText'
import { spring } from '@/lib/motion'
import styles from './FormButton.module.css'

export type FormStatus = 'idle' | 'pending' | 'success' | 'error'

// Form Button variants, docs/audit/shared-js.md §6. Every state change uses the same spring.
const TRANSITION = spring(48, 400)
const VARIANTS = {
  idle: { filter: 'brightness(1)', backgroundColor: 'rgb(177, 217, 35)' },
  pending: { filter: 'brightness(0.9)', backgroundColor: 'rgb(177, 217, 35)' },
  success: { filter: 'brightness(0.9)', backgroundColor: 'rgb(177, 217, 35)' },
  error: { filter: 'brightness(1)', backgroundColor: 'rgba(255, 34, 68, 0.15)' },
  rest: {},
  hover: {},
}

export const STATUS_TEXT: Record<FormStatus, string> = {
  idle: '',
  pending: 'Sending your message.',
  success: 'Form Submitted!',
  error: 'Something went wrong',
}

export function FormButton({ status }: { status: FormStatus }) {
  const idle = status === 'idle'
  return (
    <motion.button
      type="submit"
      className={styles.button}
      data-status={status}
      aria-disabled={status === 'pending' || undefined}
      variants={VARIANTS}
      initial={false}
      animate={[status, 'rest']}
      whileHover={idle ? 'hover' : undefined}
      whileTap={idle ? { filter: 'brightness(0.85)' } : undefined}
      transition={TRANSITION}
    >
      {status === 'idle' && <RollText transition={TRANSITION}>Submit</RollText>}
      {status === 'pending' && <span className={styles.spinner} aria-hidden="true" />}
      {(status === 'success' || status === 'error') && <span className={styles.label}>{STATUS_TEXT[status]}</span>}
    </motion.button>
  )
}
