import { useEffect, useMemo, useRef, useState } from 'react'

// Rough resale rates per seat, by licence family. Illustrative only —
// the real valuation checks edition, term left and transfer terms.
const RATES = {
  'Microsoft 365': 4200,
  'Adobe Creative Cloud': 9800,
  'Salesforce': 14500,
  'AutoCAD / Autodesk': 22000,
  'Other / mixed': 6000,
}
// Longer remaining term = higher resale value.
const TERMS = [
  { label: 'Under 3 months', factor: 0.55 },
  { label: '3–6 months', factor: 0.8 },
  { label: '6–12 months', factor: 1 },
  { label: 'Over 12 months', factor: 1.2 },
]
const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`

function Estimator() {
  const [type, setType] = useState('Microsoft 365')
  const [seats, setSeats] = useState(25)
  const [term, setTerm] = useState(2) // index into TERMS
  const perSeat = RATES[type] * TERMS[term].factor
  const estimate = useMemo(() => perSeat * seats, [perSeat, seats])
  const low = estimate * 0.85
  const high = estimate * 1.15

  return (
    <div className="relative bg-white dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-3xl p-6 shadow-xl shadow-ink/5 animate-floaty">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-mint">Licence value estimator</p>
        <span className="text-xs px-2 py-1 rounded-full bg-amber2/20 text-ink dark:text-amber2 font-semibold">Live demo</span>
      </div>

      <label className="block mt-5 text-sm font-medium text-ink dark:text-white" htmlFor="est-type">Licence type</label>
      <select id="est-type" value={type} onChange={(e) => setType(e.target.value)}
        className="mt-1.5 w-full min-h-[44px] rounded-xl border border-ink/15 dark:border-white/20 bg-paper dark:bg-ink px-3 py-2.5 text-ink dark:text-white">
        {Object.keys(RATES).map((t) => <option key={t}>{t}</option>)}
      </select>

      <div className="mt-5 flex items-center justify-between gap-3">
        <label className="text-sm font-medium text-ink dark:text-white" htmlFor="est-seats">Unused seats</label>
        <input id="est-seats-num" type="number" min="1" max="500" value={seats} aria-label="Unused seats (number)"
          onChange={(e) => setSeats(Math.min(500, Math.max(1, Number(e.target.value) || 1)))}
          className="w-20 min-h-[44px] rounded-lg border border-ink/15 dark:border-white/20 bg-paper dark:bg-ink px-2 py-1.5 text-right font-bold text-mint" />
      </div>
      <input id="est-seats" type="range" min="1" max="200" value={Math.min(seats, 200)}
        onChange={(e) => setSeats(Number(e.target.value))}
        aria-valuetext={`${seats} seats`}
        className="mt-2 w-full accent-[#0E7C66]" />
      <div className="flex justify-between text-[11px] text-ink/50 dark:text-white/50" aria-hidden><span>1</span><span>200+</span></div>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium text-ink dark:text-white">Time left on licence</legend>
        <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Time left on licence">
          {TERMS.map((t, i) => (
            <button key={t.label} type="button" role="radio" aria-checked={term === i} onClick={() => setTerm(i)}
              className={`min-h-[44px] rounded-xl border px-2 py-2 text-sm font-medium transition ${term === i
                ? 'border-mint bg-mint/10 text-mint'
                : 'border-ink/15 dark:border-white/20 text-ink/70 dark:text-white/70 hover:border-mint'}`}>
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 rounded-2xl bg-paper dark:bg-ink/60 p-4" aria-live="polite">
        <p className="text-xs text-ink/60 dark:text-white/60">You could recover roughly</p>
        <p key={estimate} className="animate-pop font-display text-3xl sm:text-4xl font-bold text-ink dark:text-white">{inr(estimate)}</p>
        <p className="mt-1 text-xs text-ink/60 dark:text-white/60">
          Likely range {inr(low)} – {inr(high)} · about {inr(perSeat)} per seat
        </p>
        <div className="mt-3 h-2 rounded-full bg-ink/10 dark:bg-white/10 overflow-hidden" aria-hidden>
          <div className="h-full rounded-full bg-mint transition-all duration-500"
            style={{ width: `${Math.min(100, (estimate / 1000000) * 100)}%` }} />
        </div>
        <p className="mt-2 text-[11px] text-ink/50 dark:text-white/50">Final offer depends on edition, term left and transfer terms.</p>
      </div>
      <a href="#quote" className="mt-4 block text-center bg-mint hover:bg-mintdark text-white font-semibold py-3.5 rounded-full transition">
        Sell my licences →
      </a>
    </div>
  )
}

// Counts up once when scrolled into view; respects reduced motion.
function Stat({ target, format, label }) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setValue(target); return }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 1200)
        setValue(target * (1 - Math.pow(1 - p, 3)))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [target])
  return (
    <div ref={ref}>
      <dt className="sr-only">{label}</dt>
      <dd className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-white">{format(value)}</dd>
      <dd className="text-xs text-ink/60 dark:text-white/60 mt-0.5">{label}</dd>
    </div>
  )
}

const BUYS = ['Microsoft 365', 'Adobe Creative Cloud', 'Salesforce', 'AutoCAD', 'SAP', 'Oracle', 'Zoom', 'Slack', 'Atlassian', 'VMware']

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-mint/15 blur-3xl" />
      <div aria-hidden className="absolute top-64 -left-32 w-80 h-80 rounded-full bg-amber2/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-10 md:pt-20 md:pb-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="animate-rise inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-mint bg-mint/10 px-3 py-1.5 rounded-full">
            <span aria-hidden>●</span> Trusted by 500+ companies
          </p>
          <h1 className="animate-rise-1 mt-5 font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink dark:text-white">
            Your unused software licences are{' '}
            <span className="relative whitespace-nowrap text-mint">money
              <svg aria-hidden className="absolute -bottom-1 left-0 w-full" viewBox="0 0 100 8" preserveAspectRatio="none"><path d="M2 6 Q 50 0 98 5" stroke="#F2B33D" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
            </span>, sitting idle.
          </h1>
          <p className="animate-rise-2 mt-5 text-lg text-ink/70 dark:text-white/70 max-w-xl">
            Teams shrink, tools change, renewals pile up. SoftSell buys the licences
            you no longer use — valued within 24 hours, paid within a week, with the
            paperwork handled by us.
          </p>
          <div className="animate-rise-3 mt-7 flex flex-wrap gap-3">
            <a href="#quote" className="bg-mint hover:bg-mintdark text-white font-semibold px-6 py-3.5 rounded-full transition">Get a quote</a>
            <a href="#how" className="border border-ink/20 dark:border-white/25 text-ink dark:text-white font-semibold px-6 py-3.5 rounded-full hover:border-mint hover:text-mint transition">See how it works</a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            <Stat target={4.2} format={(v) => `₹${v.toFixed(1)} Cr+`} label="paid out to sellers" />
            <Stat target={24} format={(v) => `${Math.round(v)} hrs`} label="typical valuation" />
            <Stat target={6} format={(v) => `${Math.round(v)} days`} label="median time to payment" />
          </dl>
        </div>
        <Estimator />
      </div>
      <div className="relative border-y border-ink/10 dark:border-white/10 py-4">
        <p className="sr-only">Licence families we buy: {BUYS.join(', ')}</p>
        <div aria-hidden className="marquee-mask overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-3 pr-3">
            {[...BUYS, ...BUYS].map((b, i) => (
              <span key={i} className="whitespace-nowrap rounded-full border border-ink/10 dark:border-white/15 px-4 py-1.5 text-sm font-medium text-ink/60 dark:text-white/60">
                We buy {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
