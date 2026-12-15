'use client'

import Image, { type StaticImageData } from 'next/image'
import { useId, useRef, useState } from 'react'
import { Icon, type IconName } from '@/components/icons/Icon'
import { Button } from '@/components/ui/Button'
import individualImage from '@/assets/images/service-individual.png'
import couplesImage from '@/assets/images/service-couples.png'
import teenImage from '@/assets/images/service-teen.png'
import familyImage from '@/assets/images/service-family.png'
import mindfulImage from '@/assets/images/service-mindful.png'
import workplaceImage from '@/assets/images/service-workplace.png'
import styles from '../Services.module.css'

type Service = {
  tab: string
  icon: IconName
  title: string
  subtitle: string
  features: string[]
  image: StaticImageData
  alt: string
}

// docs/audit/home-js.md, Services "All 6 tabs". Copy and alt text are the original's, with the two owner-approved
// fixes: one "Divorce/Separation support" (listed twice in the source) and a single space in the Couples subtitle.
const SERVICES: Service[] = [
  {
    tab: 'Individual Psychotherapy',
    icon: 'house',
    title: 'Individual Therapy',
    subtitle: 'Personalized one-on-one sessions to navigate life’s complexities.',
    features: ['Anxiety management', 'Trauma-informed care', 'Depression support', 'Cognitive Behavioral Therapy', 'Emotional regulation', 'Long-term healing plans.'],
    image: individualImage,
    alt: 'Individual Psychotherapy Illustration Image one Women Siting on floor',
  },
  {
    tab: 'Couples Counseling',
    icon: 'airplane',
    title: 'Couples Counseling',
    subtitle: 'Strengthening bonds and improving communication for a partnership.',
    features: ['Conflict resolution', 'Effective communication tools', 'Trust rebuilding', 'Premarital counseling', 'Intimacy enhancement', 'Parenting alignment'],
    image: couplesImage,
    alt: 'Couples Counselling Illustration Image. Smiling Face a caple',
  },
  {
    tab: 'Teen Support',
    icon: 'acorn',
    title: 'Teen Support',
    subtitle: 'Specialized guidance for the unique challenges of growing up today.',
    features: ['Academic stress management', 'Peer pressure navigation', 'Social media boundaries', 'Self-harm prevention', 'Family dynamic support', 'Behavioral coaching'],
    image: teenImage,
    alt: 'Teen Support Illustration Image . One kids riding on bycycle',
  },
  {
    tab: 'Family Dynamics Therapy',
    icon: 'screencast',
    title: 'Family Therapy',
    subtitle: 'Healing the whole family unit through understanding and empathy',
    features: ['Sibling rivalry resolution', 'Intergenerational trauma', 'Boundary setting', 'Divorce/Separation support', 'Active listening training'],
    image: familyImage,
    alt: 'Happy Family Smiling Illustration image with two kids',
  },
  {
    tab: 'Mindful Wellness',
    icon: 'alien',
    title: 'Mindful Coaching',
    subtitle: 'Proactive strategies for daily balance and mental resilience.',
    features: ['Goal-setting workshops', 'Habit formation', 'Meditation guidance', 'Breathwork techniques', 'Work-life balance', 'Time management'],
    image: mindfulImage,
    alt: 'One women Practise mindfullness',
  },
  {
    tab: 'Workplace Mental Health',
    icon: 'lamp',
    title: 'Workplace Mental Health',
    subtitle: 'Empowering teams with the tools to thrive in high-pressure.',
    features: ['Burnout prevention', 'Leadership coaching', 'Team-building workshops', 'Conflict mediation', 'Mental health seminars', 'EAP (Employee Assistance)'],
    image: workplaceImage,
    alt: 'Workplace Mental Health Illustration Image. two people stresed on working station illustration',
  },
]

// Arrow keys move along the tab order (wrapping), Home/End jump to the ends; selection follows focus.
const KEY_STEP: Record<string, (index: number, last: number) => number> = {
  ArrowRight: (i, last) => (i === last ? 0 : i + 1),
  ArrowDown: (i, last) => (i === last ? 0 : i + 1),
  ArrowLeft: (i, last) => (i === 0 ? last : i - 1),
  ArrowUp: (i, last) => (i === 0 ? last : i - 1),
  Home: () => 0,
  End: (_, last) => last,
}

/** The six service tabs: content card and image above, tab links below. Starts on Individual; no auto-advance. */
export function ServiceTabs() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = KEY_STEP[event.key]
    if (!step) return
    event.preventDefault()
    const next = step(active, SERVICES.length - 1)
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className={styles.tabs}>
      <div className={styles.panel} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
        <div className={`${styles.imageFrame} edge`}>
          {SERVICES.map((item, index) => (
            <Image
              key={item.tab}
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 809px) calc(100vw - 16px), (max-width: 1199px) calc((100vw - 40px) * 0.45), 504px"
              className={`${styles.image} ${index === active ? styles.shown : ''}`}
            />
          ))}
        </div>

        {SERVICES.map(
          (item, index) =>
            index === active && (
              <div key={item.tab} className={`${styles.card} edge`}>
                <div className={styles.cardHead}>
                  <h4 className={`t-h4 ${styles.cardTitle}`}>{item.title}</h4>
                  <p className={`t-body ${styles.cardSubtitle}`}>{item.subtitle}</p>
                </div>
                <ul className={styles.features}>
                  {item.features.map(feature => (
                    <li key={feature} className={styles.feature}>
                      <Icon name="star" size={24} color="var(--green)" fillOpacity={0.5} weight={1.5} className={styles.featureIcon} />
                      <span className={`t-body ${styles.featureText}`}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button href="/bookappointment">Book An Appointment</Button>
              </div>
            ),
        )}
      </div>

      <div className={`${styles.tabList} edge`} role="tablist" aria-label="Our services" onKeyDown={onKeyDown}>
        {SERVICES.map((item, index) => {
          const selected = index === active
          return (
            <button
              key={item.tab}
              ref={node => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              className={`${styles.tab} ${selected ? styles.tabActive : ''} edge`}
              onClick={() => setActive(index)}
            >
              <Icon
                name={item.icon}
                size={24}
                color={selected ? 'var(--green)' : 'var(--ink)'}
                fillOpacity={selected ? 1 : 0}
                weight={1.5}
                className={styles.tabIcon}
              />
              <span className={`t-body ${styles.tabLabel}`}>{item.tab}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
