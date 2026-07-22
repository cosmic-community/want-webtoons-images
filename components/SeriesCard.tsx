import Link from 'next/link'
import type { Series } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StatusBadge from '@/components/StatusBadge'

interface SeriesCardProps {
  series: Series
}

export default function SeriesCard({ series }: SeriesCardProps) {
  const coverImage = series.metadata?.cover_image
  const genre = getMetafieldValue(series.metadata?.genre)
  const author = getMetafieldValue(series.metadata?.author)
  const displayTitle = getMetafieldValue(series.metadata?.title) || series.title

  return (
    <Link
      href={`/series/${series.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-ink-800 bg-ink-900 transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-ink-800">
        {coverImage ? (
          <img
            src={`${coverImage.imgix_url}?w=600&h=800&fit=crop&auto=format,compress`}
            alt={displayTitle}
            width={300}
            height={400}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl text-ink-600">
            📖
          </div>
        )}
        {series.metadata?.status_label && (
          <div className="absolute top-2 right-2">
            <StatusBadge status={series.metadata.status_label} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-base font-bold text-ink-50 group-hover:text-accent-light transition-colors">
          {displayTitle}
        </h3>
        {author && (
          <p className="mt-1 text-xs text-ink-400">by {author}</p>
        )}
        {genre && (
          <span className="mt-auto pt-3 text-xs font-medium text-accent-light">
            {genre}
          </span>
        )}
      </div>
    </Link>
  )
}