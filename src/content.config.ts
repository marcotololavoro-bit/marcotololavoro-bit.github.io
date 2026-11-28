import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // essay = long form, note = short thought, analysis = company / industry deep dive
    kind: z.enum(['essay', 'note', 'analysis']).default('essay'),
    topics: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    updated: z.coerce.date().optional(),
  }),
});

const library = defineCollection({
  loader: file('./src/data/library.yml'),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    status: z.enum(['reading', 'read', 'queue']).default('read'),
    topic: z.string().optional(),
    take: z.string().optional(),
    // Optional: ISBN-10 / ASIN for an Amazon affiliate link
    asin: z.string().optional(),
    finished: z.coerce.date().optional(),
  }),
});

export const collections = { writing, pages, library };
