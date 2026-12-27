import Reveal from './Reveal.jsx'

const QUOTES = [
  {
    quote: 'After our merger we were paying for 140 Microsoft 365 seats nobody used. SoftSell valued them the next morning and the money covered our entire Q3 cloud bill.',
    name: 'Priya Nair', role: 'Head of IT', company: 'FinEdge Logistics', initials: 'PN',
    result: '140 seats sold · valued in 1 day',
  },
  {
    quote: 'I expected weeks of vendor paperwork. Instead I uploaded one invoice, accepted the offer, and got paid before our next board meeting. Finance thought I was joking.',
    name: 'Daniel Osei', role: 'Operations Director', company: 'Brightpath Studio', initials: 'DO',
    result: 'Paid in 5 days · zero paperwork chased',
  },
]

export default function Testimonials() {
  return (
    <section id="stories" className="mx-auto max-w-6xl px-5 py-16 md:py-24" aria-labelledby="stories-heading">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-mint">Customer stories</p>
        <h2 id="stories-heading" className="mt-3 font-display font-bold text-3xl sm:text-4xl text-ink dark:text-white">
          Sellers who stopped paying for shelfware
        </h2>
      </Reveal>
      <div className="mt-10 grid md:grid-cols-2 gap-5">
        {QUOTES.map((q, i) => (
          <Reveal as="figure" key={q.name} delay={i * 120}
            className="card-lift flex flex-col rounded-3xl border border-ink/10 dark:border-white/10 bg-white dark:bg-white/5 p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="text-amber2 tracking-widest" role="img" aria-label="Rated 5 out of 5 stars">★★★★★</span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-mint/10 text-mint">{q.result}</span>
            </div>
            <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink dark:text-white">“{q.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-mint text-white font-semibold text-sm" aria-hidden>{q.initials}</span>
              <span>
                <span className="block font-semibold text-ink dark:text-white">{q.name}</span>
                <span className="block text-sm text-ink/60 dark:text-white/60">{q.role}, {q.company}</span>
              </span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
