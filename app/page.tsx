import { Button } from '@/components/ui/Button'
import { Section, SectionHead } from '@/components/ui/Section'
import { About } from '@/components/home/About'
import { AreaMosaic } from '@/components/home/AreaMosaic'
import { Closing } from '@/components/home/Closing'
import { FreeAssessments } from '@/components/home/FreeAssessments'
import { GrowBand } from '@/components/home/GrowBand'
import { Hero } from '@/components/home/Hero'
import { HomeFaq } from '@/components/home/HomeFaq'
import { OrgTeaser } from '@/components/home/OrgTeaser'
import { SignalsTeaser } from '@/components/home/SignalsTeaser'
import { StepStack } from '@/components/home/StepStack'
import { TrustMarquee } from '@/components/home/TrustMarquee'
import { ORG_SIGNUP_HREF } from '@/lib/site'
import styles from './page.module.css'

// The four individual steps from calmtree.in /how-it-works (CONTENT.md §3.9).
const STEPS = [
  { title: 'Choose an Assessment', text: 'Pick from 100 self-reflection assessments across 10 life areas.' },
  { title: 'Take the Assessment', text: 'Answer a short set of questions (3–5 minutes).' },
  { title: 'Get Your Insights', text: 'Receive your personal reflection profile with strengths and growth areas.' },
  { title: 'Take Meaningful Steps', text: 'Use practical suggestions to build awareness and make better choices.' },
]

// Section order: docs/calmtree/PLAN.md §5.
export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <TrustMarquee />
      <About />
      <FreeAssessments />

      <Section id="areas">
        <div className={styles.areasHead}>
          <SectionHead eyebrow="Ten areas of life" title="Explore More on *Calmtree*" className={styles.areasTitle} />
          <Button href="/assessments" variant="outline" arrow>
            Browse All Assessments (100)
          </Button>
        </div>
        <AreaMosaic />
      </Section>

      <StepStack
        tone="deep"
        eyebrow="How Calmtree works"
        title="A simple, thoughtful process for *meaningful* insights."
        lead="Understand yourself better, gain clarity and take small, practical steps towards growth."
        steps={STEPS}
      />
      <GrowBand />
      <OrgTeaser />
      <SignalsTeaser />
      <HomeFaq />

      <Closing title="Ready to *begin?*" lead="Explore assessments for yourself or get your organisation started.">
        <Button href="/assessments" variant="forest" size="lg" arrow>
          Explore Assessments
        </Button>
        <Button href={ORG_SIGNUP_HREF} variant="paper" size="lg">
          Register Your Organisation
        </Button>
      </Closing>
    </main>
  )
}
