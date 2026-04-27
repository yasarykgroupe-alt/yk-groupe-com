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
      // dateModified : signal EEAT « fraîcheur » (Jean cycle 7). Optionnel
      // pour compat, mais recommandé sur tous les guides — à rafraîchir
      // trimestriellement. Schema.org BlogPosting.dateModified émis dès
      // qu'il est présent côté frontmatter.
      dateModified: z.coerce.date().optional(),
      author: z.string().default('YK Groupe'),
      category: z.enum(['Création web', 'SEO', 'Google Ads', 'Réseaux sociaux', 'Conseils digitaux']),
      tags: z.array(z.string()).max(5),
      // L'ordre `[z.string().min(1), image()]` est important : Zod tente d'abord
      // le match string. Cela évite que le pipeline d'assets Astro tente de
      // résoudre les chemins publics absolus (ex: "/og/default.jpg") comme des
      // imports relatifs. Le `.min(1)` rejette les strings vides qui crasheraient
      // au build (Astro <Image> tenterait un import de chemin vide → 404).
      image: z.union([z.string().min(1), image()]).optional(),
      // imageAlt : requis (EEAT + a11y WCAG). Min 10 chars pour éviter les
      // alts paresseux ("photo", "image"). Le build casse si manquant — voulu :
      // force la donnée et supprime le pattern bancal `alt={imageAlt ?? title}`.
      imageAlt: z.string().min(10),
      featured: z.boolean().default(false),
      readTime: z.number().min(1).max(30), // minutes
    }),
});

export const collections = { blog };
