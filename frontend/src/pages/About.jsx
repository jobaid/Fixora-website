import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import SEO from '../components/SEO'
import { PAGES, SITE, breadcrumbJsonLd } from '../lib/seo-config'

const facts = [
  { label: 'Developed', value: '2025' },
  { label: 'Built for', value: 'Independent auto repair shops' },
  { label: 'Operated by', value: SITE.legalName },
]

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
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
      <h1 className="text-4xl font-extrabold text-slate-900">About Fixora</h1>
      <p className="mt-5 text-lg text-slate-600 leading-relaxed">
        Fixora is auto repair shop management software built for independent repair shops.
        We developed Fixora in 2025 to give shop owners one connected platform for running their
        business, from the first estimate to the final paid invoice.
      </p>

      <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {facts.map((f) => (
          <div key={f.label} className="rounded-xl border border-slate-200 bg-white p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-brand-600">{f.label}</dt>
            <dd className="mt-1 font-semibold text-slate-900">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="prose prose-slate mt-10 text-slate-700 leading-relaxed">
        <h2>Our story</h2>
        <p>
          Independent repair shops deserve software that is modern, dependable, and fairly priced.
          Too often, the options are either outdated systems or enterprise platforms priced and built
          for large chains. We created Fixora in 2025 to close that gap: professional-grade shop
          management that a one-bay shop can adopt as easily as a growing multi-bay operation.
        </p>

        <h2>What Fixora does</h2>
        <p>
          Fixora brings the core work of a repair shop into a single system: estimates, repair orders,
          and invoices; digital vehicle inspections with photos; technician mobile access; online
          customer approvals; online payments; and reporting on how the shop is performing. Because
          every step is connected, information entered once carries through the whole job.
        </p>

        <h2>Our commitments</h2>
        <ul>
          <li>
            <strong>Data security and privacy.</strong> Every shop has its own isolated workspace. Your
            customers, vehicles, estimates, repair orders, inspections, messages, and payments are never
            shared with another shop.
          </li>
          <li>
            <strong>Transparent pricing.</strong> Plans start at ${SITE.startingPriceUSD} per month,
            with a {SITE.trialDays}-day free trial. Optional add-ons such as digital inspections, online
            payments, and customer chat also come with a {SITE.trialDays}-day free trial, so you only pay
            for what you use.
          </li>
          <li>
            <strong>Real support.</strong> We work directly with shop owners during onboarding and
            beyond, and we answer messages within one business day.
          </li>
        </ul>

        <h2>Contact us</h2>
        <p>
          We&rsquo;d be glad to hear from you, whether you have a question about Fixora or would like to
          see it in action.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${SITE.emails.general}`}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-brand-500 to-brand-700 text-white font-semibold hover:brightness-110"
        >
          <Mail size={16} aria-hidden="true" /> {SITE.emails.general}
        </a>
        <Link
          to="/contact?topic=demo"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-slate-800 border border-slate-200 font-semibold hover:border-slate-300"
        >
          Book a Demo
        </Link>
      </div>
    </div>
  )
}
