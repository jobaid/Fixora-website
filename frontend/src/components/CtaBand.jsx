// Dark closing band used at the bottom of marketing pages.
export default function CtaBand({ title, text, children }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 sm:p-16 text-center">
        <div aria-hidden className="absolute inset-0"
          style={{ background: 'radial-gradient(60% 80% at 50% 120%, rgba(249,115,22,0.35), transparent 70%)' }} />
        <div className="relative">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white max-w-3xl mx-auto [text-wrap:balance]">{title}</h2>
          {text && <p className="mt-5 text-slate-300 max-w-xl mx-auto text-lg">{text}</p>}
          <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>
        </div>
      </div>
    </section>
  )
}

export const ctaPrimary = 'inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors'
export const ctaSecondary = 'inline-flex items-center gap-2 px-7 py-4 rounded-xl text-white font-semibold border border-white/30 hover:border-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors'
