import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    lang: z.enum(['es', 'en']).default('es'),
    name: z.string().min(1),
    subtitle: z.string().min(1).optional(),
    summary: z.array(z.string().min(1)).min(1).optional(),
    backend: z.string().min(1),
    platform: z.string().min(1),
    screenshot: z.string().startsWith('/images/').optional(),
    order: z.number().int().default(0),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
