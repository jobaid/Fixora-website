import { Link } from 'react-router-dom'
import { Facebook, Mail } from 'lucide-react'
import Logo from './Logo'

const columns = [
  { title: 'Product', links: [['/features', 'Features'], ['/pricing', 'Pricing'], ['/faq', 'FAQ']] },
  {
    title: 'Resources',
    links: [
      ['/blog', 'Blog'],
      ['/lp/switch-to-fixoraerp', 'Switch to Fixora'],
      ['/auto-repair-shop-software', 'Auto repair shop software'],
      ['/shop-management-software', 'Shop management software'],
    ],
  },
  { title: 'Company', links: [['/about', 'About'], ['/contact', 'Contact']] },
  { title: 'Legal', links: [['/terms', 'Terms of Service'], ['/privacy', 'Privacy Policy'], ['/payment-terms', 'Payment Terms']] },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#f6f7f9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10 grid gap-10 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Logo height={36} />
          <p className="mt-4 text-sm text-slate-600 max-w-xs leading-relaxed">
            Modern shop management for independent repair shops.
          </p>
          <div className="mt-5 flex flex-col gap-2.5 text-sm">
            <a href="mailto:info@fixoraerp.com" className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-900">
              <Mail size={16} aria-hidden="true" /> info@fixoraerp.com
            </a>
            <a href="https://www.facebook.com/Fixoraerp/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-900">
              <Facebook size={16} aria-hidden="true" /> Fixora on Facebook
            </a>
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <div className="text-sm font-semibold text-slate-900">{c.title}</div>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                {c.links.map(([to, label]) => (
                  <li key={to}><Link to={to} className="hover:text-slate-900">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row gap-2 justify-between text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Fixora. All rights reserved.</span>
          <span>Fixora is a subsidiary of Web Services LLC.</span>
        </div>
      </div>
    </footer>
  )
}
