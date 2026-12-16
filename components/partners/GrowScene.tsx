'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import far from '@/assets/art/hero/far.webp'
import meadow from '@/assets/art/hero/meadow.webp'
import mid from '@/assets/art/hero/mid.webp'
import tree from '@/assets/art/hero/tree.webp'
import styles from './GrowScene.module.css'

/**
 * Hero art of /partners: the meadow in a wide frame under "Grow with Calmtree." The layers rise in turn on load;
 * as the page scrolls the hills drift at their own depths and the tree grows from its foot.
 */
export function GrowScene() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const frame = root.current
      if (!frame) return

      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: 'expo.out', duration: 1.4 }, delay: 0.35 })
          .from('[data-art="far"]', { yPercent: 60, autoAlpha: 0 }, 0)
          .from('[data-art="mid"]', { yPercent: 50, autoAlpha: 0 }, 0.12)
          .from('[data-art="tree"]', { scale: 0.6, autoAlpha: 0, duration: 1.7 }, 0.25)
          .from('[data-art="meadow"]', { yPercent: 100 }, 0.36)
        frame.dataset.intro = 'running'

        // Far things move least against the page, so they are pushed down the most; the tree gains a fifth in size.
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: frame, start: 'top 85%', end: 'bottom top', scrub: true },
          })
          .to('[data-depth="far"]', { yPercent: 16 }, 0)
          .to('[data-depth="mid"]', { yPercent: 8 }, 0)
          .fromTo('[data-depth="tree"]', { scale: 0.88 }, { scale: 1.08 }, 0)
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={styles.frame} data-intro="pending" aria-hidden="true">
      {/* The layers are hidden until the intro starts (GrowScene.module.css); without JS they simply show. */}
      <noscript>
        <style>{`[data-intro] [data-art]{visibility:visible!important}`}</style>
      </noscript>
      <div className={`${styles.layer} ${styles.far}`} data-depth="far">
        <Image src={far} alt="" data-art="far" sizes="(max-width: 1320px) 100vw, 1240px" priority className={styles.band} />
      </div>
      <div className={`${styles.layer} ${styles.mid}`} data-depth="mid">
        <Image src={mid} alt="" data-art="mid" sizes="(max-width: 809px) 170vw, 1140px" priority className={styles.fit} />
      </div>
      <div className={`${styles.layer} ${styles.tree}`} data-depth="tree">
        <Image src={tree} alt="" data-art="tree" sizes="(max-width: 809px) 50vw, 300px" priority className={styles.fit} />
      </div>
      <div className={`${styles.layer} ${styles.meadow}`}>
        <Image src={meadow} alt="" data-art="meadow" sizes="(max-width: 1320px) 100vw, 1240px" priority className={styles.band} />
      </div>
    </div>
  )
}
