# SoftSell

A single-page marketing website for **SoftSell**, a fictional company that buys
unused software licences from businesses. Built for the Credex Web Development
Intern assignment.

## Features

- **Hero** with headline, subheading, dual CTAs, animated count-up trust stats,
  a scrolling "we buy" licence-family strip, and an interactive
  **licence value estimator** as the supporting visual: pick a licence type,
  drag the seat slider (or type the seat count), choose how much term is left,
  and see a rough recovery figure with a likely range and per-seat rate.
- **How It Works** — exactly three steps: upload licence details → receive
  valuation → get paid.
- **Why Choose Us** — four tiles (best market rates, fast payouts, secure/compliant
  transfer, trusted by 500+ companies) with icons.
- **Customer Testimonials** — two dummy reviews with name, role and company.
- **Contact / Lead Form** — name, email, company, licence-type dropdown and
  message, with frontend validation (required fields, email format, helpful
  inline errors on blur/submit, focus moved to the first invalid field,
  `aria-invalid`/`aria-describedby` wiring), a sending state and a
  personalised success state.
- **Light/dark mode toggle** (respects the OS preference on first load).
- Fully responsive (mobile-first), sticky header, sticky mobile CTA bar,
  smooth-scroll anchor nav, scroll-reveal animations (CSS +
  IntersectionObserver, no animation library), visible keyboard focus,
  skip link, and `prefers-reduced-motion` support throughout.
- Logo/favicon (inline SVG) and SEO/Open Graph meta tags.

## Design choices

- Warm paper background, deep ink text, one confident green (`#0E7C66`) and a
  single amber accent — deliberately avoiding the default blue/purple SaaS gradient
  look so the page feels like a real, credible product rather than a template.
- Serif display type (Fraunces) for headlines paired with Inter for body copy,
  giving the finance-adjacent product a trustworthy, editorial feel.
- Copy is written around a concrete pain ("shelfware", post-merger seat overlap,
  renewals piling up) with specific numbers (24-hour valuation, six-day median
  payout) instead of generic filler.
- The estimator turns the hero visual into something a visitor can play with,
  which also demonstrates React state handling beyond static markup.
- Components are split by section (`src/components/`) so each part is easy to
  find, explain and extend.

## Tech stack

- React 18 + Vite 5
- Tailwind CSS 3 (class-based dark mode) via PostCSS/Autoprefixer
- No backend — form validation is frontend-only, as specified

## Local setup

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Requires Node 18+.

## Deployment

The build output in `dist/` is a static site and deploys as-is to Vercel,
Netlify or GitHub Pages:

- **Vercel:** import the repo, framework preset "Vite", build `npm run build`,
  output `dist`.
- **Netlify:** build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** run `npm run build` and publish `dist/` (set Vite `base`
  if serving from a sub-path).

## Time spent

Approximately 3.5 hours: ~30 min planning copy/design direction, ~90 min
building components and the estimator/form logic, ~30 min responsive/dark-mode
polish, ~60 min on a second improvement pass (estimator term/range, count-up
stats, scroll reveals, form accessibility, mobile CTA), plus build
verification and this README.
