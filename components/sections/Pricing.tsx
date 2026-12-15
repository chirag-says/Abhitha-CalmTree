import { SectionTitle } from '@/components/ui/SectionTitle'
import { TextEffect } from '@/components/ui/TextEffect'
import { Plans, type Plan } from './pricing/Plans'
import styles from './Pricing.module.css'

// docs/audit/home-js.md "Pricing", with the owner-approved fixes: Complete Wellness annual is $149 (source: "$1,49")
// and the annual label shows at every breakpoint (the phone source kept "Monthly").
const PLANS: readonly Plan[] = [
  {
    name: 'Personal Growth',
    tag: 'Basic',
    price: { monthly: '$99', annual: '$74' },
    features: [
      '2 Private Video Sessions',
      'Personal Wellness Map',
      'Unlimited Chat Support',
      'Daily Mindfulness Tools',
      'Secure Patient Dashboard',
      'Goal Tracking System',
      'Access to Resource Library',
      'Core hashtag research',
    ],
  },
  {
    name: 'Complete Wellness',
    tag: 'Popular',
    price: { monthly: '$199', annual: '$149' },
    features: [
      '4 Private Video Sessions',
      'Priority Therapist Matching',
      '24/7 Crisis Chat Support',
      'Family & Partner Options',
      'Guided Meditation Packs',
      'Monthly Specialist Review',
      'Advanced Habit Tracking',
      'Early Access to Workshops',
    ],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <SectionTitle>PRICING PLANS</SectionTitle>
          <div className={styles.titles}>
            <TextEffect as="h2" text="Invest in Your Inner Peace" effect="headingBlur" className={`t-h2 ${styles.title}`} />
            <p className={`t-body ${styles.intro}`}>
              Professional support designed to fit your life. Choose a path that feels right for you and start your
              transformation today
            </p>
          </div>
        </div>
        <Plans plans={PLANS} />
      </div>
    </section>
  )
}
