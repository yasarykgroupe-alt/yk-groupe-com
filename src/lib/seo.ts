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
  | 'CollectionPage';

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

// ─── Schema page info ───
export const SchemaInfoSchema = z.object({
  type: z.enum(['WebPage', 'AboutPage', 'ContactPage', 'Service', 'FAQPage', 'CollectionPage']),
  breadcrumb: z.array(BreadcrumbItemSchema).optional(),
  service: z
    .object({
      name: z.string(),
      description: z.string(),
      areaServed: z.array(z.string()).optional(),
    })
    .optional(),
  faq: z.array(FaqItemSchema).optional(),
});
export type SchemaInfo = z.infer<typeof SchemaInfoSchema>;

// ─── Frontmatter SEO ───
export const SeoFrontmatterSchema = z.object({
  title: z.string().min(1).max(60, 'Title doit faire ≤ 60 caractères'),
  description: z.string().min(1).max(160, 'Meta description doit faire ≤ 160 caractères'),
  canonical: z.string().url().optional(),
  ogImage: z.string().default('/og/default.jpg'),
  keywords: z.array(z.string()).optional(),
  schema: SchemaInfoSchema,
  noindex: z.boolean().default(false),
});
export type SeoFrontmatter = z.infer<typeof SeoFrontmatterSchema>;

// ─── Constantes site ───
export const SITE_URL = import.meta.env.PUBLIC_SITE_URL || 'https://v2.yk-groupe.com';
export const SITE_NAME = 'YK Groupe';
export const SITE_LOCALE = 'fr_FR';
export const SITE_LANG = 'fr-FR';
export const DEFAULT_OG_IMAGE = '/og/default.jpg';

/**
 * Résout une URL canonique absolue à partir d'un chemin.
 * Ex: resolveCanonical('/notre-histoire/') → 'https://v2.yk-groupe.com/notre-histoire/'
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
