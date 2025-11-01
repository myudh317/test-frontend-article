# Frontend
## Article Service (React, TypeScript, SweetAlert, Tailwind)


## Deskripsi
Aplikasi frontend sederhana untuk dashboard blog yang sudah di-enhance: modern UI menggunakan Material UI, SweetAlert2 untuk konfirmasi, dark/light theme toggle, dan layout yang lebih bersih (cards, container, responsive grid).

## Fitur utama
- Tampilan modern menggunakan Material UI (MUI)
- Dark / Light theme toggle
- Konfirmasi save / delete menggunakan SweetAlert2
- Komponen form yang divalidasi
- Grid card layout untuk preview posting
- Empty-state friendly (ikon + pesan)

## Struktur proyek
- `src/` — kode sumber React
- `src/pages` — halaman: `AllPosts`, `AddNew`, `EditPost`, `Preview`
- `src/shared` — komponen bersama (contoh: `PostForm`)
- `src/styles.css` — styling dasar / Tailwind entry

## Persyaratan
- Node.js (LTS) dan npm

## Instalasi
Buka terminal (PowerShell) di folder project `c:\tes\sharing-vision\frontend` lalu jalankan:

```powershell
npm install
```

Catatan: dependencies yang digunakan termasuk `@mui/material`, `@mui/icons-material`, `sweetalert2`, `react-icons`, dan (opsional) Tailwind CSS.

## Menjalankan aplikasi (dev)
Perintah yang umum:

```powershell
# Jika project menggunakan Vite
npm run dev

# Jika project menggunakan react-scripts / create-react-app
npm start
```

Jika `npm run dev` tidak ada, cek `package.json` dan gunakan skrip yang tersedia (`start` / `dev`).

## Build untuk produksi
```powershell
npm run build
```