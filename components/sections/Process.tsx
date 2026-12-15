import Image, { type StaticImageData } from 'next/image'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { TextEffect } from '@/components/ui/TextEffect'
import { spring } from '@/lib/motion'
import sayHello from '@/assets/images/process-say-hello.png'
import personalMap from '@/assets/images/process-personal-map.png'
import feelBetter from '@/assets/images/process-feel-better.png'
import styles from './Process.module.css'

// docs/audit/home-js.md, Process. Alt text is the original's, casing included.
const STEPS: { title: string; text: string; image: StaticImageData; alt: string }[] = [
  {
    title: 'Say Hello',
    text: 'A quick, friendly call to share your story and see how we can help.',
    image: sayHello,
    alt: 'Say Hello Illustration Image. first step of connect us',
  },
  {
    title: 'Your Personal Map',
    text: 'We’ll build a simple, personal path focused on what you need most.',
    image: personalMap,
    alt: 'Your personal Map Concept Illustration Image',
  },
  {
    title: 'Feel Better',
    text: 'Begin your sessions and learn daily habits to help you thrive.',
    image: feelBetter,
    alt: 'Feel Better Concept Illustration Image',
  },
]

// The three cards rise 40px together once half the row is visible.
const CARDS_IN = spring(80, 250)

export function Process() {
  return (
    <section className={styles.process}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <SectionTitle>Our Wellness Process</SectionTitle>
          <div className={styles.introText}>
            <TextEffect
              as="h2"
              text="Your Path to Better Mental Health"
              effect="headingBlur"
              className={`t-h2 ${styles.heading}`}
            />
            <p className={`t-body ${styles.subtitle}`}>
              We’ve simplified the journey to wellness. Start your healing process in three easy, guided steps
            </p>
          </div>
        </div>

        <Reveal from={{ y: 40 }} transition={CARDS_IN} amount={0.5} className={styles.row}>
          <ol className={styles.cards}>
            {STEPS.map((step, i) => (
              <li key={step.title} className={`${styles.card} edge`}>
                <span className={`${styles.badge} edge`}>
                  <span className={`t-lead ${styles.number}`}>{i + 1}</span>
                </span>
                <div className={styles.image}>
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 809.98px) calc(100vw - 36px), (max-width: 1199.98px) calc((100vw - 116px) / 3), 361px"
                    className={styles.cover}
                  />
                </div>
                <div className={styles.text}>
                  <h3 className={`t-h5 ${styles.title}`}>{step.title}</h3>
                  <p className={`t-small ${styles.description}`}>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
