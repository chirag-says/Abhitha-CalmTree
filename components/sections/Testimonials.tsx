import Image, { type StaticImageData } from 'next/image'
import { Icon } from '@/components/icons/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { TextEffect } from '@/components/ui/TextEffect'
import { spring } from '@/lib/motion'
import portrait01 from '@/assets/images/portrait-01.jpg'
import portrait02 from '@/assets/images/portrait-02.png'
import portrait03 from '@/assets/images/portrait-03.png'
import portrait04 from '@/assets/images/portrait-04.png'
import portrait05 from '@/assets/images/portrait-05.jpg'
import portrait06 from '@/assets/images/portrait-06.png'
import styles from './Testimonials.module.css'

type Review = {
  kind: 'text' | 'photo'
  name: string
  role: string
  quote: string
  photo: StaticImageData
  alt: string
}

// docs/audit/home-js.md, Testimonials. Text and photo cards alternate; alt text is the original's, typos included.
const REVIEWS: Review[] = [
  {
    kind: 'text',
    name: 'Sarah Miller',
    role: 'Graphic Designer',
    quote: '"I finally feel like myself again. The process was so simple and the support was real and human."',
    photo: portrait01,
    alt: 'Graphic Designer Testimonial Image 01',
  },
  {
    kind: 'photo',
    name: 'Jason Thorne',
    role: 'High School Teacher',
    quote:
      '"The matching call was a game-changer. They paired me with someone who actually understands my daily stress."',
    photo: portrait02,
    alt: 'High School Teacher Testimonial Image',
  },
  {
    kind: 'text',
    name: 'Elena Rodriguez',
    role: 'Software Engineer',
    quote: '"I felt heard from the very first session. It’s a truly safe, private space where I can just be myself."',
    photo: portrait03,
    alt: 'Software Engineer Testimonail Image',
  },
  {
    kind: 'photo',
    name: 'Marcus Davis',
    role: 'Real Estate Agent',
    quote: '"The scheduling is so easy. I can get the help I need without the usual stress of waiting or booking."',
    photo: portrait04,
    alt: 'Real Estate Agent Testimonial Image',
  },
  {
    kind: 'text',
    name: 'Chloe Watson',
    role: 'University Student',
    quote: '"I’ve learned tools that I use every single day. My anxiety is finally manageable and I feel in control."',
    photo: portrait05,
    alt: 'University Student Testimonial Image',
  },
  {
    kind: 'photo',
    name: 'Daniel Kim',
    role: 'CEO',
    quote:
      '"A warm, friendly team that actually cares. Every session feels like a step forward for my business and life."',
    photo: portrait06,
    alt: 'CEO Testimonial Image',
  },
]

// Each card rises 10px on its own once half of it is visible.
const CARD_IN = spring(58, 400, 1, 0.1)

function Stars() {
  return (
    <div className={styles.stars} role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" size={16} color="var(--lime)" weight={1.5} fillOpacity={1} />
      ))}
    </div>
  )
}

function TextCard({ review }: { review: Review }) {
  return (
    <article className={`${styles.textCard} edge`}>
      <div className={styles.user}>
        <div className={styles.avatar}>
          <Image src={review.photo} alt={review.alt} fill sizes="54px" className={styles.cover} />
        </div>
        <div className={styles.who}>
          <h3 className="t-h6">{review.name}</h3>
          <p className="t-body">{review.role}</p>
        </div>
      </div>
      <div className={styles.body}>
        <Stars />
        <blockquote className={`t-body ${styles.quote}`}>{review.quote}</blockquote>
      </div>
    </article>
  )
}

function PhotoCard({ review }: { review: Review }) {
  return (
    <article className={`${styles.photoCard} edge`}>
      <Image
        src={review.photo}
        alt={review.alt}
        fill
        sizes="(max-width: 809.98px) calc(100vw - 16px), (max-width: 1199.98px) calc((100vw - 52px) / 2), 387px"
        className={styles.cover}
      />
      <div className={styles.overlay}>
        <div className={styles.overlayText}>
          <Stars />
          <blockquote className={`t-body ${styles.quote} ${styles.light}`}>{review.quote}</blockquote>
          <div className={styles.byline}>
            <h3 className={`t-h6 ${styles.light} ${styles.name}`}>{review.name}</h3>
            <span className={styles.dot} aria-hidden="true" />
            <p className={`t-small ${styles.role}`}>{review.role}</p>
          </div>
        </div>
      </div>
      <div className={styles.blur} aria-hidden="true" />
    </article>
  )
}

export function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <SectionTitle>Testimonials</SectionTitle>
          <div className={styles.introText}>
            <TextEffect as="h2" text="Words From Our Community" effect="headingMount" className={`t-h2 ${styles.heading}`} />
            <TextEffect
              as="p"
              by="line"
              text="Discover how personalized care has helped our clients find balance, clarity, and a renewed sense of hope."
              effect="lineMount"
              className={`t-body ${styles.subtitle}`}
            />
          </div>
        </div>

        <ul className={styles.grid}>
          {REVIEWS.map(review => (
            <Reveal as="li" key={review.name} from={{ y: 10 }} transition={CARD_IN} amount={0.5} className={styles.cell}>
              {review.kind === 'text' ? <TextCard review={review} /> : <PhotoCard review={review} />}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
