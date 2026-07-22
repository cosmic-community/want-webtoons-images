import { createBucketClient } from '@cosmicjs/sdk'
import type { Series, Episode } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Safely render potentially-object metadata values
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

// Fetch all series
export async function getAllSeries(): Promise<Series[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'series' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)

    return response.objects as Series[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch series')
  }
}

// Fetch a single series by slug
export async function getSeriesBySlug(slug: string): Promise<Series | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'series', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)

    const series = response.object as Series
    if (!series) return null
    return series
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch series')
  }
}

// Fetch all episodes
export async function getAllEpisodes(): Promise<Episode[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'episodes' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)

    const episodes = response.objects as Episode[]
    return episodes.sort(
      (a, b) => (a.metadata?.episode_number || 0) - (b.metadata?.episode_number || 0)
    )
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch episodes')
  }
}

// Fetch episodes for a given series id
export async function getEpisodesBySeries(seriesId: string): Promise<Episode[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'episodes', 'metadata.series': seriesId })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)

    const episodes = response.objects as Episode[]
    return episodes.sort(
      (a, b) => (a.metadata?.episode_number || 0) - (b.metadata?.episode_number || 0)
    )
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch episodes')
  }
}

// Fetch a single episode by slug
export async function getEpisodeBySlug(slug: string): Promise<Episode | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'episodes', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)

    const episode = response.object as Episode
    if (!episode) return null
    return episode
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch episode')
  }
}