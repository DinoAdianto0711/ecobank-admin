import { LayoutDashboard, Users, Recycle, Wallet, Gift, ChartNoAxesCombined, Settings, Leaf, X, ChevronRight, Building2, ArrowLeftRight, Warehouse, Truck, Package, BarChart3, ClipboardCheck, Tags, Handshake, CalendarDays, History, Bell, Leaf as LeafIcon, MessageSquare, ShieldCheck, Workflow } from 'lucide-react'

const groups = [
  { title: 'OVERVIEW', items: [{ label: 'Dashboard', icon: LayoutDashboard }] },
  { title: 'OPERASIONAL', items: [
    { label: 'Manajemen Anggota', icon: Users },
    { label: 'Pengelolaan Setoran', icon: Recycle },
    { label: 'Transaksi & Saldo', icon: Wallet },
  ]},
  { title: 'PROGRAM', items: [
    { label: 'Manajemen Hadiah', icon: Gift },
    { label: 'Permintaan Penukaran', icon: ClipboardCheck, badge: '02' },
    { label: 'Laporan', icon: ChartNoAxesCombined },
  ]},
  { title: 'MANAJEMEN INDUK', items: [
    { label: 'Operasional Terpadu', icon: Workflow },
    { label: 'Manajemen BSU', icon: Building2 },
    { label: 'Distribusi Sampah', icon: ArrowLeftRight },
    { label: 'Gudang & Inventaris', icon: Warehouse },
    { label: 'Penjualan Sampah', icon: Package },
    { label: 'Armada & Pengangkutan', icon: Truck },
    { label: 'Keuangan', icon: Wallet },
    { label: 'Evaluasi BSU', icon: BarChart3 },
    { label: 'Quality Control', icon: ClipboardCheck },
    { label: 'Master Harga Sampah', icon: Tags },
    { label: 'Mitra Industri', icon: Handshake },
    { label: 'Jadwal Pengangkutan', icon: CalendarDays },
    { label: 'Environmental Impact', icon: LeafIcon },
  ]},
  { title: 'SISTEM & PENGAWASAN', items: [
    { label: 'Notification Center', icon: Bell },
    { label: 'Pengaduan & Bantuan', icon: MessageSquare },
    { label: 'Pengguna & Hak Akses', icon: ShieldCheck },
    { label: 'Audit Log', icon: History },
  ]},
]

export default function Sidebar({ active, onNavigate, open, onClose }) {
  return <>
    {open && <button aria-label="Tutup menu" onClick={onClose} className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-[268px] flex-col bg-[#102d22] text-white shadow-2xl shadow-emerald-950/10 transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex h-[86px] items-center justify-between border-b border-white/10 px-6">
        <div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-400 text-[#103624] shadow-lg shadow-emerald-950/20"><Leaf size={23} strokeWidth={2.5}/></div><div><div className="font-display text-[22px] font-extrabold tracking-tight">ecobank<span className="text-emerald-400">.</span></div><div className="mt-0.5 text-[9px] font-bold tracking-[.22em] text-emerald-100/55">ADMIN CONSOLE</div></div></div>
        <button onClick={onClose} className="rounded-lg p-2 text-emerald-100/70 hover:bg-white/10 lg:hidden"><X size={19}/></button>
      </div>
      <div className="px-4 pt-7">
        <div className="mb-5 flex items-center justify-between px-3"><span className="text-[10px] font-bold tracking-[.18em] text-emerald-100/40">WORKSPACE</span><span className="rounded-md border border-white/10 px-2 py-1 text-[9px] font-semibold text-emerald-100/50">BSI PUSAT</span></div>
        {groups.map(group => <div key={group.title} className="mb-7"><div className="mb-2 px-3 text-[9px] font-extrabold tracking-[.2em] text-emerald-100/35">{group.title}</div><nav className="space-y-1">{group.items.map(item => { const Icon = item.icon; const selected = active === item.label; return <button key={item.label} onClick={() => { onNavigate(item.label); onClose() }} className={`group relative flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-[12px] font-semibold transition-all ${selected ? 'bg-emerald-400 text-[#103624] shadow-lg shadow-black/10' : 'text-emerald-50/65 hover:bg-white/[.07] hover:text-white'}`}>{selected && <span className="absolute -left-4 h-7 w-1 rounded-r-full bg-emerald-300"/>}<Icon size={17} strokeWidth={selected ? 2.5 : 1.8}/><span className="flex-1">{item.label}</span>{item.badge && <span className={`rounded-md px-2 py-1 text-[9px] font-extrabold ${selected ? 'bg-[#103624]/10 text-[#103624]' : 'bg-amber-300/15 text-amber-200'}`}>{item.badge}</span>}{selected && <ChevronRight size={14}/>}</button>})}</nav></div>)}
      </div>
      <div className="mt-auto p-4"><button onClick={() => { onNavigate('Pengaturan'); onClose() }} className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-xs font-semibold transition ${active === 'Pengaturan' ? 'bg-white/10 text-white' : 'text-emerald-50/60 hover:bg-white/[.07] hover:text-white'}`}><Settings size={17}/> Pengaturan</button><div className="mt-4 rounded-2xl border border-white/10 bg-white/[.06] p-4"><div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300"><Recycle size={16}/></span><div><p className="text-[11px] font-bold text-white">Bank Sampah Induk</p><p className="mt-0.5 text-[9px] text-emerald-100/45">Pusat Koordinasi BSU</p></div></div><div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3"><span className="text-[9px] font-semibold tracking-wider text-emerald-100/40">DEMO VERSION</span><span className="text-[9px] font-bold text-emerald-300">v1.1.0</span></div></div></div>
    </aside>
  </>
}
