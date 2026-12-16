'use client'

import { motion } from 'motion/react'

/** A word written `*like this*` is set in the display italic (`.t-em`); trailing punctuation stays upright-attached. */
const EMPHASIS = /^\*(.+)\*([.,!?]?)$/

/** `headingBlur`: seconds between words. */
const STAGGER = 0.06

/**
 * Splits text into words and brings each in, in sequence. `text` uses `\n` for hard line breaks.
 * - `headingBlur` (section headings): each word fades up out of a blur when half the heading is visible.
 * - `headingMount` (a page's main heading): words rise 7px from the first paint. This one is CSS (`.word-in` in
 *   globals.css), because the main heading must not wait for the script to arrive before it shows.
 */
export function TextEffect({
  as: Tag = 'p',
  text,
  effect,
  className,
}: {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  text: string
  effect: 'headingBlur' | 'headingMount'
  className?: string
}) {
  const onMount = effect === 'headingMount'
  const word = (content: string, index: number) => {
    const emphasised = EMPHASIS.exec(content)
    const shown = emphasised ? `${emphasised[1]}${emphasised[2]}` : content
    if (onMount) {
      return (
        <span className={emphasised ? 'word-in t-em' : 'word-in'} style={{ '--n': index } as React.CSSProperties}>
          {shown}
        </span>
      )
    }
    return (
      <motion.span
        className={emphasised ? 't-em' : undefined}
        style={{ display: 'inline-block' }}
        variants={{
          hidden: { opacity: 0.001, y: 14, filter: 'blur(8px)' },
          shown: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { type: 'spring', bounce: 0, duration: 0.9, delay: index * STAGGER },
            // A finished word keeps no filter, so it is not left on its own compositor layer.
            transitionEnd: { filter: 'none' },
          },
        }}
      >
        {shown}
      </motion.span>
    )
  }

  let index = 0
  const Container = onMount ? Tag : motion[Tag]
  const trigger = onMount ? {} : { initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0.5 } }
  return (
    <Container className={className} {...trigger}>
      {/* Read as one sentence: aria-label is ignored on <p>, so the full text sits in a hidden span instead. */}
      <span className="visually-hidden">{text.replace(/\n/g, ' ').replace(/\*/g, '')}</span>
      {text.split('\n').map((line, li, lines) => (
        <span key={li} aria-hidden="true">
          {line.split(' ').map((content, wi) => (
            <span key={wi}>
              {wi > 0 && ' '}
              {word(content, index++)}
            </span>
          ))}
          {li < lines.length - 1 && <br />}
        </span>
      ))}
    </Container>
  )
}
