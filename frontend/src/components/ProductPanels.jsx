// Product UI mockups shared by the homepage hero and the Features page.
// Sample data only; each panel mirrors a real Fixora screen.
import {
  ClipboardCheck, CreditCard, Users, Wrench, BarChart3, Receipt, Camera,
  MessageSquare, LayoutDashboard, ShieldCheck, History, Download, Check, X,
} from 'lucide-react'

export const pill = {
  green: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-700',
  red:   'bg-red-50 text-red-700',
  blue:  'bg-sky-50 text-sky-700',
  slate: 'bg-slate-100 text-slate-700',
}

// White card with the soft layered shadow; hover lift comes from .stage-panel in index.css.
export function Panel({ className = '', children }) {
  return <div className={`stage-panel rounded-2xl bg-white border border-slate-200 overflow-hidden ${className}`}>{children}</div>
}

export function PanelHeader({ Icon, title, right }) {
  return (
    <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
      <span className="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 grid place-items-center">
        <Icon size={14} aria-hidden="true" />
      </span>
      <span className="text-[13px] font-semibold text-slate-900">{title}</span>
      {right && <span className="ml-auto">{right}</span>}
    </div>
  )
}

export function DashboardMock() {
  const bars = [42, 58, 51, 74, 66, 88, 70]
  return (
    <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden"
      style={{ boxShadow: '0 2px 4px rgba(15,23,42,.04), 0 40px 80px -24px rgba(15,23,42,.35)' }}>
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-200 bg-slate-50">
        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        <span className="mx-auto px-3 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-500">my.fixoraerp.com/dashboard</span>
      </div>

      <div className="flex text-left">
        <aside className="hidden sm:block w-40 shrink-0 border-r border-slate-100 p-3 space-y-0.5">
          {[
            { l: 'Dashboard', Icon: LayoutDashboard, active: true },
            { l: 'Repair orders', Icon: Wrench },
            { l: 'Inspections', Icon: ClipboardCheck },
            { l: 'Invoices', Icon: Receipt },
            { l: 'Customers', Icon: Users },
            { l: 'Messages', Icon: MessageSquare },
            { l: 'Reports', Icon: BarChart3 },
          ].map((it) => (
            <div key={it.l}
              className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] ${it.active ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600'}`}>
              <it.Icon size={13} aria-hidden="true" /> {it.l}
            </div>
          ))}
        </aside>

        <div className="flex-1 min-w-0 p-4 sm:p-5">
          <div className="flex items-baseline justify-between">
            <div className="font-semibold text-slate-900">Shop overview</div>
            <div className="text-[11px] text-slate-500">Today</div>
          </div>

          <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2.5">
            {[
              { l: 'Open repair orders', v: '14' },
              { l: 'Awaiting approval', v: '3' },
              { l: 'Revenue today', v: '$2,840' },
              { l: 'Bays in use', v: '6 of 8' },
            ].map((m) => (
              <div key={m.l} className="rounded-xl border border-slate-200 p-3">
                <div className="text-[11px] text-slate-500">{m.l}</div>
                <div className="mt-1 text-lg font-bold text-slate-900 tabular-nums">{m.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-3 grid md:grid-cols-5 gap-2.5">
            <div className="md:col-span-2 rounded-xl border border-slate-200 p-3">
              <div className="text-[11px] text-slate-500">Revenue this week</div>
              <div className="mt-3 h-24 flex items-end gap-1.5">
                {bars.map((h, i) => (
                  <span key={i} className={`flex-1 rounded-t ${i === 5 ? 'bg-brand-500' : 'bg-brand-200'}`} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="mt-1.5 flex justify-between text-[10px] text-slate-400">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i}>{d}</span>)}
              </div>
            </div>

            <div className="md:col-span-3 rounded-xl border border-slate-200 p-3">
              <div className="text-[11px] text-slate-500">Recent repair orders</div>
              <div className="mt-1.5 divide-y divide-slate-100">
                {[
                  { id: 'RO-1042', v: '2019 F-150 · Mendez', s: 'In progress', c: pill.amber },
                  { id: 'RO-1041', v: '2022 Model Y · Chen', s: 'Awaiting approval', c: pill.blue },
                  { id: 'RO-1040', v: '2017 Civic · Patel', s: 'Ready for pickup', c: pill.green },
                  { id: 'RO-1039', v: '2020 Camry · Brooks', s: 'Paid', c: pill.slate },
                ].map((r) => (
                  <div key={r.id} className="flex items-center gap-2 py-2 text-[11.5px]">
                    <span className="font-semibold text-slate-500 tabular-nums">{r.id}</span>
                    <span className="text-slate-700 truncate">{r.v}</span>
                    <span className={`ml-auto shrink-0 px-2 py-0.5 rounded-full font-semibold text-[10.5px] ${r.c}`}>{r.s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ChatPanel() {
  return (
    <>
      <PanelHeader Icon={MessageSquare} title="Live chat · RO-1042"
        right={<span className="inline-flex items-center gap-1 text-[11px] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />Online</span>} />
      <div className="p-4 space-y-2.5 text-[12px] leading-snug text-left">
        <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-100 text-slate-800 px-3 py-2">Is my truck ready for pickup today?</div>
        <div className="max-w-[85%] ml-auto rounded-2xl rounded-br-sm bg-brand-500 text-white px-3 py-2">Yes — ready at 4:30. Your invoice link is on its way.</div>
        <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-100 text-slate-800 px-3 py-2 inline-flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className="typing-dot w-1.5 h-1.5 rounded-full bg-slate-400" style={{ animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
      </div>
    </>
  )
}

export function InvoicePanel() {
  return (
    <>
      <PanelHeader Icon={Receipt} title="Invoice INV-2048"
        right={<span className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${pill.green}`}>Paid online</span>} />
      <div className="p-4 text-[12px] text-left">
        <div className="text-slate-500">Sarah Chen · 2022 Model Y</div>
        <div className="mt-3 space-y-1.5">
          {[
            ['Front brake pads & rotors', '$389.00'],
            ['Labor · 1.5 hrs', '$180.00'],
            ['Shop supplies & tax', '$31.12'],
          ].map(([l, v]) => (
            <div key={l} className="flex justify-between gap-3 text-slate-700">
              <span className="truncate">{l}</span><span className="tabular-nums">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between font-bold text-slate-900">
          <span>Total</span><span className="tabular-nums">$600.12</span>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
          <CreditCard size={12} aria-hidden="true" /> Paid with Stripe · receipt emailed
        </div>
      </div>
    </>
  )
}

export function InspectionPanel() {
  return (
    <>
      <PanelHeader Icon={ClipboardCheck} title="Inspection · 2019 F-150" />
      <div className="p-4 text-[12px] text-left">
        <div className="flex gap-3">
          <div className="w-16 h-16 shrink-0 rounded-lg bg-slate-200 grid place-items-center text-slate-500"
            style={{ backgroundImage: 'repeating-linear-gradient(135deg,#e2e8f0 0 6px,#cbd5e1 6px 12px)' }}>
            <Camera size={18} aria-hidden="true" />
          </div>
          <div>
            <div className="font-semibold text-slate-900">Front brake pads</div>
            <div className="text-slate-500">About 2 mm left · 2 photos</div>
            <span className={`mt-1.5 inline-block px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${pill.red}`}>Fail</span>
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          {[
            ['Tires', 'Service soon', pill.amber],
            ['Battery', 'Pass', pill.green],
            ['Wipers', 'Pass', pill.green],
          ].map(([l, s, c]) => (
            <div key={l} className="flex items-center justify-between text-slate-700">
              <span>{l}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${c}`}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export function JobsPanel() {
  return (
    <>
      <PanelHeader Icon={Wrench} title="Repair orders in the bays" />
      <div className="p-4 space-y-3 text-[12px] text-left">
        {[
          { bay: 'Bay 1', tech: 'Luis', job: 'RO-1042 · Brake job', pct: 70 },
          { bay: 'Bay 2', tech: 'Dana', job: 'RO-1043 · Oil & filter', pct: 35 },
          { bay: 'Bay 3', tech: 'Marcus', job: 'RO-1038 · Diagnostics', pct: 90 },
        ].map((j) => (
          <div key={j.bay}>
            <div className="flex justify-between text-slate-700">
              <span><span className="font-semibold text-slate-900">{j.bay}</span> · {j.tech}</span>
              <span className="tabular-nums text-slate-500">{j.pct}%</span>
            </div>
            <div className="text-slate-500">{j.job}</div>
            <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full rounded-full bg-brand-500" style={{ width: `${j.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export function ApprovalPanel() {
  return (
    <>
      <PanelHeader Icon={ShieldCheck} title="Approve work · RO-1041" />
      <div className="p-4 text-[12px] text-left">
        <div className="text-slate-500">Hi Sarah, here is what we found on your Model Y.</div>
        <div className="mt-3 space-y-2">
          {[
            { l: 'Front brake pads & rotors', v: '$569.00', ok: true },
            { l: 'Cabin air filter', v: '$48.00', ok: true },
            { l: 'Wiper blades', v: '$32.00', ok: false },
          ].map((it) => (
            <div key={it.l} className="flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-2">
              <span className={`w-5 h-5 rounded-full grid place-items-center ${it.ok ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                {it.ok ? <Check size={12} aria-hidden="true" /> : <X size={12} aria-hidden="true" />}
              </span>
              <span className={`truncate ${it.ok ? 'text-slate-800' : 'text-slate-400 line-through'}`}>{it.l}</span>
              <span className="ml-auto tabular-nums text-slate-600">{it.v}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-brand-500 text-white text-center font-semibold py-2">Approve $617.00</div>
      </div>
    </>
  )
}

export function ReportsPanel() {
  const bars = [38, 52, 45, 61, 57, 70, 64, 78, 72, 84, 80, 90]
  return (
    <>
      <PanelHeader Icon={BarChart3} title="Reports · This month"
        right={<span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-700"><Download size={12} aria-hidden="true" />CSV</span>} />
      <div className="p-4 text-[12px] text-left">
        <div className="grid grid-cols-3 gap-2">
          {[
            ['Revenue', '$48,260'],
            ['ROs closed', '162'],
            ['Parts profit', '$9,870'],
          ].map(([l, v]) => (
            <div key={l} className="rounded-lg border border-slate-200 p-2">
              <div className="text-[10.5px] text-slate-500">{l}</div>
              <div className="font-bold text-slate-900 tabular-nums">{v}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 h-20 flex items-end gap-1">
          {bars.map((h, i) => (
            <span key={i} className={`flex-1 rounded-t ${i === bars.length - 1 ? 'bg-brand-500' : 'bg-brand-200'}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </>
  )
}

export function AuditPanel() {
  return (
    <>
      <PanelHeader Icon={History} title="Audit log" />
      <div className="divide-y divide-slate-100 text-[12px] text-left">
        {[
          ['Dana', 'changed the labor rate', '9:42 AM'],
          ['System', 'completed the weekly backup', '2:00 AM'],
          ['Luis', 'voided payment on INV-2031', 'Yesterday'],
        ].map(([who, what, when]) => (
          <div key={what} className="px-4 py-2.5 flex gap-2">
            <span className="text-slate-700"><span className="font-semibold text-slate-900">{who}</span> {what}</span>
            <span className="ml-auto shrink-0 text-slate-400">{when}</span>
          </div>
        ))}
      </div>
    </>
  )
}
