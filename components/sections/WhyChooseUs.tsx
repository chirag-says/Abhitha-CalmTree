import { SectionTitle } from '@/components/ui/SectionTitle'
import { TextEffect } from '@/components/ui/TextEffect'
import { WhyCards } from './why/WhyCards'
import styles from './WhyChooseUs.module.css'

export function WhyChooseUs() {
  return (
    <section className={styles.why}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <SectionTitle>Why Choose Us</SectionTitle>
          <div className={styles.introText}>
            <TextEffect as="h2" text="Expert Care With Total Privacy" effect="headingBlur" className={`t-h2 ${styles.heading}`} />
            <p className={`t-body ${styles.subtitle}`}>
              Professional care you can trust. We provide expert therapy and a safe, private space to help you find
              balance.
            </p>
          </div>
        </div>

        <WhyCards />
      </div>
    </section>
  )
}
