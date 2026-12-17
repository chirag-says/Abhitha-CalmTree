import Image from 'next/image'
import Link from 'next/link'
import mark from '@/assets/brand/calmtree-mark.webp'
import styles from './Logo.module.css'

/** The Calmtree mark as calmtree.in shows it: its tree picture cropped to a circle (/brand/logo-176w.webp there). */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <Image
      src={mark}
      alt=""
      width={size}
      height={size}
      sizes={`${size}px`}
      className={[styles.mark, className].filter(Boolean).join(' ')}
    />
  )
}

/** Mark and wordmark, linked home. `tone` sets the wordmark colour for the surface it sits on. */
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
