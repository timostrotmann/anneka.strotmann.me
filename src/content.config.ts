import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const news = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/aktuelles' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    date: z.coerce.date(),
    summary: z.string().min(1),
    action: z.string().optional(),
    subject: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news };
