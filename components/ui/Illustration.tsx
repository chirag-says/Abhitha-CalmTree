import Image, { type StaticImageData } from 'next/image'
import type { AreaKey } from '@/lib/content/areas'
import burnout from '@/assets/art/scenes/burnout-risk-check.webp'
import careerDirection from '@/assets/art/scenes/career-direction.webp'
import careerSatisfaction from '@/assets/art/scenes/career-satisfaction.webp'
import emotionalStrength from '@/assets/art/scenes/emotional-strength.webp'
import familyParenting from '@/assets/art/scenes/family-parenting.webp'
import founders from '@/assets/art/scenes/founders.webp'
import genZ from '@/assets/art/scenes/gen-z.webp'
import leadership from '@/assets/art/scenes/leadership.webp'
import lifeTransitions from '@/assets/art/scenes/life-transitions.webp'
import relationshipHealth from '@/assets/art/scenes/relationship-health.webp'
import relationships from '@/assets/art/scenes/relationships.webp'
import selfAwareness from '@/assets/art/scenes/self-awareness.webp'
import workplace from '@/assets/art/scenes/workplace.webp'

/** The three free assessments the home page offers first have scenes of their own, so they never repeat an area's. */
export type IllustrationName = AreaKey | 'burnout-risk-check' | 'relationship-health' | 'career-satisfaction'

const SCENES: Record<IllustrationName, StaticImageData> = {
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
  'burnout-risk-check': burnout,
  'relationship-health': relationshipHealth,
  'career-satisfaction': careerSatisfaction,
}

/** An assessment's own scene when it has one (the free three), else its area's. */
export function sceneFor(slug: string, area: AreaKey): IllustrationName {
  return Object.hasOwn(SCENES, slug) ? (slug as IllustrationName) : area
}

/**
 * A scene of people for an assessment area or one of the free assessments (3:2, generated for this site).
 * Decorative: the area or assessment name is always printed beside it. It fills its parent, which sets the shape.
 */
export function Illustration({ name, sizes, preload = false }: { name: IllustrationName; sizes: string; preload?: boolean }) {
  return <Image src={SCENES[name]} alt="" sizes={sizes} preload={preload} placeholder="blur" />
}
