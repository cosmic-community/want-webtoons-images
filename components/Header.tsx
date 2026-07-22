import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-800 bg-ink-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">📖</span>
            <span className="text-lg font-extrabold tracking-tight text-ink-50 group-hover:text-accent-light transition-colors">
              Want Webtoons
            </span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-ink-300 hover:text-ink-50 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/series"
              className="text-sm font-medium text-ink-300 hover:text-ink-50 transition-colors"
            >
              Series
            </Link>
            <Link
              href="/episodes"
              className="text-sm font-medium text-ink-300 hover:text-ink-50 transition-colors"
            >
              Episodes
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}