'use client'

import { useId, useState } from 'react'
import { motion } from 'motion/react'
import { Icon } from '@/components/icons/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { spring } from '@/lib/motion'
import styles from '../Faq.module.css'

export type FaqItem = { question: string; answer: string }

// docs/audit/home-js.md "FAQ": items enter at threshold .5; open/close uses one spring for card, icon and answer.
const ENTER = spring(58, 400)
const TOGGLE = spring(60, 500)

/**
 * One open at a time; tapping the open item closes it. Closed, the original parks the answer 120px below the
 * question block (bottom: -120px) at opacity 0 and the card clips it; opening slides it up into place while the
 * card grows. `--shut` drives that slide: translate = (120px - answer height) at 1, 0 at 0. The answer's type swaps
 * with the state, as in the original: Open Sauce Two 16px while closed (invisible), the body preset while open.
 */
export function Accordion({ items }: { items: readonly FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const baseId = useId()

  return (
    <div className={styles.list}>
      {items.map((item, index) => {
        const isOpen = open === index
        const buttonId = `${baseId}-q${index}`
        const panelId = `${baseId}-a${index}`
        return (
          <Reveal key={item.question} from={{ opacity: 0, scale: 0.95, y: 18 }} transition={ENTER} amount={0.5} className={styles.item}>
            <div className={`${styles.card} edge`}>
              <h3 className={`t-h5 ${styles.question}`}>
                <button
                  type="button"
                  id={buttonId}
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className={styles.questionText}>{item.question}</span>
                  <motion.span
                    className={styles.icon}
                    initial={false}
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={TOGGLE}
                  >
                    <Icon name="plusSquare" size={12} color="var(--white)" weight={3.5} />
                  </motion.span>
                </button>
              </h3>
              <motion.div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                inert={!isOpen}
                className={styles.slot}
                initial={false}
                animate={isOpen ? { height: 'auto', marginTop: 12 } : { height: 0, marginTop: 0 }}
                transition={TOGGLE}
              >
                <motion.div
                  className={styles.answer}
                  initial={false}
                  animate={isOpen ? { opacity: 1, '--shut': 0 } : { opacity: 0, '--shut': 1 }}
                  transition={TOGGLE}
                >
                  <p className={`${styles.answerText} ${isOpen ? 't-body' : styles.answerShut}`}>{item.answer}</p>
                </motion.div>
              </motion.div>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
