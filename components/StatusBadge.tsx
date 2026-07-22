import { getMetafieldValue } from '@/lib/cosmic'

interface StatusBadgeProps {
  status?: unknown
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const value = getMetafieldValue(status)
  if (!value) return null

  const lower = value.toLowerCase()
  let colorClasses = 'bg-ink-700 text-ink-100'
  if (lower.includes('ongoing')) {
    colorClasses = 'bg-green-500/15 text-green-400 ring-1 ring-green-500/30'
  } else if (lower.includes('complete')) {
    colorClasses = 'bg-accent/15 text-accent-light ring-1 ring-accent/30'
  } else if (lower.includes('hiatus')) {
    colorClasses = 'bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30'
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${colorClasses}`}
    >
      {value}
    </span>
  )
}