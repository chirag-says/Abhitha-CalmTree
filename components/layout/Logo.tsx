import Link from 'next/link'
import styles from './Logo.module.css'

/** The tree mark: a round canopy of three overlapping leaves on a short trunk. Drawn in code so it takes any colour. */
export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 29.500V20" stroke="var(--logo-trunk, var(--forest))" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="16" cy="11.500" r="8.500" fill="var(--logo-canopy, var(--lime))" />
      <circle cx="9.500" cy="16" r="5.500" fill="var(--logo-canopy, var(--lime))" />
      <circle cx="22.500" cy="16" r="5.500" fill="var(--logo-canopy, var(--lime))" />
      <path
        d="M16 22.500V14.500M16 20l-4.200-3.600M16 17.600l3.800-3.200"
        stroke="var(--logo-vein, var(--forest))"
        strokeWidth="1.800"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Mark and wordmark, linked home. `tone` sets the colours for the surface it sits on. */
export function Logo({
  tone = 'forest',
  className,
  onClick,
}: {
  /** `forest`: on a dark surface. `paper`: on a light one. */
  tone?: 'forest' | 'paper'
  className?: string
  onClick?: () => void
}) {
  return (
    <Link
      href="/"
      className={[styles.logo, styles[tone], className].filter(Boolean).join(' ')}
      onClick={onClick}
      aria-label="Calmtree home"
    >
      <LogoMark />
      <span className={styles.word}>Calmtree</span>
    </Link>
  )
}
