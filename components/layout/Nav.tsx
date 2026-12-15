'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { animate, motion, type AnimationPlaybackControls } from 'motion/react'
import { Button } from '@/components/ui/Button'
import { RollLink } from '@/components/ui/RollLink'
import { bouncy, spring } from '@/lib/motion'
import { PAGE_LINKS } from '@/lib/site'
import { PHONE, useMediaQuery } from '@/lib/useMediaQuery'
import { Logo } from './Logo'
import styles from './Nav.module.css'

// Transitions from docs/audit/shared-js.md §2-§4.
const APPEAR = bouncy(0.2, 1)
const TO_SCROLLED = spring(60, 400)
const MENU_OPEN = bouncy(0.2, 0.2)
const MENU_CLOSE = spring(40, 400)
const BARS = bouncy(0.2, 0.4)
const LINK_ROLL = spring(58, 400)

// Inline styles the animations write. CSS owns every resting state, so these are removed once a return animation ends.
const NAV_PROPS = ['width', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left']
const WRAP_PROPS = ['height', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'border-radius']

const subscribeScroll = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true })
  window.addEventListener('resize', onChange)
  return () => {
    window.removeEventListener('scroll', onChange)
    window.removeEventListener('resize', onChange)
  }
}

/** True once the top of `#id` has reached the top of the viewport (the original's On Scroll trigger, 1px early). */
function useScrolledPast(id: string | null) {
  const getSnapshot = useCallback(() => {
    const target = id ? document.getElementById(id) : null
    return target ? target.getBoundingClientRect().top <= 1 : false
  }, [id])
  return useSyncExternalStore(subscribeScroll, getSnapshot, () => false)
}

function clear(el: HTMLElement, props: string[]) {
  for (const prop of props) el.style.removeProperty(prop)
}

export function Nav() {
  const pathname = usePathname()
  const isPhone = useMediaQuery(PHONE)
  const scrolled = useScrolledPast(pathname === '/' ? 'home' : null) && !isPhone
  const [open, setOpen] = useState(false)

  const navRef = useRef<HTMLElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const running = useRef<AnimationPlaybackControls[]>([])
  const generation = useRef(0)
  const scrolledApplied = useRef(false)
  const heightBeforeToggle = useRef<number | null>(null)

  /** Stops whatever is running and starts the given animations; `onRest` runs only if nothing replaced them. */
  const run = useCallback((build: () => AnimationPlaybackControls[], onRest?: () => void) => {
    for (const controls of running.current) controls.stop()
    const id = ++generation.current
    running.current = build()
    if (onRest) {
      Promise.all(running.current.map(c => c.finished)).then(
        () => generation.current === id && onRest(),
        () => {},
      )
    }
  }, [])

  // On Scroll variant (home, desktop and tablet): the bar shrinks to 700px and becomes a full pill.
  useEffect(() => {
    const nav = navRef.current
    const wrap = wrapRef.current
    if (!nav || !wrap) return
    if (scrolled) {
      scrolledApplied.current = true
      run(() => [
        animate(nav, { width: 700, paddingLeft: 20, paddingRight: 20 }, TO_SCROLLED),
        animate(wrap, { paddingTop: 8, paddingBottom: 8, paddingLeft: 24, paddingRight: 8, borderRadius: 64 }, TO_SCROLLED),
      ])
      return
    }
    if (!scrolledApplied.current) return
    scrolledApplied.current = false
    if (isPhone) {
      run(() => [])
      clear(nav, NAV_PROPS)
      clear(wrap, WRAP_PROPS)
      return
    }
    // Resting width and side padding come from the breakpoint's CSS (Nav.module.css --rest-w / --rest-px).
    const rest = getComputedStyle(nav)
    const width = parseFloat(rest.getPropertyValue('--rest-w'))
    const px = parseFloat(rest.getPropertyValue('--rest-px'))
    run(
      () => [
        animate(nav, { width, paddingLeft: px, paddingRight: px }, TO_SCROLLED),
        animate(wrap, { paddingTop: 12, paddingBottom: 12, paddingLeft: 20, paddingRight: 20, borderRadius: 12 }, TO_SCROLLED),
      ],
      () => {
        clear(nav, NAV_PROPS)
        clear(wrap, WRAP_PROPS)
      },
    )
  }, [scrolled, isPhone, run])

  const toggle = useCallback(
    (next: boolean) => {
      if (next === open) return
      if (wrapRef.current) heightBeforeToggle.current = wrapRef.current.offsetHeight
      setOpen(next)
    },
    [open],
  )
  const close = useCallback(() => toggle(false), [toggle])

  // Mobile Open / Close: the panel insets (nav padding 0 8 -> 12 40) and its height follows the menu.
  useLayoutEffect(() => {
    const nav = navRef.current
    const wrap = wrapRef.current
    const from = heightBeforeToggle.current
    if (!nav || !wrap || from === null) return
    heightBeforeToggle.current = null
    const to = wrap.offsetHeight
    if (open) {
      run(() => [
        animate(wrap, { height: [from, to] }, MENU_OPEN),
        animate(nav, { paddingTop: 12, paddingBottom: 12, paddingLeft: 40, paddingRight: 40 }, MENU_OPEN),
      ], () => clear(wrap, ['height']))
    } else {
      run(
        () => [
          animate(wrap, { height: [from, to] }, MENU_CLOSE),
          animate(nav, { paddingTop: 0, paddingBottom: 0, paddingLeft: 8, paddingRight: 8 }, MENU_CLOSE),
        ],
        () => {
          clear(nav, NAV_PROPS)
          clear(wrap, ['height'])
        },
      )
    }
  }, [open, run])

  // The menu exists only on phone: leaving that breakpoint closes it without animating.
  useEffect(() => {
    if (isPhone || !open) return
    const nav = navRef.current
    const wrap = wrapRef.current
    run(() => [])
    if (nav) clear(nav, NAV_PROPS)
    if (wrap) clear(wrap, ['height'])
    setOpen(false) // eslint-disable-line react-hooks/set-state-in-effect -- syncing to a viewport change, not to render
  }, [isPhone, open, run])

  // Escape closes the menu and returns focus to the toggle (the original has no keyboard handling).
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      close()
      hamburgerRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  return (
    <motion.div
      className={styles.container}
      initial={{ y: -150, opacity: 0.001 }}
      animate={{ y: 0, opacity: 1 }}
      transition={APPEAR}
    >
      <nav ref={navRef} className={styles.nav} aria-label="Main">
        <div ref={wrapRef} className={styles.wrapper} data-open={open}>
          <div className={styles.brandRow}>
            <Logo width={106} height={34} onClick={close} />
            <button
              ref={hamburgerRef}
              type="button"
              className={styles.hamburger}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => toggle(!open)}
            >
              <motion.span
                className={styles.bar}
                initial={false}
                animate={{ top: open ? '50%' : '37.5%', rotate: open ? -45 : 0 }}
                transition={BARS}
              />
              <motion.span
                className={styles.bar}
                initial={false}
                animate={{ top: open ? '50%' : '62.5%', rotate: open ? 45 : 0 }}
                transition={BARS}
              />
            </button>
          </div>
          <div id="site-menu" className={styles.menu}>
            <ul className={styles.links}>
              {PAGE_LINKS.map(link => (
                <li key={link.href}>
                  <RollLink href={link.href} transition={LINK_ROLL} className={styles.link} onClick={close}>
                    {link.label}
                  </RollLink>
                </li>
              ))}
            </ul>
            <div className={styles.cta}>
              <Button href="/contact" onClick={close}>
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </motion.div>
  )
}
