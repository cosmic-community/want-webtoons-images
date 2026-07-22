import { getAllEpisodes } from '@/lib/cosmic'
import EpisodeCard from '@/components/EpisodeCard'

export const metadata = {
  title: 'All Episodes — Want Webtoons Images',
}

export default async function EpisodesPage() {
  const episodes = await getAllEpisodes()

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink-50">All Episodes</h1>
        <p className="mt-2 text-ink-400">Every episode across all series.</p>
      </div>

      {episodes.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {episodes.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <span className="text-6xl">🖼️</span>
          <p className="mt-4 text-ink-400">No episodes available yet.</p>
        </div>
      )}
    </div>
  )
}