import type { Metadata } from 'next'
import { Accordion } from '@/components/ui/Accordion'
import { Button } from '@/components/ui/Button'
import { Magnet } from '@/components/ui/Magnet'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { TextEffect } from '@/components/ui/TextEffect'
import { FAQ_GROUPS } from '@/lib/content/faq'
import { GroupIndex } from './GroupIndex'
import styles from './faq.module.css'

// Copy: calmtree.in /faq (CONTENT.md §3.19); questions and answers come from lib/content/faq.
const LEAD = 'For individuals, for organisations, and about your data.'

export const metadata: Metadata = { title: 'Frequently asked questions', description: LEAD }

const GROUPS = FAQ_GROUPS.map(group => ({ ...group, id: group.title.toLowerCase().replaceAll(' ', '-') }))

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_GROUPS.flatMap(group => group.items).map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
}

export default function FaqPage() {
  return (
    <main id="main">
      {/* "<" is escaped so no string in the data can close the script element. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, '\\u003c') }} />

      <PageHero layout="plain" eyebrow="Frequently Asked Questions" title="Questions, answered *plainly.*" lead={LEAD} />

      <section className={styles.body}>
        <div className={`container ${styles.grid}`}>
          <GroupIndex groups={GROUPS.map(({ id, title, items }) => ({ id, title, count: items.length }))} />
          <div className={styles.groups}>
            {GROUPS.map((group, index) => (
              <section key={group.id} id={group.id} className={styles.group} aria-labelledby={`${group.id}-title`}>
                <h2 id={`${group.id}-title`} className={styles.groupTitle}>
                  <span className={styles.groupNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {group.title}
                </h2>
                <Accordion items={group.items} defaultOpen={index === 0 ? 0 : null} />
              </section>
            ))}
          </div>
        </div>
      </section>

      <Section tone="deep">
        <div className={styles.closing}>
          <TextEffect as="h2" text="Something not *covered?*" effect="headingBlur" className={`t-display ${styles.closingTitle}`} />
          <Magnet>
            <Button href="/contact" size="lg" arrow>
              Ask us
            </Button>
          </Magnet>
        </div>
      </Section>
    </main>
  )
}
