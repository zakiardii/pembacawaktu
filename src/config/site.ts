// Satu-satunya tempat untuk mengubah identitas situs.
export const SITE = {
  name: 'pembacawaktu',
  description: 'Catatan belajar harian: satu hal baru setiap hari.',
  ogImage: '/og-default.png', // taruh berkas 1200x630 di public/og-default.png
};
export const LANGS = ['id', 'en', 'ar', 'de'] as const; // salin manual ke .pages.yml
export const PAGE_SIZE = 30;
export const FINANCE_TAGS = ['saham', 'kripto'];
export const RESERVED_SLUGS = ['tentang', 'tags', 'arsip', 'cari', 'halaman', 'rss.xml', 'sitemap-index.xml', '404', 'pagefind'];
