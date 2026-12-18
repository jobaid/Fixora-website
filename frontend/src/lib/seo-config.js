// Single source of truth for site-level SEO facts.
// Edit here; every SEO component, sitemap entry, and structured-data block reads from this.

export const SITE = {
  name: 'Fixora',
  legalName: 'Web Services LLC',
  url: 'https://www.fixoraerp.com',
  description:
    'Fixora is modern shop management software for independent auto repair shops. Estimates, repair orders, digital vehicle inspections, customer approvals, online payments, and real-time reporting in one connected platform.',
  tagline: 'Modern shop management software for auto repair shops',
  emails: {
    general: 'info@fixoraerp.com',
    sales: 'sales@fixoraerp.com',
  },
  trialDays: 30,
  startingPriceUSD: 150,
  // Affiliate program terms. Commission is a default; it can be changed per partner in SaaS Admin.
  affiliate: { commissionUSD: 100, cookieDays: 60, holdDays: 30 },
  twitter: '@fixoraerp',
  ogImage: '/fixora-logo.png',
  locale: 'en_US',
  country: 'US',
}

// Signup CTAs land on the same site origin by convention (/signup).
// Signin goes to the SaaS admin at my.fixoraerp.com (existing users only).
export const APP_ORIGIN =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_APP_ORIGIN) ||
  SITE.url
// Limited Fixora Basic offer. Shows next to the $150 starting price until it ends.
// ponytail: date-gated string; delete once the offer is over.
export const PROMO = new Date() < new Date('2027-01-01T00:00:00')
  ? 'Limited offer: Fixora Basic is $79/month for shops that sign up by December 31, 2026.'
  : ''

export const SIGNUP_URL = `${APP_ORIGIN}/signup`
export const SIGNIN_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SIGNIN_URL) ||
  'https://my.fixoraerp.com'
// Legacy alias (kept so earlier blog/landing templates keep working).
export const LOGIN_URL = SIGNIN_URL

// Page-level metadata for each indexable route.
export const PAGES = {
  home: {
    path: '/',
    title: 'Auto Repair Shop Management Software | Fixora',
    description:
      'Cloud-based auto repair shop management software for estimates, inspections, approvals and payments. Plans from $150/month. Start a 30-day free trial.',
    keywords:
      'shop management software, auto repair shop software, repair shop management system, cloud shop management, digital vehicle inspection, repair order software',
  },
  features: {
    path: '/features',
    title: 'Features: Inspections, Estimates & Payments | Fixora',
    description:
      'Explore Fixora features: digital vehicle inspections, estimates and repair orders, online customer approvals, online payments, and real-time shop reporting.',
    keywords:
      'auto repair shop features, DVI software, digital vehicle inspection, repair order management, technician mobile app',
  },
  pricing: {
    path: '/pricing',
    title: 'Pricing: Plans from $150/Month | Fixora',
    description:
      'Auto repair shop software pricing: plans from $150/month with unlimited users, monthly or annual billing, and a 30-day free trial. Cancel anytime.',
    keywords:
      'shop management software pricing, auto repair software cost, fixora pricing, repair shop software cost',
  },
  about: {
    path: '/about',
    title: 'About Fixora — Built by Web Services LLC',
    description:
      'Fixora is built by Web Services LLC to give independent auto repair shops modern, affordable shop management software that scales from a one-bay operation to a multi-location group.',
    keywords: 'about fixora, web services llc, auto repair software company',
  },
  contact: {
    path: '/contact',
    title: 'Contact Fixora — Sales, Demo, and Support',
    description:
      'Get in touch with Fixora. Request a product demo, ask about pricing, or get support. Sales: sales@fixoraerp.com. General: info@fixoraerp.com. Response within one business day.',
    keywords: 'fixora contact, request demo, auto repair software demo',
  },
  faq: {
    path: '/faq',
    title: 'FAQ — Fixora Shop Management Software',
    description:
      'Answers to the most common questions about Fixora: free trial, billing, cancellation, data isolation, technician mobile access, customer approvals, backups, and more.',
    keywords: 'fixora faq, shop management software questions, auto repair software faq',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Service — Fixora',
    description: 'Terms of Service governing use of Fixora shop management software.',
    keywords: 'fixora terms of service',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy — Fixora',
    description:
      'How Fixora collects, uses, and protects personal and shop data. Operated by Web Services LLC.',
    keywords: 'fixora privacy policy, data protection',
  },
  paymentTerms: {
    path: '/payment-terms',
    title: 'Payment Terms — Fixora',
    description: 'Payment terms for Fixora subscriptions, billing cycles, and refunds.',
    keywords: 'fixora payment terms, saas billing terms',
  },
  affiliates: {
    path: '/affiliates',
    title: 'Affiliate Program: Earn $100 per Shop You Refer | Fixora',
    description:
      'Join the Fixora affiliate program. Refer auto repair shops to Fixora and earn $100 for every shop that becomes a paying customer. 60-day tracking, free to join.',
    keywords: 'fixora affiliate program, auto repair software affiliate, shop management software referral program, automotive affiliate program',
  },
  affiliateDashboard: {
    path: '/affiliates/dashboard',
    title: 'Affiliate Dashboard | Fixora',
    description: 'Sign in to see your Fixora affiliate clicks, referred shops, and commissions.',
    keywords: '',
    noindex: true,
  },
  thankYou: {
    path: '/thank-you',
    title: 'Thank You — Fixora',
    description: 'Thanks for reaching out to Fixora. We will respond within one business day.',
    keywords: '',
    noindex: true,
  },
  // SEO landing pages
  shopMgmt: {
    path: '/shop-management-software',
    title: 'Shop Management Software to Replace Paper | Fixora',
    description:
      'Still on paper tickets and spreadsheets? Fixora shop management software keeps estimates, repair orders, inspections and payments in one record.',
    keywords:
      'shop management software, replace shop spreadsheets, paperless repair shop, repair order software, shop management system',
  },
  smallBiz: {
    path: '/small-business-shop-management-software',
    title: 'Small Business Auto Repair Shop Software | Fixora',
    description:
      'Affordable shop management software for small auto repair shops. Plans from $150/month, unlimited users, no long-term contracts, 30-day free trial.',
    keywords:
      'small business shop management software, independent repair shop software, shop management for small business',
  },
  autoRepair: {
    path: '/auto-repair-shop-software',
    title: 'Auto Repair Shop Software for Independent Garages | Fixora',
    description:
      'Replace paper tickets and scattered tools with cloud auto repair shop software. Send digital estimates, get approvals online, and get paid faster.',
    keywords:
      'auto repair shop software, DVI, repair order management, mechanic shop software, automotive shop management',
  },
  // Blog
  blogIndex: {
    path: '/blog',
    title: 'Blog — Fixora',
    description:
      'Practical guides for auto repair shop owners: choosing shop management software, inventory tips, cloud vs on-premise, and how to improve daily shop operations.',
    keywords: 'auto repair blog, shop management guide',
  },
  blogBest: {
    path: '/blog/best-shop-management-software-for-small-business',
    title: 'Best Shop Management Software for Small Business Repair Shops (2026)',
    description:
      'What to look for in shop management software when you run a small auto repair shop, how to evaluate vendors honestly, and the questions most owners forget to ask before signing up.',
    keywords:
      'best shop management software small business, best auto repair software, small shop software review',
  },
  blogChoose: {
    path: '/blog/how-to-choose-shop-management-software',
    title: 'How to Choose Shop Management Software: A Buyer’s Checklist',
    description:
      'A practical checklist for picking shop management software — must-have workflow features, data-ownership questions, hidden costs, migration risks, and how to run a short trial that actually tells you something.',
    keywords:
      'how to choose shop management software, shop software buyer guide, repair shop software checklist',
  },
  blogCloud: {
    path: '/blog/benefits-of-cloud-based-shop-management-software',
    title: 'Benefits of Cloud-Based Shop Management Software',
    description:
      'Why most auto repair shops are moving off desktop-only tools: automatic backups, access from any device, real-time customer approvals, security, and lower total cost of ownership.',
    keywords:
      'cloud shop management software, cloud auto repair software, saas repair shop',
  },
  blogVsSpreadsheets: {
    path: '/blog/auto-repair-shop-management-software-vs-spreadsheets',
    title: 'Auto Repair Shop Management Software vs. Spreadsheets: When to Switch',
    description:
      'Spreadsheets work until they don’t. How to tell when your repair shop has outgrown them, what auto repair shop management software replaces, and how to switch without losing a week.',
    keywords:
      'auto repair shop management software, shop management software vs spreadsheets, repair shop spreadsheet',
  },
  blogCost: {
    path: '/blog/how-much-does-auto-repair-shop-software-cost',
    title: 'How Much Does Auto Repair Shop Software Cost?',
    description:
      'What auto repair shop software really costs: pricing models, what’s included vs. extra, hidden fees to ask about, and how to work out the total cost for your shop.',
    keywords:
      'auto repair shop software cost, shop management software pricing, how much does shop software cost',
  },
  blogDvi: {
    path: '/blog/digital-vehicle-inspections-guide',
    title: 'Digital Vehicle Inspections (DVI): A Practical Guide for Auto Repair Shops',
    description:
      'How digital vehicle inspections work, what a good inspection template includes, the tech-to-customer workflow, photo tips, and common mistakes to avoid.',
    keywords:
      'digital vehicle inspection, DVI software, auto repair inspection checklist, vehicle inspection app',
  },
}

// Routes included in sitemap.xml (keep in sync with backend/internal/api/seo.go).
export const SITEMAP_ROUTES = [
  { page: PAGES.home, priority: 1.0, changefreq: 'weekly' },
  { page: PAGES.shopMgmt, priority: 0.9, changefreq: 'monthly' },
  { page: PAGES.autoRepair, priority: 0.9, changefreq: 'monthly' },
  { page: PAGES.smallBiz, priority: 0.9, changefreq: 'monthly' },
  { page: PAGES.features, priority: 0.8, changefreq: 'monthly' },
  { page: PAGES.pricing, priority: 0.9, changefreq: 'weekly' },
  { page: PAGES.faq, priority: 0.6, changefreq: 'monthly' },
  { page: PAGES.about, priority: 0.5, changefreq: 'yearly' },
  { page: PAGES.contact, priority: 0.5, changefreq: 'yearly' },
  { page: PAGES.affiliates, priority: 0.5, changefreq: 'monthly' },
  { page: PAGES.blogIndex, priority: 0.6, changefreq: 'weekly' },
  { page: PAGES.blogBest, priority: 0.6, changefreq: 'monthly' },
  { page: PAGES.blogChoose, priority: 0.6, changefreq: 'monthly' },
  { page: PAGES.blogCloud, priority: 0.6, changefreq: 'monthly' },
  { page: PAGES.blogVsSpreadsheets, priority: 0.6, changefreq: 'monthly' },
  { page: PAGES.blogCost, priority: 0.6, changefreq: 'monthly' },
  { page: PAGES.blogDvi, priority: 0.6, changefreq: 'monthly' },
  { page: PAGES.terms, priority: 0.2, changefreq: 'yearly' },
  { page: PAGES.privacy, priority: 0.2, changefreq: 'yearly' },
  { page: PAGES.paymentTerms, priority: 0.2, changefreq: 'yearly' },
]

// Structured data helpers.
export function orgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: `${SITE.url}/fixora-logo.png`,
    description: SITE.description,
    email: SITE.emails.general,
    sameAs: ['https://www.facebook.com/Fixoraerp/'],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: SITE.emails.sales,
        areaServed: SITE.country,
        availableLanguage: ['English'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: SITE.emails.general,
        areaServed: SITE.country,
        availableLanguage: ['English'],
      },
    ],
  }
}
export function webSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.url,
    publisher: { '@type': 'Organization', name: SITE.legalName },
  }
}
export function softwareAppJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE.name,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Auto Repair Shop Management',
    operatingSystem: 'Web, iOS, Android',
    url: `${SITE.url}/`,
    description: PAGES.home.description,
    featureList: [
      'Estimates and repair order management',
      'Digital vehicle inspections (DVI)',
      'Online customer approvals',
      'Online payments and invoicing',
      'Real-time shop performance reporting',
      'Unlimited users',
    ],
    offers: {
      '@type': 'Offer',
      price: String(SITE.startingPriceUSD),
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: String(SITE.startingPriceUSD),
        priceCurrency: 'USD',
        unitText: 'MONTH',
      },
      availability: 'https://schema.org/InStock',
      url: `${SITE.url}/pricing`,
    },
    publisher: { '@type': 'Organization', name: SITE.legalName },
  }
}
export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  }
}
export function faqPageJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}
export function articleJsonLd({ page, published, modified, image }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.title,
    description: page.description,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE.url}${page.path}` },
    author: { '@type': 'Organization', name: SITE.legalName },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: { '@type': 'ImageObject', url: `${SITE.url}/fixora-logo.png` },
    },
    datePublished: published,
    dateModified: modified || published,
    image: image ? `${SITE.url}${image}` : `${SITE.url}${SITE.ogImage}`,
  }
}
export function canonical(path) {
  return `${SITE.url}${path}`
}
