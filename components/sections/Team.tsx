import Image, { type StaticImageData } from 'next/image'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { TextEffect } from '@/components/ui/TextEffect'
import { spring } from '@/lib/motion'
import portrait02 from '@/assets/images/portrait-02.png'
import portrait04 from '@/assets/images/portrait-04.png'
import portrait06 from '@/assets/images/portrait-06.png'
import portrait07 from '@/assets/images/portrait-07.png'
import portrait08 from '@/assets/images/portrait-08.png'
import portrait09 from '@/assets/images/portrait-09.png'
import { SocialButton } from './team/SocialButton'
import styles from './Team.module.css'

// docs/audit/home-js.md, Team. Every card links to the same three profiles; the alt text is the original's, typos included.
const MEMBERS: { name: string; degree: string; photo: StaticImageData }[] = [
  { name: 'Dr. Arlo Sterling', degree: 'PhD in Clinical Psychology', photo: portrait07 },
  { name: 'Julian Thorne', degree: 'MA in Counseling Psychology', photo: portrait06 },
  { name: 'Dr. Sarah Chen', degree: 'PsyD (Doctor of Psychology)', photo: portrait04 },
  { name: 'Dr. Rajesh Patel', degree: 'MS in Mental Health Counseling', photo: portrait02 },
  { name: 'Elena Vance', degree: 'MEd in Counseling', photo: portrait08 },
  { name: 'Dr. Robert Hales', degree: 'PhD in Neuropsychology', photo: portrait09 },
]

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: '/images/icon-instagram.svg' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: '/images/icon-linkedin.svg' },
  { label: 'X', href: 'https://x.com/', icon: '/images/icon-x.svg' },
]

// Cards fade in once half visible.
const CARD_IN = spring(58, 340, 1, 0.1)

export function Team() {
  return (
    <section className={styles.team}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <SectionTitle>Our Specialized Therapists</SectionTitle>
          <div className={styles.introText}>
            <TextEffect as="h2" text="Meet Your Support Circle" effect="headingBlur" className={`t-h2 ${styles.heading}`} />
            <p className={`t-body ${styles.subtitle}`}>
              A diverse team of certified professionals dedicated to walking beside you on your journey to wellness.
            </p>
          </div>
        </div>

        <ul className={styles.grid}>
          {MEMBERS.map(member => (
            <Reveal as="li" key={member.name} from={{}} transition={CARD_IN} amount={0.5} className={styles.cell}>
              <article className={`${styles.card} edge`}>
                <div className={styles.top}>
                  <div className={`${styles.avatar} edge`}>
                    <Image
                      src={member.photo}
                      alt="Ou Specialized Theropist Avatar Image"
                      fill
                      sizes="100px"
                      className={styles.photo}
                    />
                  </div>
                  <div className={styles.socials}>
                    {SOCIALS.map(social => (
                      <SocialButton key={social.label} {...social} />
                    ))}
                  </div>
                </div>
                <div className={`${styles.text} edge`}>
                  <h3 className={`t-h6 ${styles.center}`}>{member.name}</h3>
                  <p className={`t-small ${styles.center}`}>{member.degree}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
