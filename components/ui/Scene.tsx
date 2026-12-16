import Image from 'next/image'
import far from '@/assets/art/hero/far.webp'
import meadow from '@/assets/art/hero/meadow.webp'
import mid from '@/assets/art/hero/mid.webp'
import tree from '@/assets/art/hero/tree.webp'
import styles from './Scene.module.css'

const PETALS = [0, 1, 2, 3, 4]

/**
 * The home hero's landscape layers inside a frame of any shape. The caller's class gives the frame its shape
 * (aspect ratio, radius) and may move the layers through the `--far-*`, `--mid-*`, `--tree-*`, `--meadow-*` and
 * `--sky` custom properties, which are in container units so one composition holds at every width.
 * Decorative: hidden from assistive technology.
 */
export function Scene({
  className,
  frame,
  priority = false,
  birds = false,
}: {
  /** The frame's shape. Optional only because a CSS-module class is typed `string | undefined`. */
  className?: string
  /** Widest the frame gets, in px; picks the image candidates. */
  frame: number
  priority?: boolean
  birds?: boolean
}) {
  // The layers are drawn wider than the frame and cropped by it.
  const wide = `${Math.round(frame * 2.2)}px`
  return (
    <div className={[styles.scene, className].filter(Boolean).join(' ')} aria-hidden="true">
      <div className={`${styles.layer} ${styles.far}`}>
        <Image src={far} alt="" sizes={wide} priority={priority} />
      </div>
      {birds && (
        <svg className={styles.birds} viewBox="0 0 120 60" fill="currentColor">
          <path d="M1 30C7 20 16 19 22 29 28 19 37 20 43 30 36 25.500 28 28 22 35 16 28 8 25.500 1 30Z" />
          <path transform="translate(70 4) scale(.72)" d="M1 12C7 2 16 1 22 11 28 1 37 2 43 12 36 7.500 28 10 22 17 16 10 8 7.500 1 12Z" />
        </svg>
      )}
      <div className={`${styles.layer} ${styles.mid}`}>
        <Image src={mid} alt="" sizes={wide} priority={priority} />
      </div>
      <div className={`${styles.layer} ${styles.tree}`}>
        <div className={styles.sway}>
          <Image src={tree} alt="" sizes={`${frame}px`} priority={priority} />
        </div>
        {PETALS.map(index => (
          <i key={index} className={styles.petal} style={{ '--i': index } as React.CSSProperties} />
        ))}
      </div>
      <div className={`${styles.layer} ${styles.meadow}`}>
        <Image src={meadow} alt="" sizes={wide} priority={priority} />
      </div>
    </div>
  )
}
