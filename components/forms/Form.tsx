'use client'

import { useRef, useState } from 'react'
import { deliver, type FieldConfig } from '@/lib/forms'
import { FormButton, STATUS_TEXT, type FormStatus } from './FormButton'
import styles from './Form.module.css'

const BLANK = 'Please fill out this field.'

/**
 * The original's form behaviour (docs/audit/shared-js.md §7a): browser-native validation, a submit that can't
 * fire twice, and the Form Button showing Loading, then Success or Error until the visitor edits a field.
 * Layout and type differ per page; each page styles the form through `className` and `labelClassName`.
 */
export function Form({
  name,
  fields,
  className,
  labelClassName,
}: {
  /** Accessible name of the form. */
  name: string
  fields: readonly FieldConfig[]
  className?: string
  labelClassName?: string
}) {
  const [status, setStatus] = useState<FormStatus>('idle')
  const sending = useRef(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const form = event.currentTarget
    // `required` accepts a value of spaces only; treat that as empty, as a person would.
    for (const field of fields) {
      const control = form.elements.namedItem(field.name)
      if (field.required && (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)) {
        control.setCustomValidity(control.value.trim() === '' ? BLANK : '')
      }
    }
    if (!form.reportValidity()) return

    sending.current = true
    setStatus('pending')
    try {
      await deliver()
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      sending.current = false
    }
  }

  function onInput(event: React.FormEvent<HTMLFormElement>) {
    const target = event.target
    if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) target.setCustomValidity('')
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  return (
    <form
      aria-label={name}
      className={[styles.form, className].filter(Boolean).join(' ')}
      onSubmit={onSubmit}
      onInput={onInput}
    >
      {fields.map(field => (
        <label key={field.name} className={field.type === 'textarea' ? `${styles.field} ${styles.area}` : styles.field}>
          <span className={labelClassName}>{field.label}</span>
          <Control field={field} />
        </label>
      ))}
      <FormButton status={status} />
      <p role="status" className="visually-hidden">
        {STATUS_TEXT[status]}
      </p>
    </form>
  )
}

function Control({ field }: { field: FieldConfig }) {
  const common = {
    name: field.name,
    required: field.required,
    autoComplete: field.autoComplete,
  }
  if (field.type === 'textarea') {
    return <textarea {...common} className={styles.textarea} placeholder={field.placeholder} />
  }
  if (field.type === 'select') {
    const [prompt, ...options] = field.options ?? []
    return (
      <span className={styles.selectWrap}>
        <select {...common} className={styles.select} defaultValue="">
          <option value="" disabled>
            {prompt}
          </option>
          {options.map(option => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </span>
    )
  }
  return <input {...common} type={field.type} className={styles.input} placeholder={field.placeholder} />
}
