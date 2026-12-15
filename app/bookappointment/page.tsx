import type { Metadata } from 'next'
import { Form } from '@/components/forms/Form'
import { Reveal } from '@/components/ui/Reveal'
import { spring } from '@/lib/motion'
import type { FieldConfig } from '@/lib/forms'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Book Appointment - Begin Your Journey — Schedule a Session',
  description:
    'Take the first step toward a better you. Choose your preferred specialist and find a time that fits your life. Your path to healing starts here.',
}

// docs/audit/shared-js.md §7d. Labels, placeholders and options are the original's, "What’s in you mind?" included.
const FIELDS: readonly FieldConfig[] = [
  { name: 'Name', label: 'Name *', type: 'text', required: true, placeholder: 'Your Name', autoComplete: 'name' },
  { name: 'Email', label: 'Email *', type: 'email', required: true, placeholder: 'Email Here', autoComplete: 'email' },
  {
    name: 'Services List',
    label: 'Services',
    type: 'select',
    options: [
      'Select…',
      'Individual Psychotherapy',
      'Couples Counseling',
      'Teen Support',
      'Family Dynamics Therapy',
      'Mindful Wellness',
      'Workplace Mental Health',
    ],
  },
  { name: 'Message', label: 'Message*', type: 'textarea', required: true, placeholder: 'What’s in you mind?' },
]

export default function BookAppointmentPage() {
  return (
    <main className={styles.page}>
      <div className={styles.section}>
        <div className={styles.heading}>
          <h1 className={`t-h1 ${styles.title}`}>Book Appointment</h1>
        </div>
        <div className={styles.formWrap}>
          <Reveal on="load" from={{ y: 170 }} transition={spring(27, 121, 0.3, 0.5)} className={`${styles.card} edge`}>
            <Form name="Book an appointment" fields={FIELDS} className={styles.form} labelClassName="t-h5" />
          </Reveal>
        </div>
      </div>
    </main>
  )
}
