# Buku Sandal: panduan singkat

Aplikasi pembukuan & inventory sandal (size 36–41). Gratis, tanpa langganan server.
Bisa dipakai di laptop dan HP, dan bisa tersambung ke Google Sheet milikmu.

## Isi folder `buku-sandal`
| File | Fungsi |
|---|---|
| `index.html` | Aplikasinya |
| `manifest.json`, `sw.js`, `icon*.png`, `icon.svg` | Ikon & supaya bisa dibuka tanpa internet di HP |
| `apps-script.gs` | Kode untuk Google Sheet (juga bisa disalin dari dalam aplikasi) |
| `PANDUAN.md` | Panduan ini |

## Langkah 1: online gratis lewat GitHub Pages (di laptop, sekali saja)
1. Masuk ke **github.com** → **+** (kanan atas) → **New repository**.
   Nama: `buku-sandal` · pilih **Public** · jangan centang README → **Create repository**.
2. Klik **uploading an existing file**. Di Finder buka folder `buku-sandal`, tekan **Cmd + A**,
   seret **semua file** (bukan foldernya) ke halaman itu → **Commit changes**.
3. **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → **Save**.
4. Tunggu 1–2 menit, muat ulang halaman itu. Alamatnya: `https://USERNAME.github.io/buku-sandal/`.
5. Kalau aplikasi diperbarui: di repo → **Add file → Upload files** → seret file yang berubah
   (minimal `index.html`) → **Commit changes**. Tunggu 1–2 menit, lalu buka ulang aplikasinya.

Repo harus **Public** agar GitHub Pages gratis. Yang publik hanya kode aplikasinya (masih kosong).
Data penjualan & stok tidak pernah di-upload ke GitHub.

### Atau lewat Netlify
1. Buka **https://app.netlify.com/drop**, daftar/masuk akun gratis (wajib, supaya situsnya tidak terhapus).
2. Seret **folder `buku-sandal`** ke kotak di halaman itu.
3. Dapat alamat seperti `https://nama-acak.netlify.app`. Ganti namanya di **Site configuration → Change site name**.
4. Kalau aplikasi diperbarui: buka situsnya di Netlify → **Deploys** → seret folder `buku-sandal` lagi.

Yang di-upload hanya aplikasi kosongnya. Data penjualan & stok tidak pernah dikirim ke Netlify.

## Langkah 2: pasang di HP
Buka alamat aplikasimu (GitHub Pages / Netlify) di HP, lalu:
- **iPhone (Safari):** ketuk **Bagikan** (kotak dengan panah ke atas) → **Tambahkan ke Layar Utama**.
- **Android (Chrome):** menu **⋮** → **Instal aplikasi** / **Tambahkan ke layar utama**.

Ikon Buku Sandal muncul di layar HP, dan aplikasinya tetap bisa dibuka meski sedang tanpa internet.

## Langkah 3: sambungkan ke Google Sheet (supaya semua perangkat datanya sama)
**Perangkat pertama** (laptop, pakai alamat GitHub Pages / Netlify, sebagai pemilik):
1. Buka **sheets.google.com** → buat spreadsheet kosong, beri nama misalnya **Buku Sandal**.
2. Menu **Extensions (Ekstensi) → Apps Script**. Hapus semua kode yang ada.
3. Di aplikasi: **Pengaturan → ☁️ Google Sheet → Salin kode Apps Script**. Tempel di Apps Script, klik **💾 Simpan**.
4. **Deploy → New deployment** → ⚙️ → **Web app**. Execute as: **Me**. Who has access: **Anyone** → **Deploy**.
5. Klik **Authorize access**, pilih akun Google-mu. Kalau muncul "Google hasn't verified this app":
   **Advanced → Go to … (unsafe)** → **Allow**. Aman, karena skrip itu milikmu sendiri.
6. Salin **Web app URL** (`https://script.google.com/macros/s/…/exec`), tempel di aplikasi → **Sambungkan**.

**Perangkat berikutnya** (HP staff, HP-mu):
1. Di perangkat pertama: **Pengaturan → Google Sheet → Salin kode sambung**, kirim ke HP itu (misalnya WhatsApp ke diri sendiri).
2. Di HP: buka aplikasi → **Pengaturan → Google Sheet** → tempel di **Kode sambung** → **Sambungkan**.
   Produk, channel, dan password ikut terkirim. Setelah itu kunci HP staff (**🔒 Kunci**) dan login sebagai Staff.

**Cara kerja sinkron**
- Otomatis setiap ada perubahan, setiap 1 menit, dan saat aplikasi dibuka. Status ada di kanan atas:
  ☁️ Tersinkron · ⏳ Belum terkirim · ⚠️ Offline. Klik untuk sinkron sekarang.
- Tanpa internet tetap bisa mencatat. Data dikirim otomatis begitu online lagi.
- Kalau muncul **🔄 Ada data baru**, klik untuk menampilkan catatan dari perangkat lain.
- Di Google Sheet ada sheet **Transaksi**, **Stok Sekarang**, dan **Produk** yang bisa dibaca langsung.
  Sheet tersembunyi **_data** berisi data lengkap, **jangan diubah manual**. Mencatat tetap lewat aplikasi.
- **Kode sambung = kunci datamu.** Jangan dibagikan selain ke perangkat tokomu sendiri.
- Kalau kode Apps Script perlu diperbarui: tempel kode baru → **Deploy → Manage deployments → ✏️ Edit →
  Version: New version → Deploy** (alamat URL tetap sama).

## Data lama di laptop
Kalau sudah ada data dari `index.html` yang dibuka langsung di laptop: di versi lama, **Export & Backup →
Download Backup**. Lalu di alamat GitHub Pages / Netlify, **Pulihkan dari Backup** sebelum menyambungkan Google Sheet.

## Persiapan (sekali saja)
1. **Pengaturan → Produk:** isi kode, nama model, warna, HPP (modal/pasang), harga jual normal.
2. **Konsinyasi Bulanan:** pilih tiap toko, isi **komisi %** dan **harga khusus** per produk
   (kosongkan kalau sama dengan harga normal).
3. **Pengaturan → Channel:** isi **Potongan %** untuk Shopee (biaya admin) bila mau dihitung otomatis.
4. **Barang Masuk & Kirim → Stok opname:** masukkan stok awal yang ada sekarang
   (atau pakai "Barang masuk" dengan catatan "stok awal").

## Stok: dua jenis
| Lokasi | Dipakai oleh | Laporan |
|---|---|---|
| **Stok Utama** | Mademachic Renon, WhatsApp, Instagram, Shopee | **Inventory Harian** (per tanggal) |
| **Stok tiap toko konsinyasi** | Mademachic Seminyak, Chara Canggu, Chara Seminyak, Creme, Pretty Things, Avantika, Muse Pererenan, Muse Bingin | **Konsinyasi Bulanan** (per toko) |

## Sehari-hari
- **Penjualan:** pilih tanggal, channel, produk, isi jumlah per size → Simpan.
  Harga & potongan terisi otomatis, tapi tetap bisa diubah manual.
  Penjualan konsinyasi: catat saat toko melaporkan (misalnya di akhir bulan), pilih nama tokonya.
- **Barang Masuk & Kirim:**
  - *Barang masuk*: sandal baru dari produksi.
  - *Kirim ke toko konsinyasi*: stok pindah dari Stok Utama ke toko.
  - *Retur dari toko konsinyasi*: stok kembali ke Stok Utama.
  - *Stok opname*: isi jumlah fisik hasil hitung, selisihnya dicatat otomatis.
- **🔍 Cek Stok:** ketik nama / kode / warna di kotak cari (misalnya `bali hitam` atau `SD01`),
  pilih size kalau perlu. Hasilnya menunjukkan stok produk itu **di setiap lokasi**
  (Stok Utama dan tiap toko konsinyasi). Bisa juga dilihat per tanggal tertentu.
- **Pengeluaran:** pilih kategori: Tukang sandal, Paperbag, Box, Gaji, Marketing dan promosi, Bahan baku,
  Ongkir, Sewa toko, Listrik & air, Biaya admin marketplace, Lain-lain. Butuh kategori lain? Pilih
  **+ Kategori lain…**. Di bawah daftar ada **Total per kategori** bulan itu.

## 💰 Uang Masuk & perbandingan
Penjualan tetap dicatat per produk dengan harga (= **catatan penjualan**). Uang yang benar-benar
diterima dicatat terpisah di tab **💰 Uang Masuk**:
- **Renon, WhatsApp, Instagram:** harian, total cash/transfer hari itu.
- **Shopee:** harian dari Seller Centre → Keuangan → Penghasilan Saya (dana dilepas).
  Dana Shopee cair beberapa hari setelah pesanan, jadi selisih harian itu wajar. Lihat totalnya per bulan.
- **Konsinyasi:** sekali sebulan, sesuai transfer dari toko.

Aplikasi menampilkan **Catatan penjualan vs Uang masuk → Selisih (Rp dan %)** per channel, per hari,
dan per bulan (juga di Ringkasan dan sheet Excel **Uang Masuk**). Merah = uang masuk lebih kecil dari catatan
(misalnya voucher/ongkir Shopee yang tidak tercatat, atau ada transfer yang belum masuk).

## Mode Staff (khusus Stok Utama)
- **Pengaturan → 🔒 Password & Mode Staff:** buat **password pemilik** dulu, lalu **password staff**
  (minimal 4 karakter, keduanya harus berbeda). Di bagian yang sama kamu bisa mengganti kedua password kapan saja.
  Ganti password pemilik perlu password lama.
- Setelah password pemilik dibuat, setiap kali browser dibuka muncul layar **Masuk**:
  pilih **👤 Staff** atau **👑 Pemilik**, lalu ketik passwordnya.
- Tombol **🔒 Kunci** / **🔒 Keluar** di kanan atas mengembalikan ke layar Masuk.
  Biasakan klik ini sebelum meninggalkan laptop.
- Yang bisa dilakukan staff:
  - **Barang Keluar** (tanpa harga) hanya untuk Mademachic Renon, WhatsApp, Instagram, Shopee.
    Staff cukup isi tanggal, channel, produk, jumlah per size, dan catatan.
    Harga otomatis memakai **harga jual normal** + potongan channel, dan diberi tanda **cek harga**.
    Pemilik mengecek di tab **Penjualan**: klik **Ubah harga** kalau ada diskon/harga lain, atau **OK** kalau sudah benar.
  - **Barang masuk** & **Stok opname** hanya untuk Stok Utama
  - **Inventory Harian**
  - **🔍 Cek Stok** semua lokasi, termasuk toko konsinyasi
- Disembunyikan dari staff: laba, HPP, konsinyasi, pengeluaran, export/backup, dan pengaturan.
- Staff hanya bisa menghapus catatannya sendiri **di hari yang sama**. Catatan staff diberi tanda `staff`,
  dan di Excel ada kolom **Dicatat oleh**.
- Password disimpan dalam bentuk acak (tidak terbaca di file backup). Ini kunci sederhana supaya staff tidak
  membuka menu pemilik, bukan pengaman tingkat bank.
- **Jangan lupa password pemilik.** Kalau lupa, aplikasi tidak bisa dibuka dari layar Masuk. Datanya tidak hilang, tapi perlu bantuan teknis untuk membukanya kembali.

## Tiap akhir bulan
1. Pilih bulan di kanan atas.
2. **Export & Backup → Download Excel.** Isi file:
   Ringkasan (laba rugi), Penjualan, Pergerakan Stok, Pengeluaran, Inventory Harian,
   Stok Akhir, dan satu sheet per toko konsinyasi (stok + tagihan komisi).
3. **Download Backup** juga, simpan di Google Drive.

## Rumus
- Bruto = qty × harga − diskon
- Potongan = Bruto × potongan % (komisi konsinyasi / admin Shopee)
- Neto = Bruto − Potongan (uang yang benar-benar kamu terima)
- Laba kotor = Neto − HPP; Laba bersih = Laba kotor − Pengeluaran
