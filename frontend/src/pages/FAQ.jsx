import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import SEO from '../components/SEO'
import CtaBand, { ctaPrimary, ctaSecondary } from '../components/CtaBand'
import { PAGES, breadcrumbJsonLd, faqPageJsonLd } from '../lib/seo-config'

const sections = [
  {
    id: 'trial-billing',
    title: 'Trial & billing',
    faqs: [
      { q: 'Is there a free trial?', a: 'Yes, 30 days on every plan. Your card is charged only after the trial ends, and you can cancel before then from Settings → Billing.' },
      { q: 'How does billing work?', a: 'Monthly or annual, through Stripe. Annual plans save about 20%. Invoices and card updates live in your account.' },
      { q: 'Can I cancel any time?', a: 'Yes. Cancellation takes effect at the end of your current paid period, you keep access until then.' },
    ],
  },
  {
    id: 'features',
    title: 'Features',
    faqs: [
      { q: 'Can my technicians use their phones?', a: 'Yes. The Technician Mobile Submit add-on gives techs a secure link to fill inspections from a phone. No pricing is ever exposed to them.' },
      { q: 'Can customers approve estimates online?', a: 'Yes. The Online Authorization add-on lets you send a share link; customers approve, decline, or request changes per item. Reminder emails go out on autopilot.' },
      { q: 'Which payment processors do you support?', a: 'Stripe (fully integrated) and Authorize.Net (configurable). Payments post to the invoice and send a receipt automatically.' },
      { q: 'Can I use my own email account to send to customers?', a: 'Yes. Connect any Gmail, Outlook, Yahoo, iCloud, or SMTP provider. Share links, authorization requests, and receipts come from your address.' },
    ],
  },
  {
    id: 'security-data',
    title: 'Security & data',
    faqs: [
      { q: 'Will my shop data be isolated from other shops?', a: 'Yes. Every table and every API endpoint is scoped by your company_id. One shop can never see another shop’s data.' },
      { q: 'What about backups?', a: 'Weekly automated backups ship with the Backup & Restore add-on. One-click manual snapshots any time. Restore from any point.' },
    ],
  },
  {
    id: 'getting-started',
    title: 'Getting started',
    faqs: [
      { q: 'Do you offer a demo?', a: 'Yes, contact us and we’ll walk you through the parts most relevant to your shop.' },
    ],
  },
]

const allFaqs = sections.flatMap((s) => s.faqs)

export default function FAQ() {
  return (
    <div>
      <SEO
        title={PAGES.faq.title}
        description={PAGES.faq.description}
        keywords={PAGES.faq.keywords}
        path={PAGES.faq.path}
        jsonLd={[
          faqPageJsonLd(allFaqs),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
        ]}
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
          <h1 className="font-display font-extrabold text-slate-900 text-4xl sm:text-5xl lg:text-6xl leading-[1.04]">Frequently asked questions</h1>
          <p className="mt-5 text-lg text-slate-600 max-w-2xl">
            The quick answers. Still have questions?{' '}
            <Link to="/contact" className="font-semibold text-brand-700 hover:text-brand-800">Contact us</Link>.
          </p>
        </div>
      </section>

      {/* ───────────── Questions ───────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20 grid lg:grid-cols-4 gap-10 lg:gap-16">
        <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}
                  className="block px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 border border-slate-200 lg:border-transparent hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600">
                  {s.title} <span className="text-slate-400">{s.faqs.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3 space-y-14">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">{s.title}</h2>
              <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                {s.faqs.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none font-semibold text-slate-900 text-base sm:text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
                      {f.q}
                      <ChevronDown size={20} className="shrink-0 text-slate-500 transition-transform group-open:rotate-180 group-open:text-brand-600" aria-hidden="true" />
                    </summary>
                    <p className="pb-5 pr-8 text-[15px] text-slate-600 leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <CtaBand
        title="Still have a question?"
        text="Send us a message and we'll reply within one business day, or book a demo to see Fixora in action."
      >
        <Link to="/contact" className={ctaPrimary}>Contact us</Link>
        <Link to="/contact?topic=demo" className={ctaSecondary}>Book a Demo</Link>
      </CtaBand>
    </div>
  )
}
