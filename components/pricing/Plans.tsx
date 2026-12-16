import { AreaEmblem } from '@/components/ui/AreaEmblem'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { AREA_BY_KEY, type AreaKey } from '@/lib/content/areas'
import { PRICE } from '@/lib/content/assessments'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import styles from './Plans.module.css'

// Titles, lines, prices and buttons: calmtree.in /pricing (CONTENT.md §3.6). The two short points under each
// plan are that plan's lines on /pricing/individuals (§3.7).
const PLANS = [
  {
    key: 'free',
    title: '10 Free Assessments',
    text: 'Try them at no cost to experience Calmtree.',
    price: 'Free',
    tax: null,
    points: ['10 introductory assessments', 'Explore Calmtree at no cost'],
    cta: 'Start Free',
    href: '/assessments?free=true',
  },
  {
    key: 'single',
    title: 'Single Assessment',
    text: 'Choose any assessment from our library of 100.',
    price: PRICE.single,
    tax: 'GST extra',
    points: ['One assessment of your choice', 'Personal insights and next steps'],
    cta: 'Buy Assessment',
    href: '/assessments',
  },
  {
    key: 'bundle',
    title: 'Category Bundle',
    text: 'Get all 9–11 assessments in a category (e.g., Relationships, Workplace, Leadership).',
    price: PRICE.bundle,
    tax: 'GST extra',
    points: ['One full assessment category', 'Approx. 9–11 assessments'],
    cta: 'Buy Category',
    href: '/assessments',
  },
] as const

// The three categories the bundle's own line names as examples.
const BUNDLE_EXAMPLES: readonly AreaKey[] = ['relationships', 'workplace', 'leadership']

/** The three individual plans. The bundle is the featured one: a raised forest panel; the other two differ from it and from each other. */
export function Plans() {
  return (
    <ul className={styles.plans}>
      {PLANS.map((plan, index) => {
        const featured = plan.key === 'bundle'
        return (
          <Reveal
            key={plan.key}
            as="li"
            className={[styles.plan, styles[plan.key], featured && 'on-forest'].filter(Boolean).join(' ')}
            from={featured ? { opacity: 0, y: 72, scale: 0.95 } : { opacity: 0, y: 48 }}
            transition={tween(1, EASE_OUT_QUINT, index * 0.12)}
            amount={0.2}
          >
            {featured && (
              <div className={styles.examples} aria-hidden="true">
                {BUNDLE_EXAMPLES.map(area => (
                  <span key={area} className={styles.example} style={{ background: `var(--${AREA_BY_KEY[area].tint})` }}>
                    <AreaEmblem area={area} size={52} />
                  </span>
                ))}
              </div>
            )}
            <h3 className={styles.title}>{plan.title}</h3>
            <p className={styles.price}>
              <span className={styles.amount}>
                {plan.price.startsWith('₹') ? (
                  <>
                    <span className={styles.sign}>₹</span>
                    {plan.price.slice(1)}
                  </>
                ) : (
                  plan.price
                )}
              </span>
              {plan.tax && <span className={styles.tax}>{plan.tax}</span>}
            </p>
            <p className={`t-body ${styles.text}`}>{plan.text}</p>
            <ul className={styles.points}>
              {plan.points.map(point => (
                <li key={point}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3.5 8.4l3 3 6-6.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
            <Button href={plan.href} variant={featured ? 'lime' : plan.key === 'free' ? 'forest' : 'outline'} arrow={featured} className={styles.action}>
              {plan.cta}
            </Button>
          </Reveal>
        )
      })}
    </ul>
  )
}
