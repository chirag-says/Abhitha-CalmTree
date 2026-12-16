import Link from 'next/link'
import type { Tint } from '@/lib/content/areas'
import styles from './TintCard.module.css'

/**
 * The site's one card for an assessment or an area: a tinted panel, an optional illustration set inside it, a serif
 * title, a line of text, and a "Learn more" pill with a dark arrow square. The whole card is the link.
 * `children` are extra layers drawn behind the content (the area tiles' pointer light).
 */
export function TintCard({
  href,
  tint,
  title,
  text,
  meta,
  badge,
  art,
  action = 'Learn more',
  prefetch,
  className,
  children,
  ...rest
}: {
  href: string
  tint: Tint
  title: string
  text?: string
  /** A quiet note beside the action, such as "3–5 mins" or "10 assessments". */
  meta?: string
  /** A short label on the title line, such as "Free". */
  badge?: string
  /** The picture, already sized by its own component. */
  art?: React.ReactNode
  action?: string
  prefetch?: false
  className?: string
  children?: React.ReactNode
} & Omit<React.ComponentProps<typeof Link>, 'href' | 'className' | 'children' | 'prefetch' | 'title'>) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={[styles.card, className].filter(Boolean).join(' ')}
      style={{ '--tint': `var(--${tint})` } as React.CSSProperties}
      {...rest}
    >
      {children}
      {art && <span className={styles.art}>{art}</span>}
      <span className={styles.body}>
        <span className={styles.title}>
          {title}
          {badge && <span className={styles.badge}>{badge}</span>}
        </span>
        {text && <span className={styles.text}>{text}</span>}
      </span>
      <span className={styles.foot}>
        <span className={styles.action}>
          {action}
          <span className={styles.square} aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
        {meta && <span className={styles.meta}>{meta}</span>}
      </span>
    </Link>
  )
}
