# warna

Situs: https://warna-warni-six.vercel.app

Sembilan sistem warna dari Indonesia sampai Meksiko: 1.872 warna, 270 palet, dan roda warna. React + Vite, tanpa server.

## Menjalankan

Butuh Node 20.19+ atau 22.12+.

```bash
npm install
npm run dev
```

`npm run build` menghasilkan situs statis di `dist/`.

## Deploy ke Vercel

```bash
npx vercel --prod
```

Setelan build sudah ada di `vercel.json`. Bisa juga lewat GitHub: impor repo di vercel.com/new.

## Isi

- `src/data/colours.js`: semua warna
- `src/data/palettes.js`: 30 palet per tab dan teks Ideas
- `src/data/systems.js`: teks, font, dan urutan tab
- `src/data/scenes.js`: ilustrasi tiap tab
- `src/lib/export.js`: Save PNG dan Save SVG
- `src/components/`: bagian-bagian halaman
- `brand/`: logo dalam SVG dan PNG

Font dimuat dari Google Fonts. Logo tersusun dari jamo Hangeul, berasal dari Noto Sans KR Black (SIL Open Font License) yang dimodifikasi. Huruf-hurufnya memakai warna palet yang sedang dipilih.
