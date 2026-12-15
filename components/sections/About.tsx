import Image from 'next/image'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { TextEffect } from '@/components/ui/TextEffect'
import aboutImage from '@/assets/images/about-tree.png'
import { Counter } from './about/Counter'
import styles from './About.module.css'

const PILLARS = [
  {
    title: 'Our Mission',
    text: 'To bridge the gap between clinical expertise and everyday life through compassionate, personalized support.',
  },
  {
    title: 'Our Vision',
    text: 'A world where everyone has a clear, supported path to emotional balance and lasting peace.',
  },
  {
    title: 'Our Values',
    text: 'We lead with empathy, protect your privacy like our own, and focus on growth that actually lasts.',
  },
]

// docs/audit/home-js.md "Counters".
const STATS = [
  { value: 25, suffix: 'K+', label: 'Total Sessions' },
  { value: 20, suffix: '+', label: 'Qualified Therapists' },
  { value: 12, suffix: 'K+', label: 'People Got Help' },
]

export function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <SectionTitle>About MindCare</SectionTitle>
          <div className={styles.introText}>
            <TextEffect as="h2" text="Made for Humans, by Humans" effect="headingBlur" className={`t-h2 ${styles.heading}`} />
            <p className={`t-body ${styles.lead}`}>
              We believe mental health care should be as natural and accessible as a conversation with a friend.
            </p>
          </div>
        </div>

        <div className={styles.story}>
          <div className={styles.imageWrap}>
            <div className={`${styles.imageFrame} edge`}>
              <Image
                src={aboutImage}
                alt="About MindCare Image illustration. Two People one about us tree "
                fill
                sizes="(max-width: 809.98px) 96vw, (max-width: 1199.98px) 46vw, 540px"
                className={styles.cover}
              />
            </div>
          </div>
          <div className={styles.pillars}>
            {PILLARS.map(pillar => (
              <div key={pillar.title} className={styles.pillar}>
                <h3 className={`t-h5 ${styles.pillarText}`}>{pillar.title}</h3>
                <p className={`t-small ${styles.pillarText} ${styles.muted}`}>{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.stats}>
          <ul className={styles.counters}>
            {STATS.map(stat => (
              <li key={stat.label} className={styles.counter}>
                <span className="visually-hidden">
                  {stat.value}
                  {stat.suffix} {stat.label}
                </span>
                <span className={styles.figure} aria-hidden="true">
                  <Counter value={stat.value} className={styles.number} />
                  <span className={`t-h2 ${styles.suffix}`}>{stat.suffix}</span>
                </span>
                <span className={styles.caption} aria-hidden="true">
                  <span className={`t-lead ${styles.captionText}`}>{stat.label}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className={styles.closing}>
            <p className={`t-h3 ${styles.closingText}`}>The world&apos;s largest therapy service. 100% online.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
