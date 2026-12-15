import { Icon } from '@/components/icons/Icon'
import styles from './SectionTitle.module.css'

/** Dashed pill with the leaf icon above each section heading ("About MindCare", "Our Services", ...). */
export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={[styles.pill, 'edge', className].filter(Boolean).join(' ')}>
      <Icon name="leaf" size={20} color="var(--ink-80)" weight={1.5} />
      <span>{children}</span>
    </p>
  )
}
