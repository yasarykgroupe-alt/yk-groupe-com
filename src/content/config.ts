/**
 * Content Collections — définition des schémas Zod pour chaque collection.
 * https://docs.astro.build/en/guides/content-collections/
 */

import { defineCollection, z } from 'astro:content';

// ─── Collection blog ──────────────────────────────────────────────────────────
const blog = defineCollection({
  type: 'content',
  // Le helper `image()` valide les chemins d'images relatifs au fichier MDX
  // et retourne un `ImageMetadata` consommable par <Image> Astro (pipeline AVIF/WebP).
  // L'union avec `z.string()` préserve la compat des frontmatter pointant vers
  // un asset public/ (ex: "/og/default.jpg") tant que les visuels Yasar ne sont pas livrés.
  // Doc : https://docs.astro.build/en/guides/images/#images-in-content-collections
  schema: ({ image }) =>
    z.object({
      title: z.string().min(30).max(60),
      description: z.string().min(100).max(160),
      pubDate: z.coerce.date(),
      author: z.string().default('YK Groupe'),
      category: z.enum(['Création web', 'SEO', 'Google Ads', 'Réseaux sociaux', 'Conseils digitaux']),
      tags: z.array(z.string()).max(5),
      // L'ordre `[z.string(), image()]` est important : Zod tente d'abord le match
      // string. Cela évite que le pipeline d'assets Astro tente de résoudre les
      // chemins publics absolus (ex: "/og/default.jpg") comme des imports relatifs.
      image: z.union([z.string(), image()]).optional(),
      imageAlt: z.string().optional(),
      featured: z.boolean().default(false),
      readTime: z.number().min(1).max(30), // minutes
    }),
});

export const collections = { blog };
