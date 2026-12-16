'use client'

import { motion, type Transition } from 'motion/react'

type Preset = {
  from: { opacity: number; y: number; filter?: string }
  transition: Transition
  /** Seconds between tokens. */
  stagger: number
  /** Seconds before the first token. */
  startDelay: number
  trigger: 'view' | 'mount'
  /** Fraction of the element visible before a view-triggered effect starts. */
  amount: number
}

export const TEXT_EFFECTS = {
  /** Section headings: each word fades up out of a blur when half the heading is visible. */
  headingBlur: {
    from: { opacity: 0.001, y: 14, filter: 'blur(8px)' },
    transition: { type: 'spring', bounce: 0, duration: 0.9 },
    stagger: 0.06,
    startDelay: 0,
    trigger: 'view',
    amount: 0.5,
  },
  /** Words rise 7px at mount. */
  headingMount: {
    from: { opacity: 0.001, y: 7 },
    transition: { type: 'spring', damping: 48, stiffness: 400, mass: 1 },
    stagger: 0.05,
    startDelay: 0.1,
    trigger: 'mount',
    amount: 0,
  },
  /** Paragraph lines rise 10px at mount. */
  lineMount: {
    from: { opacity: 0.001, y: 10 },
    transition: { type: 'spring', damping: 52, stiffness: 340, mass: 1 },
    stagger: 0.05,
    startDelay: 0.2,
    trigger: 'mount',
    amount: 0,
  },
} satisfies Record<string, Preset>

/** A word written `*like this*` is set in the display italic (`.t-em`); trailing punctuation stays upright-attached. */
const EMPHASIS = /^\*(.+)\*([.,!?]?)$/

/**
 * Splits text into words (or explicit lines) and animates each token in sequence.
 * `text` uses `\n` for hard line breaks; with `by="line"` each line is one token.
 */
export function TextEffect({
  as: Tag = 'p',
  text,
  effect,
  by = 'word',
  className,
}: {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  text: string
  effect: keyof typeof TEXT_EFFECTS
  by?: 'word' | 'line'
  className?: string
}) {
  const preset: Preset = TEXT_EFFECTS[effect]
  const lines = text.split('\n')
  const shown = { opacity: 1, y: 0, filter: 'blur(0px)' }
  const container =
    preset.trigger === 'view'
      ? { initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: preset.amount } }
      : { initial: 'hidden', animate: 'shown' }
  const token = (content: string, index: number) => {
    const emphasised = EMPHASIS.exec(content)
    return (
      <motion.span
        key={index}
        className={emphasised ? 't-em' : undefined}
        style={{ display: 'inline-block' }}
        variants={{
          hidden: preset.from,
          shown: {
            ...shown,
            transition: { ...preset.transition, delay: preset.startDelay + index * preset.stagger },
            // A finished word keeps no filter, so it is not left on its own compositor layer.
            transitionEnd: { filter: 'none' },
          },
        }}
      >
        {emphasised ? `${emphasised[1]}${emphasised[2]}` : content}
      </motion.span>
    )
  }

  let index = 0
  const MotionTag = motion[Tag]
  return (
    <MotionTag className={className} {...container}>
      {/* Read as one sentence: aria-label is ignored on <p>, so the full text sits in a hidden span instead. */}
      <span className="visually-hidden">{text.replace(/\n/g, ' ').replace(/\*/g, '')}</span>
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true">
          {by === 'line'
            ? token(line, index++)
            : line.split(' ').map((word, wi) => (
                <span key={wi}>
                  {wi > 0 && ' '}
                  {token(word, index++)}
                </span>
              ))}
          {li < lines.length - 1 && <br />}
        </span>
      ))}
    </MotionTag>
  )
}
