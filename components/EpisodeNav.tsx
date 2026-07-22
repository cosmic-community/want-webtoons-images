import Link from 'next/link'
import type { Episode } from '@/types'

interface EpisodeNavProps {
  prev: Episode | null
  next: Episode | null
  seriesSlug: string | null
}

export default function EpisodeNav({ prev, next, seriesSlug }: EpisodeNavProps) {
  return (
    <div className="mx-auto mt-10 flex max-w-2xl items-center justify-between gap-4">
      {prev ? (
        <Link
          href={`/episodes/${prev.slug}`}
          className="flex flex-1 items-center gap-2 rounded-lg border border-ink-800 bg-ink-900 px-4 py-3 text-sm font-medium text-ink-200 transition-colors hover:border-accent/50 hover:text-ink-50"
        >
          <span>←</span>
          <span className="truncate">Previous</span>
        </Link>
      ) : (
        <span className="flex-1" />
      )}

      {seriesSlug && (
        <Link
          href={`/series/${seriesSlug}`}
          className="rounded-lg border border-ink-800 bg-ink-900 px-4 py-3 text-sm font-medium text-ink-300 transition-colors hover:border-accent/50 hover:text-ink-50"
        >
          All Episodes
        </Link>
      )}

      {next ? (
        <Link
          href={`/episodes/${next.slug}`}
          className="flex flex-1 items-center justify-end gap-2 rounded-lg border border-ink-800 bg-ink-900 px-4 py-3 text-sm font-medium text-ink-200 transition-colors hover:border-accent/50 hover:text-ink-50"
        >
          <span className="truncate">Next</span>
          <span>→</span>
        </Link>
      ) : (
        <span className="flex-1" />
      )}
    </div>
  )
}