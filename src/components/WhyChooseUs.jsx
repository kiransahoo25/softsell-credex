import Reveal from './Reveal.jsx'

const REASONS = [
  { icon: '◈', title: 'Best market rates', stat: 'Up to 70% of retail recovered',
    body: 'We resell into a live buyer network, so our offers track real demand — not a fixed lowball table.' },
  { icon: '⚡', title: 'Fast payouts', stat: 'Median 6 days to payment',
    body: 'From accepted offer to money in your account. We tell you the date before you sign.' },
  { icon: '⬢', title: 'Secure, compliant transfer', stat: 'Vendor terms checked every time',
    body: 'Every transfer is checked against the vendor’s licence terms, with documentation your auditors will accept.' },
  { icon: '♥', title: 'Trusted by 500+ companies', stat: '₹4.2 Cr+ paid out so far',
    body: 'From 20-seat startups to listed firms clearing post-merger licence overlap, sellers come back renewal after renewal.' },
]

export default function WhyChooseUs() {
  return (
    <section id="why" className="bg-ink dark:bg-white/5" aria-labelledby="why-heading">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber2">Why choose us</p>
          <h2 id="why-heading" className="mt-3 font-display font-bold text-3xl sm:text-4xl text-white max-w-2xl">
            Selling licences should feel as safe as buying them
          </h2>
        </Reveal>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REASONS.map((r, i) => (
            <Reveal as="article" key={r.title} delay={i * 100}
              className="card-lift rounded-3xl bg-white/5 border border-white/10 p-6 hover:bg-white/10">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-amber2/15 text-amber2 text-lg" aria-hidden>{r.icon}</span>
              <h3 className="mt-4 font-semibold text-white">{r.title}</h3>
              <p className="mt-1 text-sm font-semibold text-amber2">{r.stat}</p>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{r.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
