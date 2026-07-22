import Link from 'next/link'
import { getAllSeries, getAllEpisodes, getMetafieldValue } from '@/lib/cosmic'
import SeriesCard from '@/components/SeriesCard'
import EpisodeCard from '@/components/EpisodeCard'

export default async function HomePage() {
  const [series, episodes] = await Promise.all([getAllSeries(), getAllEpisodes()])

  const featured = series[0]
  const recentEpisodes = episodes.slice(0, 6)

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="py-12 sm:py-16">
        <div className="rounded-2xl border border-ink-800 bg-gradient-to-br from-ink-900 to-ink-950 p-8 sm:p-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-light ring-1 ring-accent/30">
              📖 Webtoon Reader
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-ink-50">
              Want Webtoons Images
            </h1>
            <p className="mt-4 text-lg text-ink-300">
              Dive into beautifully illustrated stories. Scroll through immersive vertical
              panels and follow your favorite series episode by episode.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/series"
                className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Browse Series
              </Link>
              <Link
                href="/episodes"
                className="rounded-lg border border-ink-700 px-5 py-2.5 text-sm font-semibold text-ink-100 transition-colors hover:bg-ink-800"
              >
                Latest Episodes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Series */}
      {featured && (
        <section className="pb-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-ink-50">Featured Series</h2>
            <Link href="/series" className="text-sm font-medium text-accent-light hover:underline">
              View all →
            </Link>
          </div>
          <Link
            href={`/series/${featured.slug}`}
            className="group grid gap-6 rounded-2xl border border-ink-800 bg-ink-900 p-6 sm:grid-cols-3 transition-all hover:border-accent/50"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-ink-800 sm:col-span-1">
              {featured.metadata?.cover_image ? (
                <img
                  src={`${featured.metadata.cover_image.imgix_url}?w=800&h=1067&fit=crop&auto=format,compress`}
                  alt={getMetafieldValue(featured.metadata?.title) || featured.title}
                  width={400}
                  height={533}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-5xl text-ink-600">
                  📖
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center sm:col-span-2">
              <h3 className="text-2xl font-extrabold text-ink-50 group-hover:text-accent-light transition-colors">
                {getMetafieldValue(featured.metadata?.title) || featured.title}
              </h3>
              {getMetafieldValue(featured.metadata?.author) && (
                <p className="mt-1 text-sm text-ink-400">
                  by {getMetafieldValue(featured.metadata?.author)}
                </p>
              )}
              {getMetafieldValue(featured.metadata?.description) && (
                <p className="mt-4 line-clamp-3 text-ink-300">
                  {getMetafieldValue(featured.metadata?.description)}
                </p>
              )}
            </div>
          </Link>
        </section>
      )}

      {/* Recent Episodes */}
      {recentEpisodes.length > 0 && (
        <section className="pb-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-ink-50">Latest Episodes</h2>
            <Link href="/episodes" className="text-sm font-medium text-accent-light hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {recentEpisodes.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} />
            ))}
          </div>
        </section>
      )}

      {/* All Series Grid */}
      {series.length > 0 && (
        <section className="pb-16">
          <h2 className="mb-6 text-xl font-bold text-ink-50">All Series</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {series.map((s) => (
              <SeriesCard key={s.id} series={s} />
            ))}
          </div>
        </section>
      )}

      {series.length === 0 && episodes.length === 0 && (
        <section className="py-24 text-center">
          <span className="text-6xl">📖</span>
          <h2 className="mt-4 text-2xl font-bold text-ink-50">No content yet</h2>
          <p className="mt-2 text-ink-400">
            Add series and episodes in your Cosmic bucket to see them here.
          </p>
        </section>
      )}
    </div>
  )
}