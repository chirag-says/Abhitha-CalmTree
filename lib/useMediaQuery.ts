'use client'

import { useCallback, useSyncExternalStore } from 'react'

/** Breakpoints of the original (docs/audit/shared-js.md §1). */
export const PHONE = '(max-width: 809.98px)'

/** True while `query` matches. False during server render and hydration, so CSS must own the first paint. */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}
