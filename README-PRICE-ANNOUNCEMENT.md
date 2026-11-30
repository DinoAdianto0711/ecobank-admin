# EcoBank Admin – Pengumuman Harga Standar BSI

Pembaruan ini menambahkan panel pengumuman harga standar per kilogram pada bagian atas dashboard, tepat setelah hero Dashboard Bank Sampah Induk.

## Fitur
- Tampilan berita/pengumuman dari Bank Sampah Induk untuk seluruh BSU binaan.
- Menampilkan nomor referensi, tanggal terbit, tanggal mulai berlaku, isi pengumuman, dan daftar harga per kategori.
- Tombol **Lihat seluruh harga per kg** untuk membuka tabel harga lengkap.
- Tombol **Kelola Pengumuman** untuk mengubah judul, isi, tanggal berlaku, nomor referensi, kategori, harga per kg, dan ketentuan kualitas.
- Tombol **Terbitkan pengumuman** menyimpan perubahan ke localStorage browser.
- Semua harga awal adalah data simulasi; bukan harga resmi pasar atau keputusan lembaga nyata.

## Lokasi file
- `src/components/PriceAnnouncement.jsx` (komponen baru)
- `src/pages/Dashboard.jsx` (memanggil komponen di bawah hero dashboard)

## Menjalankan
```powershell
npm.cmd install
npm.cmd run dev
```
Data tersimpan lokal pada browser yang sama dengan key `ecobank-price-announcement`. Belum ada distribusi notifikasi lintas akun/perangkat karena belum ada backend.
