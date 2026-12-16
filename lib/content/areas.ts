// The ten assessment areas (CONTENT.md §2b, §3.1, §4e). Order is the home page's tile order.

export type AreaKey =
  | 'emotional-strength'
  | 'family-parenting'
  | 'self-awareness'
  | 'workplace'
  | 'relationships'
  | 'life-transitions'
  | 'career-direction'
  | 'leadership'
  | 'founders'
  | 'gen-z'

export type Tint = 'sage' | 'blush' | 'butter' | 'mist' | 'lilac' | 'peach'

export type Area = {
  key: AreaKey
  /** Short label used in the nav, tiles and filters. */
  name: string
  /** Full name; also the live site's `?category=` value. */
  fullName: string
  tint: Tint
}

export const AREAS: readonly Area[] = [
  { key: 'emotional-strength', name: 'Emotional Strength', fullName: 'Emotional Strength & Everyday Mind', tint: 'blush' },
  { key: 'family-parenting', name: 'Family & Parenting', fullName: 'Family & Parenting', tint: 'peach' },
  { key: 'self-awareness', name: 'Self-Awareness', fullName: 'Self-Awareness & Personality', tint: 'sage' },
  { key: 'workplace', name: 'Workplace', fullName: 'Workplace Effectiveness', tint: 'mist' },
  { key: 'relationships', name: 'Relationships', fullName: 'Relationships & Emotional Connection', tint: 'blush' },
  { key: 'life-transitions', name: 'Life Transitions', fullName: 'Life Transitions & Healthy Ageing', tint: 'butter' },
  { key: 'career-direction', name: 'Career Direction', fullName: 'Career Direction', tint: 'lilac' },
  { key: 'leadership', name: 'Leadership', fullName: 'Leadership & Teams', tint: 'sage' },
  { key: 'founders', name: 'Founders', fullName: 'Founders & Entrepreneurship', tint: 'butter' },
  { key: 'gen-z', name: 'Gen Z & Digital Life', fullName: 'Gen Z & Digital Life', tint: 'lilac' },
]

export const AREA_BY_KEY = Object.fromEntries(AREAS.map(area => [area.key, area])) as Record<AreaKey, Area>

/** Accepts an area key or the live site's full category name (its `?category=` value). */
export function findArea(value: string | null | undefined): Area | undefined {
  if (!value) return undefined
  return AREAS.find(area => area.key === value || area.fullName === value || area.name === value)
}

export const areaHref = (key: AreaKey) => `/assessments?category=${key}`
