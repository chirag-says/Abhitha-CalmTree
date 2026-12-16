import { Eyebrow } from './Eyebrow'
import { TextEffect } from './TextEffect'
import styles from './PageHero.module.css'

/**
 * Opening band of an inner page. `layout` changes the composition so pages do not all open the same way:
 * `split` puts the art beside the copy, `center` stacks it under centred copy, `plain` has no art.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  layout = 'split',
  art,
  children,
}: {
  eyebrow: string
  /** `*word*` is set in the display italic. `\n` breaks the line. */
  title: string
  lead?: string
  layout?: 'split' | 'center' | 'plain'
  art?: React.ReactNode
  /** Buttons, chips or figures under the lead. */
  children?: React.ReactNode
}) {
  return (
    <section className={`${styles.hero} ${styles[layout]}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <TextEffect as="h1" text={title} effect="headingMount" className={`t-display ${styles.title}`} />
          {lead && <p className={`t-lead ${styles.lead}`}>{lead}</p>}
          {children && <div className={styles.extra}>{children}</div>}
        </div>
        {art && layout !== 'plain' && <div className={styles.art}>{art}</div>}
      </div>
    </section>
  )
}
