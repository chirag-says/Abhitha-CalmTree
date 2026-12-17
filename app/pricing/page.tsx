import type { Metadata } from 'next'
import { OrgCalculator } from '@/components/pricing/OrgCalculator'
import { OrgPriceTable } from '@/components/pricing/OrgPriceTable'
import { Plans } from '@/components/pricing/Plans'
import { Button } from '@/components/ui/Button'
import { Notes } from '@/components/ui/Notes'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHead } from '@/components/ui/Section'
import { ORG_INCLUDED } from '@/lib/content/organisations'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import { app, ORG_SIGNUP_HREF } from '@/lib/site'
import styles from './page.module.css'

// Copy: calmtree.in /pricing, /pricing/individuals and /pricing/organizations (CONTENT.md §3.6, §3.7, §3.8).
const INTRO = 'Start with free assessments, explore individual assessments or choose a category bundle.'

const ORG_FACTS = ['Four assessment rounds annually: Foundation Scan + 3 Quarterly Pulses', '10 Workplace Dimensions']

const TRUST = [
  { title: 'Secure & Private', text: 'Your data is protected and used only as stated.' },
  { title: 'Non-Clinical', text: 'For self-reflection, learning and workplace insights.' },
  { title: 'Evidence-Informed', text: 'Built on established psychological principles.' },
  { title: 'Practical & Actionable', text: 'Clear insights you can apply in real life and at work.' },
]

export const metadata: Metadata = {
  title: 'Pricing',
  description: INTRO,
}

export default function PricingPage() {
  return (
    <main id="main">
      {/* Compact opening (Chirag, 2026-12-17: the prices are in the first screen). The plans are already the
          individuals' section, so the opening links only to the organisations' prices further down. */}
      <PageHero eyebrow="Pricing" title="Simple, Transparent *Pricing*" lead={INTRO} layout="compact">
        <Button href="#organisations" variant="outline" size="sm" arrow>
          Pricing for Organisations
        </Button>
      </PageHero>

      <Section id="individuals" flush>
        <header className={styles.groupHead}>
          <h2 className="t-h3">For Individuals</h2>
          <p className="t-body">Explore, reflect and gain insights into what matters to you.</p>
        </header>
        <Plans />
        <div className={styles.planTerms}>
          <p>All prices are exclusive of applicable taxes (GST extra).</p>
          <p>
            No full-library pass. Purchases provide access according to the applicable{' '}
            <a href={app('/refunds')} className={styles.link}>
              product terms
            </a>
            .
          </p>
        </div>
      </Section>

      <Section id="organisations" tone="deep">
        <SectionHead
          title="For Organisations"
          lead="A structured workplace assessment programme to understand, track and improve team effectiveness."
        />

        <div className={styles.programme}>
          <div className={styles.about}>
            <ul className={styles.facts}>
              {ORG_FACTS.map(fact => (
                <li key={fact} className="t-h3">
                  {fact}
                </li>
              ))}
            </ul>
            <div className={styles.included}>
              <h3 className="t-h4">What’s Included</h3>
              <ul className={styles.includedList}>
                {ORG_INCLUDED.map(item => (
                  <li key={item}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3.5 8.4l3 3 6-6.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <OrgPriceTable
            caption="Prices by organisation size"
            sizeHeading="Organisation Size (Number of Employees)"
            priceHeading="Price per Assessment (per Employee)"
            annualHeading="Annual Programme Price (4 Rounds per Employee)"
          />
        </div>

        <Reveal from={{ opacity: 0, y: 48 }} transition={tween(0.9, EASE_OUT_QUINT)} amount={0.2}>
          <OrgCalculator className={styles.calculator} />
        </Reveal>

        <div className={styles.orgClose}>
          <div className={styles.orgActions}>
            <Button href={ORG_SIGNUP_HREF} arrow>
              Get Started
            </Button>
            <Button href="/contact?kind=demo" variant="outline">
              Request a Quote
            </Button>
          </div>
          <div className={styles.orgTerms}>
            <p>Minimum price per assessment: ₹150.</p>
            <p>Taxes extra (GST as applicable) on all prices.</p>
          </div>
        </div>
      </Section>

      <Section>
        <Notes items={TRUST} />
      </Section>
    </main>
  )
}
