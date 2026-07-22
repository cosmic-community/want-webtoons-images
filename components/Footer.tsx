export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-ink-800 bg-ink-950 mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-ink-400">
            <span className="mr-1">📖</span> Want Webtoons Images
          </p>
          <p className="text-sm text-ink-500">
            &copy; {year} — Read. Scroll. Enjoy.
          </p>
        </div>
      </div>
    </footer>
  )
}