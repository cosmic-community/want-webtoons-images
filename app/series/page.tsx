import { getAllSeries } from '@/lib/cosmic'
import SeriesCard from '@/components/SeriesCard'

export const metadata = {
  title: 'All Series — Want Webtoons Images',
}

export default async function SeriesPage() {
  const series = await getAllSeries()

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink-50">All Series</h1>
        <p className="mt-2 text-ink-400">Browse the full collection of webtoon series.</p>
      </div>

      {series.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {series.map((s) => (
            <SeriesCard key={s.id} series={s} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <span className="text-6xl">📖</span>
          <p className="mt-4 text-ink-400">No series available yet.</p>
        </div>
      )}
    </div>
  )
}