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
    technologies: z.string().min(1),
    status: z.string().min(1),
    screenshot: z.string().startsWith('/images/').optional(),
    order: z.number().int().default(0),
    draft: z.boolean().default(false),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    lang: z.enum(['es', 'en']),
    company: z.string().min(1),
    period: z.string().min(1),
    order: z.number().int(),
    draft: z.boolean().default(false),
    positions: z.array(z.object({
      role: z.string(),
      dates: z.string(),
      compact: z.string().optional(),
    })).min(1),
    topics: z.array(z.object({
      label: z.string(),
      compact: z.string().optional(),
      title: z.string(),
      description: z.string(),
    })).min(1),
    highlights: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
  }),
});

export const collections = { projects, experience };
