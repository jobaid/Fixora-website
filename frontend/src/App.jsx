import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'

// Home ships in the main bundle; every other page loads on demand.
const Features = lazy(() => import('./pages/Features'))
const Pricing = lazy(() => import('./pages/Pricing'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const FAQ = lazy(() => import('./pages/FAQ'))
const Terms = lazy(() => import('./pages/Terms'))
const Privacy = lazy(() => import('./pages/Privacy'))
const PaymentTerms = lazy(() => import('./pages/PaymentTerms'))
const ThankYou = lazy(() => import('./pages/ThankYou'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Affiliates = lazy(() => import('./pages/Affiliates'))
const AffiliateDashboard = lazy(() => import('./pages/AffiliateDashboard'))
const ShopManagementSoftware = lazy(() => import('./pages/landing/ShopManagementSoftware'))
const SmallBusinessShopManagement = lazy(() => import('./pages/landing/SmallBusinessShopManagement'))
const AutoRepairShopSoftware = lazy(() => import('./pages/landing/AutoRepairShopSoftware'))
const BlogIndex = lazy(() => import('./pages/blog/BlogIndex'))
const BestShopManagementSoftware = lazy(() => import('./pages/blog/BestShopManagementSoftware'))
const HowToChooseShopManagement = lazy(() => import('./pages/blog/HowToChooseShopManagement'))
const BenefitsCloudShopManagement = lazy(() => import('./pages/blog/BenefitsCloudShopManagement'))
const SoftwareVsSpreadsheets = lazy(() => import('./pages/blog/SoftwareVsSpreadsheets'))
const ShopSoftwareCost = lazy(() => import('./pages/blog/ShopSoftwareCost'))
const DigitalVehicleInspections = lazy(() => import('./pages/blog/DigitalVehicleInspections'))

function AffiliateRedirect() {
  const { id } = useParams()
  useEffect(() => {
    window.location.replace(`/api/public/r/${encodeURIComponent(id)}${window.location.search}`)
  }, [id])
  return <div className="min-h-screen" />
}

export default function App() {
  const location = useLocation()

  // Scroll to top on every client-side route change. page_view fires from
  // SEO.jsx once the (lazy-loaded) page has set its title.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [location.pathname])

  return (
    <div className="min-h-screen flex flex-col text-slate-800">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Primary promoted landing page — renders the Home switch-to flow. */}
          <Route path="/lp/switch-to-fixoraerp" element={<Home />} />
          {/* Fix for the earlier /ip/ typo so inbound links still work. */}
          <Route path="/ip/switch-to-fixoraerp" element={<Navigate to="/lp/switch-to-fixoraerp" replace />} />

          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/payment-terms" element={<PaymentTerms />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/affiliates" element={<Affiliates />} />
          <Route path="/affiliates/dashboard" element={<AffiliateDashboard />} />
          {/* Affiliate links. nginx can send /r/ straight to the API; this covers it when it doesn't. */}
          <Route path="/r/:id" element={<AffiliateRedirect />} />

          <Route path="/shop-management-software" element={<ShopManagementSoftware />} />
          <Route path="/small-business-shop-management-software" element={<SmallBusinessShopManagement />} />
          <Route path="/auto-repair-shop-software" element={<AutoRepairShopSoftware />} />

          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/best-shop-management-software-for-small-business" element={<BestShopManagementSoftware />} />
          <Route path="/blog/how-to-choose-shop-management-software" element={<HowToChooseShopManagement />} />
          <Route path="/blog/benefits-of-cloud-based-shop-management-software" element={<BenefitsCloudShopManagement />} />
          <Route path="/blog/auto-repair-shop-management-software-vs-spreadsheets" element={<SoftwareVsSpreadsheets />} />
          <Route path="/blog/how-much-does-auto-repair-shop-software-cost" element={<ShopSoftwareCost />} />
          <Route path="/blog/digital-vehicle-inspections-guide" element={<DigitalVehicleInspections />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
