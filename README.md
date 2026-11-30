# EcoBank Admin – Bank Sampah Induk (BSI)

Prototype React + Vite + Tailwind dengan data dummy untuk demonstrasi.

## Modul
- Dashboard dan peta jaringan BSU (koordinat simulasi Jakarta dan sekitarnya)
- Manajemen Anggota, Setoran, Transaksi & Saldo, Hadiah, Penukaran, Laporan
- Manajemen BSU, Distribusi Sampah, Gudang & Inventaris, Penjualan Sampah, Armada, Keuangan, Evaluasi BSU
- Quality Control, Master Harga Sampah, Mitra Industri, Jadwal Pengangkutan
- Audit Log, Notification Center, Environmental Impact, Pengaduan & Bantuan, Pengguna & Hak Akses

## Instalasi
```bash
npm.cmd install
npm.cmd run dev
```

Leaflet dan React Leaflet sudah dicantumkan pada dependencies untuk peta.

## Integrasi simulasi
Saat Quality Control diubah menjadi **Lulus QC**, berat bersih ditambahkan ke `localStorage` inventaris dan status pengiriman terkait diubah menjadi `Diterima`. Aktivitas tersebut dicatat pada Audit Log.

Data tersimpan lokal pada browser melalui `localStorage`. Belum ada backend, autentikasi nyata, sinkronisasi antarperangkat, maupun koneksi ke Room Database Android. Angka, mitra, unit, dan koordinat merupakan data dummy.
