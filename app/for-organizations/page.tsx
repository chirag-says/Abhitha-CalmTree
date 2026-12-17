import type { Metadata } from 'next'
import { Dimensions } from '@/components/organisations/Dimensions'
import { Programme } from '@/components/organisations/Programme'
import { OrgCalculator } from '@/components/pricing/OrgCalculator'
import { OrgPriceTable } from '@/components/pricing/OrgPriceTable'
import { Button } from '@/components/ui/Button'
import { Magnet } from '@/components/ui/Magnet'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHead } from '@/components/ui/Section'
import { TextEffect } from '@/components/ui/TextEffect'
import { ORG_BENEFITS, ORG_PRIVACY } from '@/lib/content/organisations'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import { ORG_SIGNUP_HREF } from '@/lib/site'
import cover from '@/assets/art/scenes/organisations-cover.webp'
import styles from './page.module.css'

// Copy: calmtree.in /for-organizations (CONTENT.md §3.3).
const INTRO =
  'A simple, evidence-informed programme to explore workplace patterns, track progress and identify areas for improvement.'

export const metadata: Metadata = {
  title: 'For Organisations',
  description: INTRO,
}

export default function ForOrganisationsPage() {
  return (
    <main id="main">
      <PageHero
        layout="cover"
        eyebrow="For organisations"
        title="Understand your workplace. Build stronger *teams*."
        lead={INTRO}
        image={cover}
        focus="65% 45%"
      >
        <Magnet>
          <Button href="#programme" variant="lime" size="lg" arrow className={styles.heroCta}>
            Explore Workplace Programme
          </Button>
        </Magnet>
      </PageHero>

      <section className={styles.benefits}>
        <ol className="container">
          {ORG_BENEFITS.map((benefit, index) => (
            <Reveal
              key={benefit.title}
              as="li"
              className={styles.benefit}
              style={{ '--i': index } as React.CSSProperties}
              from={{ opacity: 0, x: -56 }}
              transition={tween(0.9, EASE_OUT_QUINT, index * 0.08)}
              amount={0.4}
            >
              <span className={styles.benefitNumber} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2 className={styles.benefitTitle}>{benefit.title}</h2>
              <p className={`t-lead ${styles.benefitText}`}>{benefit.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <Programme />

      <Section>
        <SectionHead
          title="10 Workplace Dimensions We Assess"
          lead="A practical, well-rounded view of key factors that shape a healthy and high-performing workplace."
        />
        <Dimensions />
      </Section>

      <Section tone="deep">
        <SectionHead
          title="Simple, Transparent Pricing"
          lead="Per employee per assessment, with four rounds annually (Foundation + 3 Pulses)."
        />
        <div className={styles.pricing}>
          <div className={styles.rates}>
            <OrgPriceTable sizeHeading="Team Size (No. of Employees)" priceHeading="Price per Employee per Assessment" />
            <ul className={styles.terms}>
              <li>4 rounds annually</li>
              <li>GST extra</li>
            </ul>
          </div>
          <Reveal from={{ opacity: 0, y: 40, scale: 0.97 }} transition={tween(0.9, EASE_OUT_QUINT)} amount={0.2}>
            <OrgCalculator />
          </Reveal>
        </div>
      </Section>

      <section className={styles.close}>
        <div className={`container ${styles.closeInner}`}>
          <span className={styles.seven} aria-hidden="true">
            7
          </span>
          <div className={styles.closeCopy}>
            <TextEffect as="h2" text={ORG_PRIVACY.fact} effect="headingBlur" className="t-h2" />
            <p className={`t-lead ${styles.closeDetail}`}>{ORG_PRIVACY.detail}</p>
            <Magnet className={styles.closeAction}>
              <Button href={ORG_SIGNUP_HREF} size="lg" arrow className={styles.cta}>
                Get Started for Your Organisation
              </Button>
            </Magnet>
          </div>
        </div>
      </section>
    </main>
  )
}
