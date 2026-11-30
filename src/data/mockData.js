export const stats = [
  { label: 'Total Anggota', value: '1.284', change: '+12,8%', note: 'dibanding bulan lalu', tone: 'green', icon: 'users' },
  { label: 'Total Setoran', value: '8.426 kg', change: '+8,2%', note: 'dibanding bulan lalu', tone: 'blue', icon: 'recycle' },
  { label: 'Nilai Transaksi', value: 'Rp24,8 jt', change: '+5,4%', note: 'dibanding bulan lalu', tone: 'amber', icon: 'wallet' },
  { label: 'Penukaran Menunggu', value: '18', change: 'Perlu ditinjau', note: 'permintaan pending', tone: 'purple', icon: 'gift' },
]

export const depositTrend = [
  { month: 'Jan', kg: 420 }, { month: 'Feb', kg: 510 }, { month: 'Mar', kg: 470 },
  { month: 'Apr', kg: 620 }, { month: 'Mei', kg: 590 }, { month: 'Jun', kg: 720 },
  { month: 'Jul', kg: 680 }, { month: 'Agu', kg: 810 }, { month: 'Sep', kg: 760 },
  { month: 'Okt', kg: 920 }, { month: 'Nov', kg: 860 }, { month: 'Des', kg: 1040 },
]

export const wasteComposition = [
  { name: 'Plastik', value: 38, color: '#23865b' },
  { name: 'Kertas', value: 26, color: '#75b894' },
  { name: 'Kardus', value: 18, color: '#b6d9c3' },
  { name: 'Logam', value: 11, color: '#e5b85c' },
  { name: 'Lainnya', value: 7, color: '#dce7df' },
]

export const deposits = [
  { id: 'ST-2026-0081', member: 'Nadia Putri', phone: '0812••••2310', category: 'Plastik', weight: '12,5 kg', date: '16 Nov 2026', status: 'Menunggu' },
  { id: 'ST-2026-0080', member: 'Rizky Pratama', phone: '0857••••1182', category: 'Kardus', weight: '8 kg', date: '16 Nov 2026', status: 'Disetujui' },
  { id: 'ST-2026-0079', member: 'Siti Rahma', phone: '0813••••9071', category: 'Kertas', weight: '6,2 kg', date: '15 Nov 2026', status: 'Diproses' },
  { id: 'ST-2026-0078', member: 'Andi Saputra', phone: '0821••••6614', category: 'Logam', weight: '3,4 kg', date: '15 Nov 2026', status: 'Ditolak' },
  { id: 'ST-2026-0077', member: 'Dewi Lestari', phone: '0819••••4420', category: 'Minyak Jelantah', weight: '5 liter', date: '14 Nov 2026', status: 'Disetujui' },
]

export const activities = [
  { title: 'Setoran baru diajukan', detail: 'Nadia Putri · Plastik 12,5 kg', time: '08.42', color: 'bg-emerald-500' },
  { title: 'Anggota baru terverifikasi', detail: 'Fajar Maulana · BSU Melati', time: '08.15', color: 'bg-sky-500' },
  { title: 'Penukaran hadiah disetujui', detail: 'Siti Rahma · Voucher belanja', time: 'Kemarin', color: 'bg-amber-500' },
]
