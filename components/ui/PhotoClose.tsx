import Image, { type StaticImageData } from 'next/image'
import { rise } from '@/lib/motion'
import { Reveal } from './Reveal'
import styles from './PhotoClose.module.css'

/**
 * The closing invitation, after Fernway's CTA card: a rounded photograph with the heading, one line and the action
 * set on it. The card rises into place as one block.
 */
export function PhotoClose({
  image,
  alt,
  focus = '50% 50%',
  title,
  text,
  children,
}: {
  image: StaticImageData
  alt: string
  focus?: string
  /** The heading; mark the emphasised words with `<em className="t-em">`. */
  title: React.ReactNode
  text: string
  /** The action. */
  children: React.ReactNode
}) {
  return (
    <section className={styles.close}>
      <div className="container">
        <Reveal {...rise()} className={styles.card}>
          <Image src={image} alt={alt} fill sizes="(max-width: 1320px) 100vw, 1240px" className={styles.image} style={{ objectPosition: focus }} />
          <span className={styles.shade} aria-hidden="true" />
          <div className={styles.copy}>
            <h2 className={`t-h2 ${styles.title}`}>{title}</h2>
            <p className={styles.text}>{text}</p>
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
