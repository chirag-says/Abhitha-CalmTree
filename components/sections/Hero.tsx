import { Button } from '@/components/ui/Button'
import { HeroCarousel } from './hero/HeroCarousel'
import styles from './Hero.module.css'

/** Home hero: welcome text and the auto-cycling service card. `#home` is the nav's scroll trigger. */
export function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.wrap}>
        <div className={styles.text}>
          <div className={styles.textInner}>
            <div className={styles.textWrap}>
              <p className={`t-h6 ${styles.eyebrow}`}>Welcome To MindCare</p>
              <div className={styles.titleBlock}>
                <h1 className={`t-h1 ${styles.title}`}>You deserve to be happy.</h1>
                <p className={`t-body ${styles.subtitle}`}>
                  Professional, compassionate support tailored to your unique mental health journey.
                </p>
              </div>
            </div>
            <Button href="/bookappointment">Book An Appointment</Button>
          </div>
        </div>
        <HeroCarousel />
      </div>
    </section>
  )
}
