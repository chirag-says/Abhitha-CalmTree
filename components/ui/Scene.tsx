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
  preload = false,
  birds = false,
}: {
  /** The frame's shape. Optional only because a CSS-module class is typed `string | undefined`. */
  className?: string
  /** Widest the frame gets, in px; picks the image candidates. */
  frame: number
  /** For a scene in the first view: its pictures are fetched ahead of the rest of the page. */
  preload?: boolean
  birds?: boolean
}) {
  // The layers are drawn 2.2 times wider than the frame and cropped by it. On a phone the candidates are capped per
  // layer: the hills are soft and take a small picture, the meadow has grass in it, the tree is the sharp subject.
  // The caps are chosen for the candidate they select at 2x and 3x screens (640w/828w for 276px, 750w/1080w for 360px),
  // which takes a first-view scene from 498 kB to about 180 kB on a phone.
  const sized = (px: number, phoneCap: number) => `(max-width: 809px) ${Math.min(px, phoneCap)}px, ${px}px`
  const wide = Math.round(frame * 2.2)
  return (
    <div className={[styles.scene, className].filter(Boolean).join(' ')} aria-hidden="true">
      <div className={`${styles.layer} ${styles.far}`}>
        <Image src={far} alt="" sizes={sized(wide, 276)} preload={preload} />
      </div>
      {birds && (
        <svg className={styles.birds} viewBox="0 0 120 60" fill="currentColor">
          <path d="M1 30C7 20 16 19 22 29 28 19 37 20 43 30 36 25.500 28 28 22 35 16 28 8 25.500 1 30Z" />
          <path transform="translate(70 4) scale(.72)" d="M1 12C7 2 16 1 22 11 28 1 37 2 43 12 36 7.500 28 10 22 17 16 10 8 7.500 1 12Z" />
        </svg>
      )}
      <div className={`${styles.layer} ${styles.mid}`}>
        <Image src={mid} alt="" sizes={sized(wide, 276)} preload={preload} />
      </div>
      <div className={`${styles.layer} ${styles.tree}`}>
        <div className={styles.sway}>
          <Image src={tree} alt="" sizes={sized(frame, 276)} preload={preload} />
        </div>
        {PETALS.map(index => (
          <i key={index} className={styles.petal} style={{ '--i': index } as React.CSSProperties} />
        ))}
      </div>
      <div className={`${styles.layer} ${styles.meadow}`}>
        <Image src={meadow} alt="" sizes={sized(wide, 360)} preload={preload} />
      </div>
    </div>
  )
}
