import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Minus, Loader2, ChevronDown, CalendarCheck, CreditCard, Settings, ShieldCheck } from 'lucide-react'
import { api } from '../lib/api'
import SEO from '../components/SEO'
import { PAGES, breadcrumbJsonLd, faqPageJsonLd } from '../lib/seo-config'

// Plain-English names for the feature keys stored on each plan in SaaS Admin → Plans.
// Unknown keys (added later in Admin) still show up, title-cased, under "Other".
const FEATURE_GROUPS = [
  ['Shop management', {
    dashboard: 'Dashboard', orders: 'Estimates & repair orders', invoices: 'Invoices',
    customers: 'Customer records', vehicles: 'Vehicle records & history', settings: 'Shop settings',
    notifications: 'Notifications', reopen_documents: 'Reopen closed documents', void_documents: 'Void documents',
  }],
  ['Inspections & approvals', {
    inspections: 'Digital vehicle inspections', inspection_photos: 'Inspection photos',
    technician_submit: 'Technician mobile submit', authorization: 'Online customer approvals',
    share_link: 'Customer share links',
  }],
  ['Payments & communication', {
    payments: 'Payment tracking', online_payments: 'Online payments with Stripe', deposit_payments: 'Deposits',
    payment_receipts: 'Emailed payment receipts', chat: 'Customer chat', email_templates: 'Email templates',
    customer_broadcast: 'Customer email broadcasts',
  }],
  ['Reports', {
    reports: 'Reports', sales_reports: 'Sales reports', advanced_reports: 'Advanced reports',
    parts_profit: 'Parts profit report', payments_report: 'Payments report', tax_report: 'Tax report',
  }],
  ['Repair information', {
    repair_info: 'Repair information', diagnostics: 'Diagnostics', dtc: 'Trouble code (DTC) lookup',
    wiring: 'Wiring diagrams', maintenance: 'Maintenance information', bulletins: 'Technical service bulletins',
  }],
  ['Security & admin', {
    mfa: 'Two-factor sign-in', password_reset: 'Password reset', backup: 'Backup & restore',
    audit_log: 'Audit log', integrations_hub: 'Integrations',
  }],
]
const KNOWN = Object.assign({}, ...FEATURE_GROUPS.map(([, m]) => m))
const ORDER = Object.keys(KNOWN)
const label = (k) => KNOWN[k] || k.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase())
const byOrder = (a, b) => (ORDER.indexOf(a) + 1 || 999) - (ORDER.indexOf(b) + 1 || 999)

const money = (n) => `$${Math.round(n).toLocaleString('en-US')}`
const savePct = (p) => (p.annualPrice && p.monthlyPrice ? Math.max(0, Math.round((1 - p.annualPrice / (p.monthlyPrice * 12)) * 100)) : 0)
const GRID_COLS = { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }

// Card highlights: what this plan adds over the previous one, but only claim
// "Everything in X, plus" when the previous plan really is a subset.
function highlights(plans, i) {
  const feats = [...(plans[i].features || [])].sort(byOrder)
  const prev = plans[i - 1]
  if (prev && prev.features.every((f) => feats.includes(f))) {
    const extra = feats.filter((f) => !prev.features.includes(f))
    if (extra.length) return { heading: `Everything in ${prev.name}, plus:`, items: extra }
  }
  // Lead with what sets this plan apart; features every plan has go last.
  const common = (f) => plans.every((p) => (p.features || []).includes(f))
  return { heading: 'Includes:', items: [...feats.filter((f) => !common(f)), ...feats.filter(common)] }
}

const faqs = [
  { q: 'When will my card be charged?', a: 'Your plan is charged once the 30-day free trial ends. At signup we make a one-time $0.30 card check, which is refunded automatically within 5 days. Cancel any time before the trial ends from Settings → Billing and you won’t be charged for the plan.' },
  { q: 'Can I switch plans later?', a: 'Yes. You can upgrade or downgrade from Settings → Billing.' },
  { q: 'What payment methods do you accept?', a: 'Major credit and debit cards, processed securely by Stripe.' },
  { q: 'Are there long-term contracts?', a: 'No. Plans are month-to-month, or annual if you prefer to pay yearly and save.' },
]

export default function Pricing() {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [annual, setAnnual] = useState(false)
  const [cmp, setCmp] = useState(0) // plan shown in the phone-size comparison

  useEffect(() => {
    // Served by the main Fixora app (same endpoint its signup page uses);
    // nginx routes /api/ on www.fixoraerp.com to that app.
    api('/public/signup/plans').then(setPlans).catch((e) => setErr(e.message)).finally(() => setLoading(false))
  }, [])

  const maxSave = Math.max(0, ...plans.map(savePct))
  const trialDays = plans.length && plans.every((p) => p.trialDays === plans[0].trialDays) ? plans[0].trialDays : 30
  const allFeatures = [...new Set(plans.flatMap((p) => p.features || []))].sort(byOrder)
  const groups = [
    ...FEATURE_GROUPS.map(([g, m]) => [g, allFeatures.filter((f) => f in m)]),
    ['Other', allFeatures.filter((f) => !(f in KNOWN))],
  ].filter(([, fs]) => fs.length)

  return (
    <div>
      <SEO
        title={PAGES.pricing.title}
        description={PAGES.pricing.description}
        keywords={PAGES.pricing.keywords}
        path={PAGES.pricing.path}
        jsonLd={[
          faqPageJsonLd(faqs),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Pricing', path: '/pricing' },
          ]),
        ]}
      />

      {/* ───────────── Hero + plans ───────────── */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10"
          style={{ background: 'linear-gradient(180deg,#f6f7f9 0%,#ffffff 420px)' }} />
        <div aria-hidden className="absolute inset-x-0 top-0 h-[480px] -z-10 opacity-60"
          style={{
            backgroundImage: 'linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(70% 80% at 50% 0%, black, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(70% 80% at 50% 0%, black, transparent 75%)',
          }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-20">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="font-display font-extrabold text-slate-900 text-4xl sm:text-5xl lg:text-6xl leading-[1.04] [text-wrap:balance]">
              Simple pricing for auto repair shops
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Every plan starts with a {trialDays}-day free trial with full access. Your card is charged
              after the trial ends. Cancel any time, right from Settings.
            </p>

            <div role="group" aria-label="Billing period"
              className="mt-9 inline-flex items-center p-1 rounded-full bg-white border border-slate-300">
              {[[false, 'Monthly'], [true, 'Annual']].map(([val, text]) => (
                <button key={text} type="button" onClick={() => setAnnual(val)} aria-pressed={annual === val}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600
                    ${annual === val ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'}`}>
                  {text}
                  {val && maxSave > 0 && (
                    <span className={`ml-2 text-xs font-semibold ${annual ? 'text-brand-300' : 'text-brand-700'}`}>Save up to {maxSave}%</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {loading && (
            <div className="mt-20 min-h-screen flex justify-center items-start text-slate-500" role="status">
              <Loader2 className="animate-spin mr-2" size={18} aria-hidden="true" /> Loading plans…
            </div>
          )}
          {err && (
            <div className="mt-12 max-w-xl mx-auto p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-800">
              Plans couldn&rsquo;t be loaded ({err}). Refresh the page, or <Link to="/contact?topic=sales" className="font-semibold underline">ask us for pricing</Link>.
            </div>
          )}

          {!loading && !err && (
            <div className={`mt-14 grid gap-5 sm:grid-cols-2 ${GRID_COLS[Math.min(plans.length, 4)] || 'lg:grid-cols-3'} items-stretch`}>
              {plans.map((p, i) => {
                const dark = p.highlighted
                const price = annual && p.annualPrice ? p.annualPrice / 12 : p.monthlyPrice
                const h = highlights(plans, i)
                const shown = h.items.slice(0, 7)
                return (
                  <div key={p.key}
                    className={`relative flex flex-col rounded-2xl p-7 ${dark ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200'}`}
                    style={{ boxShadow: dark ? '0 30px 60px -24px rgba(15,23,42,.55)' : '0 1px 2px rgba(15,23,42,.04), 0 18px 40px -24px rgba(15,23,42,.2)' }}>
                    {dark && (
                      <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-brand-500 text-white text-xs font-semibold">Recommended</span>
                    )}
                    <h2 className="font-display font-extrabold text-xl">{p.name}</h2>
                    <p className={`mt-2 text-sm leading-relaxed min-h-[2.5rem] ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{p.tagline}</p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="font-display font-extrabold text-5xl tracking-tight tabular-nums">{money(price)}</span>
                      <span className={dark ? 'text-slate-400' : 'text-slate-500'}>/month</span>
                    </div>
                    <div className={`mt-1 text-sm ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {annual && p.annualPrice
                        ? <>Billed {money(p.annualPrice)} yearly{savePct(p) > 0 && <> · save {savePct(p)}%</>}</>
                        : 'Billed monthly, no commitment'}
                    </div>
                    {p.trialDays > 0 && (
                      <div className={`mt-3 text-sm font-medium ${dark ? 'text-emerald-300' : 'text-emerald-700'}`}>{p.trialDays}-day free trial</div>
                    )}

                    <Link to={`/contact?topic=demo&plan=${encodeURIComponent(p.name)}`}
                      className={`mt-6 inline-flex items-center justify-center w-full px-4 py-3 rounded-xl font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                        ${dark ? 'bg-brand-500 text-white hover:bg-brand-600 focus-visible:outline-white' : 'bg-slate-900 text-white hover:bg-slate-800 focus-visible:outline-brand-600'}`}>
                      Book a Demo
                    </Link>

                    <div className={`mt-7 pt-6 border-t ${dark ? 'border-white/10' : 'border-slate-200'}`}>
                      <div className={`text-sm font-semibold ${dark ? 'text-white' : 'text-slate-900'}`}>{h.heading}</div>
                      <ul className={`mt-3 space-y-2.5 text-sm ${dark ? 'text-slate-200' : 'text-slate-700'}`}>
                        {shown.map((f) => (
                          <li key={f} className="flex items-start gap-2.5">
                            <Check size={16} className={`mt-0.5 shrink-0 ${dark ? 'text-brand-400' : 'text-brand-600'}`} aria-hidden="true" />
                            {label(f)}
                          </li>
                        ))}
                      </ul>
                      {h.items.length > shown.length && (
                        <a href="#compare" onClick={() => setCmp(i)} className={`mt-3 inline-block text-sm font-semibold ${dark ? 'text-brand-300 hover:text-brand-200' : 'text-brand-700 hover:text-brand-800'}`}>
                          + {h.items.length - shown.length} more in the comparison
                        </a>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          <ul className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4 text-sm text-slate-700 max-w-5xl mx-auto">
            {[
              [CalendarCheck, `${trialDays}-day free trial on every plan`],
              [Settings, 'Month-to-month, cancel from Settings'],
              [CreditCard, 'Card payments processed by Stripe'],
              [ShieldCheck, 'Each shop’s data kept separate'],
            ].map(([Icon, text]) => (
              <li key={text} className="flex items-center gap-2.5">
                <Icon size={18} className="text-brand-600 shrink-0" aria-hidden="true" /> {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Compare plans ───────────── */}
      {!loading && !err && plans.length > 0 && (
        <section id="compare" className="bg-[#f6f7f9] border-y border-slate-200 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Compare plans</h2>
            <p className="mt-3 text-slate-600">Everything each plan includes.</p>

            {/* Phones: pick a plan, see its full checklist (a 4-column table doesn't fit). */}
            <div className="md:hidden mt-8">
              <div role="group" aria-label="Choose a plan to compare" className="flex flex-wrap gap-2">
                {plans.map((p, i) => (
                  <button key={p.key} type="button" onClick={() => setCmp(i)} aria-pressed={cmp === i}
                    className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600
                      ${cmp === i ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-300 text-slate-700'}`}>
                    {p.name}
                  </button>
                ))}
              </div>
              {plans[cmp] && (
                <div className="mt-4 rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-200 flex items-baseline justify-between gap-3">
                    <span className="font-display font-bold text-lg text-slate-900">{plans[cmp].name}</span>
                    <span className="text-sm text-slate-500 whitespace-nowrap">
                      {money(annual && plans[cmp].annualPrice ? plans[cmp].annualPrice / 12 : plans[cmp].monthlyPrice)}/mo
                    </span>
                  </div>
                  {groups.map(([g, fs]) => (
                    <div key={g}>
                      <h3 className="px-5 py-2.5 bg-slate-50 border-y border-slate-200 text-sm font-semibold text-slate-900">{g}</h3>
                      <ul className="divide-y divide-slate-100">
                        {fs.map((f) => {
                          const has = plans[cmp].features.includes(f)
                          return (
                            <li key={f} className={`flex items-center gap-3 px-5 py-3 text-sm ${has ? 'text-slate-800' : 'text-slate-400'}`}>
                              {has
                                ? <Check size={18} className="shrink-0 text-brand-600" aria-hidden="true" />
                                : <Minus size={16} className="shrink-0 text-slate-300" aria-hidden="true" />}
                              <span>{label(f)}<span className="sr-only">{has ? ', included' : ', not included'}</span></span>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden md:block mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th scope="col" className="sticky left-0 bg-white text-left font-semibold text-slate-900 px-5 py-4 w-[34%]">Feature</th>
                    {plans.map((p) => (
                      <th key={p.key} scope="col" className="px-4 py-4 text-center align-bottom">
                        <div className="font-semibold text-slate-900">{p.name}</div>
                        <div className="text-slate-500 font-normal">{money(annual && p.annualPrice ? p.annualPrice / 12 : p.monthlyPrice)}/mo</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                {groups.map(([g, fs]) => (
                  <tbody key={g}>
                    <tr>
                      <th scope="colgroup" colSpan={plans.length + 1}
                        className="sticky left-0 bg-slate-50 text-left px-5 py-2.5 font-semibold text-slate-900 border-y border-slate-200">
                        {g}
                      </th>
                    </tr>
                    {fs.map((f) => (
                      <tr key={f} className="border-b border-slate-100 last:border-0">
                        <th scope="row" className="sticky left-0 bg-white text-left font-normal text-slate-700 px-5 py-3">{label(f)}</th>
                        {plans.map((p) => (
                          <td key={p.key} className="px-4 py-3 text-center">
                            {p.features.includes(f)
                              ? <><Check size={18} className="inline text-brand-600" aria-hidden="true" /><span className="sr-only">Included</span></>
                              : <><Minus size={16} className="inline text-slate-300" aria-hidden="true" /><span className="sr-only">Not included</span></>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ───────────── Pricing FAQ ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-3 gap-10 lg:gap-16">
        <div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Pricing questions</h2>
          <p className="mt-4 text-slate-600">
            More answers in the <Link to="/faq" className="font-semibold text-brand-700 hover:text-brand-800">full FAQ</Link>.
          </p>
        </div>
        <div className="lg:col-span-2 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none font-semibold text-slate-900 text-base sm:text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
                {f.q}
                <ChevronDown size={20} className="shrink-0 text-slate-500 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="pb-5 pr-8 text-[15px] text-slate-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 sm:p-16 text-center">
          <div aria-hidden className="absolute inset-0"
            style={{ background: 'radial-gradient(60% 80% at 50% 120%, rgba(249,115,22,0.35), transparent 70%)' }} />
          <div className="relative">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">Not sure which plan fits?</h2>
            <p className="mt-5 text-slate-300 max-w-xl mx-auto text-lg">
              Tell us how your shop runs and we&rsquo;ll walk you through the right plan. We reply within one business day.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link to="/contact?topic=demo"
                className="inline-flex items-center px-7 py-4 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors">
                Book a Demo
              </Link>
              <Link to="/contact?topic=sales"
                className="inline-flex items-center px-7 py-4 rounded-xl text-white font-semibold border border-white/30 hover:border-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors">
                Talk to sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
