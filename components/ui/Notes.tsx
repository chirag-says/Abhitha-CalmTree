import styles from './Notes.module.css'

export type Note = { title: string; text?: string }

/** A row of short statements divided by hairlines (trust notes, commitments). Not cards: no boxes, no icons. */
export function Notes({ items, className }: { items: readonly Note[]; className?: string }) {
  return (
    <ul className={[styles.notes, className].filter(Boolean).join(' ')} style={{ '--count': items.length } as React.CSSProperties}>
      {items.map((item, index) => (
        <li key={item.title} className={styles.note}>
          <span className={styles.index} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="t-h4">{item.title}</h3>
          {item.text && <p className="t-small">{item.text}</p>}
        </li>
      ))}
    </ul>
  )
}
