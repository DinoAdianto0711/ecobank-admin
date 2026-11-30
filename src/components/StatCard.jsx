import { Users, Recycle, Wallet, Gift, ArrowUpRight, ArrowDownRight } from 'lucide-react'
const icons = { users: Users, recycle: Recycle, wallet: Wallet, gift: Gift }
const tones = { green: 'bg-emerald-50 text-emerald-700 ring-emerald-100', blue: 'bg-sky-50 text-sky-700 ring-sky-100', amber: 'bg-amber-50 text-amber-700 ring-amber-100', purple: 'bg-violet-50 text-violet-700 ring-violet-100' }
export default function StatCard({ item }) {
  const Icon = icons[item.icon] || Users
  const positive = !String(item.change).startsWith('-')
  return <article className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,50,30,.035)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(15,50,30,.08)]"><div className="flex items-start justify-between"><div className={`grid h-11 w-11 place-items-center rounded-2xl ring-1 ${tones[item.tone]}`}><Icon size={19} strokeWidth={2.1}/></div><span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[9px] font-extrabold ${positive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>{positive ? <ArrowUpRight size={11}/> : <ArrowDownRight size={11}/>}{item.change}</span></div><p className="mt-5 text-[11px] font-semibold text-slate-500">{item.label}</p><p className="mt-1 font-display text-[26px] font-extrabold tracking-tight text-slate-900">{item.value}</p><p className="mt-1 text-[10px] text-slate-400">{item.note}</p></article>
}
