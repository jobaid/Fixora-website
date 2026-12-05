import { Link } from 'react-router-dom'
import { Mail, ShieldCheck, Receipt, LifeBuoy } from 'lucide-react'
import SEO from '../components/SEO'
import CtaBand, { ctaPrimary, ctaSecondary } from '../components/CtaBand'
import { DashboardMock } from '../components/ProductPanels'
import { PAGES, PROMO, SITE, breadcrumbJsonLd } from '../lib/seo-config'

const facts = [
  { label: 'Developed', value: '2025' },
  { label: 'Built for', value: 'Independent auto repair shops' },
  { label: 'Operated by', value: SITE.legalName },
]

const commitments = [
  {
    Icon: ShieldCheck,
    title: 'Data security and privacy',
    body: 'Every shop has its own isolated workspace. Your customers, vehicles, estimates, repair orders, inspections, messages, and payments are never shared with another shop.',
  },
  {
    Icon: Receipt,
    title: 'Transparent pricing',
    body: `Plans start at $${SITE.startingPriceUSD} per month, with a ${SITE.trialDays}-day free trial. Optional add-ons such as digital inspections, online payments, and customer chat also come with a ${SITE.trialDays}-day free trial, so you only pay for what you use.${PROMO ? ' ' + PROMO : ''}`,
  },
  {
    Icon: LifeBuoy,
    title: 'Real support',
    body: 'We work directly with shop owners during onboarding and beyond, and we answer messages within one business day.',
  },
]

export default function About() {
  return (
    <div>
      <SEO
        title={PAGES.about.title}
        description={PAGES.about.description}
        keywords={PAGES.about.keywords}
        path={PAGES.about.path}
        jsonLd={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />

      {/* ───────────── Header ───────────── */}
      <section className="relative overflow-hidden border-b border-slate-200">
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(180deg,#f6f7f9 0%,#ffffff 100%)' }} />
        <div aria-hidden className="absolute inset-0 -z-10 opacity-60"
          style={{
            backgroundImage: 'linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(70% 80% at 20% 0%, black, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(70% 80% at 20% 0%, black, transparent 75%)',
          }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-14">
          <h1 className="font-display font-extrabold text-slate-900 text-4xl sm:text-5xl lg:text-6xl leading-[1.04]">About Fixora</h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
            Fixora is auto repair shop management software built for independent repair shops.
            We developed Fixora in 2025 to give shop owners one connected platform for running their
            business, from the first estimate to the final paid invoice.
          </p>
          <dl className="mt-12 grid sm:grid-cols-3 border-t border-slate-200">
            {facts.map((f) => (
              <div key={f.label} className="pt-5 pb-1 sm:pr-8">
                <dt className="text-sm text-slate-500">{f.label}</dt>
                <dd className="mt-1 font-display font-bold text-xl text-slate-900">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── Our story ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-3 gap-8 lg:gap-16">
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Our story</h2>
        <p className="lg:col-span-2 text-lg text-slate-700 leading-relaxed max-w-3xl">
          Independent repair shops deserve software that is modern, dependable, and fairly priced.
          Too often, the options are either outdated systems or enterprise platforms priced and built
          for large chains. We created Fixora in 2025 to close that gap: professional-grade shop
          management that a one-bay shop can adopt as easily as a growing multi-bay operation.
        </p>
      </section>

      {/* ───────────── What Fixora does ───────────── */}
      <section className="bg-[#f6f7f9] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-2">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">What Fixora does</h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              Fixora brings the core work of a repair shop into a single system: estimates, repair orders,
              and invoices; digital vehicle inspections with photos; technician mobile access; online
              customer approvals; online payments; and reporting on how the shop is performing. Because
              every step is connected, information entered once carries through the whole job.
            </p>
            <Link to="/features" className="mt-6 inline-block font-semibold text-brand-700 hover:text-brand-800">See all features</Link>
          </div>
          <div className="lg:col-span-3" role="img" aria-label="The Fixora shop dashboard">
            <DashboardMock />
          </div>
        </div>
      </section>

      {/* ───────────── Commitments ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Our commitments</h2>
        <ul className="mt-10 grid md:grid-cols-3 gap-x-10 gap-y-8">
          {commitments.map(({ Icon, title, body }) => (
            <li key={title} className="border-t border-slate-200 pt-5">
              <Icon size={22} className="text-brand-600" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-lg text-slate-900">{title}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title="Talk to the Fixora team"
        text="Whether you have a question about Fixora or would like to see it in action, we'd be glad to hear from you."
      >
        <a href={`mailto:${SITE.emails.general}`} className={ctaPrimary}>
          <Mail size={18} aria-hidden="true" /> {SITE.emails.general}
        </a>
        <Link to="/contact?topic=demo" className={ctaSecondary}>Book a Demo</Link>
      </CtaBand>
    </div>
  )
}
