import { useMemo, useState } from 'react'
import { BellRing, CalendarDays, Megaphone, Plus, X, Pencil, CheckCircle2, Newspaper, Tag } from 'lucide-react'

const initialPrices = [
  { category: 'Plastik PET bening', price: 4200, unit: 'kg', note: 'Bersih, kering, tidak tercampur' },
  { category: 'Plastik HDPE', price: 5200, unit: 'kg', note: 'Dipilah berdasarkan warna' },
  { category: 'Kardus', price: 2100, unit: 'kg', note: 'Kering dan tidak berminyak' },
  { category: 'Kertas campur', price: 1500, unit: 'kg', note: 'Tidak basah atau berjamur' },
  { category: 'Logam / aluminium', price: 9500, unit: 'kg', note: 'Bebas campuran material lain' },
  { category: 'Botol kaca', price: 500, unit: 'kg', note: 'Tidak pecah berlebihan' },
  { category: 'Minyak jelantah', price: 5000, unit: 'kg', note: 'Disaring dan tidak tercampur air' },
]
const currency = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value) || 0)
const defaultAnnouncement = {
  title: 'Pemberitahuan Harga Standar Pembelian Sampah BSU',
  body: 'Bank Sampah Induk EcoBank menyampaikan acuan harga pembelian material kepada seluruh BSU binaan. Mohon gunakan daftar harga ini sebagai referensi saat melakukan pencatatan dan pengajuan setoran. Harga dapat disesuaikan berdasarkan hasil pemeriksaan kualitas dan kondisi material.',
  publishedAt: '18 November 2026',
  effectiveAt: '18 November 2026',
  reference: 'BSI-HRG/11/2026',
  prices: initialPrices,
}

export default function PriceAnnouncement() {
  const [announcement, setAnnouncement] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ecobank-price-announcement')) || defaultAnnouncement }
    catch { return defaultAnnouncement }
  })
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState(announcement)
  const [showAll, setShowAll] = useState(false)
  const prices = useMemo(() => announcement.prices || initialPrices, [announcement])
  const save = () => {
    if (!draft.title.trim() || !draft.effectiveAt.trim()) return
    const next = { ...draft, publishedAt: new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()) }
    setAnnouncement(next)
    localStorage.setItem('ecobank-price-announcement', JSON.stringify(next))
    setOpen(false)
  }
  const updatePrice = (index, key, value) => setDraft(current => ({ ...current, prices: current.prices.map((item, i) => i === index ? { ...item, [key]: value } : item) }))

  return <>
    <section className="relative overflow-hidden rounded-[22px] border border-emerald-100 bg-white shadow-[0_8px_28px_rgba(18,55,34,.045)]">
      <div className="absolute inset-y-0 left-0 w-1.5 bg-emerald-600" />
      <div className="grid lg:grid-cols-[1.05fr_.95fr]">
        <div className="p-5 sm:p-6 lg:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-extrabold tracking-wider text-emerald-800"><Megaphone size={12}/> PENGUMUMAN RESMI BSI</span>
            <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-slate-400"><Newspaper size={11}/> Informasi untuk seluruh BSU binaan</span>
          </div>
          <h2 className="mt-4 max-w-xl font-display text-xl font-extrabold leading-tight text-slate-900 sm:text-2xl">{announcement.title}</h2>
          <p className="mt-3 max-w-2xl text-[11px] leading-6 text-slate-600">{announcement.body}</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[9px] font-semibold text-slate-400">
            <span className="inline-flex items-center gap-1.5"><CalendarDays size={12}/> Diterbitkan: {announcement.publishedAt}</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={12} className="text-emerald-600"/> Berlaku: {announcement.effectiveAt}</span>
            <span className="inline-flex items-center gap-1.5"><Tag size={12}/> {announcement.reference}</span>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button onClick={() => { setDraft(JSON.parse(JSON.stringify(announcement))); setOpen(true) }} className="inline-flex h-9 items-center gap-2 rounded-xl bg-[#153d2d] px-3.5 text-[10px] font-bold text-white hover:bg-[#1d503b]"><Pencil size={13}/> Kelola Pengumuman</button>
            <button onClick={() => setShowAll(v => !v)} className="inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 px-3.5 text-[10px] font-bold text-slate-600 hover:bg-slate-50">{showAll ? 'Tutup daftar harga' : 'Lihat seluruh harga per kg'}</button>
          </div>
        </div>
        <div className="relative overflow-hidden bg-[#f0f7f1] p-5 sm:p-6 lg:p-7">
          <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full border-[24px] border-emerald-900/[.04]" />
          <div className="relative flex items-center justify-between gap-2"><div><p className="text-[9px] font-extrabold tracking-[.16em] text-emerald-800/60">DAFTAR HARGA STANDAR</p><h3 className="mt-1 font-display text-base font-extrabold text-[#153d2d]">Acuan harga material</h3></div><span className="rounded-lg bg-white px-2.5 py-1.5 text-[9px] font-bold text-emerald-800 shadow-sm">Rp / kg</span></div>
          <div className="relative mt-4 space-y-2">
            {prices.slice(0, 4).map(item => <div key={item.category} className="flex items-center justify-between gap-3 rounded-xl border border-white bg-white/85 px-3.5 py-2.5"><div className="min-w-0"><p className="truncate text-[10px] font-bold text-slate-700">{item.category}</p><p className="mt-0.5 truncate text-[9px] text-slate-400">{item.note}</p></div><strong className="shrink-0 font-display text-[12px] font-extrabold text-emerald-800">{currency(item.price)}</strong></div>)}
          </div>
          <p className="relative mt-3 text-[9px] leading-4 text-slate-500">{prices.length > 4 ? `+ ${prices.length - 4} kategori lainnya dalam daftar lengkap.` : 'Seluruh kategori harga tercantum.'} Harga simulasi untuk demonstrasi.</p>
        </div>
      </div>
      {showAll && <div className="border-t border-slate-100 p-5 sm:p-6"><div className="mb-3 flex items-center justify-between"><div><h3 className="text-[12px] font-extrabold text-slate-800">Daftar harga standar per kilogram</h3><p className="mt-1 text-[9px] text-slate-400">Acuan untuk pencatatan setoran BSU</p></div><span className="text-[9px] font-bold text-emerald-700">{prices.length} kategori</span></div><div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left"><thead><tr className="border-y border-slate-100 bg-slate-50"><th className="px-3 py-2.5 text-[9px] font-extrabold uppercase text-slate-400">Kategori material</th><th className="px-3 py-2.5 text-[9px] font-extrabold uppercase text-slate-400">Standar harga / kg</th><th className="px-3 py-2.5 text-[9px] font-extrabold uppercase text-slate-400">Ketentuan kualitas</th></tr></thead><tbody>{prices.map(item => <tr key={item.category} className="border-b border-slate-100"><td className="px-3 py-3 text-[10px] font-bold text-slate-700">{item.category}</td><td className="px-3 py-3 text-[10px] font-extrabold text-emerald-800">{currency(item.price)} / kg</td><td className="px-3 py-3 text-[10px] text-slate-500">{item.note}</td></tr>)}</tbody></table></div><p className="mt-3 text-[9px] leading-4 text-amber-700">Catatan: harga ini merupakan harga standar simulasi BSI. Harga transaksi aktual dapat mengikuti grade, hasil QC, dan kesepakatan yang berlaku.</p></div>}
    </section>

    {open && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 sm:p-5"><div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-6"><div className="flex items-start justify-between gap-3"><div><p className="text-[9px] font-extrabold tracking-[.16em] text-emerald-700">PENGELOLAAN INFORMASI BSU</p><h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">Edit pengumuman harga</h3><p className="mt-1 text-[10px] text-slate-400">Perubahan akan terlihat pada dashboard demo di browser ini.</p></div><button onClick={() => setOpen(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={17}/></button></div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2"><label className="sm:col-span-2"><span className="mb-1.5 block text-[10px] font-bold text-slate-500">Judul pengumuman</span><input value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} className="h-10 w-full rounded-xl border border-slate-200 px-3 text-xs outline-none focus:border-emerald-500"/></label><label className="sm:col-span-2"><span className="mb-1.5 block text-[10px] font-bold text-slate-500">Isi berita / keterangan</span><textarea rows={3} value={draft.body} onChange={e => setDraft({ ...draft, body: e.target.value })} className="w-full rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-emerald-500"/></label><label><span className="mb-1.5 block text-[10px] font-bold text-slate-500">Tanggal mulai berlaku</span><input value={draft.effectiveAt} onChange={e => setDraft({ ...draft, effectiveAt: e.target.value })} className="h-10 w-full rounded-xl border border-slate-200 px-3 text-xs outline-none focus:border-emerald-500"/></label><label><span className="mb-1.5 block text-[10px] font-bold text-slate-500">Nomor referensi</span><input value={draft.reference} onChange={e => setDraft({ ...draft, reference: e.target.value })} className="h-10 w-full rounded-xl border border-slate-200 px-3 text-xs outline-none focus:border-emerald-500"/></label></div>
      <div className="mt-5"><div className="mb-2 flex items-center justify-between"><div><h4 className="text-[11px] font-extrabold text-slate-800">Harga standar per kategori</h4><p className="text-[9px] text-slate-400">Masukkan nominal rupiah per kilogram.</p></div><button onClick={() => setDraft(current => ({ ...current, prices: [...current.prices, { category: 'Kategori baru', price: 0, unit: 'kg', note: 'Sesuai hasil pemeriksaan kualitas' }] }))} className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-2 text-[9px] font-bold text-emerald-800"><Plus size={12}/> Tambah kategori</button></div><div className="space-y-2">{draft.prices.map((item, index) => <div key={index} className="grid grid-cols-[1fr_110px] gap-2 rounded-xl border border-slate-100 p-2 sm:grid-cols-[1fr_130px_1.2fr]"><input aria-label="Kategori" value={item.category} onChange={e => updatePrice(index, 'category', e.target.value)} className="h-9 min-w-0 rounded-lg border border-slate-200 px-2 text-[10px]"/><input aria-label="Harga per kg" type="number" min="0" value={item.price} onChange={e => updatePrice(index, 'price', Number(e.target.value))} className="h-9 min-w-0 rounded-lg border border-slate-200 px-2 text-[10px]"/><input aria-label="Ketentuan kualitas" value={item.note} onChange={e => updatePrice(index, 'note', e.target.value)} className="col-span-2 h-9 min-w-0 rounded-lg border border-slate-200 px-2 text-[10px] sm:col-span-1"/></div>)}</div></div>
      <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-4"><button onClick={() => setOpen(false)} className="h-9 rounded-xl border border-slate-200 px-4 text-[10px] font-bold text-slate-600">Batal</button><button onClick={save} className="h-9 rounded-xl bg-[#153d2d] px-4 text-[10px] font-bold text-white">Terbitkan pengumuman</button></div>
    </div></div>}
  </>
}
