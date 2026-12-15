import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { TextEffect } from '@/components/ui/TextEffect'
import { bouncy } from '@/lib/motion'
import { ServiceTabs } from './services/ServiceTabs'
import styles from './Services.module.css'

// The whole tabs block fades in as soon as any of it is visible (home-js.md Services: enter opacity 0, threshold 0).
const TABS_IN = bouncy(0, 1, 0.1)

export function Services() {
  return (
    <section id="service" className={styles.services}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <SectionTitle>Our Services</SectionTitle>
          <div className={styles.introText}>
            <TextEffect as="h3" text="How We Support You" effect="headingBlur" className={`t-h3 ${styles.heading}`} />
            <p className={`t-body ${styles.subtitle}`}>
              Professional mental health care tailored to your specific needs and goals.
            </p>
          </div>
        </div>

        <div className={styles.tabsSlot}>
          <Reveal from={{}} transition={TABS_IN} className={styles.reveal}>
            <ServiceTabs />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
