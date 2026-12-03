# Personal Website & Portfolio – Desvanto

Website portfolio pribadi yang dibuat dengan **HTML, CSS, Bootstrap, JavaScript, TypeScript, dan Local Storage**, lalu di-deploy ke **Netlify**.

## ✨ Fitur
- Navbar melayang (menu hamburger di HP) dan menu aktif otomatis saat scroll
- Hero di tengah dengan avatar, teks peran yang berganti-ganti, dan angka statistik
- Proyek tampil zig-zag dengan **tombol filter kategori**
- Skill dikelompokkan: Frontend, Backend, Tools
- Form kontak dengan validasi → pesan dikirim ke **WhatsApp**
- **Local Storage**: draft form tersimpan otomatis + pilihan tema gelap/terang diingat
- Tombol kembali ke atas & Download CV

## 📁 Struktur Folder
```
portfolio/
├── index.html          → halaman utama
├── css/style.css       → tampilan (warna, ukuran, dll)
├── ts/main.ts          → kode TypeScript (yang kita edit)
├── js/main.js          → hasil compile TypeScript (dipakai browser)
├── assets/             → logo, foto, CV
├── tsconfig.json       → pengaturan TypeScript
├── package.json        → perintah npm
└── netlify.toml        → pengaturan deploy Netlify
```

## 🛠️ Cara Menjalankan
1. Install [Node.js](https://nodejs.org).
2. Buka folder ini di VS Code, lalu di terminal ketik:
   ```bash
   npm install
   npm run build     # ubah ts/main.ts menjadi js/main.js
   ```
3. Buka `index.html` dengan ekstensi **Live Server**.

> Saat sedang coding, pakai `npm run watch` supaya TypeScript otomatis di-compile setiap kali disimpan.

## ✏️ Yang Perlu Kamu Ganti
| Apa | Di mana |
|---|---|
| Nomor WhatsApp | `ts/main.ts` → `NOMOR_WHATSAPP` |
| Data proyek & skill | `ts/main.ts` → `projects` dan `skillGroups` |
| Teks peran di hero | `ts/main.ts` → `DAFTAR_PERAN` |
| Nomor WA yang tampil | `index.html` → `id="wa-number"` |
| Foto profil | `assets/avatar.svg` (atau ganti src di `index.html`) |
| Screenshot proyek | simpan di `assets/`, isi `image: "assets/nama.png"` |
| CV | `assets/CV-Desvanto.pdf` |
| Link sosial media & email | `index.html` |

## 🌿 Git & GitHub
```bash
git init
git add .
git commit -m "first commit: portfolio website"
git branch -M main
git remote add origin https://github.com/USERNAME/portfolio.git
git push -u origin main
```
Setiap ada perubahan:
```bash
git add .
git commit -m "update: tambah proyek baru"
git push
```

## 🚀 Deploy ke Netlify
1. Login ke [netlify.com](https://netlify.com) pakai akun GitHub.
2. Klik **Add new site → Import an existing project → GitHub**.
3. Pilih repository `portfolio`.
4. Pengaturan otomatis terbaca dari `netlify.toml`
   (Build command: `npm run build`, Publish directory: `.`).
5. Klik **Deploy**. Selesai! Setiap `git push`, Netlify otomatis update website.
