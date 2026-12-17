import type { Metadata } from 'next'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Magnet } from '@/components/ui/Magnet'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHead } from '@/components/ui/Section'
import { TextEffect } from '@/components/ui/TextEffect'
import { bouncy, EASE_OUT_QUINT, tween } from '@/lib/motion'
import meadow from '@/assets/art/hero/meadow.webp'
import tree from '@/assets/art/hero/tree.webp'
import cover from '@/assets/art/scenes/partners-cover.webp'
import styles from './page.module.css'

// Copy: calmtree.in /partners (CONTENT.md §3.4). The live page publishes no terms, commission or process.
const INTRO =
  'Help organisations understand their people better while creating new business opportunities for your practice or business.'
const CONTACT_HREF = '/contact?kind=partner'

const WHO = ['HR & OD Consultants', 'Management Consultants', 'HR Tech & L&D Companies', 'Business Associations']

const WHY = [
  'Expand your service offerings',
  'Create new business opportunities',
  'Offer a scalable digital solution',
  'Build recurring revenue',
]

const OPTIONS = [
  { title: 'Referral Partner', text: 'Introduce organisations to Calmtree' },
  { title: 'Business Partner', text: 'Actively promote and generate customers' },
  { title: 'Implementation Partner', text: 'Support onboarding and adoption' },
]

export const metadata: Metadata = {
  title: 'Partners',
  description: INTRO,
}

export default function PartnersPage() {
  return (
    <main id="main">
      <PageHero layout="cover" eyebrow="Partner with us" title="Grow with *Calmtree.*" lead={INTRO} image={cover} focus="68% 38%">
        <Magnet>
          <Button href={CONTACT_HREF} variant="lime" size="lg" arrow>
            Become a Partner
          </Button>
        </Magnet>
        <Button href={CONTACT_HREF} variant="outlineOnForest" size="lg">
          Enquire Now
        </Button>
      </PageHero>

      <Section flush>
        <div className={styles.who}>
          <SectionHead title="Who can partner?" className={styles.whoHead} />
          <ul className={styles.pills}>
            {WHO.map((kind, i) => (
              <Reveal
                key={kind}
                as="li"
                className={styles.pillSlot}
                from={{ opacity: 0, y: 36, scale: 0.8 }}
                transition={bouncy(0.35, 0.9, i * 0.1)}
                amount={0.6}
              >
                <span className={styles.pill}>{kind}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="forest">
        <SectionHead title="Why partner with Calmtree?" />
        <ol className={styles.why}>
          {WHY.map((reason, i) => (
            <Reveal
              key={reason}
              as="li"
              className={styles.reason}
              from={{ opacity: 0, y: 32 }}
              transition={tween(0.9, EASE_OUT_QUINT, i * 0.08)}
              amount={0.5}
            >
              <span className={styles.reasonNumber} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={styles.reasonText}>{reason}</span>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead title="Partnership options" />
        <ul className={styles.options}>
          {OPTIONS.map((option, i) => (
            <Reveal
              key={option.title}
              as="li"
              className={styles.option}
              from={{ opacity: 0, y: 64 + i * 32 }}
              transition={tween(1, EASE_OUT_QUINT, i * 0.1)}
              amount={0.15}
            >
              <h3 className="t-h3">{option.title}</h3>
              <p className={`t-lead ${styles.optionText}`}>{option.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <section className={styles.closing}>
        <div className={`container ${styles.closingCopy}`}>
          <TextEffect
            as="h2"
            text="Let’s build stronger workplaces *together.*"
            effect="headingBlur"
            className={`t-display ${styles.closingTitle}`}
          />
          <Magnet>
            <Button href={CONTACT_HREF} size="lg" arrow>
              Become a Partner
            </Button>
          </Magnet>
        </div>
        <div className={styles.land} aria-hidden="true">
          <Image src={tree} alt="" sizes="(max-width: 809px) 46vw, 26vw" className={styles.landTree} />
          <Image src={meadow} alt="" sizes="100vw" className={styles.landMeadow} />
        </div>
      </section>
    </main>
  )
}
