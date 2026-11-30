import { useEffect, useState } from 'react'
import { Leaf } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'
import AdminModules from './pages/AdminModules'
import BSIExtraModules from './pages/BSIExtraModules'
import BSIAdvancedModules from './pages/BSIAdvancedModules'
import BSIOperations from './pages/BSIOperations'

export default function App() {
  const [active, setActive] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem('ecobank-theme') === 'dark' } catch { return false }
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    try { localStorage.setItem('ecobank-theme', darkMode ? 'dark' : 'light') } catch {}
  }, [darkMode])
  return <div className={`min-h-screen bg-[#f4f7f4] text-slate-800 transition-colors duration-200 ${darkMode ? 'dark' : ''}`}>
    <Sidebar active={active} onNavigate={setActive} open={sidebarOpen} onClose={() => setSidebarOpen(false)}/>
    <div className="min-h-screen lg:pl-[268px]"><Topbar page={active} onMenu={() => setSidebarOpen(true)} darkMode={darkMode} onToggleTheme={() => setDarkMode(value => !value)}/><main className="mx-auto max-w-[1680px] px-4 py-6 sm:px-6 lg:px-9 lg:py-8">{active === 'Dashboard' ? <Dashboard/> : active === 'Operasional Terpadu' ? <BSIOperations/> : ['Manajemen BSU','Distribusi Sampah','Gudang & Inventaris','Penjualan Sampah','Armada & Pengangkutan','Keuangan','Evaluasi BSU'].includes(active) ? <BSIExtraModules page={active}/> : ['Quality Control','Master Harga Sampah','Mitra Industri','Jadwal Pengangkutan','Audit Log','Notification Center','Environmental Impact','Pengaduan & Bantuan','Pengguna & Hak Akses'].includes(active) ? <BSIAdvancedModules page={active}/> : <AdminModules page={active}/>}<footer className="mt-9 flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 pt-5 text-[11px] text-slate-400 sm:flex-row"><span className="flex items-center gap-1.5"><Leaf size={13} className="text-emerald-600"/> EcoBank Admin Console</span><span>Prototype demonstrasi · Data simulasi · 2026</span></footer></main></div>
  </div>
}
