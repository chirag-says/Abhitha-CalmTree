'use client'

import { useId, useState } from 'react'
import { ORG_TIERS } from '@/lib/content/organisations'
import { AnimatedNumber } from './AnimatedNumber'
import styles from './OrgCalculator.module.css'

const MIN = 1
const MAX = 500
const ROUNDS = 4
const START = 50

// The slider is not linear: each price tier gets the same length of track (SEGMENT units), so the small tiers
// (1 to 15, 16 to 50) are as easy to reach as the large ones.
const SEGMENT = 200
const BANDS = ORG_TIERS.map((tier, index) => {
  const top = tier.max ?? MAX
  return { ...tier, index, top, span: top - tier.min + 1 }
})
const SCALE = BANDS.length * SEGMENT

const clamp = (count: number) => Math.min(MAX, Math.max(MIN, count))

function bandFor(count: number) {
  const band = BANDS.find(candidate => count <= candidate.top)
  if (!band) throw new Error(`No price tier covers ${count} employees`)
  return band
}

function toPosition(count: number) {
  const band = bandFor(count)
  return band.index * SEGMENT + Math.round(((count - band.min + 0.5) / band.span) * SEGMENT)
}

function toCount(position: number) {
  const band = BANDS.find(candidate => position <= (candidate.index + 1) * SEGMENT)
  if (!band) return MAX
  const step = Math.ceil(((position - band.index * SEGMENT) / SEGMENT) * band.span)
  return clamp(band.min + Math.max(step, 1) - 1)
}

const KEY_STEPS: Record<string, number> = {
  ArrowRight: 1,
  ArrowUp: 1,
  ArrowLeft: -1,
  ArrowDown: -1,
  PageUp: 10,
  PageDown: -10,
  Home: -MAX,
  End: MAX,
}

/** A rupee figure: the sign is set small and raised, the number springs to each new value. */
function Rupees({ value }: { value: number }) {
  return (
    <span className={styles.rupees}>
      <span className={styles.sign}>₹</span>
      <AnimatedNumber value={value} />
    </span>
  )
}

/**
 * Headcount calculator for the workplace programme. It applies the published formula
 * "Annual cost = Price per assessment × 4 rounds × Number of employees" (CONTENT.md §3.6) with the tier prices
 * of `ORG_TIERS`; nothing else is assumed.
 */
export function OrgCalculator({ className }: { className?: string }) {
  const id = useId()
  const [count, setCount] = useState(START)
  // What is in the text field: it may be empty or mid-edit while `count` keeps the last valid number.
  const [draft, setDraft] = useState(String(START))

  const band = bandFor(count)
  const annual = band.price * ROUNDS * count
  const position = toPosition(count)
  const people = `${count} ${count === 1 ? 'employee' : 'employees'}`

  const commit = (next: number) => {
    const valid = clamp(next)
    setCount(valid)
    setDraft(String(valid))
  }

  const onType = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Forgiving parse: "1,200", " 40 " and "40 people" all read as their leading whole number; anything else is ignored.
    const digits = /^\d{1,4}/.exec(event.target.value.replace(/[,\s]/g, ''))?.[0]
    if (!digits) {
      setDraft('')
      return
    }
    const typed = Number(digits)
    setCount(clamp(typed))
    // A figure over the limit is corrected in the field at once; "0" is left alone until blur so it can become "05".
    setDraft(typed > MAX ? String(MAX) : digits)
  }

  const onKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const step = KEY_STEPS[event.key]
    if (step === undefined) return
    // One key press is one employee, whatever the tier (the track itself moves in uneven steps).
    event.preventDefault()
    commit(count + step)
  }

  return (
    // The outer box is the query container; a container cannot be styled by its own query, so the layout is on `inner`.
    <div className={[styles.calc, className].filter(Boolean).join(' ')}>
      <div className={styles.inner}>
        <div className={styles.controls}>
          <label id={`${id}-label`} htmlFor={`${id}-count`} className={styles.label}>
            Number of employees
          </label>
          <div className={styles.field}>
            <input
              id={`${id}-count`}
              className={styles.count}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={7}
              value={draft}
              onChange={onType}
              onBlur={() => setDraft(String(count))}
              aria-describedby={`${id}-limits`}
            />
            <p id={`${id}-limits`} className={styles.limits}>
              {MIN} to {MAX}
            </p>
          </div>

          <input
            className={styles.range}
            type="range"
            min={0}
            max={SCALE}
            step={1}
            value={position}
            onChange={event => commit(toCount(Number(event.target.value)))}
            onKeyDown={onKey}
            aria-labelledby={`${id}-label`}
            aria-valuetext={people}
            style={{ '--p': position / SCALE } as React.CSSProperties}
          />
          {/* The same tiers as the price table on the page, so screen readers skip this copy. */}
          <ol className={styles.bands} aria-hidden="true">
            {BANDS.map(tier => (
              <li key={tier.size} className={styles.band} data-active={tier.index === band.index}>
                <span className={styles.bandSize}>{tier.size}</span>
                <span className={styles.bandPrice}>₹{tier.price}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.result}>
          <div className={styles.total}>
            <p className={styles.totalLabel}>
              <span className="t-eyebrow">Annual cost</span>
              <span className={styles.tax}>GST extra</span>
            </p>
            <p className={styles.annual} aria-hidden="true">
              <Rupees value={annual} />
            </p>
            {band.max === null && <p className={styles.note}>{band.annual}</p>}
          </div>

          <dl className={styles.terms} aria-hidden="true">
            <div className={styles.term}>
              <dt>Price per Assessment (per employee)</dt>
              <dd>
                <Rupees value={band.price} />
                {band.discount && <span className={styles.discount}>{band.discount}</span>}
              </dd>
            </div>
            <div className={styles.term}>
              <dt>rounds</dt>
              <dd>{ROUNDS}</dd>
            </div>
            <div className={styles.term}>
              <dt>Number of employees</dt>
              <dd>
                <AnimatedNumber value={count} />
              </dd>
            </div>
          </dl>

          <p className={styles.formula}>Annual cost = Price per assessment × 4 rounds × Number of employees</p>

          {/* The figures above animate, so they are hidden from screen readers and the settled result is said once. */}
          <p className="visually-hidden" role="status">
            Annual cost ₹{annual.toLocaleString('en-IN')}, GST extra. ₹{band.price} per assessment × {ROUNDS} rounds ×{' '}
            {people}.{band.max === null ? ` ${band.annual}.` : ''}
          </p>
        </div>
      </div>
    </div>
  )
}
