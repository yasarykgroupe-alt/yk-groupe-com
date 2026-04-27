/**
 * Types centralisés pour la gestion SEO du site.
 * Chaque page déclare un `frontmatter` typé `SeoFrontmatter` que le composant
 * <Seo /> lit pour générer title/meta/OG/Twitter/canonical/robots + JSON-LD.
 */

import { z } from 'zod';

// ─── Types Schema.org supportés ───
export type SchemaType =
  | 'WebPage'
  | 'AboutPage'
  | 'ContactPage'
  | 'Service'
  | 'FAQPage'
  | 'CollectionPage'
  | 'BlogPosting';

// ─── BreadcrumbList item ───
export const BreadcrumbItemSchema = z.object({
  name: z.string().min(1),
  url: z.string().min(1),
});
export type BreadcrumbItem = z.infer<typeof BreadcrumbItemSchema>;

// ─── FAQ item (pour FAQPage) ───
export const FaqItemSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});
export type FaqItem = z.infer<typeof FaqItemSchema>;

// ─── BlogPosting metadata (pour articles de blog) ───
export const BlogPostingMetaSchema = z.object({
  headline: z.string().min(1),
  datePublished: z.string().min(1), // ISO 8601
  dateModified: z.string().optional(),
  author: z.string().min(1).default('YK Groupe'),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
});
export type BlogPostingMeta = z.infer<typeof BlogPostingMetaSchema>;

// ─── OfferCatalog plan (pour Service.hasOfferCatalog) ───
export const OfferCatalogPlanSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  features: z.array(z.string()).optional(),
});
export type OfferCatalogPlanInput = z.infer<typeof OfferCatalogPlanSchema>;

// ─── Schema page info ───
export const SchemaInfoSchema = z.object({
  type: z.enum([
    'WebPage',
    'AboutPage',
    'ContactPage',
    'Service',
    'FAQPage',
    'CollectionPage',
    'BlogPosting',
  ]),
  breadcrumb: z.array(BreadcrumbItemSchema).optional(),
  service: z
    .object({
      name: z.string(),
      description: z.string(),
      areaServed: z.array(z.string()).optional(),
      hasOfferCatalog: z
        .object({
          name: z.string().min(1),
          plans: z.array(OfferCatalogPlanSchema).min(1),
        })
        .optional(),
    })
    .optional(),
  faq: z.array(FaqItemSchema).optional(),
  blogPosting: BlogPostingMetaSchema.optional(),
});
export type SchemaInfo = z.infer<typeof SchemaInfoSchema>;

// ─── Open Graph type (website par défaut, article pour les pages blog) ───
export const OgTypeSchema = z.enum(['website', 'article']).default('website');
export type OgType = z.infer<typeof OgTypeSchema>;

// ─── Frontmatter SEO ───
export const SeoFrontmatterSchema = z.object({
  title: z.string().min(1).max(60, 'Title doit faire ≤ 60 caractères'),
  description: z.string().min(1).max(160, 'Meta description doit faire ≤ 160 caractères'),
  canonical: z.string().url().optional(),
  ogImage: z.string().default('/og/default.jpg'),
  ogType: OgTypeSchema.optional(),
  keywords: z.array(z.string()).optional(),
  schema: SchemaInfoSchema,
  noindex: z.boolean().optional().default(false),
});

/**
 * Type utilisé dans les pages pour déclarer le frontmatter (type d'entrée).
 * noindex et ogImage sont optionnels car ils ont des valeurs par défaut.
 */
export type SeoFrontmatter = z.input<typeof SeoFrontmatterSchema>;

/**
 * Type interne après validation Zod (toutes les valeurs par défaut appliquées).
 * Utilisé dans les composants qui reçoivent des données déjà validées.
 */
export type SeoFrontmatterOutput = z.output<typeof SeoFrontmatterSchema>;

// ─── Constantes site ───
export const SITE_URL = import.meta.env.PUBLIC_SITE_URL || 'https://yk-groupe.com';
export const SITE_NAME = 'YK Groupe';
export const SITE_LOCALE = 'fr_FR';
export const SITE_LANG = 'fr-FR';
export const DEFAULT_OG_IMAGE = '/og/default.jpg';

/**
 * Résout une URL canonique absolue à partir d'un chemin.
 * Ex: resolveCanonical('/notre-histoire/') → 'https://yk-groupe.com/notre-histoire/'
 */
export function resolveCanonical(pathname: string): string {
  const base = SITE_URL.replace(/\/$/, '');
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${path}`;
}

/**
 * Résout une URL absolue d'image OG.
 */
export function resolveOgImage(ogImage: string): string {
  if (ogImage.startsWith('http')) return ogImage;
  const base = SITE_URL.replace(/\/$/, '');
  const path = ogImage.startsWith('/') ? ogImage : `/${ogImage}`;
  return `${base}${path}`;
}
