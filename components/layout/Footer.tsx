import Link from 'next/link'
import { FOOTER_BOTTOM, FOOTER_COLUMNS, isExternal, SITE, type FooterLink } from '@/lib/site'
import { LogoMark } from './Logo'
import styles from './Footer.module.css'

function FooterAnchor({ link, className }: { link: FooterLink; className?: string }) {
  return isExternal(link.href) ? (
    <a href={link.href} className={className}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  )
}

/** Columns, wording and the disclaimer line follow calmtree.in's footer (CONTENT.md §2d). */
export function Footer() {
  return (
    <footer className={`${styles.footer} on-forest`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.brandLink} aria-label="Calmtree home">
              <LogoMark size={36} />
              <span className={styles.brandWord}>{SITE.name}</span>
            </Link>
            <p className={styles.tagline}>{SITE.tagline}</p>
            <p className={`t-body ${styles.blurb}`}>{SITE.blurb}</p>
          </div>

          <nav className={styles.columns} aria-label="Footer">
            {FOOTER_COLUMNS.map(column => (
              <div key={column.title} className={styles.column}>
                <h2 className={styles.heading}>{column.title}</h2>
                <ul className={styles.list}>
                  {column.links.map(link => (
                    <li key={link.label}>
                      <FooterAnchor link={link} className={styles.link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className={`t-small ${styles.disclaimer}`}>{SITE.disclaimer}</p>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© 2026 Calmtree</p>
          <ul className={styles.bottomLinks}>
            {FOOTER_BOTTOM.map(link => (
              <li key={link.label}>
                <FooterAnchor link={link} className={styles.link} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Decorative: the name set very large and cut by the bottom edge. The real name is in the brand block.
          Drawn from CSS `content`, so it is not page text: tone-on-tone by design and not something to read. */}
      <div className={styles.wordmark} data-word={SITE.name} aria-hidden="true" />
    </footer>
  )
}
