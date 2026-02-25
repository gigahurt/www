import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const simulationValueSchema = z.tuple([
  z.enum(['roll', 'equation']),
  z.string()
]);

const articles = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    simulation: z.record(z.string(), simulationValueSchema).optional(),
  }),
});

export const collections = { articles };
