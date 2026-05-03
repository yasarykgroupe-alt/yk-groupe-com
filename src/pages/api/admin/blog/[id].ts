export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';
import { logger } from '@lib/logger';
import { getArticleById, updateArticle, deleteArticle } from '@lib/blog';
import { purgeCache, blogCacheUrls } from '@lib/cache';

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const ArticleUpdateSchema = z.object({
  slug: z
    .string()
    .min(1)
    .max(80)
    .regex(/^[a-z0-9-]+$/, 'Slug invalide')
    .optional(),
  title: z.string().min(1).max(200).optional(),
  excerpt: z.string().max(500).optional(),
  content: z.string().max(200000).optional(),
  category_id: z.number().int().positive().nullable().optional(),
  author: z.string().max(100).optional(),
  featured_image_url: z
    .string()
    .url()
    .nullable()
    .or(z.literal(''))
    .transform((v) => v || null)
    .optional(),
  featured_image_alt: z.string().max(200).nullable().optional(),
  og_image_url: z
    .string()
    .url()
    .nullable()
    .or(z.literal(''))
    .transform((v) => v || null)
    .optional(),
  meta_description: z.string().max(320).nullable().optional(),
  focus_keyword: z.string().max(120).nullable().optional(),
  status: z.enum(['draft', 'published']).optional(),
  schema_type: z.enum(['BlogPosting', 'Article', 'HowTo']).optional(),
  faq_json: z.string().nullable().optional(),
  published_at: z.string().nullable().optional(),
});

function parseId(raw: string): number | null {
  const n = parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : null;
}

// GET /api/admin/blog/[id]
export const GET: APIRoute = async ({ request, locals, cookies, params }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!(await isAdmin(cookies, locals.runtime?.env))) return json({ error: 'Non autorisé' }, 401);

  const id = parseId(params.id ?? '');
  if (!id) return json({ error: 'ID invalide' }, 400);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  const article = await getArticleById(db, id);
  if (!article) return json({ error: 'Article introuvable' }, 404);
  return json({ article });
};

// PUT /api/admin/blog/[id]
export const PUT: APIRoute = async ({ request, locals, cookies, params }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!(await isAdmin(cookies, locals.runtime?.env))) return json({ error: 'Non autorisé' }, 401);

  const id = parseId(params.id ?? '');
  if (!id) return json({ error: 'ID invalide' }, 400);

  if (!request.headers.get('content-type')?.includes('application/json'))
    return json({ error: 'Content-Type invalide' }, 400);

  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: 'JSON invalide' }, 400); }

  const parsed = ArticleUpdateSchema.safeParse(body);
  if (!parsed.success) return json({ error: 'Données invalides', details: parsed.error.flatten() }, 422);

  const data = parsed.data;
  if (data.title && !data.slug) {
    // Auto-slug seulement si le titre change mais pas le slug
  }

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  try {
    const article = await updateArticle(db, id, data);
    if (!article) return json({ error: 'Article introuvable' }, 404);
    logger.info('admin_blog_updated', { id, slug: article.slug, articleStatus: article.status });
    await purgeCache(blogCacheUrls(article.slug), locals.runtime?.env);
    return json({ article });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (msg.includes('UNIQUE')) return json({ error: 'Ce slug est déjà utilisé par un autre article' }, 409);
    logger.error('admin_blog_update_error', { error: msg, id });
    return json({ error: 'Erreur serveur' }, 500);
  }
};

// DELETE /api/admin/blog/[id]
export const DELETE: APIRoute = async ({ request, locals, cookies, params }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!(await isAdmin(cookies, locals.runtime?.env))) return json({ error: 'Non autorisé' }, 401);

  const id = parseId(params.id ?? '');
  if (!id) return json({ error: 'ID invalide' }, 400);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  const existing = await getArticleById(db, id);
  const ok = await deleteArticle(db, id);
  if (!ok) return json({ error: 'Article introuvable' }, 404);
  logger.info('admin_blog_deleted', { id });
  await purgeCache(blogCacheUrls(existing?.slug), locals.runtime?.env);
  return json({ success: true });
};
