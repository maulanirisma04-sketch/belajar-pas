# BelajarPas

Kenali Cara Belajarmu, Temukan Potensimu. Aplikasi tes gaya belajar (Visual, Auditori, Kinestetik) dengan 10 pertanyaan.

## Menjalankan

```bash
npm install
npm run dev        # pengembangan di http://localhost:5173
npm run build      # build produksi ke folder dist/
npm run preview    # pratinjau hasil build
npm run test:score # uji fungsi kalkulasi skor
```

## Struktur

- `src/data/` pertanyaan dan konten gaya belajar
- `src/logic/` kalkulasi skor (murni, tanpa React), validasi, localStorage, PDF
- `src/components/` Navbar, Footer, Logo, ilustrasi SVG
- `src/pages/` Landing, About, Identity, Quiz, Result, History

## Aturan skor

A = Visual, B = Auditori, C = Kinestetik; tiap jawaban 1 poin, persentase = skor / 10 x 100%.
Skor tertinggi tunggal = dominan; dua skor tertinggi sama = kombinasi; ketiganya sama = seimbang.
Dengan 10 soal, hasil seimbang tidak dapat terjadi secara matematis (10 tidak habis dibagi 3), tetapi
cabangnya tetap diimplementasikan dan diuji.

## Deploy

Hasil `dist/` bisa diunggah ke Netlify, Vercel, atau hosting statis lain. `public/_redirects`
sudah disiapkan untuk routing SPA di Netlify. Untuk hosting lain, arahkan semua path ke `index.html`.

## Privasi

Tidak ada backend dan tidak ada login. Identitas, jawaban, dan riwayat hanya disimpan di localStorage perangkat.
