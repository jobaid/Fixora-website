import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import { PAGES, breadcrumbJsonLd, articleJsonLd, faqPageJsonLd } from '../../lib/seo-config'
import { track } from '../../lib/analytics'

const PUBLISHED = '2026-11-29'
const page = PAGES.blogDvi

const faqs = [
  { q: 'Do customers need to download an app to see a digital inspection?', a: 'Not with Fixora. Customers open the inspection from a secure link on their phone or computer, and approve or decline each item there.' },
  { q: 'Can technicians do inspections from their phones?', a: 'Yes. In Fixora, you send a technician a secure link; they fill in inspection items and add photos from their phone, and pricing is never shown to them.' },
  { q: 'How many items should an inspection template have?', a: 'Enough to cover what you check on every vehicle, but not so many that techs rush through them. Many shops start with a short general template and add specialized ones over time.' },
]

export default function DigitalVehicleInspections() {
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
            { name: 'Digital Vehicle Inspections Guide', path: page.path },
          ]),
        ]}
      />

      <p className="text-xs font-semibold text-brand-600 uppercase tracking-wider">Shop operations</p>
      <h1>Digital Vehicle Inspections (DVI): A Practical Guide for Auto Repair Shops</h1>
      <p className="text-sm text-slate-500">Published {PUBLISHED}</p>

      <p>A digital vehicle inspection (DVI) replaces the paper checklist with an inspection your technician fills in on a phone or tablet, with photos, and that your customer can review from a link. Done well, it builds trust, makes recommended work easier to approve, and leaves a clear record on every job. Here&rsquo;s how to set one up and run it day to day.</p>

      <h2>Why shops switch to digital inspections</h2>
      <ul>
        <li><strong>Customers can see the problem.</strong> A photo of a cracked belt explains more than a line on an invoice.</li>
        <li><strong>Approvals are easier.</strong> Customers approve or decline each item from their phone instead of playing phone tag.</li>
        <li><strong>There&rsquo;s a record.</strong> What was found, what was recommended, and what the customer chose are all saved on the job.</li>
        <li><strong>Notes stay readable.</strong> Clear, consistent entries replace handwriting the front desk has to decode.</li>
      </ul>

      <h2>What a good inspection template includes</h2>
      <ul>
        <li><strong>A status on every item:</strong> pass, fail, or service soon.</li>
        <li><strong>Photos</strong> for anything that fails or needs attention soon.</li>
        <li><strong>Short notes</strong> in plain language, e.g. &ldquo;front pads worn, about 2&nbsp;mm left&rdquo;.</li>
        <li><strong>Measurements where they matter:</strong> tread depth, brake pad thickness, fluid condition.</li>
        <li><strong>A logical order</strong> that follows how the tech walks around the vehicle.</li>
      </ul>

      <h2>The workflow, start to finish</h2>
      <ol>
        <li><strong>The technician inspects</strong> the vehicle and fills in each item with photos from a phone.</li>
        <li><strong>The service advisor reviews</strong> the findings and prices the recommended work.</li>
        <li><strong>The customer gets a link</strong> and sees each finding with its photo and price.</li>
        <li><strong>The customer approves or declines</strong> each item.</li>
        <li><strong>Approved items go onto the repair order,</strong> and the work begins.</li>
      </ol>

      <h2>Tips for photos that sell the work honestly</h2>
      <ul>
        <li>Get close enough that the problem is obvious, with enough of the surrounding area to show where it is.</li>
        <li>Use good light; a flashlight helps under the vehicle.</li>
        <li>Put a gauge or coin next to wear items for scale.</li>
        <li>Take one photo per issue rather than one photo of everything.</li>
      </ul>

      <h2>Common mistakes</h2>
      <ul>
        <li><strong>Marking everything urgent.</strong> If every item is red, customers stop trusting the colors. Save &ldquo;fail&rdquo; for real safety and failure issues.</li>
        <li><strong>No photo on a failed item.</strong> A failure without a photo is just an opinion.</li>
        <li><strong>Jargon.</strong> Write notes the customer will understand.</li>
        <li><strong>Templates that are too long.</strong> Techs rush through long lists, and quality drops.</li>
      </ul>

      <h2>How Fixora handles digital inspections</h2>
      <p>Fixora includes digital vehicle inspections with templates you build yourself and a pass, fail, or service-soon status on each item. You can attach photos to any item. Technicians fill them in from a secure link on their phone without seeing pricing. Customers review and approve or decline each item from a share link, and approved work rolls onto the repair order. See the full list on the <Link to="/features">features page</Link>.</p>

      <h2>Frequently asked questions</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <div className="not-prose mt-10 p-6 rounded-xl bg-brand-50 border border-brand-100 text-center">
        <p className="font-semibold text-slate-900">See a digital inspection from the tech&rsquo;s phone to the customer&rsquo;s approval.</p>
        <Link to="/contact?topic=demo" onClick={() => track.demoClick('blog_dvi_bottom')} className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-brand-500 to-brand-700 text-white font-semibold">
          Book a Demo
        </Link>
      </div>
    </article>
  )
}
