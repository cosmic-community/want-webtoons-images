import type { Episode } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface EpisodeReaderProps {
  episode: Episode
}

export default function EpisodeReader({ episode }: EpisodeReaderProps) {
  const panels = episode.metadata?.panels
  const storyText = getMetafieldValue(episode.metadata?.story_text)
  const displayTitle = getMetafieldValue(episode.metadata?.title) || episode.title

  const hasPanels = panels && Array.isArray(panels) && panels.length > 0

  return (
    <div className="mx-auto max-w-2xl">
      {hasPanels ? (
        <div className="flex flex-col">
          {panels.map((panel, index) => {
            if (!panel || !panel.imgix_url) return null
            return (
              <img
                key={index}
                src={`${panel.imgix_url}?w=1200&auto=format,compress`}
                alt={`${displayTitle} — panel ${index + 1}`}
                className="w-full"
                loading={index < 2 ? 'eager' : 'lazy'}
              />
            )
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-ink-800 bg-ink-900 py-16 px-6 text-center">
          <span className="text-5xl">🖼️</span>
          <p className="mt-4 text-ink-400">No panels available for this episode yet.</p>
        </div>
      )}

      {storyText && (
        <div className="mt-10 rounded-xl border border-ink-800 bg-ink-900 p-6">
          <h2 className="mb-3 text-lg font-bold text-ink-50">Story</h2>
          <div className="whitespace-pre-line leading-relaxed text-ink-200">
            {storyText}
          </div>
        </div>
      )}
    </div>
  )
}