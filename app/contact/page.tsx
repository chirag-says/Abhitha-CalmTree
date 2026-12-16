import type { Metadata } from 'next'
import { Scene } from '@/components/ui/Scene'
import { ContactForm, type ReasonKey } from '@/components/contact/ContactForm'
import { Button } from '@/components/ui/Button'
import { Magnet } from '@/components/ui/Magnet'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { TextEffect } from '@/components/ui/TextEffect'
import { SIGNUP_HREF } from '@/lib/site'
import styles from './contact.module.css'

// Copy: calmtree.in /contact (CONTENT.md §3.21). "Book a Discovery Call" is left out: the live button does
// nothing and there is no booking service behind it.
const LEAD =
  'Have a question, need support, or want to explore Calmtree for your organisation? Reach out to us — we’d love to hear from you.'

export const metadata: Metadata = { title: 'Contact Calmtree', description: LEAD }

// The live site's `?kind=` values and the reason each one pre-selects (CONTENT.md §5d).
const REASON_BY_KIND: Record<string, ReasonKey> = { partner: 'partnerships', demo: 'organisation' }

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { kind } = await searchParams
  const initialReason = (typeof kind === 'string' && REASON_BY_KIND[kind]) || 'general'

  return (
    <main id="main">
      <PageHero
        eyebrow="Contact Calmtree"
        title="Talk to Us. We’re Here to *Help.*"
        lead={LEAD}
        art={
          <div className={styles.post} aria-hidden="true">
            <div className={styles.under} />
            <div className={styles.card}>
              <Scene className={styles.view} frame={300} priority birds />
              <div className={styles.back}>
                <div className={styles.stamp}>
                  <svg viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 11.5C2.5 6 6 2.5 11.5 2.5c0 5.5-3.5 9-9 9Zm0 0 5-5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <svg className={styles.postmark} viewBox="0 0 90 40" fill="none">
                  <path d="M2 8c7-6 14 6 21 0s14 6 21 0 14 6 21 0 14 6 21 0M2 20c7-6 14 6 21 0s14 6 21 0 14 6 21 0 14 6 21 0M2 32c7-6 14 6 21 0s14 6 21 0 14 6 21 0 14 6 21 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                <div className={styles.lines}>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
        }
      >
        <ul className={styles.chips}>
          <li className={styles.chip}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M9 15.2S2.8 11.6 2.8 7.2a3.300 3.300 0 0 1 6.200-1.600 3.300 3.300 0 0 1 6.200 1.600c0 4.400-6.200 8-6.200 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            Friendly Support
          </li>
          <li className={styles.chip}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <rect x="3.5" y="8" width="11" height="7.5" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M6 8V5.800a3 3 0 0 1 6 0V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Confidential &amp; Secure
          </li>
        </ul>
      </PageHero>

      <Section tone="forest" id="message">
        <ContactForm initialReason={initialReason} />
      </Section>

      <section className={styles.rest}>
        <div className="container">
          <div className={styles.quick}>
            <div>
              <h2 className="t-h3">Have a Quick Question?</h2>
              <p className="t-body">Check our FAQs for quick answers.</p>
            </div>
            <Button href="/faq" variant="outline" arrow>
              View FAQs
            </Button>
          </div>

          <div className={styles.closing}>
            <TextEffect
              as="h2"
              text="Let’s Create More Self-Aware Individuals and *Healthier* *Workplaces.*"
              effect="headingBlur"
              className={`t-h2 ${styles.closingTitle}`}
            />
            <Magnet>
              <Button href={SIGNUP_HREF} size="lg" arrow>
                Get Started with Calmtree
              </Button>
            </Magnet>
          </div>
        </div>
      </section>
    </main>
  )
}
