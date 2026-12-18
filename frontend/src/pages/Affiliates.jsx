import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Send } from 'lucide-react'
import { api } from '../lib/api'
import SEO from '../components/SEO'
import { PAGES, SITE, breadcrumbJsonLd, faqPageJsonLd } from '../lib/seo-config'
import { trackEvent } from '../lib/analytics'

const { commissionUSD: PAY, cookieDays: COOKIE, holdDays: HOLD } = SITE.affiliate

const steps = [
  { title: 'Apply', body: 'Tell us who you are and how you plan to share Fixora. We review every application and reply within two business days.' },
  { title: 'Share your links', body: `Once approved, you get personal links to our homepage, pricing, demo, and signup pages. A shop that clicks one is credited to you for ${COOKIE} days.` },
  { title: 'Get paid', body: `When a shop you referred pays its first invoice, $${PAY} is added to your account. After a ${HOLD}-day refund hold, we pay you by PayPal or bank transfer.` },
]

const audiences = [
  ['Shop consultants and coaches', 'You help owners run a better shop. Fixora is a tool you can point them to.'],
  ['IT providers for repair shops', 'You set up the computers and the network. Recommend the software that runs on them.'],
  ['Parts suppliers and sales reps', 'You visit shops every week and hear what slows them down.'],
  ['Automotive creators', 'Blogs, YouTube channels, podcasts, and newsletters for shop owners and technicians.'],
  ['Accountants and bookkeepers', 'Clean invoices and payment reports make your clients’ books easier to keep.'],
]

const terms = [
  ['Commission', `$${PAY} one time for each shop you refer that becomes a paying Fixora customer.`],
  ['When it counts', 'When the referred shop pays its first invoice after the free trial.'],
  ['Tracking', `${COOKIE} days from the click. If the shop later clicks a different partner’s link, the most recent click gets the credit.`],
  ['Refund hold', `${HOLD} days after the shop’s payment. If that payment is refunded, there is no commission.`],
  ['Payout', 'By PayPal or bank transfer once the hold ends.'],
  ['Not allowed', 'Referring your own shop or company, spam, bidding on “Fixora” in search ads, or presenting yourself as Fixora. Commissions from referrals that break these rules are not paid.'],
]

const faqs = [
  { q: 'Does it cost anything to join?', a: 'No. The affiliate program is free.' },
  { q: 'Do I need to be a Fixora customer?', a: 'No. Anyone who works with or reaches auto repair shop owners can apply.' },
  { q: `How much do I earn per shop?`, a: `$${PAY} for each referred shop that becomes a paying customer. It is a one-time payment per shop.` },
  { q: 'How do I know my referral was tracked?', a: `Sign in to your affiliate dashboard with your email. It shows your clicks, demo requests, signups, paying shops, and the commissions you are owed. Tracking uses a cookie, so the shop needs to sign up in the same browser where they clicked your link, within ${COOKIE} days.` },
  { q: 'What if the shop books a demo first?', a: `Demo requests made after clicking your link appear in your dashboard. If the shop then signs up within ${COOKIE} days of the click, the shop is credited to you.` },
  { q: 'When do I get paid?', a: `The commission is created when the referred shop pays its first invoice. It stays on hold for ${HOLD} days in case the payment is refunded, then we pay you by PayPal or bank transfer.` },
  { q: 'Can I refer my own shop?', a: 'No. Signups using your own email address or your company’s email domain are not credited.' },
]

const inputCls = 'mt-1.5 block w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none'

export default function Affiliates() {
  const [shops, setShops] = useState(10)

  return (
    <div>
      <SEO
        title={PAGES.affiliates.title}
        description={PAGES.affiliates.description}
        keywords={PAGES.affiliates.keywords}
        path={PAGES.affiliates.path}
        jsonLd={[
          faqPageJsonLd(faqs),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Affiliate Program', path: PAGES.affiliates.path },
          ]),
        ]}
      />

      {/* ───────────── Header with earnings calculator ───────────── */}
      <section className="relative overflow-hidden border-b border-slate-200">
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(180deg,#f6f7f9 0%,#ffffff 100%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-16 grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="font-display font-extrabold text-slate-900 text-4xl sm:text-5xl lg:text-6xl leading-[1.04] [text-wrap:balance]">
              Earn ${PAY} for every repair shop you refer
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
              Know auto repair shop owners? Send them to Fixora. When a shop you referred becomes a paying
              customer, we pay you ${PAY}. It’s free to join, and every link is tracked for {COOKIE} days.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#apply"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-colors">
                Apply to join
              </a>
              <Link to="/affiliates/dashboard" className="font-semibold text-brand-700 hover:text-brand-800">
                Already a partner? Sign in
              </Link>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8"
            style={{ boxShadow: '0 1px 2px rgba(15,23,42,.04), 0 30px 60px -30px rgba(15,23,42,.25)' }}>
            <label htmlFor="aff-shops" className="flex items-baseline justify-between gap-4">
              <span className="font-semibold text-slate-900">Shops you refer</span>
              <span className="font-display font-extrabold text-2xl text-slate-900 tabular-nums">{shops}</span>
            </label>
            <input id="aff-shops" type="range" min="1" max="50" value={shops}
              onChange={(e) => setShops(Number(e.target.value))}
              className="mt-4 w-full accent-brand-500 cursor-pointer" />
            <div className="mt-1 flex justify-between text-xs text-slate-500"><span>1</span><span>50</span></div>
            <div className="mt-8 pt-6 border-t border-slate-200">
              <div className="text-sm text-slate-600">You would earn</div>
              <output htmlFor="aff-shops" aria-live="polite"
                className="block font-display font-extrabold text-5xl sm:text-6xl text-brand-600 tabular-nums leading-none mt-2">
                ${(shops * PAY).toLocaleString('en-US')}
              </output>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                ${PAY} for each referred shop that pays its first invoice. One payment per shop.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── How it works ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">How the program works</h2>
        <ol className="mt-12 grid md:grid-cols-3 gap-10 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="md:border-t-2 md:border-slate-900 md:pt-6">
              <span className="w-9 h-9 rounded-full border-2 border-brand-500 text-brand-700 font-display font-extrabold grid place-items-center">{i + 1}</span>
              <h3 className="mt-4 font-display font-bold text-xl text-slate-900">{s.title}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────────── Who it's for + dashboard ───────────── */}
      <section className="bg-[#f6f7f9] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-2 gap-14 lg:gap-20">
          <div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Who joins</h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              Fixora is shop management software for independent auto repair shops. The program suits anyone
              shop owners already trust.
            </p>
            <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {audiences.map(([t, d]) => (
                <div key={t} className="py-4">
                  <dt className="font-semibold text-slate-900">{t}</dt>
                  <dd className="mt-1 text-slate-600">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">See every referral</h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              Your affiliate dashboard shows what your links are doing. Sign in with your email; we send you a
              one-time link, so there is no password to remember.
            </p>
            <ul className="mt-8 space-y-3">
              {['Clicks on your links', 'Demo requests from your visitors', 'Shops that signed up', 'Shops that became paying customers', 'Commissions on hold, ready to pay, and paid'].map((t) => (
                <li key={t} className="flex gap-3 text-slate-800">
                  <Check size={20} className="shrink-0 text-brand-600 mt-0.5" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-slate-600">
              Want to know what shops are signing up for? See <Link to="/features" className="font-semibold text-brand-700 hover:text-brand-800">features</Link> and <Link to="/pricing" className="font-semibold text-brand-700 hover:text-brand-800">pricing</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── Terms + application ───────────── */}
      <section id="apply" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-5 gap-12 lg:gap-16 scroll-mt-20">
        <div className="lg:col-span-2">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Program terms</h2>
          <dl className="mt-8 space-y-6">
            {terms.map(([t, d]) => (
              <div key={t}>
                <dt className="font-semibold text-slate-900">{t}</dt>
                <dd className="mt-1 text-slate-600 leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-3">
          <ApplyForm />
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-24">
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Questions</h2>
        <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="cursor-pointer list-none flex justify-between gap-4 font-semibold text-slate-900">
                {f.q}
                <span aria-hidden className="text-brand-600 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
              </summary>
              <p className="mt-3 text-slate-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-slate-600">
          Something else? Email <a href={`mailto:${SITE.emails.general}`} className="font-semibold text-brand-700 hover:text-brand-800">{SITE.emails.general}</a>.
        </p>
      </section>
    </div>
  )
}

function ApplyForm() {
  const [form, setForm] = useState({ name: '', email: '', company: '', website: '', promotion: '', payoutMethod: 'paypal', payoutEmail: '' })
  const [agree, setAgree] = useState(false)
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState('')
  const [sender, setSender] = useState('')
  const [err, setErr] = useState('')
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setErr(''); setBusy(true)
    try {
      const r = await api('/public/affiliates/apply', { method: 'POST', body: form })
      trackEvent('affiliate_apply', { payout_method: form.payoutMethod })
      setSender(r.sender || SITE.emails.general)
      setSent(r.message || 'Thanks for applying!')
    } catch (e) { setErr(e.message) }
    finally { setBusy(false) }
  }

  if (sent) {
    return (
      <div className="bg-white border border-emerald-200 rounded-2xl p-8 flex items-start gap-4" role="status">
        <span className="shrink-0 w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center"><Check size={22} aria-hidden="true" /></span>
        <div>
          <div className="font-display font-bold text-xl text-emerald-900">Application sent</div>
          <div className="mt-1 text-emerald-800">{sent}</div>
          <div className="mt-5 p-4 rounded-xl bg-white border border-amber-200 text-sm text-slate-700 leading-relaxed">
            <div className="font-semibold text-slate-900">Don’t see our email?</div>
            Check your spam or junk folder and mark it “Not spam”. Then add <strong className="text-slate-900 break-all">{sender}</strong> to
            your contacts or safe senders list, so your approval email and sign-in links reach your inbox.
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit}
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5"
      style={{ boxShadow: '0 1px 2px rgba(15,23,42,.04), 0 30px 60px -30px rgba(15,23,42,.25)' }}>
      <h2 className="font-display font-bold text-2xl text-slate-900">Apply to the affiliate program</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Your name" value={form.name} onChange={update('name')} required autoComplete="name" maxLength={200} />
        <Field label="Email" type="email" value={form.email} onChange={update('email')} required autoComplete="email" maxLength={200} />
        <Field label="Company (optional)" value={form.company} onChange={update('company')} autoComplete="organization" maxLength={200} />
        <Field label="Website or channel (optional)" inputMode="url" placeholder="example.com" value={form.website} onChange={update('website')} autoComplete="url" maxLength={300} />
      </div>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">How will you tell shops about Fixora?</span>
        <textarea value={form.promotion} onChange={update('promotion')} rows={4} required maxLength={2000} className={inputCls}
          placeholder="For example: I visit 40 shops a month as a parts rep, or I run a YouTube channel for shop owners." />
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">How should we pay you?</span>
          <select value={form.payoutMethod} onChange={update('payoutMethod')} className={inputCls}>
            <option value="paypal">PayPal</option>
            <option value="bank">Bank transfer</option>
          </select>
        </label>
        {form.payoutMethod === 'paypal' && (
          <Field label="PayPal email" type="email" value={form.payoutEmail} onChange={update('payoutEmail')} required maxLength={200} />
        )}
      </div>
      {form.payoutMethod === 'bank' && (
        <p className="text-sm text-slate-600">We’ll ask for your bank details by email when your first commission is ready.</p>
      )}
      <label className="flex gap-3 items-start text-sm text-slate-700">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} required className="mt-0.5 w-4 h-4 accent-brand-500" />
        <span>I agree to the program terms on this page.</span>
      </label>
      {err && <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800" role="alert">{err}</div>}
      <button type="submit" disabled={busy}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
        <Send size={16} aria-hidden="true" /> {busy ? 'Sending…' : 'Send application'}
      </button>
    </form>
  )
}

function Field({ label, type = 'text', ...rest }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input type={type} {...rest} className={inputCls} />
    </label>
  )
}
