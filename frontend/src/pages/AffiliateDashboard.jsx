import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Copy, Check, LogOut, Mail } from 'lucide-react'
import { api } from '../lib/api'
import SEO from '../components/SEO'
import { PAGES, SITE } from '../lib/seo-config'

const STATUS = {
  pending: { label: 'On hold', cls: 'bg-amber-100 text-amber-800' },
  approved: { label: 'Ready to pay', cls: 'bg-blue-100 text-blue-800' },
  paid: { label: 'Paid', cls: 'bg-emerald-100 text-emerald-800' },
  voided: { label: 'Refunded, not paid', cls: 'bg-slate-200 text-slate-700' },
}

const fmt = (d) => (d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '')

export default function AffiliateDashboard() {
  const [me, setMe] = useState(null)
  const [state, setState] = useState('loading') // loading | signin | ready
  const [err, setErr] = useState('')

  useEffect(() => {
    const token = new URLSearchParams(window.location.hash.slice(1)).get('token')
    ;(async () => {
      if (token) {
        // Drop the one-time token from the address bar before anything else.
        window.history.replaceState(null, '', window.location.pathname)
        try {
          await api('/public/affiliates/session', { method: 'POST', body: { token } })
        } catch (e) {
          setErr(e.message)
        }
      }
      try {
        setMe(await api('/public/affiliates/me'))
        setState('ready')
      } catch {
        setState('signin')
      }
    })()
  }, [])

  const logout = async () => {
    await api('/public/affiliates/logout', { method: 'POST' }).catch(() => {})
    setMe(null); setState('signin')
  }

  return (
    <div className="relative overflow-hidden">
      <SEO title={PAGES.affiliateDashboard.title} description={PAGES.affiliateDashboard.description} path={PAGES.affiliateDashboard.path} noindex />
      <div aria-hidden className="absolute inset-x-0 top-0 h-[420px] -z-10" style={{ background: 'linear-gradient(180deg,#f6f7f9 0%,#ffffff 100%)' }} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16 pb-24 min-h-[60vh]">
        {state === 'loading' && <p className="text-slate-500">Loading your dashboard…</p>}
        {state === 'signin' && <SignIn initialError={err} />}
        {state === 'ready' && me && <Dashboard me={me} onLogout={logout} />}
      </div>
    </div>
  )
}

function SignIn({ initialError }) {
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState('')
  const [err, setErr] = useState(initialError)

  const submit = async (e) => {
    e.preventDefault()
    setErr(''); setBusy(true)
    try {
      const r = await api('/public/affiliates/login', { method: 'POST', body: { email } })
      setSent(r.message)
    } catch (e) { setErr(e.message) }
    finally { setBusy(false) }
  }

  return (
    <div className="max-w-md">
      <h1 className="font-display font-extrabold text-slate-900 text-4xl leading-tight">Affiliate dashboard</h1>
      <p className="mt-4 text-slate-600 leading-relaxed">
        Enter the email you applied with. We’ll send you a sign-in link that works for 30 minutes.
      </p>
      {sent ? (
        <div className="mt-8 bg-white border border-emerald-200 rounded-2xl p-6 flex gap-4" role="status">
          <Mail size={22} className="shrink-0 text-emerald-700" aria-hidden="true" />
          <p className="text-emerald-900">{sent}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Email</span>
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 block w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none" />
          </label>
          {err && <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800" role="alert">{err}</div>}
          <button type="submit" disabled={busy}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-colors disabled:opacity-60">
            {busy ? 'Sending…' : 'Email me a sign-in link'}
          </button>
        </form>
      )}
      <p className="mt-10 text-sm text-slate-600">
        Not a partner yet? <Link to="/affiliates" className="font-semibold text-brand-700 hover:text-brand-800">Apply to the affiliate program</Link>.
      </p>
    </div>
  )
}

function Dashboard({ me, onLogout }) {
  const s = me.stats
  const stats = [
    ['Clicks, last 30 days', s.clicks30d],
    ['Clicks, all time', s.clicksAll],
    ['Demo requests', s.demoRequests],
    ['Shops signed up', s.signups],
    ['Paying shops', s.payingShops],
  ]
  const money = [
    ['On hold', s.pending, `Waiting out the ${SITE.affiliate.holdDays}-day refund hold`],
    ['Ready to pay', s.approved, 'We’ll send this to you'],
    ['Paid to you', s.paid, 'All time'],
  ]
  const links = [
    ['Homepage', me.links.home],
    ['Pricing', me.links.pricing],
    ['Book a demo', me.links.demo],
    ['Sign up', me.links.signup],
  ]

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-slate-900 text-4xl leading-tight">Hi, {me.name.split(' ')[0]}</h1>
          <p className="mt-2 text-slate-600">You earn ${me.commissionPerShop} for each shop that becomes a paying customer.</p>
        </div>
        <button onClick={onLogout} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900">
          <LogOut size={16} aria-hidden="true" /> Sign out
        </button>
      </div>

      <dl className="mt-10 grid grid-cols-2 md:grid-cols-5 border-y border-slate-200 divide-x divide-slate-200">
        {stats.map(([label, v]) => (
          <div key={label} className="py-5 px-4 first:pl-0">
            <dt className="text-sm text-slate-600">{label}</dt>
            <dd className="mt-1 font-display font-extrabold text-3xl text-slate-900 tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid md:grid-cols-3 gap-4">
        {money.map(([label, v, hint]) => (
          <div key={label} className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="text-sm font-medium text-slate-600">{label}</div>
            <div className="mt-1 font-display font-extrabold text-3xl text-slate-900 tabular-nums">${v}</div>
            <div className="mt-1 text-xs text-slate-500">{hint}</div>
          </div>
        ))}
      </div>

      <h2 className="mt-14 font-display font-bold text-2xl text-slate-900">Your links</h2>
      <p className="mt-2 text-slate-600 text-sm">Share any of these. Each click is tracked for {SITE.affiliate.cookieDays} days.</p>
      <ul className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
        {links.map(([label, url]) => <LinkRow key={label} label={label} url={url} />)}
      </ul>
      <LinkBuilder base={me.links.home} />

      <h2 className="mt-14 font-display font-bold text-2xl text-slate-900">Commissions</h2>
      {me.commissions.length === 0 ? (
        <p className="mt-4 text-slate-600">No commissions yet. One appears here when a shop you referred pays its first invoice.</p>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-200">
                <th className="py-2 pr-4 font-medium">Shop paid on</th><th className="py-2 pr-4 font-medium">Amount</th>
                <th className="py-2 pr-4 font-medium">Status</th><th className="py-2 font-medium">Details</th>
              </tr>
            </thead>
            <tbody>
              {me.commissions.map((c, i) => (
                <tr key={i} className="border-b border-slate-100">
                  <td className="py-3 pr-4">{fmt(c.createdAt)}</td>
                  <td className="py-3 pr-4 font-semibold tabular-nums">${c.commission}</td>
                  <td className="py-3 pr-4"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS[c.status]?.cls || ''}`}>{STATUS[c.status]?.label || c.status}</span></td>
                  <td className="py-3 text-slate-600">
                    {c.status === 'pending' && `Hold ends ${fmt(c.matureAt)}`}
                    {c.status === 'paid' && `Paid ${fmt(c.paidAt)}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-14 text-sm text-slate-600">
        Questions about a referral or payout? Email <a href={`mailto:${SITE.emails.general}`} className="font-semibold text-brand-700 hover:text-brand-800">{SITE.emails.general}</a>.
      </p>
    </div>
  )
}

// Turns any www.fixoraerp.com page (a blog post, a feature page) into the
// partner's tracking link. The server re-checks that it stays on our site.
function LinkBuilder({ base }) {
  const [page, setPage] = useState('')
  let url = '', bad = false
  if (page.trim()) {
    try {
      const u = new URL(page.trim(), SITE.url)
      if (!/^(www\.)?fixoraerp\.com$/i.test(u.hostname)) bad = true
      else url = u.pathname === '/' && !u.search ? base : `${base}?dest=${encodeURIComponent(u.pathname + u.search)}`
    } catch { bad = true }
  }
  return (
    <div className="mt-6 bg-[#f6f7f9] border border-slate-200 rounded-2xl p-5">
      <label className="block">
        <span className="font-semibold text-slate-900">Make a link to any page</span>
        <span className="block mt-1 text-sm text-slate-600">Paste the address of any page on www.fixoraerp.com, such as a blog post.</span>
        <input value={page} onChange={(e) => setPage(e.target.value)} placeholder="https://www.fixoraerp.com/blog/…"
          className="mt-3 block w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none" />
      </label>
      {bad && <p className="mt-3 text-sm text-red-700" role="alert">Use an address on www.fixoraerp.com.</p>}
      {url && <ul className="mt-3"><LinkRow label="Your link" url={url} /></ul>}
    </div>
  )
}

function LinkRow({ label, url }) {
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800) })
  return (
    <li className="py-3 flex flex-wrap items-center gap-x-4 gap-y-1">
      <span className="w-28 font-medium text-slate-900">{label}</span>
      <code className="flex-1 min-w-0 truncate text-sm text-slate-600">{url}</code>
      <button onClick={copy} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800">
        {copied ? <><Check size={15} aria-hidden="true" /> Copied</> : <><Copy size={15} aria-hidden="true" /> Copy</>}
      </button>
    </li>
  )
}
