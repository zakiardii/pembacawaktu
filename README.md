# pembacawaktu

Astro + Tailwind v4 + Pages CMS. Spesifikasi: PRD v1.2.

## Mulai
```
npm install
npm run dev          # pencarian belum aktif di dev
npm run build        # astro build + indeks Pagefind
npm run preview      # uji pencarian di sini
```

## Deploy
Push ke GitHub, impor ke Vercel (framework Astro terdeteksi), lalu hubungkan repo ke Pages CMS.

## Menambah tulisan
Lewat Pages CMS, atau buat `src/content/catatan/<slug>.md`. Nama file = slug.
Slug terlarang ada di `src/config/site.ts` (build gagal bila bentrok).

## Yang perlu dilakukan
- Ganti `site` di `astro.config.mjs` dan URL di `public/robots.txt`.
- Tambah `public/og-default.png` (1200x630).
- Hapus `halo-dunia.md` setelah tulisan pertama.
- Daftar bahasa ada di `site.ts` dan `.pages.yml` (salin manual).
