import Image from 'next/image'
import { Form } from '@/components/forms/Form'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { TextEffect } from '@/components/ui/TextEffect'
import { spring } from '@/lib/motion'
import type { FieldConfig } from '@/lib/forms'
import supportImage from '@/assets/images/contact-support.png'
import styles from './HomeContact.module.css'

// docs/audit/shared-js.md §7b.
const FIELDS: readonly FieldConfig[] = [
  { name: 'Name', label: 'Name', type: 'text', required: true, placeholder: 'Your Name Here', autoComplete: 'name' },
  { name: 'Email', label: 'Email', type: 'email', required: true, placeholder: 'example@company.com', autoComplete: 'email' },
  { name: 'Message', label: 'Message', type: 'textarea', placeholder: 'Type here...' },
]

// The original plays this at page load on Row, Right and Form+Title, even though the section starts far below the fold.
const APPEAR = spring(27, 121, 0.3, 0.5)

/** Home "Contact Us": illustration on the left, form card on the right (stacked on phones, image first). */
export function HomeContact() {
  return (
    <section className={styles.contact} aria-label="Contact Us">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <SectionTitle>GET IN TOUCH</SectionTitle>
          <div className={styles.introText}>
            <TextEffect as="h2" text="We’re Here to Listen" effect="headingBlur" className={`t-h2 ${styles.heading}`} />
            <p className={`t-body ${styles.subtitle}`}>
              Have a question or ready to start? Reach out however you feel most comfortable. Our team is ready to
              support you.
            </p>
          </div>
        </div>

        <Reveal on="load" from={{ y: 170 }} transition={APPEAR} className={styles.row}>
          <div className={styles.split}>
            <Reveal on="load" from={{ y: 170 }} transition={APPEAR} className={styles.right}>
              <div className={`${styles.frame} edge`}>
                <Image
                  src={supportImage}
                  alt="Contact Us Illustration Image"
                  fill
                  sizes="(max-width: 809.98px) 96vw, (max-width: 1199.98px) 45vw, 560px"
                  className={styles.cover}
                />
              </div>
            </Reveal>
            <Reveal on="load" from={{ y: 170 }} transition={APPEAR} className={`${styles.card} edge`}>
              <Form name="Contact Us" fields={FIELDS} labelClassName="t-h6" />
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
