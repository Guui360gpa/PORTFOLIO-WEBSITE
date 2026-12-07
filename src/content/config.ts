import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Schema defined in CLAUDE.md › "Schema de projeto".
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    highlights: z.array(z.string()),
    tech: z.array(z.string()),
    category: z.enum(['backend', 'dados', 'estudos']),
    featured: z.boolean(),
    repo: z.string().url(),
    demo: z.string().url().optional(),
    image: z.string().optional(),
    order: z.number().int(),
  }),
});

export const collections = { projects };
