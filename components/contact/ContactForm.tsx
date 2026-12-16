'use client'

import { useId, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { app, SITE } from '@/lib/site'
import styles from './ContactForm.module.css'

// Copy: calmtree.in /contact, "Choose the Right Way to Reach Us" and the "Send Us a Message" form
// (CONTENT.md §3.21, §5d). `option` is the label in the live form's select.
export const REASONS = [
  { key: 'general', option: 'General', title: 'General Enquiries', text: 'Questions about assessments, resources or getting started.' },
  {
    key: 'organisation',
    option: 'Organisation',
    title: 'Organisation Enquiries',
    text: 'Explore workplace assessments, pilots or custom programmes for your organisation.',
  },
  {
    key: 'support',
    option: 'Support',
    title: 'Support',
    text: 'Need help with your account, assessments or payments? We’re here to assist.',
  },
  {
    key: 'partnerships',
    option: 'Partnerships',
    title: 'Partnerships & Collaborations',
    text: 'Content, distribution, research or other meaningful partnerships.',
  },
] as const

export type ReasonKey = (typeof REASONS)[number]['key']

const MESSAGE_LIMIT = 2000
/** A second submit inside this window is the same press arriving twice (double click, held Enter). */
const REOPEN_GUARD_MS = 1500
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[\d\s()+-]*$/
const COUNT = new Intl.NumberFormat('en-IN')

type Field = 'name' | 'email' | 'mobile' | 'message' | 'consent'
type Values = { name: string; email: string; mobile: string; message: string; consent: boolean }
type Errors = Partial<Record<Field, string>>

const FIELD_LABEL: Record<Field, string> = {
  name: 'Your Name',
  email: 'Email Address',
  mobile: 'Mobile Number',
  message: 'Your Message',
  consent: 'the consent box',
}
const FIELD_ORDER: readonly Field[] = ['name', 'email', 'mobile', 'message', 'consent']

function validate(values: Values): Errors {
  const errors: Errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const mobile = values.mobile.trim()
  const message = values.message.trim()
  if (!name) errors.name = 'Enter your name.'
  if (!email) errors.email = 'Enter your email address.'
  else if (!EMAIL.test(email)) errors.email = 'Enter an email address like name@example.com.'
  if (mobile) {
    const digits = mobile.replace(/\D/g, '').length
    if (!PHONE.test(mobile) || digits < 7 || digits > 15)
      errors.mobile = 'Enter a mobile number of 7 to 15 digits. Spaces, +, - and brackets are fine.'
  }
  if (!message) errors.message = 'Enter your message.'
  else if (message.length > MESSAGE_LIMIT)
    errors.message = `Your message is ${COUNT.format(message.length - MESSAGE_LIMIT)} characters over the ${COUNT.format(MESSAGE_LIMIT)} limit.`
  if (!values.consent) errors.consent = 'Tick this box to agree before sending.'
  return errors
}

/** The enquiry as the plain text that goes into the email body. */
function composeBody(values: Values, reason: ReasonKey) {
  const mobile = values.mobile.trim()
  return [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    ...(mobile ? [`Mobile: ${mobile}`] : []),
    `Reaching out for: ${REASONS.find(item => item.key === reason)?.title}`,
    '',
    // Email bodies in a mailto link use CRLF line ends (RFC 6068).
    values.message.trim().replace(/\r?\n/g, '\r\n'),
  ].join('\r\n')
}

/**
 * The four reasons and the message form. The site has no backend, so "Send Message" hands the enquiry to the
 * visitor's own email app as a draft addressed to Calmtree; the confirmation says so and never claims it was sent.
 */
export function ContactForm({ initialReason }: { initialReason: ReasonKey }) {
  const id = useId()
  const [reason, setReason] = useState<ReasonKey>(initialReason)
  const [values, setValues] = useState<Values>({ name: '', email: '', mobile: '', message: '', consent: false })
  const [errors, setErrors] = useState<Errors>({})
  const [draft, setDraft] = useState<{ href: string; body: string } | null>(null)
  const [copied, setCopied] = useState<'no' | 'yes' | 'blocked'>('no')
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const lastOpened = useRef(0)

  const set = <Key extends Field>(key: Key, value: Values[Key]) => {
    setValues(current => ({ ...current, [key]: value }))
    // An error clears as soon as its field is edited; it is checked again on the next submit.
    setErrors(current => (current[key] ? { ...current, [key]: undefined } : current))
  }

  const openEmailApp = (href: string) => {
    const now = Date.now()
    if (now - lastOpened.current < REOPEN_GUARD_MS) return
    lastOpened.current = now
    window.location.href = href
  }

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = FIELD_ORDER.find(field => found[field])
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    const body = composeBody(values, reason)
    const subject = `Calmtree enquiry: ${REASONS.find(item => item.key === reason)?.title}`
    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    openEmailApp(href)
    setDraft({ href, body })
    setCopied('no')
    // Wait for the confirmation to render, then move focus to it so it is read out.
    requestAnimationFrame(() => doneRef.current?.focus())
  }

  const editAgain = () => {
    setDraft(null)
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[name="message"]')?.focus())
  }

  const copyMessage = async () => {
    if (!draft) return
    try {
      await navigator.clipboard.writeText(draft.body)
      setCopied('yes')
    } catch {
      setCopied('blocked')
    }
  }

  const invalid = FIELD_ORDER.filter(field => errors[field])
  const messageLength = values.message.trim().length
  const describe = (field: Field, extra?: string) =>
    [errors[field] && `${id}-${field}-error`, extra].filter(Boolean).join(' ') || undefined
  const error = (field: Field) =>
    errors[field] && (
      <p id={`${id}-${field}-error`} className={styles.error}>
        {errors[field]}
      </p>
    )

  return (
    <div className={styles.layout}>
      <div className={styles.reasons}>
        <h2 id={`${id}-reasons`} className="t-h2">
          Choose the Right Way to Reach Us
        </h2>
        <div className={styles.options} role="radiogroup" aria-labelledby={`${id}-reasons`}>
          {REASONS.map(item => (
            <label key={item.key} className={styles.option} data-checked={reason === item.key}>
              <input
                type="radio"
                name={`${id}-reason`}
                className="visually-hidden"
                checked={reason === item.key}
                onChange={() => setReason(item.key)}
              />
              <span className={styles.optionMark} aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6.3 4.7 9 10 3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className={styles.optionCopy}>
                <span className={styles.optionTitle}>{item.title}</span>
                <span className={styles.optionText}>{item.text}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.panel}>
        {draft ? (
          <div className={styles.done}>
            <p className={styles.step}>One more step</p>
            <h2 ref={doneRef} tabIndex={-1} className={`t-h3 ${styles.doneTitle}`}>
              Press send in your email app
            </h2>
            <p className={styles.doneLead}>
              We opened your email app with a new email to Calmtree and your message filled in. Nothing has been sent
              yet: it goes when you press send there.
            </p>
            <div className={styles.fallback}>
              <p>
                No email app opened, or the message arrived cut short? Write to{' '}
                <span className={styles.address}>{SITE.email}</span> and paste this in:
              </p>
              <textarea className={styles.preview} readOnly rows={7} aria-label="Your message" value={draft.body} />
              <div className={styles.doneActions}>
                <button type="button" className={styles.quiet} onClick={copyMessage}>
                  {copied === 'yes' ? 'Message copied' : 'Copy message'}
                </button>
                <button type="button" className={styles.quiet} onClick={() => openEmailApp(draft.href)}>
                  Open email app again
                </button>
                <button type="button" className={styles.quiet} onClick={editAgain}>
                  Edit message
                </button>
              </div>
              <p className={styles.copyNote} role="status">
                {copied === 'blocked' && 'Your browser blocked copying. Select the message above and copy it by hand.'}
              </p>
            </div>
          </div>
        ) : (
          <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate>
            <div className={styles.formHead}>
              <h2 className="t-h3">Send Us a Message</h2>
              <p className={styles.hint}>Fields marked * are required.</p>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-name`}>Your Name *</label>
              <input
                id={`${id}-name`}
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={event => set('name', event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={describe('name')}
              />
              {error('name')}
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-email`}>Email Address *</label>
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={event => set('email', event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={describe('email')}
              />
              {error('email')}
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-mobile`}>Mobile Number</label>
              <input
                id={`${id}-mobile`}
                name="mobile"
                type="tel"
                autoComplete="tel"
                value={values.mobile}
                onChange={event => set('mobile', event.target.value)}
                aria-invalid={Boolean(errors.mobile)}
                aria-describedby={describe('mobile')}
              />
              {error('mobile')}
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-reason-select`}>I am reaching out for *</label>
              <span className={styles.select}>
                <select
                  id={`${id}-reason-select`}
                  name="reason"
                  required
                  value={reason}
                  onChange={event => setReason(event.target.value as ReasonKey)}
                >
                  {REASONS.map(item => (
                    <option key={item.key} value={item.key}>
                      {item.option}
                    </option>
                  ))}
                </select>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 5.3 7 9.3l4-4"stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>

            <div className={`${styles.field} ${styles.wide}`}>
              <label htmlFor={`${id}-message`}>Your Message *</label>
              <textarea
                id={`${id}-message`}
                name="message"
                rows={6}
                required
                value={values.message}
                onChange={event => set('message', event.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={describe('message', `${id}-count`)}
              />
              <div className={styles.under}>
                {error('message')}
                <p id={`${id}-count`} className={styles.count} data-over={messageLength > MESSAGE_LIMIT}>
                  {COUNT.format(messageLength)} / {COUNT.format(MESSAGE_LIMIT)}
                  <span className="visually-hidden"> characters used</span>
                </p>
              </div>
            </div>

            <div className={`${styles.consent} ${styles.wide}`}>
              <label className={styles.check}>
                <input
                  name="consent"
                  type="checkbox"
                  required
                  checked={values.consent}
                  onChange={event => set('consent', event.target.checked)}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={describe('consent')}
                />
                <span>
                  I agree to the{' '}
                  <a href={app('/privacy-policy')} target="_blank" rel="noopener">
                    Privacy Policy
                  </a>{' '}
                  and consent to be contacted by Calmtree for this enquiry. *
                </span>
              </label>
              {error('consent')}
            </div>

            <div className={`${styles.send} ${styles.wide}`}>
              <Button type="submit" size="lg" arrow>
                Send Message
              </Button>
              <p className={styles.hint}>This opens your email app with the message filled in, ready for you to send.</p>
            </div>

            <p className={`${styles.summary} ${styles.wide}`} aria-live="assertive">
              {invalid.length > 0 &&
                `${invalid.length === 1 ? 'One field needs' : `${invalid.length} fields need`} attention: ${invalid.map(field => FIELD_LABEL[field]).join(', ')}.`}
            </p>

            <noscript>
              <p className={`${styles.hint} ${styles.wide}`}>This form needs JavaScript. You can also write to {SITE.email}.</p>
            </noscript>
          </form>
        )}
      </div>
    </div>
  )
}
