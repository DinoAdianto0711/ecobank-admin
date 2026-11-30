import { useEffect, useMemo, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import { MapPin, Search, Building2, Activity } from 'lucide-react'
import 'leaflet/dist/leaflet.css'

// Koordinat di bawah adalah titik DEMO untuk menguji tampilan peta.
// Ganti dengan latitude/longitude resmi masing-masing BSU sebelum digunakan operasional.
const locations = [
  { id: 'BSU-001', name: 'BSU Melati', area: 'Kebayoran Baru, Jakarta Selatan', lat: -6.2437, lng: 106.7998, status: 'Aktif', members: 184, deposits: '1.240 kg' },
  { id: 'BSU-002', name: 'BSU Hijau Lestari', area: 'Menteng, Jakarta Pusat', lat: -6.1952, lng: 106.8328, status: 'Aktif', members: 132, deposits: '980 kg' },
  { id: 'BSU-003', name: 'BSU Bersih Mandiri', area: 'Duren Sawit, Jakarta Timur', lat: -6.2294, lng: 106.9231, status: 'Aktif', members: 96, deposits: '760 kg' },
  { id: 'BSU-004', name: 'BSU Sumber Rejeki', area: 'Kembangan, Jakarta Barat', lat: -6.1905, lng: 106.7402, status: 'Perlu perhatian', members: 78, deposits: '540 kg' },
  { id: 'BSU-005', name: 'BSU Tunas Harapan', area: 'Tanjung Priok, Jakarta Utara', lat: -6.1198, lng: 106.8834, status: 'Aktif', members: 114, deposits: '890 kg' },
  { id: 'BSU-006', name: 'BSU Bumi Lestari', area: 'Ciputat, Tangerang Selatan', lat: -6.2931, lng: 106.7395, status: 'Aktif', members: 105, deposits: '670 kg' },
  { id: 'BSU-007', name: 'BSU Depok Asri', area: 'Beji, Depok', lat: -6.3727, lng: 106.8314, status: 'Aktif', members: 89, deposits: '610 kg' },
  { id: 'BSU-008', name: 'BSU Bekasi Mandiri', area: 'Bekasi Barat, Kota Bekasi', lat: -6.2428, lng: 106.9686, status: 'Perlu perhatian', members: 72, deposits: '430 kg' },
  { id: 'BSU-009', name: 'BSU Tangerang Hijau', area: 'Cipondoh, Kota Tangerang', lat: -6.1847, lng: 106.6751, status: 'Aktif', members: 118, deposits: '820 kg' },
  { id: 'BSU-010', name: 'BSU Cibubur Sejahtera', area: 'Ciracas, Jakarta Timur', lat: -6.3292, lng: 106.8784, status: 'Aktif', members: 93, deposits: '590 kg' },
  { id: 'BSU-011', name: 'BSU Pulo Gadung Bersih', area: 'Pulo Gadung, Jakarta Timur', lat: -6.1858, lng: 106.9026, status: 'Aktif', members: 101, deposits: '735 kg' },
  { id: 'BSU-012', name: 'BSU Ciledug Lestari', area: 'Ciledug, Kota Tangerang', lat: -6.2365, lng: 106.7087, status: 'Aktif', members: 84, deposits: '560 kg' },
]

function FocusLocation({ selected }) {
  const map = useMap()
  useEffect(() => {
    if (selected) map.flyTo([selected.lat, selected.lng], 14, { duration: 0.7 })
  }, [map, selected])
  return null
}

export default function BSUNetworkMap() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState('BSU-001')
  const filtered = useMemo(() => locations.filter(item => `${item.name} ${item.area}`.toLowerCase().includes(query.toLowerCase())), [query])
  const selected = locations.find(item => item.id === selectedId)

  return <section className="panel overflow-hidden">
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
      <div><div className="eyebrow">PEMETAAN JARINGAN</div><h2 className="mt-1 font-display text-[15px] font-extrabold text-slate-900">Sebaran Bank Sampah Unit (BSU)</h2><p className="mt-1 text-[10px] text-slate-400">Pantau lokasi dan status operasional unit di bawah koordinasi Bank Sampah Induk</p></div>
      <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[9px] font-bold text-amber-700"><MapPin size={12}/> 12 titik simulasi Jakarta & sekitarnya</span>
    </div>
    <div className="grid lg:grid-cols-[minmax(0,1fr)_270px]">
      <div className="relative min-h-[360px] bg-slate-100">
        <MapContainer center={[-6.23, 106.82]} zoom={10} scrollWheelZoom={true} className="h-[360px] w-full">
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <FocusLocation selected={selected}/>
          {locations.map(item => <CircleMarker key={item.id} center={[item.lat, item.lng]} radius={selectedId === item.id ? 10 : 8} pathOptions={{ color: '#ffffff', weight: 3, fillColor: item.status === 'Aktif' ? '#10a66b' : '#e6a23c', fillOpacity: 1 }} eventHandlers={{ click: () => setSelectedId(item.id) }}>
            <Popup><div className="min-w-[150px]"><b>{item.name}</b><br/><span>{item.area}</span><br/><small>{item.status} · {item.id}</small></div></Popup>
          </CircleMarker>)}
        </MapContainer>
        <div className="absolute bottom-3 left-3 z-[500] flex gap-3 rounded-lg border border-white/80 bg-white/95 px-3 py-2 text-[9px] font-semibold text-slate-600 shadow"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-emerald-500"/> Aktif</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-amber-500"/> Perlu perhatian</span></div>
      </div>
      <aside className="border-t border-slate-100 p-4 lg:border-l lg:border-t-0">
        <label className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3"><Search size={13} className="text-slate-400"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari nama BSU / wilayah" className="w-full bg-transparent text-[10px] outline-none placeholder:text-slate-400"/></label>
        <div className="mt-3 flex items-center justify-between"><span className="text-[10px] font-extrabold text-slate-700">Daftar unit</span><span className="text-[9px] text-slate-400">{filtered.length} lokasi</span></div>
        <div className="mt-2 max-h-[270px] space-y-1.5 overflow-y-auto">
          {filtered.map(item => <button key={item.id} onClick={() => setSelectedId(item.id)} className={`w-full rounded-xl border p-3 text-left transition ${selectedId === item.id ? 'border-emerald-200 bg-emerald-50/80' : 'border-slate-100 hover:bg-slate-50'}`}><div className="flex items-start justify-between gap-2"><div className="flex min-w-0 items-center gap-2"><span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${item.status === 'Aktif' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}><Building2 size={14}/></span><div className="min-w-0"><p className="truncate text-[10px] font-extrabold text-slate-800">{item.name}</p><p className="mt-0.5 text-[9px] text-slate-400">{item.area}</p></div></div><span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${item.status === 'Aktif' ? 'bg-emerald-500' : 'bg-amber-500'}`}/></div><div className="mt-2 flex justify-between pl-9 text-[9px] text-slate-500"><span>{item.members} anggota</span><span>{item.deposits}</span></div></button>)}
          {filtered.length === 0 && <p className="py-8 text-center text-[10px] text-slate-400">Lokasi tidak ditemukan.</p>}
        </div>
        {selected && <div className="mt-3 rounded-xl bg-[#153d2d] p-3 text-white"><div className="flex items-center gap-2 text-[9px] font-bold text-emerald-200"><Activity size={12}/> UNIT TERPILIH</div><p className="mt-1 text-[12px] font-extrabold">{selected.name}</p><p className="mt-1 text-[9px] text-emerald-100/70">{selected.area} · {selected.status}</p></div>}
      </aside>
    </div>
    <div className="border-t border-slate-100 px-5 py-3 text-[9px] leading-4 text-slate-400 sm:px-6">Peta menggunakan OpenStreetMap. Nama unit, jumlah anggota, volume setoran, dan koordinat saat ini merupakan data simulasi; ganti dengan data BSU dan koordinat resmi.</div>
  </section>
}
