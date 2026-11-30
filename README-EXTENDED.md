# EcoBank Admin Extended

Versi ini dibangun dari source EcoBank Admin yang sudah memiliki pengumuman harga standar BSU dan Night Mode.

## Pembaruan Extended
- Modul Operasional Terpadu: penerimaan sampah, penimbangan bruto/tara/netto, pemeriksaan QC, stok gudang, pergerakan stok, dan settlement pembayaran BSU.
- QC lulus otomatis menambah stok dan membuat kewajiban pembayaran BSU. Status perlu sortir/ditolak tidak menambah stok.
- Pencatatan stok keluar memvalidasi ketersediaan agar stok tidak negatif.
- Peringatan stok minimum, pencarian data, ekspor CSV penerimaan, dan riwayat pergerakan stok.
- Night Mode tetap tersedia; preferensi tema disimpan di localStorage.
- Pengumuman harga standar tetap berada di bagian atas dashboard.

## Menjalankan project
```bash
npm install
npm run dev
```

## Batasan prototipe
Data operasional dan tema disimpan di localStorage browser. Data tidak tersinkron antarperangkat, tidak terhubung ke aplikasi Android EcoBank, dan penandaan pembayaran bukan transfer uang sungguhan. Harga dan transaksi bawaan adalah data simulasi. Integrasi produksi membutuhkan backend/API, database terpusat, autentikasi, audit trail server, dan integrasi payment gateway/timbangan bila diperlukan.
