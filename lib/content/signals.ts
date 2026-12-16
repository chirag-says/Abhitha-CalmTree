// Human Signals: the article feed calmtree.in itself reads (CONTENT.md §3.5). Articles live on humansignals.in.

import { APP_ORIGIN } from '@/lib/site'

export type SignalTopicKey = 'mind' | 'choice' | 'money' | 'business' | 'ai-human'

export type SignalTopic = {
  key: SignalTopicKey
  /** The feed's `category` value and the chip label. */
  name: string
  description: string
  href: string
}

const topicHref = (key: SignalTopicKey) => `https://www.humansignals.in/signals?category=${key}`

export const SIGNAL_TOPICS: readonly SignalTopic[] = [
  { key: 'mind', name: 'Mind', description: 'Psychology, emotions, identity, relationships, ageing, purpose.', href: topicHref('mind') },
  { key: 'choice', name: 'Choice', description: 'Behavioural science, decision-making, biases, habits and judgement.', href: topicHref('choice') },
  { key: 'money', name: 'Money', description: 'Financial behaviour, spending, saving, security, status and retirement.', href: topicHref('money') },
  { key: 'business', name: 'Business', description: 'Consumer, founder and workplace psychology.', href: topicHref('business') },
  { key: 'ai-human', name: 'AI + Human', description: 'Trust, autonomy, cognition and behaviour around AI.', href: topicHref('ai-human') },
]

export const SIGNALS_ALL_HREF = 'https://www.humansignals.in/signals'

export type Signal = {
  slug: string
  url: string
  title: string
  dek: string
  /** One of the `SIGNAL_TOPICS` names. */
  category: string
  readingMinutes: number
  image: { src: string; alt: string } | null
  featured: boolean
}

const IMAGE_HOST = 'www.humansignals.in'
const ARTICLE_PREFIX = 'https://www.humansignals.in/signals/'

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0

/** Keeps one feed row only if every field a page prints is present and its links point at humansignals.in. */
function toSignal(row: unknown): Signal | null {
  if (typeof row !== 'object' || row === null) return null
  const item = row as Record<string, unknown>
  if (!isText(item.slug) || !isText(item.title) || !isText(item.url) || !isText(item.category)) return null
  if (!item.url.startsWith(ARTICLE_PREFIX)) return null

  let image: Signal['image'] = null
  const raw = item.image as { src?: unknown; alt?: unknown } | null | undefined
  if (raw && isText(raw.src)) {
    try {
      const parsed = new URL(raw.src)
      // Only this host is allowed through next/image (next.config.ts `images.remotePatterns`).
      if (parsed.protocol === 'https:' && parsed.host === IMAGE_HOST) image = { src: raw.src, alt: isText(raw.alt) ? raw.alt : '' }
    } catch {
      image = null
    }
  }

  return {
    slug: item.slug,
    url: item.url,
    title: item.title,
    dek: isText(item.dek) ? item.dek : '',
    category: item.category,
    readingMinutes: typeof item.readingMinutes === 'number' && item.readingMinutes > 0 ? item.readingMinutes : 2,
    image,
    featured: item.featured === true,
  }
}

/**
 * Reads the feed on the server, cached for an hour. Returns an empty list when the feed is down or malformed,
 * so a page can show its fallback instead of failing the build or the request.
 */
export async function getSignals(): Promise<Signal[]> {
  try {
    const response = await fetch(`${APP_ORIGIN}/api/humansignals`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) throw new Error(`feed answered ${response.status}`)
    const data = (await response.json()) as { articles?: unknown }
    if (!Array.isArray(data.articles)) throw new Error('feed has no articles array')
    return data.articles.map(toSignal).filter((signal): signal is Signal => signal !== null)
  } catch (error) {
    console.error('[signals] could not load the Human Signals feed:', error)
    return []
  }
}
