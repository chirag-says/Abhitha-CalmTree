// The three forms are UI only by the owner's decision (docs/DECISIONS.md D6): nothing is sent anywhere.
// `deliver` stands in for the request so the Loading and Success states can be seen. To deliver messages,
// replace its body with a real call and let it reject on failure; the Error state is already wired to that.

export const DELIVERY_DELAY_MS = 800

export function deliver(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, DELIVERY_DELAY_MS))
}

export type FieldConfig = {
  name: string
  label: string
  type: 'text' | 'email' | 'textarea' | 'select'
  required?: boolean
  placeholder?: string
  /** Select only. The first option is the disabled "Select…" prompt. */
  options?: readonly string[]
  autoComplete?: string
}
