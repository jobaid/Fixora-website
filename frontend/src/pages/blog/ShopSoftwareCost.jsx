import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import { PAGES, SITE, breadcrumbJsonLd, articleJsonLd, faqPageJsonLd } from '../../lib/seo-config'
import { track } from '../../lib/analytics'

const PUBLISHED = '2026-11-29'
const page = PAGES.blogCost

const faqs = [
  { q: 'Is monthly or annual billing cheaper?', a: 'Annual billing is usually cheaper per month in exchange for paying up front. At Fixora, annual plans save about 20% compared with paying monthly.' },
  { q: 'Can I try the software before I pay?', a: `Most vendors offer a trial or demo. Fixora includes a ${SITE.trialDays}-day free trial so you can run real jobs before deciding.` },
  { q: 'What costs are easy to miss?', a: 'Card-processing fees, text-message charges, per-user fees as you add staff, paid onboarding, and price increases after an introductory period. Ask about each one in writing.' },
]

export default function ShopSoftwareCost() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16 prose prose-slate">
      <SEO
        title={page.title}
        description={page.description}
        keywords={page.keywords}
        path={page.path}
        ogType="article"
        jsonLd={[
          articleJsonLd({ page, published: PUBLISHED }),
          faqPageJsonLd(faqs),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: 'Auto Repair Shop Software Cost', path: page.path },
          ]),
        ]}
      />

      <p className="text-xs font-semibold text-brand-600 uppercase tracking-wider">Buyer&rsquo;s guide</p>
      <h1>How Much Does Auto Repair Shop Software Cost?</h1>
      <p className="text-sm text-slate-500">Published {PUBLISHED}</p>

      <p>The subscription price on a pricing page is only part of what auto repair shop software costs. What you actually pay depends on how the vendor charges, what&rsquo;s included, and the fees that show up after you sign. This guide breaks down each piece so you can compare vendors on total cost, not just the headline number.</p>

      <h2>How vendors charge</h2>
      <ul>
        <li><strong>Per shop, per month.</strong> The most common model: one subscription per location, often in tiers with more features at each level.</li>
        <li><strong>Per user.</strong> The price grows each time you add a technician or service advisor. Check how &ldquo;user&rdquo; is defined; some vendors count techs who only fill in inspections.</li>
        <li><strong>Add-ons.</strong> Some features, such as online payments, texting, or advanced reports, cost extra on top of the base plan.</li>
        <li><strong>Monthly vs. annual.</strong> Annual billing usually lowers the monthly price but locks you in for the year.</li>
      </ul>

      <h2>What&rsquo;s usually included, and what may cost extra</h2>
      <ul>
        <li><strong>Usually included:</strong> estimates, repair orders, invoices, customer and vehicle records, basic reports.</li>
        <li><strong>Sometimes extra:</strong> digital vehicle inspections, online customer approvals, technician mobile access, text messaging, integrations, data migration, and training.</li>
      </ul>
      <p>When you compare two vendors, line up the features you actually need, and price each one including its add-ons.</p>

      <h2>Hidden costs to ask about</h2>
      <ul>
        <li><strong>Card-processing fees:</strong> some vendors add their own markup on top of the payment processor&rsquo;s rate.</li>
        <li><strong>Text-message charges:</strong> monthly limits, or a charge per message.</li>
        <li><strong>Setup and onboarding:</strong> is it optional, and is there a fee?</li>
        <li><strong>Contract terms:</strong> multi-year commitments and early-termination fees.</li>
        <li><strong>Price increases:</strong> does the rate go up after an introductory period?</li>
        <li><strong>Leaving:</strong> can you export all of your data yourself, for free, if you cancel?</li>
      </ul>

      <h2>Work out the total cost for your shop</h2>
      <p>For each vendor you&rsquo;re considering, add up a year of:</p>
      <ol>
        <li>The plan price, monthly or annual, for the tier that has the features you need</li>
        <li>Add-ons you&rsquo;d actually turn on</li>
        <li>Extra users at your current staff size</li>
        <li>Expected processing and messaging fees at your current volume</li>
        <li>Any one-time setup or migration charges</li>
      </ol>
      <p>Then weigh that against the time it saves. For example, if your service writer spends 20 minutes a day retyping estimates into invoices, multiply that by your working days and their hourly cost. Software that removes the retyping is paying for part of itself.</p>

      <h2>How Fixora pricing works</h2>
      <ul>
        <li>Monthly or annual billing; annual plans save about 20%.</li>
        <li>A {SITE.trialDays}-day free trial with full access, so you can test it on real jobs.</li>
        <li>Cancel any time from Settings.</li>
        <li>Some advanced features are available as optional add-ons.</li>
      </ul>
      <p>Current plans and prices are on the <Link to="/pricing">pricing page</Link>, and the full feature list is on the <Link to="/features">features page</Link>.</p>

      <h2>Frequently asked questions</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <div className="not-prose mt-10 p-6 rounded-xl bg-brand-50 border border-brand-100 text-center">
        <p className="font-semibold text-slate-900">Want a straight answer on what Fixora would cost your shop?</p>
        <Link to="/contact?topic=demo" onClick={() => track.demoClick('blog_cost_bottom')} className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-brand-500 to-brand-700 text-white font-semibold">
          Book a Demo
        </Link>
      </div>
    </article>
  )
}
