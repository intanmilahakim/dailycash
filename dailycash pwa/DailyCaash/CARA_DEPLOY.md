# 🚀 PANDUAN DEPLOY DAILYCASH KE INTERNET
## Agar bisa diakses & diinstall di HP Android siapapun

---

## ✅ HASIL AKHIR

Setelah selesai, kamu akan dapat:
- **Link publik** seperti: `https://namakamu.github.io/dailycash`
- Siapapun bisa buka link itu dari HP maupun laptop
- Di HP Android → bisa **diinstall** seperti app dari Play Store
- Bisa dipakai **OFFLINE** setelah install pertama kali

---

## LANGKAH 1 — Buat Akun GitHub

1. Buka **https://github.com**
2. Klik **Sign up** → daftar gratis
3. Verifikasi email

---

## LANGKAH 2 — Buat Repository Baru

1. Setelah login, klik tombol **＋** (pojok kanan atas) → **New repository**
2. Isi:
   - **Repository name**: `dailycash`
   - **Description**: Aplikasi Manajemen Keuangan Pribadi
   - Pilih **Public** ✅ (wajib agar bisa diakses gratis)
   - **Jangan** centang "Add a README file"
3. Klik **Create repository**

---

## LANGKAH 3 — Upload File Project

### Cara A — Upload via Web (Paling Mudah, Tanpa Git)

1. Setelah repository dibuat, klik **"uploading an existing file"**
   _(atau klik Add file → Upload files)_

2. **Drag & drop** seluruh isi folder `dailycash/` ke halaman upload:
   ```
   index.html
   manifest.json
   sw.js
   css/
     style.css
   js/
     app.js, auth.js, dashboard.js, db.js,
     laporan.js, modal.js, nav.js, profile.js,
     txlist.js, ui.js
   icons/
     icon-72x72.png, icon-96x96.png, ... (semua file PNG)
   ```
   > ⚠️ Pastikan struktur folder **sama persis** seperti di atas

3. Di bagian bawah, isi pesan commit: `Upload DailyCash v2`
4. Klik **Commit changes**

### Cara B — Via VS Code + Git (Lebih Cepat)

Buka terminal di VS Code, jalankan satu per satu:
```bash
cd path/ke/folder/dailycash

git init
git add .
git commit -m "DailyCash v2 - PWA"

git remote add origin https://github.com/NAMAKAMU/dailycash.git
git branch -M main
git push -u origin main
```
_(Ganti `NAMAKAMU` dengan username GitHub kamu)_

---

## LANGKAH 4 — Aktifkan GitHub Pages

1. Di halaman repository, klik **Settings** (tab paling kanan)
2. Scroll ke bawah → cari **"Pages"** di menu kiri
3. Di bagian **"Source"**:
   - Branch: **main**
   - Folder: **/ (root)**
4. Klik **Save**
5. Tunggu 1-3 menit, lalu akan muncul:

   > 🎉 **Your site is live at:**
   > `https://NAMAKAMU.github.io/dailycash`

---

## LANGKAH 5 — Test di HP Android

1. Buka **Chrome** di HP Android
2. Ketik URL: `https://NAMAKAMU.github.io/dailycash`
3. Aplikasi terbuka di browser

### Install ke Layar Utama:
- Cara 1: Akan muncul banner **"Install DailyCash"** otomatis → tap Install
- Cara 2: Tap menu **⋮** (titik tiga) → **"Add to Home Screen"** → **Install**
- Cara 3: Muncul popup otomatis dari Chrome → **"Add to Home Screen"**

Setelah install → ikon DailyCash muncul di layar HP seperti app biasa! 📱

---

## 📤 BAGIKAN KE ORANG LAIN

Cukup kirim link ini:
```
https://NAMAKAMU.github.io/dailycash
```

Via WhatsApp, Instagram, email — siapapun yang klik bisa langsung pakai dan install.

---

## 🔐 AKUN LOGIN YANG TERSEDIA

| Username | Password     |
|----------|--------------|
| admin    | admin123     |
| intan    | aspirasi2025 |

> Untuk menambah akun, edit file `js/auth.js` bagian:
> ```javascript
> const USERS = {
>   admin: 'admin123',
>   intan: 'aspirasi2025',
>   // tambah di sini:
>   teman: 'password123',
> };
> ```

---

## ❓ FAQ

**Q: Apakah gratis?**
A: Ya, GitHub Pages 100% gratis selamanya untuk project publik.

**Q: Apakah data pengguna bercampur?**
A: Tidak. Data tersimpan di masing-masing HP/browser pengguna (localStorage + IndexedDB). Setiap pengguna punya data sendiri.

**Q: Bisa dipakai offline?**
A: Ya. Setelah dibuka pertama kali, Service Worker menyimpan semua file. HP bisa dipakai tanpa internet.

**Q: Bagaimana update jika ada perubahan?**
A: Upload ulang file yang berubah ke GitHub → otomatis update dalam beberapa menit.

**Q: Apakah bisa di iPhone?**
A: Bisa dibuka di Safari iPhone. Untuk install: tap Share → "Add to Home Screen".
