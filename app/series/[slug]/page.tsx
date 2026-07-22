// app/series/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getSeriesBySlug, getEpisodesBySeries, getMetafieldValue } from '@/lib/cosmic'
import StatusBadge from '@/components/StatusBadge'
import EpisodeCard from '@/components/EpisodeCard'

export default async function SeriesDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const series = await getSeriesBySlug(slug)

  if (!series) {
    notFound()
  }

  const episodes = await getEpisodesBySeries(series.id)
  const coverImage = series.metadata?.cover_image
  const displayTitle = getMetafieldValue(series.metadata?.title) || series.title
  const author = getMetafieldValue(series.metadata?.author)
  const genre = getMetafieldValue(series.metadata?.genre)
  const description = getMetafieldValue(series.metadata?.description)

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/series"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-ink-400 hover:text-ink-100 transition-colors"
      >
        ← Back to Series
      </Link>

      <div className="grid gap-8 sm:grid-cols-3">
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-ink-800 sm:col-span-1">
          {coverImage ? (
            <img
              src={`${coverImage.imgix_url}?w=800&h=1067&fit=crop&auto=format,compress`}
              alt={displayTitle}
              width={400}
              height={533}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-5xl text-ink-600">
              📖
            </div>
          )}
        </div>

        <div className="sm:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            {series.metadata?.status_label && (
              <StatusBadge status={series.metadata.status_label} />
            )}
            {genre && (
              <span className="text-xs font-semibold text-accent-light">{genre}</span>
            )}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-50">
            {displayTitle}
          </h1>
          {author && <p className="mt-1 text-sm text-ink-400">by {author}</p>}
          {description && (
            <p className="mt-4 whitespace-pre-line leading-relaxed text-ink-300">
              {description}
            </p>
          )}
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-6 text-xl font-bold text-ink-50">
          Episodes {episodes.length > 0 && `(${episodes.length})`}
        </h2>
        {episodes.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {episodes.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-ink-800 bg-ink-900 py-12 text-center">
            <span className="text-4xl">🖼️</span>
            <p className="mt-3 text-ink-400">No episodes published yet.</p>
          </div>
        )}
      </section>
    </div>
  )
}