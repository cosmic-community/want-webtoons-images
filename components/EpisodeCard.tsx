import Link from 'next/link'
import type { Episode } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface EpisodeCardProps {
  episode: Episode
}

export default function EpisodeCard({ episode }: EpisodeCardProps) {
  const thumbnail = episode.metadata?.cover_thumbnail
  const episodeNumber = episode.metadata?.episode_number
  const displayTitle = getMetafieldValue(episode.metadata?.title) || episode.title
  const seriesTitle = episode.metadata?.series
    ? getMetafieldValue(episode.metadata.series.metadata?.title) || episode.metadata.series.title
    : ''

  return (
    <Link
      href={`/episodes/${episode.slug}`}
      className="group flex items-center gap-4 rounded-xl border border-ink-800 bg-ink-900 p-3 transition-all hover:border-accent/50"
    >
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-ink-800">
        {thumbnail ? (
          <img
            src={`${thumbnail.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
            alt={displayTitle}
            width={80}
            height={80}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-2xl text-ink-600">
            🖼️
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        {episodeNumber !== undefined && (
          <span className="text-xs font-semibold text-accent-light">
            Episode {episodeNumber}
          </span>
        )}
        <h3 className="line-clamp-2 text-sm font-bold text-ink-50 group-hover:text-accent-light transition-colors">
          {displayTitle}
        </h3>
        {seriesTitle && (
          <p className="mt-0.5 truncate text-xs text-ink-400">{seriesTitle}</p>
        )}
      </div>
    </Link>
  )
}