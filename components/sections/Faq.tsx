import { Button } from '@/components/ui/Button'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { TextEffect } from '@/components/ui/TextEffect'
import { Accordion, type FaqItem } from './faq/Accordion'
import styles from './Faq.module.css'

// docs/audit/home-js.md "FAQ": questions and answers verbatim.
const ITEMS: readonly FaqItem[] = [
  {
    question: 'How do I get started?',
    answer: 'Just click "Say Hello" to book a free call. We’ll chat about your needs and find the right path for you.',
  },
  {
    question: 'Is my information private?',
    answer: 'Absolutely. We use secure, encrypted platforms to ensure your sessions and data stay 100% confidential.',
  },
  {
    question: 'Can I choose my own therapist?',
    answer: 'Yes. While we provide a recommendation based on your goals, the final choice is always yours.',
  },
  {
    question: 'Do you offer online sessions?',
    answer: 'Yes, we offer flexible video sessions so you can get help from the comfort of your own home.',
  },
  {
    question: 'How long is each session?',
    answer: 'Standard sessions typically last 45 to 50 minutes, depending on your personalized plan.',
  },
  {
    question: 'What if I’m not sure what I need?',
    answer: 'That’s perfectly okay. Our initial consultation is designed to help you figure out exactly where to start.',
  },
]

export function Faq() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.text}>
          <SectionTitle>FAQs</SectionTitle>
          <div className={styles.heading}>
            <TextEffect as="h2" text="Everything You Need to Know" effect="headingMount" className={`t-h2 ${styles.title}`} />
            {/* The original breaks this paragraph after "questions" at every width. */}
            <TextEffect
              text={'Find answers to common questions\nabout starting your journey with us.'}
              effect="lineMount"
              by="line"
              className={`t-body ${styles.intro}`}
            />
          </div>
          <Button href="/bookappointment">Book An Appointment</Button>
        </div>
        <div className={styles.listSlot}>
          <Accordion items={ITEMS} />
        </div>
      </div>
    </section>
  )
}
