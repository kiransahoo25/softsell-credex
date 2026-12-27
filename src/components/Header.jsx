export default function Header({ dark, onToggleDark }) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-paper/85 dark:bg-ink/85 border-b border-ink/10 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 shrink-0" aria-label="SoftSell home">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-mint text-paper font-display font-bold text-lg" aria-hidden>S</span>
          <span className="font-display font-bold text-xl tracking-tight text-ink dark:text-white">SoftSell</span>
        </a>
        <nav aria-label="Sections" className="hidden md:flex items-center gap-7 text-sm font-medium text-ink/70 dark:text-white/70">
          <a className="hover:text-mint py-2" href="#how">How it works</a>
          <a className="hover:text-mint py-2" href="#why">Why us</a>
          <a className="hover:text-mint py-2" href="#stories">Customer stories</a>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onToggleDark} aria-pressed={dark}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-11 h-11 grid place-items-center rounded-full border border-ink/15 dark:border-white/20 text-ink dark:text-white hover:border-mint transition">
            <span aria-hidden>{dark ? '☀' : '☾'}</span>
          </button>
          <a href="#quote" className="inline-flex items-center min-h-[44px] bg-ink dark:bg-mint text-white text-sm font-semibold px-4 py-2.5 rounded-full hover:bg-mintdark dark:hover:bg-mint transition">
            Get a quote
          </a>
        </div>
      </div>
    </header>
  )
}
