/**
 * Content Collections — définition des schémas Zod pour chaque collection.
 * https://docs.astro.build/en/guides/content-collections/
 */

import { defineCollection, z } from 'astro:content';

// ─── Collection blog ──────────────────────────────────────────────────────────
const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(30).max(60),
    description: z.string().min(100).max(160),
    pubDate: z.coerce.date(),
    author: z.string().default('YK Groupe'),
    category: z.enum(['Création web', 'SEO', 'Google Ads', 'Réseaux sociaux', 'Conseils digitaux']),
    tags: z.array(z.string()).max(5),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    featured: z.boolean().default(false),
    readTime: z.number().min(1).max(30), // minutes
  }),
});

export const collections = { blog };
