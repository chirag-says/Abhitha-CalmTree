import Image, { type StaticImageData } from 'next/image'
import type { AreaKey } from '@/lib/content/areas'
import careerDirection from '@/assets/art/areas/career-direction.webp'
import emotionalStrength from '@/assets/art/areas/emotional-strength.webp'
import familyParenting from '@/assets/art/areas/family-parenting.webp'
import founders from '@/assets/art/areas/founders.webp'
import genZ from '@/assets/art/areas/gen-z.webp'
import leadership from '@/assets/art/areas/leadership.webp'
import lifeTransitions from '@/assets/art/areas/life-transitions.webp'
import relationships from '@/assets/art/areas/relationships.webp'
import selfAwareness from '@/assets/art/areas/self-awareness.webp'
import workplace from '@/assets/art/areas/workplace.webp'

const EMBLEMS: Record<AreaKey, StaticImageData> = {
  'emotional-strength': emotionalStrength,
  'family-parenting': familyParenting,
  'self-awareness': selfAwareness,
  workplace,
  relationships,
  'life-transitions': lifeTransitions,
  'career-direction': careerDirection,
  leadership,
  founders,
  'gen-z': genZ,
}

/**
 * The illustration that stands for an assessment area. Decorative: the area's name is always printed beside it.
 * The picture keeps its own proportions inside a `size` × `size` box. With `fluid`, the box comes from `className`
 * instead (for a size that changes per breakpoint) and `size` is only the hint for which file to load.
 */
export function AreaEmblem({
  area,
  size = 160,
  fluid = false,
  className,
}: {
  area: AreaKey
  size?: number
  fluid?: boolean
  className?: string
}) {
  return (
    <Image
      src={EMBLEMS[area]}
      alt=""
      sizes={`${size}px`}
      className={className}
      style={fluid ? { objectFit: 'contain' } : { width: size, height: size, objectFit: 'contain' }}
    />
  )
}
