import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import styles from './PhotoCard.module.css'

/**
 * A tall photograph that opens a page, after Fernway's path cards: label and number, title and one line on a dark
 * shade at the foot, and the photo leaning in on hover. The whole card is the link.
 */
export function PhotoCard({
  href,
  image,
  alt,
  label,
  number,
  title,
  text,
  facts,
  sizes,
}: {
  href: string
  image: StaticImageData
  alt: string
  label: string
  number: string
  title: string
  text: string
  /** Small pills under the text. */
  facts?: readonly string[]
  sizes: string
}) {
  return (
    <Link href={href} className={styles.card}>
      <Image src={image} alt={alt} fill sizes={sizes} className={styles.image} />
      <span className={styles.shade} aria-hidden="true" />
      <span className={styles.body}>
        <span className={styles.top}>
          <span>{label}</span>
          <span aria-hidden="true">{number}</span>
        </span>
        <span className={styles.title}>{title}</span>
        <span className={styles.text}>{text}</span>
        {facts && (
          <span className={styles.facts}>
            {facts.map(fact => (
              <span key={fact} className={styles.fact}>
                {fact}
              </span>
            ))}
            <span className={styles.go} aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M4 10 10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        )}
      </span>
    </Link>
  )
}
