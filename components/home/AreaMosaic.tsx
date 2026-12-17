import { AREAS, areaHref } from '@/lib/content/areas'
import { ASSESSMENTS } from '@/lib/content/assessments'
import { AreaTile } from './AreaTile'
import styles from './AreaMosaic.module.css'

const COUNT = new Map<string, number>()
for (const assessment of ASSESSMENTS) COUNT.set(assessment.area, (COUNT.get(assessment.area) ?? 0) + 1)

/** The ten assessment areas as illustrated cards, each in its area's tint. No heading. */
export function AreaMosaic() {
  return (
    <ul className={styles.grid}>
      {AREAS.map((area, index) => (
        <AreaTile
          key={area.key}
          area={area.key}
          href={areaHref(area.key)}
          name={area.name}
          count={`${COUNT.get(area.key) ?? 0} assessments`}
          tint={area.tint}
          index={index}
        />
      ))}
    </ul>
  )
}
