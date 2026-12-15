import type { Metadata } from 'next'
import Image from 'next/image'
import { Form } from '@/components/forms/Form'
import { Icon } from '@/components/icons/Icon'
import { SocialIcon, type SocialName } from '@/components/icons/SocialIcon'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { TextEffect } from '@/components/ui/TextEffect'
import { EASE_OUT_QUINT, spring, tween } from '@/lib/motion'
import type { FieldConfig } from '@/lib/forms'
import supportImage from '@/assets/images/contact-support.png'
import officeImage from '@/assets/images/contact-information.jpg'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Contact Us - Get in Touch — We’re Here to Listen',
  description:
    'Have a question or need guidance? Reach out to our supportive team anytime. We’re dedicated to providing the answers and care you deserve.',
}

// docs/audit/shared-js.md §7c and §8.
const FIELDS: readonly FieldConfig[] = [
  { name: 'Name', label: 'Name', type: 'text', placeholder: 'Your Name Here', autoComplete: 'name' },
  { name: 'Email', label: 'Email', type: 'email', required: true, placeholder: 'jane@framer.com', autoComplete: 'email' },
  { name: 'Message', label: 'Message', type: 'textarea', placeholder: 'Type here...' },
]

const CONTACTS = [
  { icon: 'phone', label: '+1 (555) 000-0000', href: 'tel:+15550000000' },
  { icon: 'envelope', label: 'hello@finex.com', href: 'mailto:hello@finex.com' },
  { icon: 'mapPin', label: 'LZ Amsterdam, Netherlands', href: 'https://maps.app.goo.gl/DZpkt9UaKmgLkQE78' },
] as const

const SOCIALS: { name: SocialName; label: string; href: string }[] = [
  { name: 'facebook', label: 'Facebook', href: 'https://facebook.com' },
  { name: 'linkedin', label: 'Linkedin', href: 'https://linkedin.com' },
  { name: 'instagram', label: 'Instagram', href: 'https://instagram.com' },
]

const APPEAR = spring(27, 121, 0.3, 0.5)
const RISE = tween(1, EASE_OUT_QUINT)

export default function ContactPage() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroWrap}>
          <div className={styles.intro}>
            <SectionTitle>GET IN TOUCH</SectionTitle>
            <div className={styles.introText}>
              <TextEffect as="h1" text="We’re Here to Listen" effect="headingBlur" className={`t-h1 ${styles.heading}`} />
              <p className={`t-body ${styles.subtitle}`}>
                Have a question or ready to start? Reach out however you feel most comfortable. Our team is ready to
                support you.
              </p>
            </div>
          </div>

          <Reveal on="load" from={{ y: 170 }} transition={APPEAR} className={styles.row}>
            <div className={styles.formRow}>
              <Reveal on="load" from={{ y: 170 }} transition={APPEAR} className={`${styles.card} edge`}>
                <Form name="Contact" fields={FIELDS} className={styles.form} labelClassName={styles.label} />
              </Reveal>
              <Reveal on="load" from={{ y: 170 }} transition={APPEAR} className={styles.right}>
                <div className={`${styles.frame} edge`}>
                  <Image
                    src={supportImage}
                    alt="Contact Us Illustration Image"
                    fill
                    priority
                    sizes="(max-width: 809px) 95vw, (max-width: 1199px) 48vw, 560px"
                    className={styles.cover}
                  />
                </div>
              </Reveal>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.info}>
        <div className={styles.infoRow}>
          <Reveal from={{ y: 40 }} transition={RISE} className={styles.infoImage}>
            <Image
              src={officeImage}
              alt="Contact Information Concept Illustration Image"
              fill
              sizes="(max-width: 809px) 95vw, 47vw"
              className={`${styles.cover} ${styles.top}`}
            />
          </Reveal>

          <div className={styles.left}>
            <div className={styles.leftTop}>
              <Reveal from={{ y: 40 }} transition={RISE} className={`${styles.titleBlock} edge`}>
                <h2 className={`t-h2 ${styles.infoHeading}`}>Contact Information</h2>
                <p className={`t-body ${styles.muted}`}>Have a question? We’re here to listen and help. Reach out anytime.</p>
              </Reveal>
              <Reveal from={{ y: 40 }} transition={RISE} className={styles.contact}>
                <h3 className="t-h6">Contact With Us</h3>
                <ul className={styles.contactList}>
                  {CONTACTS.map(item => (
                    <li key={item.href} className={styles.contactRow}>
                      <Icon name={item.icon} size={24} color="var(--ink-80)" weight={1} />
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className={`t-body ${styles.contactLink}`}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className={styles.socials}>
              <Reveal from={{ y: 40 }} transition={RISE} className={`${styles.socialsTitle} edge`}>
                <h3 className="t-h6">Follow us on Socials</h3>
              </Reveal>
              <ul className={styles.socialList}>
                {SOCIALS.map(social => (
                  // Two nested rises, as in the original: the button's container and the button root each enter from y 40.
                  <Reveal as="li" key={social.name} from={{ y: 40 }} transition={RISE}>
                    <Reveal from={{ y: 40 }} transition={RISE}>
                      <a href={social.href} target="_blank" rel="noopener noreferrer" className={`${styles.social} edge`}>
                        <SocialIcon name={social.name} className={styles.socialIcon} />
                        <span className="t-body">{social.label}</span>
                      </a>
                    </Reveal>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
