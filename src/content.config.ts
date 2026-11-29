import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { LANGS } from './config/site';

const catatan = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/catatan' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).min(1),
    lang: z.enum(LANGS).default('id'),
    tldr: z.string().optional(),
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { catatan };
