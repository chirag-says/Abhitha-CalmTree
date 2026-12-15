'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Icon } from '@/components/icons/Icon'
import { Button } from '@/components/ui/Button'
import { RollLink } from '@/components/ui/RollLink'
import { RollText } from '@/components/ui/RollText'
import { spring, tween } from '@/lib/motion'
import { CREDIT, FOOTER_INFO, FOOTER_SOCIALS, PAGE_LINKS } from '@/lib/site'
import { PHONE, useMediaQuery } from '@/lib/useMediaQuery'
import avatar from '@/assets/images/credit-avatar.png'
import { Logo } from './Logo'
import styles from './Footer.module.css'

// docs/audit/shared-js.md §10.
const LINK_ROLL = spring(50, 400)
const CREDIT_HOVER = tween(0.5, [0.96, -0.02, 0.38, 1.01])
// The original's credit colours are `var(--token, rgb())` strings that cannot be tweened, so they swap at once.
const CREDIT_COLOR = { duration: 0 }

export function Footer() {
  const isPhone = useMediaQuery(PHONE)
  const isDesktop = useMediaQuery('(min-width: 1200px)')

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.intro}>
            <Logo width={150} height={48} />
            <p className={`t-body ${styles.tagline}`}>
              A high-converting template designed for agency success and growth.
            </p>
            <div className={styles.ctaWrap}>
              <Button href="/contact">Contact Us</Button>
            </div>
          </div>

          <div className={styles.columns}>
            <div className={`${styles.column} ${styles.narrow}`}>
              <h2 className={styles.heading}>Links</h2>
              <ul className={styles.list}>
                {PAGE_LINKS.map(link => (
                  <li key={link.href}>
                    <RollLink href={link.href} transition={LINK_ROLL} hoverColor="var(--white)" hover={!isPhone} className={styles.link}>
                      {link.label}
                    </RollLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${styles.column} ${styles.narrow}`}>
              <h2 className={styles.heading}>Socials</h2>
              <ul className={styles.list}>
                {FOOTER_SOCIALS.map(link => (
                  <li key={link.href}>
                    <RollLink
                      href={link.href}
                      transition={LINK_ROLL}
                      hoverColor="var(--white)"
                      hover={!isPhone}
                      newTab
                      className={styles.link}
                    >
                      {link.label}
                    </RollLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.column}>
              <h2 className={styles.heading}>Other info:</h2>
              <ul className={styles.infoList}>
                {FOOTER_INFO.map(item => (
                  <li key={item.href}>
                    <motion.a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.info}
                      initial="rest"
                      animate="rest"
                      whileHover={isDesktop ? 'hover' : undefined}
                    >
                      <span className={styles.infoIcon}>
                        <RollText transition={LINK_ROLL}>
                          <Icon name={item.icon} size={16} color="var(--ink)" weight={1.5} />
                        </RollText>
                      </span>
                      <span className={styles.infoText}>
                        <RollText transition={LINK_ROLL} hoverColor="var(--white)">
                          {item.label}
                        </RollText>
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bar}>
          <p className={`t-body ${styles.copyright}`}>
            <span className={styles.copySign}>©</span>2026 MindCare
          </p>
          <motion.a
            href={CREDIT.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.credit}
            initial="rest"
            animate="rest"
            whileHover={isPhone ? undefined : 'hover'}
          >
            <motion.span
              className={styles.creditLabel}
              variants={{ rest: { color: 'rgba(0, 0, 0, 0.6)' }, hover: { color: 'rgb(26, 26, 26)' } }}
              transition={CREDIT_COLOR}
            >
              Crafted By
            </motion.span>
            <span className={styles.avatar}>
              <motion.span
                className={styles.avatarZoom}
                variants={{ rest: { scale: 1 }, hover: { scale: 1.4 } }}
                transition={CREDIT_HOVER}
              >
                <Image src={avatar} alt="Profile portrait of a man in a grey shirt" width={32} height={32} sizes="32px" />
              </motion.span>
            </span>
            <motion.span
              className={`t-h6 ${styles.creditName}`}
              variants={{ rest: { color: 'rgb(26, 26, 26)' }, hover: { color: 'rgba(0, 0, 0, 0.6)' } }}
              transition={CREDIT_COLOR}
            >
              {CREDIT.name}
            </motion.span>
          </motion.a>
        </div>
      </div>
    </footer>
  )
}
