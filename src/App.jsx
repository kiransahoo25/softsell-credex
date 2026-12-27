import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Testimonials from './components/Testimonials.jsx'
import LeadForm from './components/LeadForm.jsx'

export default function App() {
  const [dark, setDark] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches,
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div className="min-h-screen bg-paper dark:bg-ink transition-colors">
      <a href="#quote"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-full focus:bg-mint focus:px-4 focus:py-2 focus:text-white focus:font-semibold">
        Skip to valuation form
      </a>
      <Header dark={dark} onToggleDark={() => setDark((d) => !d)} />
      <main>
        <Hero />
        <HowItWorks />
        <WhyChooseUs />
        <Testimonials />
        <LeadForm />
      </main>
      <footer className="border-t border-ink/10 dark:border-white/10 pb-24 md:pb-0">
        <div className="mx-auto max-w-6xl px-5 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-ink/60 dark:text-white/60">
          <p><span className="font-display font-bold text-ink dark:text-white">SoftSell</span> — unused licences, turned into cash.</p>
          <nav aria-label="Footer" className="flex gap-5">
            <a className="hover:text-mint py-1" href="#how">How it works</a>
            <a className="hover:text-mint py-1" href="#why">Why us</a>
            <a className="hover:text-mint py-1" href="#quote">Get a quote</a>
          </nav>
          <p>Demo marketing site built for the Credex web development assignment.</p>
        </div>
      </footer>
      {/* Sticky mobile CTA — thumb-reachable on small screens only */}
      <div className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-ink/10 dark:border-white/10 bg-paper/95 dark:bg-ink/95 backdrop-blur px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a href="#quote" className="block text-center bg-mint hover:bg-mintdark text-white font-semibold py-3.5 rounded-full">
          Get my valuation — free
        </a>
      </div>
    </div>
  )
}
