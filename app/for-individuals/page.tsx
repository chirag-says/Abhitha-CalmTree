import type { Metadata } from 'next'
import Image from 'next/image'
import { AreaIndex } from '@/components/individuals/AreaIndex'
import { SamplePreview } from '@/components/individuals/SamplePreview'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { PhotoCard } from '@/components/ui/PhotoCard'
import { PhotoClose } from '@/components/ui/PhotoClose'
import { PhotoHero } from '@/components/ui/PhotoHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHead } from '@/components/ui/Section'
import { TextEffect } from '@/components/ui/TextEffect'
import { AREA_BY_KEY } from '@/lib/content/areas'
import { ASSESSMENTS } from '@/lib/content/assessments'
import { rise } from '@/lib/motion'
import burnout from '@/assets/art/photos/individuals-burnout.webp'
import career from '@/assets/art/photos/individuals-career.webp'
import close from '@/assets/art/photos/individuals-close.webp'
import hero from '@/assets/art/photos/individuals-hero.webp'
import reflect from '@/assets/art/photos/individuals-reflect.webp'
import relationship from '@/assets/art/photos/individuals-relationship.webp'
import styles from './individuals.module.css'

// Copy: calmtree.in /for-individuals (CONTENT.md §3.2). Section map and reworded headings: docs/calmtree/REDESIGN.md §4.1, §5.
const LEAD = 'Build inner strength and make more confident life and career choices.'

export const metadata: Metadata = {
  title: 'For Individuals',
  description: 'Know yourself better, build inner strength and make more confident life and career choices.',
}

const BENEFITS = ['Gain clarity on what matters', 'Build emotional resilience', 'Make better life & career choices', 'Grow at your own pace']

const INCLUDED = ['Your Reflection Profile', 'Key Insights & Patterns', 'Your Strengths & Growth Areas', 'Practical Suggestions']

const FREE = [
  { slug: 'burnout-risk-check', image: burnout, alt: 'A man at his desk late at night, his face in his hands beside an open laptop.' },
  { slug: 'relationship-health', image: relationship, alt: 'A couple talking over tea on a balcony at dusk.' },
  { slug: 'career-satisfaction', image: career, alt: 'A man at a work table leaning back, looking up at a wall of notes.' },
].map(card => ({ ...card, assessment: ASSESSMENTS.find(item => item.slug === card.slug)! }))

export default function ForIndividualsPage() {
  return (
    <main id="main">
      <PhotoHero image={hero} alt="A woman at home in the early morning, holding a cup of tea and looking out of the window." focus="70% 40%" strip={BENEFITS}>
        <div className={styles.heroCopy}>
          <Eyebrow className={styles.heroEyebrow}>For individuals</Eyebrow>
          <TextEffect as="h1" text="Know yourself *better.*" effect="headingMount" className={`t-display ${styles.heroTitle}`} />
          <p className={styles.heroLead}>{LEAD}</p>
          <div className={styles.heroActions}>
            <Button href="#free" variant="lime" size="lg" arrow>
              Start Free Assessments
            </Button>
            <Button href="/assessments" variant="outlineOnForest" size="lg">
              Explore Assessments
            </Button>
          </div>
        </div>
      </PhotoHero>

      <Section id="free">
        <SectionHead
          split
          eyebrow="Free to begin"
          title="Start with 3 *free* assessments"
          lead="Explore key aspects of yourself with three carefully chosen assessments. Each takes 3–5 minutes."
        >
          <Button href="/assessments?free=true" variant="outline" arrow>
            All free assessments
          </Button>
        </SectionHead>
        <ul className={styles.free}>
          {FREE.map(({ slug, image, alt, assessment }, index) => (
            // amount 0: on a phone the next card only peeks in from the side, and must show while it does.
            <Reveal as="li" key={slug} {...rise(index * 0.08)} amount={0}>
              <PhotoCard
                href={`/assessments/${slug}`}
                image={image}
                alt={alt}
                label={AREA_BY_KEY[assessment.area].name}
                number={String(index + 1).padStart(2, '0')}
                title={assessment.name}
                text={assessment.tagline}
                facts={['Free', '3–5 mins']}
                sizes="(max-width: 809px) 82vw, (max-width: 1199px) 45vw, 400px"
              />
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="forest">
        <div className={styles.included}>
          <Reveal {...rise()} amount={0.3} className={styles.includedCopy}>
            <Eyebrow>Every assessment</Eyebrow>
            <h2 className="t-h2">
              What you get with <em className="t-em">every</em> assessment
            </h2>
            <ul className={styles.items}>
              {INCLUDED.map(item => (
                <li key={item} className={styles.item}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <circle cx="9" cy="9" r="8.25" stroke="var(--lime)" strokeWidth="1.5" />
                    <path d="M5.4 9.2l2.4 2.4 4.8-5.2" stroke="var(--lime)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <Button href="/sample-result" variant="outlineOnForest" arrow>
              See a Sample Result
            </Button>
          </Reveal>
          <Reveal {...rise(0.1)} amount={0.2} className={styles.includedArt}>
            <div className={styles.photo}>
              <Image src={reflect} alt="A man on a sofa by the window, phone in hand and a notebook beside him, thinking." fill sizes="(max-width: 1199px) 90vw, 520px" />
            </div>
            <div className={styles.sample}>
              <SamplePreview />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHead split eyebrow="Ten areas" title="Explore our assessment *categories*" lead="100 assessments across ten areas of life.">
          <Button href="/assessments" variant="outline" arrow>
            Browse All Assessments
          </Button>
        </SectionHead>
        <AreaIndex />
      </Section>

      <PhotoClose
        image={close}
        alt="A cup of tea and an open notebook on a sunlit windowsill."
        title={
          <>
            Complete each assessment in <em className="t-em">3–5 minutes</em>
          </>
        }
        text="Get personalised insights you can use."
      >
        <Button href="/assessments" variant="lime" size="lg" arrow>
          Explore Assessments
        </Button>
      </PhotoClose>
    </main>
  )
}
