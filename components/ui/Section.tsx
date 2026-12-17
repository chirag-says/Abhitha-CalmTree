import { Eyebrow } from './Eyebrow'
import { TextEffect } from './TextEffect'
import styles from './Section.module.css'

export type Tone = 'paper' | 'deep' | 'forest'

/** A page band: vertical rhythm, background tone and the shared container. */
export function Section({
  id,
  tone = 'paper',
  flush = false,
  className,
  children,
}: {
  id?: string
  tone?: Tone
  /** Drop the top padding when the band follows one of the same tone closely. */
  flush?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      className={[styles.section, styles[tone], tone === 'forest' && 'on-forest', flush && styles.flush, className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="container">{children}</div>
    </section>
  )
}

/** Eyebrow pill, heading (words un-blur as it scrolls in; `*word*` is set italic) and an optional lead. */
export function SectionHead({
  eyebrow,
  title,
  lead,
  align = 'left',
  as = 'h2',
  className,
  children,
}: {
  eyebrow?: string
  title: string
  lead?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  className?: string
  /** Extra content under the lead, such as a link or buttons. */
  children?: React.ReactNode
}) {
  return (
    <header className={[styles.head, styles[align], className].filter(Boolean).join(' ')}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <TextEffect as={as} text={title} effect="headingBlur" className={as === 'h1' ? 't-display' : 't-h2'} />
      {lead && <p className={`t-lead ${styles.lead}`}>{lead}</p>}
      {children}
    </header>
  )
}
