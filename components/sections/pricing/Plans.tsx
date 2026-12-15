'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Icon } from '@/components/icons/Icon'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { bouncy, spring } from '@/lib/motion'
import styles from '../Pricing.module.css'

export type Plan = {
  name: string
  tag: string
  price: { monthly: string; annual: string }
  features: readonly string[]
}

type Period = 'monthly' | 'annual'

// docs/audit/home-js.md "Pricing": switcher spring {bounce .2, duration .4}; cards fade in at threshold .5.
const SWITCH = bouncy(0.2, 0.4)
const CARD_IN = spring(58, 340, 1, 0.1)

const OPTIONS: readonly { period: Period; label: string; className?: string }[] = [
  { period: 'monthly', label: 'Monthly', className: styles.monthly },
  { period: 'annual', label: 'Annually', className: styles.annual },
]

const PERIOD_LABEL: Record<Period, string> = { monthly: 'Monthly', annual: 'Year (Save 25%)' }

/** Monthly / Annually switcher and the two plan cards. */
export function Plans({ plans }: { plans: readonly Plan[] }) {
  const [period, setPeriod] = useState<Period>('monthly')

  return (
    <div className={styles.plans}>
      <div role="group" aria-label="Billing period" className={`${styles.switcher} edge`}>
        {OPTIONS.map(option => {
          const active = option.period === period
          return (
            <motion.button
              key={option.period}
              type="button"
              aria-pressed={active}
              className={`${styles.option} ${option.className}`}
              initial={false}
              animate={{ backgroundColor: active ? 'var(--lime)' : 'rgba(0, 0, 0, 0)' }}
              transition={SWITCH}
              onClick={() => setPeriod(option.period)}
            >
              {option.label}
            </motion.button>
          )
        })}
      </div>

      <div className={styles.cards}>
        {plans.map(plan => (
          <Reveal key={plan.name} from={{ opacity: 0 }} transition={CARD_IN} amount={0.5} className={styles.cardSlot}>
            <article className={styles.card}>
              <div className={`${styles.top} edge`}>
                <div className={styles.row}>
                  <div className={styles.name}>
                    <Icon name="userCircle" size={24} color="var(--ink)" weight={1.5} fillOpacity={1} />
                    <h3 className={`t-body ${styles.nameText}`}>{plan.name}</h3>
                  </div>
                  <span className={`t-small ${styles.tag}`}>{plan.tag}</span>
                </div>
                <p className={styles.price}>
                  <span className={`t-h3 ${styles.amount}`}>{plan.price[period]}</span>
                  <span className={styles.period}>
                    <span className={styles.periodText}>{PERIOD_LABEL[period]}</span>
                  </span>
                </p>
                <Button href="/contact" className={styles.cta}>
                  Contact Us
                </Button>
              </div>
              <div className={`${styles.bottom} edge`}>
                <h4 className={`t-h6 ${styles.featuresTitle}`}>Features included:</h4>
                <ul className={styles.features}>
                  {plan.features.map(feature => (
                    <li key={feature} className={styles.feature}>
                      <span className={styles.check}>
                        <Icon name="check" size={11} color="var(--white)" weight={3} />
                      </span>
                      <span className={`t-body ${styles.featureText}`}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
