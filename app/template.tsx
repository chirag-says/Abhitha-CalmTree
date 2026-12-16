'use client'

import { useEffect, useState } from 'react'
import styles from './template.module.css'

/** False until the first page has mounted in this tab: the rise is for arriving from another page. */
let arrivedBefore = false

// A template re-mounts on every navigation, so each page plays this short rise as it arrives. The animation is
// CSS-only and leaves no transform behind, which keeps `position: sticky` and fixed children working afterwards.
// The first page of a visit does not play it: the server's HTML would be painted at opacity 0, which on a slow phone
// holds the page back and hides it from the browser's own measure of when the content showed.
export default function Template({ children }: { children: React.ReactNode }) {
  const [rises] = useState(() => arrivedBefore)
  useEffect(() => {
    arrivedBefore = true
  }, [])
  return <div className={rises ? styles.enter : undefined}>{children}</div>
}
