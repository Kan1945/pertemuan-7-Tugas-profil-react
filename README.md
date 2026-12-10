# Halaman Profil (React + Vite)

## Menjalankan
Butuh Node.js 20.19+ atau 22.12+.

    npm install
    npm run dev

Buka alamat yang muncul di terminal (biasanya http://localhost:5173).

## Mengisi data
Cari bagian `ISI DATA KAMU DI SINI` di:
- `src/Header.jsx`: nama, tagline, foto
- `src/About.jsx`: bio, skills beserta keterangannya
- `src/Projects.jsx`: daftar proyek

Foto dan gambar proyek ada di folder `src/assets/`.
Judul tab browser ada di `index.html`.

## Interaksi
- Tombol ikon bulan/matahari di kanan atas mengganti mode gelap atau terang.
- Klik skill untuk melihat keterangannya.
- Filter proyek berdasarkan kategori, klik judul proyek untuk membuka detail.
