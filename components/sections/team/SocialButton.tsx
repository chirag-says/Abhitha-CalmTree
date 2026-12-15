'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { spring } from '@/lib/motion'
import styles from './SocialButton.module.css'

const ROLL = spring(42, 400)

/**
 * Team card social link (docs/audit/home-js.md, Team). On hover the 18px icon slides up out of the 34px circle
 * (top 8 → -18) and a 16px copy slides in from below (top 36 → 9), as measured on the original.
 */
export function SocialButton({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${styles.button} edge`}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      <motion.span className={styles.out} variants={{ rest: { y: 0 }, hover: { y: -26 } }} transition={ROLL}>
        <Image src={icon} alt="" width={18} height={18} />
      </motion.span>
      <motion.span className={styles.in} variants={{ rest: { y: 0 }, hover: { y: -27 } }} transition={ROLL}>
        <Image src={icon} alt="" width={16} height={16} />
      </motion.span>
    </motion.a>
  )
}
