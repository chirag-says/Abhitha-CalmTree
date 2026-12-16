import styles from './Eyebrow.module.css'

/** The dashed pill above a heading, with a small leaf. Kept from the Mindcare section title. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={[styles.pill, className].filter(Boolean).join(' ')}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M2.5 11.5C2.5 6 6 2.5 11.5 2.5c0 5.5-3.5 9-9 9Zm0 0 5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{children}</span>
    </p>
  )
}
