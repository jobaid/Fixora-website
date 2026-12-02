import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, ShieldCheck, ClipboardCheck, CreditCard, Users, Wrench,
  FileText, BarChart3, CheckCircle2, Receipt, Camera, RefreshCw, LifeBuoy,
  CalendarCheck, PhoneCall, Database, DollarSign, Infinity as InfinityIcon,
  Puzzle, ChevronDown, Send, Check, MessageSquare, LayoutDashboard,
} from 'lucide-react'
import { api } from '../lib/api'
import SEO from '../components/SEO'
import { PAGES, softwareAppJsonLd } from '../lib/seo-config'

export default function Home() {
  return (
    <>
      <SEO
        title={PAGES.home.title}
        description={PAGES.home.description}
        keywords={PAGES.home.keywords}
        path={PAGES.home.path}
        jsonLd={[softwareAppJsonLd()]}
      />

      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10"
          style={{
            background: 'radial-gradient(60% 50% at 50% 62%, rgba(249,115,22,0.14), transparent 70%), linear-gradient(180deg,#f6f7f9 0%,#ffffff 55%)',
          }} />
        <div aria-hidden className="absolute inset-x-0 top-0 h-[560px] -z-10 opacity-60"
          style={{
            backgroundImage: 'linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(70% 70% at 50% 0%, black, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(70% 70% at 50% 0%, black, transparent 75%)',
          }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 lg:pt-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display font-extrabold text-slate-900 text-4xl sm:text-5xl lg:text-[4rem] leading-[1.04] [text-wrap:balance] animate-fade-up">
              Auto repair shop management software for a <span className="whitespace-nowrap">better-run</span> shop
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto animate-fade-up [animation-delay:120ms]">
              Fixora is auto repair shop management software that helps you manage your
              automotive repair business with a smarter, more connected platform. Simplify daily
              operations, improve customer communication, and keep your shop organized.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3 animate-fade-up [animation-delay:240ms]">
              <Link to="/contact?topic=demo"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-500 text-white font-semibold shadow-lg shadow-brand-500/25 hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-colors">
                Book a Demo
              </Link>
              <a href="#migration"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-900 font-semibold border border-slate-300 hover:border-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 transition-colors">
                See how switching works
              </a>
            </div>
            <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-600 animate-fade-up [animation-delay:320ms]">
              <li className="inline-flex items-center gap-1.5"><ShieldCheck size={16} className="text-emerald-600" aria-hidden="true" /> Secure &amp; encrypted</li>
              <li className="inline-flex items-center gap-1.5"><CalendarCheck size={16} className="text-brand-600" aria-hidden="true" /> Month-to-month</li>
              <li className="inline-flex items-center gap-1.5"><LifeBuoy size={16} className="text-brand-600" aria-hidden="true" /> Real onboarding support</li>
            </ul>
          </div>

          <div className="mt-14 lg:mt-24 pb-20 lg:pb-36 animate-fade-up [animation-delay:420ms]">
            <ProductStage />
          </div>
        </div>
      </section>

      {/* ───────────── Features ───────────── */}
      <section id="why" className="border-t border-slate-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28">
          <SectionHead title="Everything your shop runs on, in one place.">
            From the first phone call to the paid invoice — track every step without juggling
            paper, spreadsheets, and sticky notes.
          </SectionHead>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200">
            {capabilities.map((f) => (
              <div key={f.title} className="p-7 border-b border-r border-slate-200">
                <f.Icon size={22} className="text-brand-600" aria-hidden="true" />
                <h3 className="mt-4 font-semibold text-slate-900 text-[17px]">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>

          <Link to="/features"
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800">
            Explore all features <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ───────────── Migration + how switching works ───────────── */}
      <section id="migration" className="bg-[#f6f7f9] border-y border-slate-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-14 lg:gap-20">
          <div>
            <SectionHead title="Switch to Fixora with confidence.">
              Moving to a new shop management system shouldn't be complicated. We make the
              transition easier so you can focus on running your repair business.
            </SectionHead>
            <ul className="mt-10 space-y-6">
              {migration.map((m) => (
                <li key={m.title} className="flex gap-4">
                  <span className="shrink-0 w-11 h-11 rounded-xl bg-white border border-slate-200 text-brand-600 grid place-items-center">
                    <m.Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900">{m.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{m.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div id="how">
            <h3 className="font-display font-bold text-2xl text-slate-900">How switching works</h3>
            <p className="mt-2 text-slate-600">A straightforward path from today's workflow to Fixora.</p>
            <ol className="mt-8 relative">
              <span aria-hidden className="absolute left-6 top-6 bottom-6 w-px bg-slate-300" />
              {switchSteps.map((s, i) => (
                <li key={s.title} className="relative flex gap-5 pb-8 last:pb-0">
                  <span className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-white border-2 border-brand-500 text-brand-700 font-display font-extrabold text-lg grid place-items-center">
                    {i + 1}
                  </span>
                  <div className="pt-2.5">
                    <h4 className="font-semibold text-slate-900 text-lg">{s.title}</h4>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────────── Pricing ───────────── */}
      <section id="pricing" className="relative overflow-hidden bg-slate-900 text-white scroll-mt-24">
        <div aria-hidden className="absolute inset-0"
          style={{ background: 'radial-gradient(50% 60% at 15% 0%, rgba(249,115,22,0.22), transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-2">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl">Transparent pricing. No hidden fees.</h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                Straightforward pricing for automotive repair shops. Get the tools you need
                without complicated pricing or unexpected commitments.
              </p>
              <div className="mt-10">
                <div className="text-sm text-slate-400">{pricingHighlights[0].title}</div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-6xl sm:text-7xl tracking-tight">$150</span>
                  <span className="text-slate-300 text-lg">/month</span>
                </div>
                <p className="mt-3 text-sm text-slate-400">{pricingHighlights[0].body}</p>
              </div>
            </div>

            <ul className="lg:col-span-3 grid sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
              {pricingHighlights.slice(1).map((p) => (
                <li key={p.title} className="bg-slate-900 p-6">
                  <p.Icon size={22} className="text-brand-400" aria-hidden="true" />
                  <h3 className="mt-4 font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div id="trial" className="mt-14 rounded-2xl bg-white text-slate-900 p-7 sm:p-9 flex flex-col md:flex-row md:items-center gap-6 scroll-mt-24">
            <div className="flex-1">
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl">Try Fixora for 30 days.</h3>
              <p className="mt-2 text-slate-600">
                Explore Fixora and experience how it can help manage your automotive repair business.
              </p>
              <p className="mt-2 text-xs text-slate-500">Plans starting at $150/month after your trial.</p>
            </div>
            <Link to="/contact?topic=demo"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-colors">
              Book a Demo
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm">
            <Link to="/pricing" className="inline-flex items-center gap-2 font-semibold text-white hover:text-brand-300">
              See full pricing details <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <p className="text-slate-400">Advanced features may be available as optional add-ons.</p>
          </div>
        </div>
      </section>

      {/* ───────────── Payments powered by Stripe ───────────── */}
      <section id="payments" className="scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-2">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
              Payments powered by{' '}
              <a href="https://stripe.com" target="_blank" rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-700 underline decoration-indigo-200 underline-offset-4">
                Stripe
              </a>
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Fixora uses Stripe, one of the world&rsquo;s leading payment platforms, so your customers can pay
              their invoices online quickly and securely.
            </p>
          </div>
          <ul className="lg:col-span-3 grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {[
              { Icon: Send,         title: 'Online invoice payments',     body: 'Send a Stripe Checkout link and let customers pay from their phone or computer.' },
              { Icon: Receipt,      title: 'Posts to the invoice',        body: 'Each payment is recorded on the invoice automatically, and a receipt is emailed to the customer.' },
              { Icon: ShieldCheck,  title: 'Card data stays with Stripe', body: 'Stripe processes the card details, so Fixora never stores your customers’ card numbers.' },
              { Icon: CheckCircle2, title: 'Trusted security',            body: 'Stripe is certified as a PCI Level 1 Service Provider, the highest level of payment-industry certification.' },
            ].map(({ Icon, title, body }) => (
              <li key={title} className="border-t border-slate-200 pt-5">
                <Icon size={20} className="text-indigo-600" aria-hidden="true" />
                <h3 className="mt-3 font-semibold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section id="faq" className="bg-[#f6f7f9] border-y border-slate-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28 grid lg:grid-cols-3 gap-10 lg:gap-16">
          <div className="lg:sticky lg:top-28 self-start">
            <SectionHead title="Answers to the most common questions.">
              Still have a question?{' '}
              <a href="#contact" className="font-semibold text-brand-700 hover:text-brand-800">Send us a message</a>.
            </SectionHead>
          </div>
          <div className="lg:col-span-2 divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((f, i) => (
              <FAQItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Contact ───────────── */}
      <section id="contact" className="scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-28 grid lg:grid-cols-5 gap-10 lg:gap-16">
          <div className="lg:col-span-2">
            <SectionHead title="Questions? We're ready to help.">
              Ask about pricing, migration, subscriptions, or advanced add-ons. We respond
              within one business day.
            </SectionHead>
            <ul className="mt-8 space-y-3 text-sm text-slate-700">
              {['Pricing & subscription guidance', 'Data migration planning', 'Product demos & walkthroughs'].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <CheckCircle2 size={17} className="text-emerald-600" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ───────────── Final CTA ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 sm:p-16 text-center">
          <div aria-hidden className="absolute inset-0"
            style={{ background: 'radial-gradient(60% 80% at 50% 120%, rgba(249,115,22,0.35), transparent 70%)' }} />
          <div className="relative">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white max-w-3xl mx-auto">
              Ready to simplify your auto repair business?
            </h2>
            <p className="mt-5 text-slate-300 max-w-xl mx-auto text-lg">
              Take the next step toward a more organized and efficient repair shop with Fixora.
            </p>
            <Link to="/contact?topic=demo"
              className="mt-9 inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-brand-500 text-white font-semibold text-base hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors">
              Book a Demo
            </Link>
            <p className="mt-4 text-xs text-slate-400">Month-to-month. Cancel anytime from Settings.</p>
          </div>
        </div>
      </section>
    </>
  )
}

function SectionHead({ title, children }) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">{title}</h2>
      {children && <p className="mt-4 text-slate-600 leading-relaxed">{children}</p>}
    </div>
  )
}

/* ─────────────────── Hero product stage ─────────────────── */
// Dashboard in the middle, four feature panels floating around it. Panels drift
// (CSS `translate`) and follow the pointer at different depths (CSS `transform`
// via --px/--py), so they read as layered. Below lg the panels fall into a grid.
function ProductStage() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const clamp = (v) => Math.max(-0.5, Math.min(0.5, v))
        el.style.setProperty('--px', clamp((e.clientX - r.left) / r.width - 0.5).toFixed(3))
        el.style.setProperty('--py', clamp((e.clientY - r.top) / r.height - 0.5).toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove) }
  }, [])

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Fixora dashboard surrounded by invoicing, live customer chat, vehicle inspection, and repair order screens"
      className="relative max-w-6xl mx-auto"
    >
      <div className="parallax lg:w-[70%] lg:mx-auto" style={{ '--d': 14 }}>
        <DashboardMock />
      </div>

      {/* Left/right stacks are staggered (top panels pushed up, bottom panels pushed
          down) so each pair clears the other; they overlap only the dashboard's edges. */}
      <div className="mt-4 grid sm:grid-cols-2 gap-4 lg:contents">
        <Satellite className="lg:absolute lg:-left-4 xl:-left-12 lg:-top-10 lg:w-[264px]" depth={46} rot={-3} delay={0}>
          <ChatPanel />
        </Satellite>
        <Satellite className="lg:absolute lg:-right-4 xl:-right-12 lg:-top-14 lg:w-[272px]" depth={38} rot={2.5} delay={1.6}>
          <InvoicePanel />
        </Satellite>
        <Satellite className="lg:absolute lg:-left-2 xl:-left-8 lg:-bottom-24 lg:w-[256px]" depth={58} rot={2} delay={3.1}>
          <InspectionPanel />
        </Satellite>
        <Satellite className="lg:absolute lg:-right-2 xl:-right-8 lg:-bottom-24 lg:w-[292px]" depth={52} rot={-2} delay={4.4}>
          <JobsPanel />
        </Satellite>
      </div>
    </div>
  )
}

function Satellite({ className = '', depth, rot, delay, children }) {
  return (
    <div className={`parallax z-10 ${className}`} style={{ '--d': depth, '--r': `${rot}deg` }}>
      <div className="lg:drift" style={{ animationDelay: `-${delay}s` }}>
        <div className="stage-panel rounded-2xl bg-white border border-slate-200 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  )
}

function PanelHeader({ Icon, title, right }) {
  return (
    <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
      <span className="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 grid place-items-center">
        <Icon size={14} aria-hidden="true" />
      </span>
      <span className="text-[13px] font-semibold text-slate-900">{title}</span>
      {right && <span className="ml-auto">{right}</span>}
    </div>
  )
}

const pill = {
  green: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-700',
  red:   'bg-red-50 text-red-700',
  blue:  'bg-sky-50 text-sky-700',
  slate: 'bg-slate-100 text-slate-700',
}

function DashboardMock() {
  const bars = [42, 58, 51, 74, 66, 88, 70]
  return (
    <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden"
      style={{ boxShadow: '0 2px 4px rgba(15,23,42,.04), 0 40px 80px -24px rgba(15,23,42,.35)' }}>
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-200 bg-slate-50">
        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        <span className="mx-auto px-3 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-500">my.fixoraerp.com/dashboard</span>
      </div>

      <div className="flex text-left">
        <aside className="hidden sm:block w-40 shrink-0 border-r border-slate-100 p-3 space-y-0.5">
          {[
            { l: 'Dashboard', Icon: LayoutDashboard, active: true },
            { l: 'Repair orders', Icon: Wrench },
            { l: 'Inspections', Icon: ClipboardCheck },
            { l: 'Invoices', Icon: Receipt },
            { l: 'Customers', Icon: Users },
            { l: 'Messages', Icon: MessageSquare },
            { l: 'Reports', Icon: BarChart3 },
          ].map((it) => (
            <div key={it.l}
              className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] ${it.active ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600'}`}>
              <it.Icon size={13} aria-hidden="true" /> {it.l}
            </div>
          ))}
        </aside>

        <div className="flex-1 min-w-0 p-4 sm:p-5">
          <div className="flex items-baseline justify-between">
            <div className="font-semibold text-slate-900">Shop overview</div>
            <div className="text-[11px] text-slate-500">Today</div>
          </div>

          <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2.5">
            {[
              { l: 'Open repair orders', v: '14' },
              { l: 'Awaiting approval', v: '3' },
              { l: 'Revenue today', v: '$2,840' },
              { l: 'Bays in use', v: '6 of 8' },
            ].map((m) => (
              <div key={m.l} className="rounded-xl border border-slate-200 p-3">
                <div className="text-[11px] text-slate-500">{m.l}</div>
                <div className="mt-1 text-lg font-bold text-slate-900 tabular-nums">{m.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-3 grid md:grid-cols-5 gap-2.5">
            <div className="md:col-span-2 rounded-xl border border-slate-200 p-3">
              <div className="text-[11px] text-slate-500">Revenue this week</div>
              <div className="mt-3 h-24 flex items-end gap-1.5">
                {bars.map((h, i) => (
                  <span key={i} className={`flex-1 rounded-t ${i === 5 ? 'bg-brand-500' : 'bg-brand-200'}`} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="mt-1.5 flex justify-between text-[10px] text-slate-400">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i}>{d}</span>)}
              </div>
            </div>

            <div className="md:col-span-3 rounded-xl border border-slate-200 p-3">
              <div className="text-[11px] text-slate-500">Recent repair orders</div>
              <div className="mt-1.5 divide-y divide-slate-100">
                {[
                  { id: 'RO-1042', v: '2019 F-150 · Mendez', s: 'In progress', c: pill.amber },
                  { id: 'RO-1041', v: '2022 Model Y · Chen', s: 'Awaiting approval', c: pill.blue },
                  { id: 'RO-1040', v: '2017 Civic · Patel', s: 'Ready for pickup', c: pill.green },
                  { id: 'RO-1039', v: '2020 Camry · Brooks', s: 'Paid', c: pill.slate },
                ].map((r) => (
                  <div key={r.id} className="flex items-center gap-2 py-2 text-[11.5px]">
                    <span className="font-semibold text-slate-500 tabular-nums">{r.id}</span>
                    <span className="text-slate-700 truncate">{r.v}</span>
                    <span className={`ml-auto shrink-0 px-2 py-0.5 rounded-full font-semibold text-[10.5px] ${r.c}`}>{r.s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ChatPanel() {
  return (
    <>
      <PanelHeader Icon={MessageSquare} title="Live chat · RO-1042"
        right={<span className="inline-flex items-center gap-1 text-[11px] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />Online</span>} />
      <div className="p-4 space-y-2.5 text-[12px] leading-snug text-left">
        <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-100 text-slate-800 px-3 py-2">Is my truck ready for pickup today?</div>
        <div className="max-w-[85%] ml-auto rounded-2xl rounded-br-sm bg-brand-500 text-white px-3 py-2">Yes — ready at 4:30. Your invoice link is on its way.</div>
        <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-100 text-slate-800 px-3 py-2 inline-flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className="typing-dot w-1.5 h-1.5 rounded-full bg-slate-400" style={{ animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
      </div>
    </>
  )
}

function InvoicePanel() {
  return (
    <>
      <PanelHeader Icon={Receipt} title="Invoice INV-2048"
        right={<span className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${pill.green}`}>Paid online</span>} />
      <div className="p-4 text-[12px] text-left">
        <div className="text-slate-500">Sarah Chen · 2022 Model Y</div>
        <div className="mt-3 space-y-1.5">
          {[
            ['Front brake pads & rotors', '$389.00'],
            ['Labor · 1.5 hrs', '$180.00'],
            ['Shop supplies & tax', '$31.12'],
          ].map(([l, v]) => (
            <div key={l} className="flex justify-between gap-3 text-slate-700">
              <span className="truncate">{l}</span><span className="tabular-nums">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between font-bold text-slate-900">
          <span>Total</span><span className="tabular-nums">$600.12</span>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
          <CreditCard size={12} aria-hidden="true" /> Paid with Stripe · receipt emailed
        </div>
      </div>
    </>
  )
}

function InspectionPanel() {
  return (
    <>
      <PanelHeader Icon={ClipboardCheck} title="Inspection · 2019 F-150" />
      <div className="p-4 text-[12px] text-left">
        <div className="flex gap-3">
          <div className="w-16 h-16 shrink-0 rounded-lg bg-slate-200 grid place-items-center text-slate-500"
            style={{ backgroundImage: 'repeating-linear-gradient(135deg,#e2e8f0 0 6px,#cbd5e1 6px 12px)' }}>
            <Camera size={18} aria-hidden="true" />
          </div>
          <div>
            <div className="font-semibold text-slate-900">Front brake pads</div>
            <div className="text-slate-500">About 2 mm left · 2 photos</div>
            <span className={`mt-1.5 inline-block px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${pill.red}`}>Fail</span>
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          {[
            ['Tires', 'Service soon', pill.amber],
            ['Battery', 'Pass', pill.green],
            ['Wipers', 'Pass', pill.green],
          ].map(([l, s, c]) => (
            <div key={l} className="flex items-center justify-between text-slate-700">
              <span>{l}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${c}`}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function JobsPanel() {
  return (
    <>
      <PanelHeader Icon={Wrench} title="Repair orders in the bays" />
      <div className="p-4 space-y-3 text-[12px] text-left">
        {[
          { bay: 'Bay 1', tech: 'Luis', job: 'RO-1042 · Brake job', pct: 70 },
          { bay: 'Bay 2', tech: 'Dana', job: 'RO-1043 · Oil & filter', pct: 35 },
          { bay: 'Bay 3', tech: 'Marcus', job: 'RO-1038 · Diagnostics', pct: 90 },
        ].map((j) => (
          <div key={j.bay}>
            <div className="flex justify-between text-slate-700">
              <span><span className="font-semibold text-slate-900">{j.bay}</span> · {j.tech}</span>
              <span className="tabular-nums text-slate-500">{j.pct}%</span>
            </div>
            <div className="text-slate-500">{j.job}</div>
            <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full rounded-full bg-brand-500" style={{ width: `${j.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

/* ─────────────────── FAQ accordion ─────────────────── */
function FAQItem({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div>
      <button type="button" onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 text-left py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
        <span className="font-semibold text-slate-900 text-base sm:text-lg">{q}</span>
        <ChevronDown size={20} aria-hidden="true"
          className={`shrink-0 text-slate-500 transition-transform duration-300 ${open ? 'rotate-180 text-brand-600' : ''}`} />
      </button>
      <div className={`grid transition-all duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <p className="pb-5 pr-8 text-[15px] text-slate-600 leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────── Contact form ─────────────────── */
function ContactForm() {
  const [form, setForm] = useState({
    name: '', shop: '', email: '', phone: '',
    subject: '', topic: 'sales', message: '',
  })
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState('')
  const [err, setErr] = useState('')
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    setErr(''); setSent(''); setBusy(true)
    try {
      const payload = {
        name: form.name,
        email: form.email,
        shop: form.shop,
        phone: form.phone,
        topic: form.topic,
        message: form.subject
          ? `Subject: ${form.subject}\n\n${form.message}`
          : form.message,
      }
      const r = await api('/public/contact', { method: 'POST', body: payload })
      setSent(r.message || "Thanks! We'll get back to you within one business day.")
    } catch (ex) {
      setErr(ex.message || 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  if (sent) {
    return (
      <div className="h-full bg-white border border-emerald-200 rounded-2xl p-8 flex items-start gap-3">
        <span className="shrink-0 w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center">
          <Check size={20} aria-hidden="true" />
        </span>
        <div>
          <div className="font-bold text-emerald-900 text-lg">Message sent</div>
          <div className="mt-1 text-sm text-emerald-800">{sent}</div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit}
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4"
      style={{ boxShadow: '0 1px 2px rgba(15,23,42,.04), 0 24px 48px -24px rgba(15,23,42,.18)' }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" value={form.name} onChange={update('name')} required autoComplete="name" />
        <Field label="Business / Shop Name" value={form.shop} onChange={update('shop')} autoComplete="organization" />
        <Field label="Email Address" type="email" value={form.email} onChange={update('email')} required autoComplete="email" />
        <Field label="Phone Number" type="tel" value={form.phone} onChange={update('phone')} autoComplete="tel" />
      </div>
      <Field label="Subject" value={form.subject} onChange={update('subject')} placeholder="How can we help?" />
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Inquiry Type</span>
        <select value={form.topic} onChange={update('topic')} className={inputCls}>
          <option value="sales">General Information</option>
          <option value="pricing">Pricing and Subscription</option>
          <option value="migration">Data Migration</option>
          <option value="demo">Product Demonstration</option>
          <option value="addons">Advanced Add-Ons</option>
          <option value="support">Technical Questions</option>
          <option value="other">Other</option>
        </select>
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Message</span>
        <textarea value={form.message} onChange={update('message')} rows={5} required className={inputCls} />
      </label>
      {err && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">{err}</div>
      )}
      <button type="submit" disabled={busy}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
        {busy ? (
          <>
            <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" /> Send Message
          </>
        )}
      </button>
    </form>
  )
}

const inputCls = 'mt-1 block w-full px-3 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none'

function Field({ label, type = 'text', ...rest }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input type={type} {...rest} className={inputCls} />
    </label>
  )
}

/* ─────────────────── Data ─────────────────── */
const migration = [
  { Icon: RefreshCw,     title: 'Quick Switchover',                 body: 'Smooth transition from your current system.' },
  { Icon: LifeBuoy,      title: 'Real Support Through the Process', body: 'We help you move your data and get running.' },
  { Icon: CalendarCheck, title: 'Month-to-Month',                   body: 'Cancel anytime. We earn your business every month.' },
]

const pricingHighlights = [
  { Icon: DollarSign,   title: 'Starting Price',          body: 'Get started with Fixora with plans starting at just $150 per month.' },
  { Icon: InfinityIcon, title: 'Unlimited Users',         body: 'Bring your entire team onto one platform — no per-seat charges.' },
  { Icon: CalendarCheck, title: 'No Long-Term Contracts', body: 'Month-to-month flexibility. No lock-in. Cancel anytime.' },
  { Icon: Puzzle,       title: 'Optional Add-Ons',        body: 'Choose advanced features only when your business needs them.' },
]

const capabilities = [
  { Icon: FileText,       title: 'Estimates & repair orders', body: 'Build an estimate in minutes with labor, parts, fees, discounts, and taxes — then convert to a repair order in one click.' },
  { Icon: Receipt,        title: 'Invoices & payment tracking', body: 'Turn a finished RO into an invoice, send a secure payment link, and keep a clean record of what has been paid.' },
  { Icon: ClipboardCheck, title: 'Digital vehicle inspections', body: 'Pass / fail / service-soon with photos. Customers see them on a share link and can review each item.' },
  { Icon: ShieldCheck,    title: 'Customer authorization',     body: 'Secure share links let customers approve work online or in-shop — no more phone tag before you can start.' },
  { Icon: Users,          title: 'Customer & vehicle records', body: 'Keep contact history, vehicles, and past work together so every service writer picks up where the last one left off.' },
  { Icon: Wrench,         title: 'Parts & labor management',   body: 'Price labor and parts the way your shop actually bills — overrides, discounts, and taxes all handled cleanly.' },
  { Icon: BarChart3,      title: 'Business reporting',         body: 'See how the shop is doing without exporting spreadsheets. Revenue, open ROs, and activity at a glance.' },
  { Icon: PhoneCall,      title: 'Customer communication',     body: 'Reach customers where they already are — share links for estimates, approvals, and receipts, all in one thread.' },
  { Icon: Database,       title: 'One connected system',       body: 'Estimates, ROs, inspections, invoices, and payments live in the same place — a change in one updates the rest.' },
]

const switchSteps = [
  { title: 'Get Started',            body: 'Contact Fixora and begin the onboarding process. We walk you through what to expect and how to prepare your shop.' },
  { title: 'Move Your Information',  body: 'Work with our team to plan the transition of your available business data so nothing important gets left behind.' },
  { title: 'Start Using Fixora',     body: 'Get familiar with the platform and manage your shop operations — estimates, ROs, inspections, invoices — through Fixora.' },
]

const faqs = [
  {
    q: 'What is Fixora?',
    a: 'Fixora is automotive repair shop management software designed to help repair businesses organize estimates, repair orders, invoices, inspections, customer communication, and other daily operations.',
  },
  {
    q: 'How much does Fixora cost?',
    a: 'Plans start at $150 per month. Additional advanced features may be available as optional paid add-ons. See the Pricing page for full details.',
  },
  {
    q: 'Are there any hidden fees?',
    a: 'Fixora aims to provide transparent pricing. Review the selected subscription plan and any optional add-ons before purchasing so you know exactly what you are paying for.',
  },
  {
    q: 'Can I add multiple employees?',
    a: 'Yes — the base subscription is built around a single shop, so your team uses the same platform without per-seat charges. If a specific plan has different terms, those will be clearly shown on the Pricing page.',
  },
  {
    q: 'Do I need to sign a long-term contract?',
    a: 'No. Fixora subscriptions are month-to-month. You can cancel from inside Settings at any time, and your subscription will end at the close of the current billing period.',
  },
  {
    q: 'Can I migrate my existing shop data?',
    a: "Yes — we help you plan the move from your current system. Reach out through the Contact form and tell us what you're using today, and we'll walk through what data can be brought over.",
  },
  {
    q: 'Does Fixora offer additional features?',
    a: 'Yes. Certain advanced capabilities may be available as optional add-ons. Contact the team for details about availability and pricing for your shop.',
  },
  {
    q: 'How can I get started?',
    a: 'Use the Book a Demo button below and we will walk you through Fixora and the onboarding process. You can also contact us if you have questions about plans, migration, or add-ons.',
  },
  {
    q: 'How can I contact Fixora?',
    a: 'Use the Contact Us form on this page to send a message. We respond within one business day.',
  },
]
