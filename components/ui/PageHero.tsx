import Image, { type StaticImageData } from 'next/image'
import { Eyebrow } from './Eyebrow'
import { HeldMedia } from './HeldMedia'
import { TextEffect } from './TextEffect'
import styles from './PageHero.module.css'

/** `cover`: a title longer than this many characters is set a size down, so it stays within about three lines. */
const LONG_TITLE = 28

/**
 * Opening band of an inner page. `layout` changes the composition so pages do not all open the same way:
 * `split` puts the art beside the copy, `center` stacks it under centred copy, `plain` has no art, `compact` is
 * `plain` at a smaller size for a page whose content has to show in the first screen (pricing).
 * `cover` is Fernway's page header (fernway.framer.website/experiences): a picture across the full width that holds
 * still as the page scrolls over it, the heading low on the left with any buttons under it, the lead at the foot of a
 * column on the right, and an optional paper strip of short points along its foot (Fernway's home page). Every cover's
 * picture is the same height, so the four pages that use it open alike.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  layout = 'split',
  art,
  image,
  focus,
  strip,
  stack = false,
  children,
}: {
  /** The small label over the heading. `cover` has none: its heading and picture name the page (Chirag, 2026-12-17). */
  eyebrow?: string
  /** `*word*` is set in the display italic. `\n` breaks the line. */
  title: string
  lead?: string
  layout?: 'split' | 'center' | 'plain' | 'compact' | 'cover'
  art?: React.ReactNode
  /** `cover`: the picture, and its `object-position` (the part kept when the band crops it). */
  image?: StaticImageData
  focus?: string
  /** `cover`: short points along the foot. */
  strip?: readonly string[]
  /** `cover`: heading, lead and buttons in one column on the left at every width, none on the right (Partners). */
  stack?: boolean
  /** Buttons, chips or figures under the lead. */
  children?: React.ReactNode
}) {
  if (layout === 'cover') {
    return (
      <section className={`on-forest ${styles.cover} ${title.length > LONG_TITLE ? styles.coverLong : ''} ${stack ? styles.coverStack : ''}`}>
        {image && (
          <HeldMedia className={styles.media}>
            <Image src={image} alt="" fill preload sizes="100vw" className={styles.image} style={{ objectPosition: focus }} />
            <span className={styles.shade} />
          </HeldMedia>
        )}
        <div className={`container ${styles.coverInner}`}>
          <TextEffect as="h1" text={title} effect="headingMount" className={`t-display ${styles.coverTitle}`} />
          {lead && <p className={styles.coverLead}>{lead}</p>}
          {children && <div className={`${styles.extra} ${styles.coverActions}`}>{children}</div>}
        </div>
        {strip && (
          <div className={styles.strip}>
            <ul className={`container ${styles.points}`} style={{ '--points': strip.length } as React.CSSProperties}>
              {strip.map(point => (
                <li key={point} className={styles.point}>
                  <span className={styles.pointIcon} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M4.6 9.4l2.9 2.9 5.9-6.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    )
  }

  return (
    <section className={`${styles.hero} ${styles[layout]}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <TextEffect as="h1" text={title} effect="headingMount" className={`t-display ${styles.title}`} />
          {lead && <p className={`t-lead ${styles.lead}`}>{lead}</p>}
          {children && <div className={styles.extra}>{children}</div>}
        </div>
        {art && layout !== 'plain' && layout !== 'compact' && <div className={styles.art}>{art}</div>}
      </div>
    </section>
  )
}
