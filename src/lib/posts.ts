import { getCollection, type CollectionEntry } from 'astro:content';
import { RESERVED_SLUGS } from '../config/site';

export type Post = CollectionEntry<'catatan'>;

/** Semua tulisan non-draft, terbaru dulu. Build gagal bila slug bentrok dengan rute. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('catatan');
  for (const p of all) {
    if (RESERVED_SLUGS.includes(p.id)) throw new Error(`Slug "${p.id}" dilarang: bentrok dengan rute situs.`);
  }
  return all.filter((p) => !p.data.draft).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const tagName = (t: string) => t.trim().toLowerCase();
export const tagSlug = (t: string) => tagName(t).replace(/\s+/g, '-');

export function groupByTag(posts: Post[]) {
  const map = new Map<string, { name: string; posts: Post[] }>();
  for (const p of posts) {
    for (const t of new Set(p.data.tags.map(tagSlug))) {
      const entry = map.get(t) ?? { name: t.replace(/-/g, ' '), posts: [] };
      entry.posts.push(p);
      map.set(t, entry);
    }
  }
  return map;
}

export function readingTime(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function excerpt(body = '', max = 160) {
  const text = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > max ? text.slice(0, max - 1).trimEnd() + '\u2026' : text;
}

export const fmtDate = (d: Date, month: 'short' | 'long' = 'short') =>
  new Intl.DateTimeFormat('id-ID', { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' }).format(d);
