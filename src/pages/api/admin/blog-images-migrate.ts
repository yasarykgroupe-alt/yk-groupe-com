export const prerender = false;

import type { APIRoute } from 'astro';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';
import { getArticles, updateArticle } from '@lib/blog';
import { logger } from '@lib/logger';

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

// POST /api/admin/blog-images-migrate
// Télécharge les images Unsplash de chaque article et les uploade sur R2.
// Utilise le binding natif ASSETS_BUCKET (pas de credentials S3 nécessaires).
export const POST: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!(await isAdmin(cookies, locals.runtime?.env))) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  const bucket = locals.runtime?.env?.ASSETS_BUCKET;
  if (!bucket) return json({ error: 'Binding R2 ASSETS_BUCKET non configuré' }, 503);

  const r2PublicUrl =
    locals.runtime?.env?.R2_PUBLIC_URL ??
    import.meta.env.R2_PUBLIC_URL ??
    'https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev';

  const articles = await getArticles(db, { status: 'published' });
  const results: { slug: string; status: 'migrated' | 'skipped' | 'error'; url?: string }[] = [];

  for (const article of articles) {
    const srcUrl = article.featured_image_url;
    // Skip if already on R2 or no image
    if (!srcUrl || srcUrl.includes('r2.dev') || srcUrl.includes(r2PublicUrl)) {
      results.push({ slug: article.slug, status: 'skipped' });
      continue;
    }

    try {
      const imgRes = await fetch(srcUrl, {
        headers: { 'User-Agent': 'YK-Groupe-Bot/1.0' },
        signal: AbortSignal.timeout(15_000),
      });
      if (!imgRes.ok) throw new Error(`HTTP ${imgRes.status}`);

      const contentType = imgRes.headers.get('content-type') ?? 'image/jpeg';
      const ext = contentType.includes('png') ? 'png'
        : contentType.includes('webp') ? 'webp'
        : 'jpg';

      const buf = await imgRes.arrayBuffer();
      const key = `blog/${article.slug}.${ext}`;

      await bucket.put(key, buf, {
        httpMetadata: { contentType },
      });

      const newUrl = `${r2PublicUrl}/${key}`;
      await updateArticle(db, article.id, {
        featured_image_url: newUrl,
        og_image_url: newUrl,
      });

      results.push({ slug: article.slug, status: 'migrated', url: newUrl });
    } catch (e) {
      logger.error('blog_images_migrate_error', {
        slug: article.slug,
        error: e instanceof Error ? e.message : String(e),
      });
      results.push({ slug: article.slug, status: 'error' });
    }
  }

  const migrated = results.filter((r) => r.status === 'migrated').length;
  logger.info('blog_images_migrate_done', { migrated });
  return json({ success: true, results });
};
