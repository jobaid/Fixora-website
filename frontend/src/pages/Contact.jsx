import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Send, Check, Mail, Clock } from 'lucide-react'
import { api } from '../lib/api'
import SEO from '../components/SEO'
import { PAGES, SITE, breadcrumbJsonLd } from '../lib/seo-config'

const VALID_TOPICS = ['sales', 'demo', 'support', 'other']

const inputCls = 'mt-1.5 block w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none'

export default function Contact() {
  const [searchParams] = useSearchParams()
  // Prefill topic from ?topic=demo (etc.) when the user lands here from a CTA
  // like "Book a Demo". Any plan hint in ?plan=xxx is folded into the message.
  const initialTopic = VALID_TOPICS.includes(searchParams.get('topic')) ? searchParams.get('topic') : 'sales'
  const planHint = searchParams.get('plan')
  const initialMessage = initialTopic === 'demo' && planHint
    ? `I would like a demo of Fixora (interested in the ${planHint} plan).`
    : initialTopic === 'demo'
      ? 'I would like to schedule a demo of Fixora.'
      : ''
  const isDemo = initialTopic === 'demo'

  const [form, setForm] = useState({
    name: '', email: '', shop: '', phone: '',
    topic: initialTopic,
    message: initialMessage,
  })
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState('')
  const [err, setErr] = useState('')
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setErr(''); setSent(''); setBusy(true)
    try {
      const r = await api('/public/contact', { method: 'POST', body: form })
      setSent(r.message || 'Thanks! We will be in touch.')
    } catch (e) { setErr(e.message) }
    finally { setBusy(false) }
  }

  return (
    <div className="relative overflow-hidden">
      <SEO
        title={PAGES.contact.title}
        description={PAGES.contact.description}
        keywords={PAGES.contact.keywords}
        path={PAGES.contact.path}
        jsonLd={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-[520px] -z-10" style={{ background: 'linear-gradient(180deg,#f6f7f9 0%,#ffffff 100%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-24 grid lg:grid-cols-5 gap-12 lg:gap-16">
        {/* ───────────── Left: heading + ways to reach us ───────────── */}
        <div className="lg:col-span-2">
          <h1 className="font-display font-extrabold text-slate-900 text-4xl sm:text-5xl leading-[1.04] [text-wrap:balance]">
            {isDemo ? 'Book a Fixora demo' : 'Get in touch'}
          </h1>
          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            {isDemo
              ? 'Tell us a bit about your shop and we will reach out to schedule a demo tailored to how you run things.'
              : "Questions about plans, a demo, or support? Send a note and we'll respond within one business day."}
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex gap-4">
              <span className="shrink-0 w-11 h-11 rounded-xl bg-brand-50 text-brand-600 grid place-items-center"><Mail size={20} aria-hidden="true" /></span>
              <div>
                <div className="font-semibold text-slate-900">Email us</div>
                <div className="mt-0.5 text-sm text-slate-600">
                  Sales: <a href={`mailto:${SITE.emails.sales}`} className="font-medium text-brand-700 hover:text-brand-800">{SITE.emails.sales}</a>
                  <br />
                  General & support: <a href={`mailto:${SITE.emails.general}`} className="font-medium text-brand-700 hover:text-brand-800">{SITE.emails.general}</a>
                </div>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="shrink-0 w-11 h-11 rounded-xl bg-brand-50 text-brand-600 grid place-items-center"><Clock size={20} aria-hidden="true" /></span>
              <div>
                <div className="font-semibold text-slate-900">Response time</div>
                <div className="mt-0.5 text-sm text-slate-600">We reply within one business day.</div>
              </div>
            </li>
          </ul>

          <div className="mt-12 border-t border-slate-200 pt-8">
            <h2 className="font-display font-bold text-xl text-slate-900">What happens next</h2>
            <ol className="mt-5 space-y-4">
              {[
                'You send us your message.',
                'We reply within one business day.',
                isDemo ? 'We set up a demo time that works for your shop.' : 'We answer your question or set up a time to talk.',
              ].map((t, i) => (
                <li key={t} className="flex gap-4 items-start">
                  <span className="shrink-0 w-8 h-8 rounded-full border-2 border-brand-500 text-brand-700 font-display font-extrabold text-sm grid place-items-center">{i + 1}</span>
                  <span className="pt-1 text-slate-700">{t}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ───────────── Right: form ───────────── */}
        <div className="lg:col-span-3">
          {sent ? (
            <div className="bg-white border border-emerald-200 rounded-2xl p-8 flex items-start gap-4" role="status">
              <span className="shrink-0 w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center"><Check size={22} aria-hidden="true" /></span>
              <div>
                <div className="font-display font-bold text-xl text-emerald-900">Message sent</div>
                <div className="mt-1 text-emerald-800">{sent}</div>
              </div>
            </div>
          ) : (
            <form onSubmit={submit}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5"
              style={{ boxShadow: '0 1px 2px rgba(15,23,42,.04), 0 30px 60px -30px rgba(15,23,42,.25)' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Your name" value={form.name} onChange={update('name')} required autoComplete="name" />
                <Field label="Email" value={form.email} onChange={update('email')} type="email" required autoComplete="email" />
                <Field label="Shop name" value={form.shop} onChange={update('shop')} autoComplete="organization" />
                <Field label="Phone (optional)" value={form.phone} onChange={update('phone')} type="tel" autoComplete="tel" />
              </div>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">What's this about?</span>
                <select value={form.topic} onChange={update('topic')} className={inputCls}>
                  <option value="sales">Sales / pricing</option>
                  <option value="demo">Request a demo</option>
                  <option value="support">Support</option>
                  <option value="other">Other</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Message</span>
                <textarea value={form.message} onChange={update('message')} rows={6} required className={inputCls} />
              </label>
              {err && <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800" role="alert">{err}</div>}
              <button type="submit" disabled={busy}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                <Send size={16} aria-hidden="true" /> {busy ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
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
