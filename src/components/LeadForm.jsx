import { useRef, useState } from 'react'
import Reveal from './Reveal.jsx'

const LICENCE_TYPES = ['Microsoft 365', 'Adobe Creative Cloud', 'Salesforce', 'AutoCAD / Autodesk', 'SAP / Oracle', 'Other / mixed']
const EMPTY = { name: '', email: '', company: '', licenceType: '', message: '' }
const ORDER = ['name', 'email', 'company', 'licenceType', 'message']

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Enter a valid work email, e.g. you@company.com.'
  if (values.company.trim().length < 2) errors.company = 'Please enter your company name.'
  if (!values.licenceType) errors.licenceType = 'Choose the licence type you want to sell.'
  if (values.message.trim().length > 0 && values.message.trim().length < 10)
    errors.message = 'Add a little more detail (seat count, edition, renewal date) — or leave this blank.'
  return errors
}

const inputCls = (hasError) =>
  `mt-1.5 w-full min-h-[44px] rounded-xl border bg-white dark:bg-ink px-3.5 py-3 text-ink dark:text-white placeholder:text-ink/35 dark:placeholder:text-white/35 outline-none transition focus:border-mint focus:ring-2 focus:ring-mint/50 ${
    hasError ? 'border-red-500' : 'border-ink/15 dark:border-white/20'
  }`

export default function LeadForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [state, setState] = useState('idle') // idle | sending | done
  const formRef = useRef(null)

  const set = (field) => (e) => {
    const next = { ...values, [field]: e.target.value }
    setValues(next)
    if (touched[field]) setErrors(validate(next))
  }
  const blur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validate(values))
  }
  const errorFor = (name) => (touched[name] && errors[name] ? errors[name] : null)
  // Shared a11y wiring: aria-invalid + describedby pointing at the error text.
  const a11y = (name) => ({
    'aria-invalid': Boolean(errorFor(name)),
    'aria-describedby': errorFor(name) ? `lead-${name}-error` : undefined,
  })

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, company: true, licenceType: true, message: true })
    const firstBad = ORDER.find((f) => errs[f])
    if (firstBad) {
      formRef.current?.querySelector(`#lead-${firstBad}`)?.focus()
      return
    }
    setState('sending')
    // Frontend-only demo: simulate the request round-trip.
    setTimeout(() => setState('done'), 800)
  }

  const field = (label, name, control, required = true) => (
    <div>
      <label htmlFor={`lead-${name}`} className="text-sm font-medium text-ink dark:text-white">
        {label} {required
          ? <span className="text-red-500" aria-hidden>*</span>
          : <span className="text-ink/50 dark:text-white/50 font-normal">(optional)</span>}
      </label>
      {control}
      {errorFor(name) && (
        <p id={`lead-${name}-error`} role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {errorFor(name)}
        </p>
      )}
    </div>
  )

  return (
    <section id="quote" className="mx-auto max-w-6xl px-5 pb-24 md:pb-28" aria-labelledby="quote-heading">
      <Reveal className="grid md:grid-cols-5 rounded-[2rem] overflow-hidden border border-ink/10 dark:border-white/10 shadow-xl shadow-ink/5">
        <div className="md:col-span-2 bg-mint p-8 md:p-10 text-white">
          <h2 id="quote-heading" className="font-display font-bold text-3xl leading-tight">Get your valuation</h2>
          <p className="mt-3 text-white/85 leading-relaxed">
            Tell us what you’re holding. We reply within one business day with a
            valuation or the two questions we need to finish one.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-white/90">
            <li>✓ No obligation to accept</li>
            <li>✓ Your details stay with our valuations team</li>
            <li>✓ Offer valid for 14 days</li>
          </ul>
          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/20 pt-6">
            <div><dd className="font-display text-2xl font-bold">500+</dd><dd className="text-xs text-white/75">companies sold with us</dd></div>
            <div><dd className="font-display text-2xl font-bold">24 hrs</dd><dd className="text-xs text-white/75">typical valuation time</dd></div>
          </dl>
        </div>

        <div className="md:col-span-3 bg-white dark:bg-white/5 p-6 sm:p-8 md:p-10">
          {state === 'done' ? (
            <div className="h-full grid place-items-center text-center py-10" role="status">
              <div>
                <span className="animate-check mx-auto grid place-items-center w-14 h-14 rounded-full bg-mint text-white text-2xl" aria-hidden>✓</span>
                <h3 className="mt-4 font-display font-bold text-2xl text-ink dark:text-white">
                  Thanks, {values.name.trim().split(' ')[0]} — request received.
                </h3>
                <p className="mt-2 text-ink/70 dark:text-white/70 max-w-sm">
                  We’ll value your {values.licenceType} licences and reply to {values.email} within one business day.
                </p>
                <button type="button"
                  onClick={() => { setValues(EMPTY); setErrors({}); setTouched({}); setState('idle') }}
                  className="mt-6 min-h-[44px] border border-ink/20 dark:border-white/25 text-ink dark:text-white font-semibold px-5 py-2.5 rounded-full hover:border-mint hover:text-mint transition">
                  Value another licence
                </button>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="grid sm:grid-cols-2 gap-5">
              {field('Your name', 'name',
                <input id="lead-name" autoComplete="name" required placeholder="Asha Verma" {...a11y('name')}
                  value={values.name} onChange={set('name')} onBlur={blur('name')}
                  className={inputCls(errorFor('name'))} />)}
              {field('Work email', 'email',
                <input id="lead-email" type="email" autoComplete="email" required placeholder="asha@company.com" {...a11y('email')}
                  value={values.email} onChange={set('email')} onBlur={blur('email')}
                  className={inputCls(errorFor('email'))} />)}
              {field('Company', 'company',
                <input id="lead-company" autoComplete="organization" required placeholder="Company Pvt. Ltd." {...a11y('company')}
                  value={values.company} onChange={set('company')} onBlur={blur('company')}
                  className={inputCls(errorFor('company'))} />)}
              {field('Licence type', 'licenceType',
                <select id="lead-licenceType" required {...a11y('licenceType')} value={values.licenceType}
                  onChange={set('licenceType')} onBlur={blur('licenceType')}
                  className={inputCls(errorFor('licenceType'))}>
                  <option value="">Select a licence type…</option>
                  {LICENCE_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>)}
              <div className="sm:col-span-2">
                {field('Message', 'message',
                  <>
                    <textarea id="lead-message" rows={4} maxLength={600} {...a11y('message')}
                      placeholder="e.g. 40 Microsoft 365 E3 seats, renewed in March, team downsized in October."
                      value={values.message} onChange={set('message')} onBlur={blur('message')}
                      className={inputCls(errorFor('message'))} />
                    <p className="mt-1 text-right text-[11px] text-ink/45 dark:text-white/45" aria-hidden>{values.message.length}/600</p>
                  </>, false)}
              </div>
              <button type="submit" disabled={state === 'sending'} aria-busy={state === 'sending'}
                className="sm:col-span-2 min-h-[48px] bg-mint hover:bg-mintdark disabled:opacity-70 text-white font-semibold py-3.5 rounded-full transition">
                {state === 'sending' ? 'Sending…' : 'Request my valuation →'}
              </button>
              <p className="sm:col-span-2 text-xs text-ink/50 dark:text-white/50 text-center">
                Frontend demo — this form validates in your browser and does not send data anywhere yet.
              </p>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  )
}
