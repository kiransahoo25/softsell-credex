import Reveal from './Reveal.jsx'

const STEPS = [
  { n: '01', icon: '⬆', title: 'Upload licence details', meta: 'Takes ~2 minutes',
    body: 'Tell us what you hold — product, edition, seat count and renewal date. A screenshot of your admin console or the original invoice is enough to start.' },
  { n: '02', icon: '₹', title: 'Receive your valuation', meta: 'Within 24 hours',
    body: 'We check resale demand, remaining term and transfer eligibility, then send one clear offer. No obligation, no haggling theatre.' },
  { n: '03', icon: '✓', title: 'Get paid', meta: 'Median 6 days',
    body: 'Accept the offer and we handle the transfer paperwork with the vendor. Payment lands in your account — typically within six days.' },
]

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-5 py-16 md:py-24" aria-labelledby="how-heading">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-mint">How it works</p>
        <h2 id="how-heading" className="mt-3 font-display font-bold text-3xl sm:text-4xl text-ink dark:text-white max-w-2xl">
          From shelfware to bank transfer in three steps
        </h2>
      </Reveal>
      <ol className="relative mt-10 grid md:grid-cols-3 gap-5">
        <span aria-hidden className="hidden md:block absolute top-12 left-[16%] right-[16%] border-t-2 border-dashed border-mint/30" />
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.n} delay={i * 120}
            className="card-lift relative rounded-3xl border border-ink/10 dark:border-white/10 bg-white dark:bg-white/5 p-6">
            <span className="absolute top-5 right-6 font-display text-4xl font-bold text-ink/10 dark:text-white/10" aria-hidden>{s.n}</span>
            <span className="relative grid place-items-center w-12 h-12 rounded-2xl bg-mint text-white text-xl font-bold" aria-hidden>{s.icon}</span>
            <h3 className="mt-5 font-semibold text-lg text-ink dark:text-white">{s.title}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-mint">{s.meta}</p>
            <p className="mt-2 text-ink/70 dark:text-white/70 leading-relaxed">{s.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
