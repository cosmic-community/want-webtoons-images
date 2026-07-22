// app/episodes/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getEpisodeBySlug,
  getEpisodesBySeries,
  getMetafieldValue,
} from '@/lib/cosmic'
import EpisodeReader from '@/components/EpisodeReader'
import EpisodeNav from '@/components/EpisodeNav'
import type { Episode } from '@/types'

export default async function EpisodeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const episode = await getEpisodeBySlug(slug)

  if (!episode) {
    notFound()
  }

  const series = episode.metadata?.series
  const seriesSlug = series?.slug || null
  const seriesTitle = series
    ? getMetafieldValue(series.metadata?.title) || series.title
    : ''
  const displayTitle = getMetafieldValue(episode.metadata?.title) || episode.title
  const episodeNumber = episode.metadata?.episode_number

  // Build prev/next navigation from sibling episodes
  let prev: Episode | null = null
  let next: Episode | null = null

  if (series?.id) {
    const siblings = await getEpisodesBySeries(series.id)
    const currentIndex = siblings.findIndex((e) => e.id === episode.id)
    if (currentIndex !== -1) {
      prev = currentIndex > 0 ? siblings[currentIndex - 1] || null : null
      next =
        currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] || null : null
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        {seriesSlug ? (
          <Link
            href={`/series/${seriesSlug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-ink-400 hover:text-ink-100 transition-colors"
          >
            ← {seriesTitle || 'Back to Series'}
          </Link>
        ) : (
          <Link
            href="/episodes"
            className="inline-flex items-center gap-1 text-sm font-medium text-ink-400 hover:text-ink-100 transition-colors"
          >
            ← All Episodes
          </Link>
        )}
        <div className="mt-3">
          {episodeNumber !== undefined && (
            <span className="text-sm font-semibold text-accent-light">
              Episode {episodeNumber}
            </span>
          )}
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-50">
            {displayTitle}
          </h1>
        </div>
      </div>

      <EpisodeReader episode={episode} />

      <EpisodeNav prev={prev} next={next} seriesSlug={seriesSlug} />
    </div>
  )
}