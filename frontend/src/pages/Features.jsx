import {
  FileText, ClipboardCheck, Smartphone, Users, CreditCard, ShieldCheck,
  BarChart3, MessageSquare, Mail, Package, Database, History, ArrowRight,
  Wrench, Receipt,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { PAGES, breadcrumbJsonLd, softwareAppJsonLd } from '../lib/seo-config'
import {
  Panel, InspectionPanel, JobsPanel, ApprovalPanel, ChatPanel, ReportsPanel, AuditPanel,
} from '../components/ProductPanels'

const groups = [
  {
    id: 'operations',
    title: 'Shop operations',
    tagline: 'Run every bay from one screen.',
    description: 'The daily cockpit of your shop, from the moment a customer calls to the keys handed back.',
    panels: [JobsPanel, InspectionPanel],
    items: [
      { icon: FileText,       title: 'Estimates, repair orders, invoices', body: 'One editor for all three doc types. Convert between them in a click. Labor, parts, fees, discounts, taxes calculate live.' },
      { icon: ClipboardCheck, title: 'Digital vehicle inspections (DVI)',  body: 'Build your own templates. Pass / fail / service-soon per item with photos. Share with customer or print.' },
      { icon: Smartphone,     title: 'Technician mobile submit',           body: 'Mint a secure link, tech fills inspection on their phone. No pricing exposed. Submit lands straight in the shop UI.' },
      { icon: Users,          title: 'Customers & vehicles',               body: 'Full history per customer and per VIN. Multiple vehicles per customer. Mileage tracking.' },
    ],
  },
  {
    id: 'customers',
    title: 'Customer experience',
    tagline: 'Keep every customer in the loop automatically.',
    description: 'Online approvals, chat, payment and email, all branded with your shop’s identity.',
    panels: [ChatPanel, ApprovalPanel],
    items: [
      { icon: ShieldCheck,   title: 'Online authorization',    body: 'Approve, decline, or request changes online. Per-item approval. Reminder emails on autopilot.' },
      { icon: MessageSquare, title: 'Customer chat',           body: 'Two-way messaging per repair order. Customer sees shop updates in real time via a share link.' },
      { icon: CreditCard,    title: 'Online payments',         body: 'Send a Stripe Checkout link. Payment posts to the document. Automated receipt email.' },
      { icon: Mail,          title: 'Email from your account', body: 'Connect Gmail / Outlook / any SMTP. Share links, authorization requests, receipts all come from your address.' },
    ],
  },
  {
    id: 'admin',
    title: 'Admin & reporting',
    tagline: 'Numbers that actually run your business.',
    description: 'Reports, backups and auditing: the quiet systems that keep a shop safe and growing.',
    panels: [ReportsPanel, AuditPanel],
    items: [
      { icon: BarChart3, title: 'Reports',             body: 'Parts profit, payments, tax, technician productivity. Export CSV. Daily / weekly / monthly rollups.' },
      { icon: Package,   title: 'Add-ons marketplace', body: 'Enable features à la carte. 30-day free trial on each. Change plan or cancel from inside the shop.' },
      { icon: Database,  title: 'Backup & restore',    body: 'Weekly automated backups. One-click manual snapshots. Restore from any point.' },
      { icon: History,   title: 'Audit log',           body: 'Every settings change and sensitive action is logged with who / when / what. Immutable from the UI.' },
    ],
  },
]

const workflow = [
  { Icon: Users,          title: 'Customer in',  body: 'Capture the customer and vehicle.' },
  { Icon: FileText,       title: 'Estimate',     body: 'Labor, parts, and fees priced live.' },
  { Icon: ClipboardCheck, title: 'Inspection',   body: 'Photos and findings, approved online.' },
  { Icon: Wrench,         title: 'Repair order', body: 'Approved work goes to the bay.' },
  { Icon: Receipt,        title: 'Invoice paid', body: 'Pay link sent, receipt emailed.' },
]

export default function Features() {
  return (
    <div>
      <SEO
        title={PAGES.features.title}
        description={PAGES.features.description}
        keywords={PAGES.features.keywords}
        path={PAGES.features.path}
        jsonLd={[
          softwareAppJsonLd(),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Features', path: '/features' },
          ]),
        ]}
      />

      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden border-b border-slate-200">
        <div aria-hidden className="absolute inset-0 -z-10"
          style={{ background: 'linear-gradient(180deg,#f6f7f9 0%,#ffffff 100%)' }} />
        <div aria-hidden className="absolute inset-0 -z-10 opacity-60"
          style={{
            backgroundImage: 'linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(70% 80% at 50% 0%, black, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(70% 80% at 50% 0%, black, transparent 75%)',
          }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-14">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display font-extrabold text-slate-900 text-4xl sm:text-5xl lg:text-6xl leading-[1.04] [text-wrap:balance]">
              Auto repair software features that speed up bay turnover
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Twelve connected tools that cover the whole repair, from the first call to the paid
              invoice, without the bloat of enterprise suites.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/contact?topic=demo"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-500 text-white font-semibold shadow-lg shadow-brand-500/25 hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-colors">
                Book a Demo
              </Link>
              <Link to="/pricing"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-900 font-semibold border border-slate-300 hover:border-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 transition-colors">
                See pricing
              </Link>
            </div>
          </div>

          {/* Jump links to the three groups */}
          <nav aria-label="Feature groups" className="mt-14 grid sm:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden max-w-5xl mx-auto">
            {groups.map((g) => (
              <a key={g.id} href={`#${g.id}`}
                className="group bg-white p-5 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-600">
                <div className="flex items-center justify-between font-semibold text-slate-900">
                  {g.title}
                  <ArrowRight size={16} className="text-slate-400 group-hover:text-brand-600 group-hover:translate-x-0.5 transition" aria-hidden="true" />
                </div>
                <div className="mt-1 text-sm text-slate-600">{g.tagline}</div>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ───────────── Feature groups ───────────── */}
      {groups.map((g, idx) => {
        const [PanelA, PanelB] = g.panels
        const flip = idx % 2 === 1
        return (
          <section key={g.id} id={g.id} className={`scroll-mt-24 ${flip ? 'bg-[#f6f7f9] border-y border-slate-200' : ''}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className={flip ? 'lg:order-2' : ''}>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">{g.title}</h2>
                <p className="mt-3 text-lg text-slate-700">{g.tagline}</p>
                <p className="mt-2 text-slate-600 leading-relaxed max-w-xl">{g.description}</p>

                <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-6">
                  {g.items.map((f) => (
                    <li key={f.title} className="border-t border-slate-200 pt-4">
                      <f.icon size={20} className="text-brand-600" aria-hidden="true" />
                      <h3 className="mt-3 font-semibold text-slate-900">{f.title}</h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{f.body}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={flip ? 'lg:order-1' : ''}>
                <div className={`relative rounded-3xl border border-slate-200 p-5 sm:p-8 sm:min-h-[420px] overflow-hidden ${flip ? 'bg-white' : 'bg-[#f6f7f9]'}`}
                  role="img" aria-label={`${g.title} screens in Fixora`}>
                  <div aria-hidden className="absolute inset-0 opacity-70"
                    style={{
                      backgroundImage: 'linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)',
                      backgroundSize: '40px 40px',
                      maskImage: 'radial-gradient(80% 80% at 30% 30%, black, transparent 80%)',
                      WebkitMaskImage: 'radial-gradient(80% 80% at 30% 30%, black, transparent 80%)',
                    }} />
                  <div className="relative sm:w-[74%]">
                    <Panel><PanelA /></Panel>
                  </div>
                  <div className="relative mt-4 sm:mt-0 sm:absolute sm:right-8 sm:bottom-8 sm:w-[62%] sm:rotate-[1.5deg]">
                    <Panel><PanelB /></Panel>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 text-sm text-slate-600">
        Some features are optional add-ons.{' '}
        <Link to="/pricing" className="font-semibold text-brand-700 hover:text-brand-800">See what each plan includes</Link>.
      </div>

      {/* ───────────── How it fits together ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">From first call to paid invoice</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Each step is linked: update one place and everything downstream follows.
          </p>
        </div>

        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative">
          <span aria-hidden className="hidden lg:block absolute left-6 right-6 top-6 h-px bg-slate-300" />
          {workflow.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="relative z-10 w-12 h-12 rounded-full bg-white border-2 border-brand-500 text-brand-700 font-display font-extrabold text-lg grid place-items-center">
                {i + 1}
              </span>
              <h3 className="mt-4 font-semibold text-slate-900 inline-flex items-center gap-2">
                <s.Icon size={16} className="text-slate-500" aria-hidden="true" /> {s.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 sm:p-16 text-center">
          <div aria-hidden className="absolute inset-0"
            style={{ background: 'radial-gradient(60% 80% at 50% 120%, rgba(249,115,22,0.35), transparent 70%)' }} />
          <div className="relative">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">Ready to see it in your shop?</h2>
            <p className="mt-5 text-slate-300 max-w-xl mx-auto text-lg">30-day free trial. Month-to-month, cancel anytime.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link to="/contact?topic=demo"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors">
                Book a Demo
              </Link>
              <Link to="/pricing"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-white font-semibold border border-white/30 hover:border-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors">
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
