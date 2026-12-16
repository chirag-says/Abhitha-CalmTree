import styles from './template.module.css'

// A template re-mounts on every navigation, so each page plays this short rise as it arrives. The animation is
// CSS-only and leaves no transform behind, which keeps `position: sticky` and fixed children working afterwards.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className={styles.enter}>{children}</div>
}
