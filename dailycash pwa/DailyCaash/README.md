# 💰 DailyCash — Aplikasi Manajemen Keuangan Pribadi

> Dibuat oleh: **Intan Mila Hakim** (2024592010117)  
> Program Studi Teknologi Informasi Semester 6  
> Institut Teknologi dan Kesehatan Aspirasi · 2025/2026  
> Dosen Pengampu: Khairul Hadi S.KOM M.Pd.

---

## 📁 Struktur Folder

```
dailycash/
├── index.html          ← Entry point utama
├── css/
│   └── style.css       ← Semua styling
├── js/
│   ├── db.js           ← Penyimpanan data (localStorage / SQLite-like)
│   ├── ui.js           ← Helper UI (toast, alert)
│   ├── auth.js         ← Login & logout
│   ├── nav.js          ← Navigasi antar halaman
│   ├── modal.js        ← Form tambah/edit transaksi
│   ├── dashboard.js    ← Halaman Dashboard
│   ├── txlist.js       ← Halaman Daftar Transaksi
│   ├── laporan.js      ← Halaman Laporan
│   ├── profile.js      ← Halaman Profil
│   └── app.js          ← Utils & inisialisasi app
└── README.md
```

---

## 🚀 Cara Menjalankan di VS Code

### Metode 1 — Live Server (Direkomendasikan)

1. Buka folder `dailycash/` di VS Code
2. Install ekstensi **Live Server** (oleh Ritwick Dey)
3. Klik kanan `index.html` → **"Open with Live Server"**
4. Browser akan terbuka otomatis di `http://127.0.0.1:5500`

### Metode 2 — Buka Langsung

1. Cukup double-klik file `index.html`
2. Akan terbuka di browser default

---

## 🔐 Akun Login

| Username | Password     |
|----------|--------------|
| admin    | admin123     |
| intan    | aspirasi2025 |

---

## 📱 Cara Install di HP Android

1. Buka Chrome di HP Android
2. Akses URL dari laptop (pastikan 1 jaringan WiFi): `http://[IP-LAPTOP]:5500`
3. Tap menu ⋮ → **"Add to Home Screen"**
4. Aplikasi terinstall seperti app biasa, bisa dipakai offline

Atau: copy seluruh folder ke HP, buka `index.html` via file manager.

---

## ✨ Fitur Aplikasi

| Fitur | Keterangan |
|-------|------------|
| 🔐 Login | Autentikasi username & password, auto-login |
| 🏠 Dashboard | Saldo total, grafik 7 hari, transaksi terbaru |
| ➕ Tambah Transaksi | Form lengkap (jenis, jumlah, kategori, tanggal) |
| ✏️ Edit Transaksi | Tap item untuk mengedit |
| 🗑️ Hapus Transaksi | Konfirmasi sebelum hapus |
| 📋 Daftar Transaksi | Filter semua/pemasukan/pengeluaran, dikelompok per tanggal |
| 📊 Laporan Bulanan | Ringkasan + grafik kategori pengeluaran |
| 📤 Export CSV | Download data sebagai file CSV |
| 👤 Profil | Edit nama, hapus data, tentang aplikasi |
| 💾 Offline | Data tersimpan lokal, tidak butuh internet |

---

## 🛠️ Teknologi

- **HTML5** — Struktur halaman
- **CSS3** — Styling & animasi (dark theme, responsive)
- **Vanilla JavaScript** — Logika aplikasi (modular, tidak butuh framework)
- **localStorage** — Penyimpanan data offline (setara SQLite lokal)
- **Google Fonts** — Sora + JetBrains Mono

---

## 📐 Arsitektur

```
User → index.html
         ├── css/style.css        (tampilan)
         └── js/
             ├── db.js            (data layer)
             ├── auth.js          (autentikasi)
             ├── nav.js           (navigasi)
             ├── modal.js         (form input)
             ├── dashboard.js     (halaman utama)
             ├── txlist.js        (daftar transaksi)
             ├── laporan.js       (laporan)
             ├── profile.js       (profil)
             ├── ui.js            (komponen UI)
             └── app.js           (init + utils)
```

---

## 🔄 Alur Sistem (sesuai proposal)

```
Start → Login → Validasi → Dashboard → Input Transaksi
                    ↓ Gagal                    ↓
                 Kembali Login          Simpan ke localStorage
                                               ↓
                                        Proses Analisis
                                               ↓
                                        Tampilkan Laporan → End
```
