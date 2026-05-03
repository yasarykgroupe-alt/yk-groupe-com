export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';
import { logger } from '@lib/logger';
import { getArticles, createArticle, slugify } from '@lib/blog';
import { purgeCache, blogCacheUrls } from '@lib/cache';

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const ArticleCreateSchema = z.object({
  slug: z
    .string()
    .min(1)
    .max(80)
    .regex(/^[a-z0-9-]+$/, 'Slug invalide — uniquement minuscules, chiffres et tirets')
    .optional(),
  title: z.string().min(1).max(200),
  excerpt: z.string().max(500).default(''),
  content: z.string().max(200000).default(''),
  category_id: z.number().int().positive().nullable().default(null),
  author: z.string().max(100).default('Yasar KESKIN'),
  featured_image_url: z
    .string()
    .url()
    .nullable()
    .or(z.literal(''))
    .transform((v) => v || null)
    .default(null),
  featured_image_alt: z.string().max(200).nullable().default(null),
  og_image_url: z
    .string()
    .url()
    .nullable()
    .or(z.literal(''))
    .transform((v) => v || null)
    .default(null),
  meta_description: z.string().max(320).nullable().default(null),
  focus_keyword: z.string().max(120).nullable().default(null),
  status: z.enum(['draft', 'published']).default('draft'),
  schema_type: z.enum(['BlogPosting', 'Article', 'HowTo']).default('BlogPosting'),
  faq_json: z.string().nullable().default(null),
  published_at: z.string().nullable().default(null),
});

// GET /api/admin/blog — liste tous les articles (admin uniquement)
export const GET: APIRoute = async ({ request, locals, cookies, url }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!(await isAdmin(cookies, locals.runtime?.env))) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  const statusFilter = z.enum(['draft', 'published']).nullable().catch(null).parse(url.searchParams.get('status'));
  try {
    const articles = await getArticles(db, statusFilter ? { status: statusFilter } : {});
    return json({ articles });
  } catch (e) {
    logger.error('admin_blog_list_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Erreur serveur' }, 500);
  }
};

// POST /api/admin/blog — crée un nouvel article
export const POST: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!(await isAdmin(cookies, locals.runtime?.env))) return json({ error: 'Non autorisé' }, 401);

  if (!request.headers.get('content-type')?.includes('application/json'))
    return json({ error: 'Content-Type invalide' }, 400);

  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: 'JSON invalide' }, 400); }

  const parsed = ArticleCreateSchema.safeParse(body);
  if (!parsed.success) {
    logger.warn('admin_blog_create_validation', { fields: parsed.error.issues.map((i) => i.path.join('.')) });
    return json({ error: 'Données invalides' }, 422);
  }

  const data = parsed.data;
  const slug = data.slug || slugify(data.title);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  try {
    const article = await createArticle(db, { ...data, slug });
    if (!article) return json({ error: 'Slug déjà utilisé' }, 409);
    logger.info('admin_blog_created', { slug: article.slug, articleStatus: article.status });
    await purgeCache(blogCacheUrls(article.slug), locals.runtime?.env);
    return json({ article }, 201);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (msg.includes('UNIQUE')) return json({ error: 'Ce slug est déjà utilisé par un autre article' }, 409);
    logger.error('admin_blog_create_error', { error: msg });
    return json({ error: 'Erreur serveur' }, 500);
  }
};
