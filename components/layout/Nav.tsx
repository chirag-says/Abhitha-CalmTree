'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { Button } from '@/components/ui/Button'
import { AREAS, areaHref } from '@/lib/content/areas'
import { EASE_OUT_QUINT, tween } from '@/lib/motion'
import { ASSESSMENT_MENU, LOGIN_HREF, NAV_LINKS, SIGNUP_HREF } from '@/lib/site'
import { Logo } from './Logo'
import styles from './Nav.module.css'

const ASSESSMENT_PATHS = ['/assessments', '/how-it-works', '/approach', '/sample-result']
const PANEL = tween(0.35, EASE_OUT_QUINT)
const SHEET = tween(0.5, EASE_OUT_QUINT)

/** The hand-drawn stroke under the current page's link. */
function Squiggle() {
  return (
    <svg className={styles.squiggle} viewBox="0 0 64 8" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 5.5C11 2 20 7.5 31 4.5S52 2.5 62 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={styles.chevron} data-open={open} width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const panelButton = useRef<HTMLButtonElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  const inAssessments = ASSESSMENT_PATHS.some(path => pathname.startsWith(path))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeAll = useCallback(() => {
    setPanelOpen(false)
    setSheetOpen(false)
  }, [])

  // The sheet covers the page: nothing behind it scrolls or takes focus while it is open.
  useEffect(() => {
    const behind = document.querySelectorAll<HTMLElement>('main, footer')
    behind.forEach(element => (element.inert = sheetOpen))
    document.documentElement.style.overflow = sheetOpen ? 'hidden' : ''
    return () => {
      behind.forEach(element => (element.inert = false))
      document.documentElement.style.overflow = ''
    }
  }, [sheetOpen])

  useEffect(() => {
    if (!panelOpen && !sheetOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (sheetOpen) menuButton.current?.focus()
      else panelButton.current?.focus()
      closeAll()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panelOpen, sheetOpen, closeAll])

  // Leaving the phone layout closes the sheet, so the page is never left locked behind a hidden sheet.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1200px)')
    const onChange = () => desktop.matches && setSheetOpen(false)
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  // True while the panel is open because the mouse arrived over the button, with no click yet.
  const openedByHover = useRef(false)

  const openPanel = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    if (!panelOpen) openedByHover.current = true
    setPanelOpen(true)
  }
  // The mouse reaches the button before it clicks it, so that first click must keep the hover-opened panel open;
  // a keyboard press, a tap or a second click toggles as usual.
  const togglePanel = () => {
    const keep = openedByHover.current
    openedByHover.current = false
    setPanelOpen(open => keep || !open)
  }
  const closePanelSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setPanelOpen(false), 160)
  }

  return (
    <header className={styles.wrap} data-scrolled={scrolled} data-sheet={sheetOpen}>
      <div className={styles.frame} onMouseLeave={closePanelSoon}>
        <nav className={styles.bar} aria-label="Main">
          <Logo tone="forest" className={styles.logo} onClick={closeAll} />

          <ul className={styles.links}>
            <li onMouseEnter={openPanel}>
              <button
                ref={panelButton}
                type="button"
                className={styles.link}
                data-active={inAssessments}
                aria-expanded={panelOpen}
                aria-controls="assessments-panel"
                onClick={togglePanel}
              >
                Assessments
                <Chevron open={panelOpen} />
                {inAssessments && <Squiggle />}
              </button>
            </li>
            {NAV_LINKS.map(link => {
              const active = pathname.startsWith(link.href)
              return (
                <li key={link.href} onMouseEnter={closePanelSoon}>
                  <Link
                    href={link.href}
                    className={styles.link}
                    data-active={active}
                    aria-current={active ? 'page' : undefined}
                    onClick={closeAll}
                  >
                    {link.label}
                    {active && <Squiggle />}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className={styles.actions}>
            <a href={LOGIN_HREF} className={styles.login}>
              Log In
            </a>
            <Button href={SIGNUP_HREF} variant="lime" size="sm">
              Get Started
            </Button>
          </div>

          <button
            ref={menuButton}
            type="button"
            className={styles.menuButton}
            aria-label={sheetOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={sheetOpen}
            aria-controls="site-menu"
            onClick={() => setSheetOpen(open => !open)}
          >
            <span aria-hidden="true">{sheetOpen ? 'Close' : 'Menu'}</span>
            <span className={styles.bars} data-open={sheetOpen} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </nav>

        <AnimatePresence>
          {panelOpen && (
            <motion.div
              id="assessments-panel"
              className={styles.panel}
              initial={{ opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.99 }}
              transition={PANEL}
              onMouseEnter={openPanel}
            >
              <ul className={styles.panelMenu}>
                {ASSESSMENT_MENU.map(item => (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.panelItem} onClick={closeAll}>
                      <span className={styles.panelLabel}>{item.label}</span>
                      <span className={styles.panelNote}>{item.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className={styles.panelAreas}>
                <p className={`t-eyebrow ${styles.panelHeading}`}>Ten areas of life</p>
                <ul className={styles.areaGrid}>
                  {AREAS.map(area => (
                    <li key={area.key}>
                      <Link href={areaHref(area.key)} className={styles.areaLink} onClick={closeAll}>
                        <span className={styles.areaDot} style={{ background: `var(--${area.tint})` }} aria-hidden="true" />
                        {area.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            id="site-menu"
            className={`${styles.sheet} on-forest`}
            data-lenis-prevent
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={SHEET}
          >
            <motion.ul
              className={styles.sheetLinks}
              initial="hidden"
              animate="shown"
              variants={{ shown: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}
            >
              {[{ label: 'Assessments', href: '/assessments' }, ...NAV_LINKS].map(link => (
                <motion.li
                  key={link.href}
                  variants={{ hidden: { opacity: 0, y: 28 }, shown: { opacity: 1, y: 0, transition: SHEET } }}
                >
                  <Link
                    href={link.href}
                    className={styles.sheetLink}
                    aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
                    onClick={closeAll}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              className={styles.sheetExtra}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...SHEET, delay: 0.45 }}
            >
              <ul className={styles.sheetSmall}>
                {ASSESSMENT_MENU.slice(1).map(item => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={closeAll}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className={styles.sheetAreas} aria-label="Assessment areas">
                {AREAS.map(area => (
                  <li key={area.key}>
                    <Link href={areaHref(area.key)} className={styles.sheetChip} onClick={closeAll}>
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className={styles.sheetActions}>
                <Button href={LOGIN_HREF} variant="outlineOnForest" size="md">
                  Log In
                </Button>
                <Button href={SIGNUP_HREF} variant="lime" size="md">
                  Get Started
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
