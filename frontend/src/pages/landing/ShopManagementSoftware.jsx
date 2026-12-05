import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck, ShieldCheck, LifeBuoy } from 'lucide-react'
import SEO from '../../components/SEO'
import CtaBand, { ctaPrimary, ctaSecondary } from '../../components/CtaBand'
import { PAGES, PROMO, SITE, breadcrumbJsonLd, softwareAppJsonLd, faqPageJsonLd } from '../../lib/seo-config'
import { track } from '../../lib/analytics'

// Angle of this page: moving a shop off paper tickets and spreadsheets.
// /auto-repair-shop-software is the general feature page; keep the two distinct.

const swaps = [
  {
    job: 'Writing up the job',
    before: 'A paper ticket at the counter, retyped into a spreadsheet later, if someone remembers.',
    after: 'One repair order holds the customer, vehicle, labor, parts, fees, and taxes from the start.',
  },
  {
    job: 'Estimates and approvals',
    before: 'Prices added up by hand, then phone calls and voicemails until the customer says yes.',
    after: 'Totals calculate as you type. The customer approves or declines each item from a link on their phone.',
  },
  {
    job: 'Inspections',
    before: 'A clipboard checklist that never reaches the customer, and photos stuck on a tech’s phone.',
    after: 'Digital inspections with photos, filled from the technician’s phone and attached to the repair order.',
  },
  {
    job: 'Getting paid',
    before: 'A payment noted in one column and the invoice marked paid in another, hopefully both.',
    after: 'Customers pay online through Stripe. The payment posts to the invoice and a receipt goes out by email.',
  },
  {
    job: 'Knowing how the month went',
    before: 'An evening of copying totals between tabs, with formulas that quietly break.',
    after: 'Reports on payments, parts profit, tax, and technician productivity, with CSV export.',
  },
  {
    job: 'Looking up past work',
    before: 'Digging through a filing cabinet or a file named “customers FINAL v3”.',
    after: 'Search a customer or vehicle and see every estimate, repair order, and invoice on record.',
  },
]

const steps = [
  { title: 'Set up your shop', body: 'Add your shop details, labor rate, and taxes so every estimate prices the way you bill.' },
  { title: 'Bring over your customers', body: 'Our team helps you move your customer and vehicle information, or you add it as jobs come in.' },
  { title: 'Run new jobs in Fixora', body: 'Write every new estimate and repair order in Fixora. Keep the old paper files for reference.' },
  { title: 'Retire the spreadsheet', body: 'Once a few weeks of work live in Fixora, your reports come from there and the spreadsheet can go.' },
]

const faqs = [
  { q: 'Do I need to be good with computers to use Fixora?', a: 'No. If you can fill in a paper repair ticket, you can write one in Fixora. It runs in a web browser or on a phone, and there is nothing to install.' },
  { q: 'What happens to my existing spreadsheets and paper records?', a: 'Keep them for reference. Our team helps you bring over your customer and vehicle information, and every new job goes into Fixora from day one.' },
  { q: 'Can I keep using paper for some jobs?', a: 'You can, but the benefits come from having every job in one place. Most shops switch new work over first and stop using paper within a few weeks.' },
  { q: 'What if our computer breaks?', a: 'Nothing is lost. Fixora is cloud-based, so your records are not stored on a shop PC. Sign in from any other computer or phone and carry on.' },
  { q: 'How much does it cost?', a: `Plans start at $${SITE.startingPriceUSD} per month with a ${SITE.trialDays}-day free trial, and there is no charge until the trial ends. ${PROMO ? PROMO + ' ' : ''}See the Pricing page for what each plan includes.` },
]

export default function ShopManagementSoftware() {
  return (
    <div>
      <SEO
        title={PAGES.shopMgmt.title}
        description={PAGES.shopMgmt.description}
        keywords={PAGES.shopMgmt.keywords}
        path={PAGES.shopMgmt.path}
        jsonLd={[
          softwareAppJsonLd(),
          faqPageJsonLd(faqs),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Shop Management Software', path: PAGES.shopMgmt.path },
          ]),
        ]}
      />

      {/* ───────────── Header ───────────── */}
      <section className="relative overflow-hidden border-b border-slate-200">
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(180deg,#f6f7f9 0%,#ffffff 100%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-14">
          <h1 className="font-display font-extrabold text-slate-900 text-4xl sm:text-5xl lg:text-6xl leading-[1.04] max-w-4xl [text-wrap:balance]">
            Shop management software to replace paper and spreadsheets
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
            Fixora is <strong className="font-semibold text-slate-800">shop management software</strong> for
            independent auto repair shops that have outgrown paper tickets, whiteboards, and spreadsheets.
            Every job lives in one record, from the first estimate to the paid invoice, so nothing gets retyped or lost.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact?topic=demo" onClick={() => track.demoClick('lp_shopmgmt_hero')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-colors">
              Book a Demo
            </Link>
            <Link to="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-900 font-semibold border border-slate-300 hover:border-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 transition-colors">
              See pricing
            </Link>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            <li className="inline-flex items-center gap-1.5"><CalendarCheck size={16} className="text-brand-600" aria-hidden="true" /> {SITE.trialDays}-day free trial, no charge until it ends</li>
            <li className="inline-flex items-center gap-1.5"><ShieldCheck size={16} className="text-emerald-600" aria-hidden="true" /> Cloud-based, nothing to install</li>
            <li className="inline-flex items-center gap-1.5"><LifeBuoy size={16} className="text-brand-600" aria-hidden="true" /> Help moving your data</li>
          </ul>
        </div>
      </section>

      {/* ───────────── Before / after ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 max-w-3xl">What changes when you leave paper behind</h2>
        <p className="mt-4 text-lg text-slate-600 max-w-3xl">The same daily jobs, done in one system instead of across tickets, tabs, and phone calls.</p>

        <div className="mt-12 border-t border-slate-200">
          <div className="hidden md:grid grid-cols-[1fr_1.4fr_1.4fr] gap-8 py-3 text-sm font-semibold text-slate-500 border-b border-slate-200">
            <span>The job</span><span>On paper and spreadsheets</span><span>In Fixora</span>
          </div>
          {swaps.map((s) => (
            <div key={s.job} className="grid md:grid-cols-[1fr_1.4fr_1.4fr] gap-2 md:gap-8 py-6 border-b border-slate-200">
              <h3 className="font-semibold text-slate-900 text-[17px]">{s.job}</h3>
              <p className="text-slate-500 leading-relaxed"><span className="md:hidden font-medium text-slate-600">Before: </span>{s.before}</p>
              <p className="text-slate-800 leading-relaxed"><span className="md:hidden font-medium text-brand-700">With Fixora: </span>{s.after}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── Switching steps ───────────── */}
      <section className="bg-[#f6f7f9] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Moving off spreadsheets, one step at a time</h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              You don’t have to stop the shop to switch. Start with new jobs and let the old system fade out.
            </p>
            <p className="mt-6 text-sm text-slate-600">
              Weighing it up? Read <Link to="/blog/auto-repair-shop-management-software-vs-spreadsheets" className="font-semibold text-brand-700 hover:text-brand-800">shop software vs. spreadsheets</Link>,
              or see the full feature tour on the <Link to="/auto-repair-shop-software" className="font-semibold text-brand-700 hover:text-brand-800">auto repair shop software</Link> page.
            </p>
          </div>
          <ol className="lg:col-span-3 space-y-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="shrink-0 w-9 h-9 rounded-full border-2 border-brand-500 text-brand-700 font-display font-extrabold grid place-items-center">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-slate-900 text-[17px]">{s.title}</h3>
                  <p className="mt-1 text-slate-600 leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Questions from shops still on paper</h2>
        <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((f) => (
            <div key={f.q} className="py-6">
              <h3 className="font-semibold text-slate-900 text-lg">{f.q}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="See your shop without the paperwork"
        text={`Book a demo and we'll show you how Fixora fits the way your shop already works. ${SITE.trialDays}-day free trial, no charge until it ends.`}
      >
        <Link to="/contact?topic=demo" onClick={() => track.demoClick('lp_shopmgmt_bottom')} className={ctaPrimary}>
          Book a Demo <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link to="/pricing" className={ctaSecondary}>See pricing</Link>
      </CtaBand>
    </div>
  )
}
