export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { isAdmin } from '@lib/admin-auth';
import { logger } from '@lib/logger';
import { checkOrigin } from '@lib/security';
import { purgeCache, REALISATION_CACHE_URLS } from '@lib/cache';

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

// HTTPS-only pour éviter les mixed-content et les redirections HTTP
const httpsUrl = z.string().refine((s) => s.startsWith('https://'), 'doit commencer par https://');

// Schémas Zod : POST = création (id absent), PUT = update (id requis)
const realisationBaseSchema = z.object({
  client_name: z.string().trim().min(1, 'requis'),
  city: z.string().trim().min(1, 'requis'),
  domain: z.string().trim().min(1, 'requis'),
  description: z.string().nullable().optional(),
  stat_main: z.string().trim().max(30).nullable().optional(),
  stat_sub: z.string().trim().max(80).nullable().optional(),
  website_url: httpsUrl.nullable().optional(),
  cover_image: httpsUrl.nullable().optional(),
  lat: z.number().min(-90).max(90).nullable().optional(),
  lng: z.number().min(-180).max(180).nullable().optional(),
  color: z.string().optional(),
  show_on_map: z.boolean().optional(),
  is_published: z.boolean().optional(),
}).refine(
  (d) => (d.lat == null) === (d.lng == null),
  { message: 'lat et lng doivent être fournis ensemble', path: ['lat'] }
);

const realisationCreateSchema = realisationBaseSchema;
const realisationUpdateSchema = z.object({ id: z.number().int().positive() }).and(realisationBaseSchema);
const realisationDeleteSchema = z.object({ id: z.number().int().positive() });

function zodErr(parsed: { success: false; error: z.ZodError }): Response {
  const first = parsed.error.issues[0];
  const path = first?.path.join('.') ?? 'body';
  return json({ error: `${path}: ${first?.message ?? 'invalide'}` }, 400);
}

interface RealisationRow {
  id: number;
  client_name: string;
  city: string;
  domain: string;
  description: string | null;
  stat_main: string | null;
  stat_sub: string | null;
  website_url: string | null;
  cover_image: string | null;
  lat: number | null;
  lng: number | null;
  color: string;
  show_on_map: number;
  is_published: number;
  created_at: string;
}

export const GET: APIRoute = async ({ locals, cookies }) => {
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  try {
    const rows = await db
      .prepare('SELECT * FROM realisations ORDER BY created_at DESC')
      .all<RealisationRow>();
    return json({ realisations: rows.results ?? [] });
  } catch (e) {
    logger.error('admin_realisations_get_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  let raw: unknown;
  try { raw = await request.json(); }
  catch { return json({ error: 'JSON invalide' }, 400); }

  const parsed = realisationCreateSchema.safeParse(raw);
  if (!parsed.success) return zodErr(parsed);
  const body = parsed.data;

  try {
    const result = await db
      .prepare(
        `INSERT INTO realisations (client_name, city, domain, description, stat_main, stat_sub, website_url, cover_image, lat, lng, color, show_on_map, is_published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        body.client_name,
        body.city,
        body.domain,
        body.description ?? null,
        body.stat_main ?? null,
        body.stat_sub ?? null,
        body.website_url ?? null,
        body.cover_image ?? null,
        body.lat ?? null,
        body.lng ?? null,
        body.color ?? '#00E0FF',
        body.show_on_map ? 1 : 0,
        body.is_published !== false ? 1 : 0
      )
      .run();
    await purgeCache(REALISATION_CACHE_URLS, locals.runtime?.env);
    return json({ success: true, id: result.meta.last_row_id });
  } catch (e) {
    logger.error('admin_realisations_post_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};

export const PUT: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  let raw: unknown;
  try { raw = await request.json(); }
  catch { return json({ error: 'JSON invalide' }, 400); }

  const parsed = realisationUpdateSchema.safeParse(raw);
  if (!parsed.success) return zodErr(parsed);
  const body = parsed.data;

  try {
    await db
      .prepare(
        `UPDATE realisations SET
          client_name = ?, city = ?, domain = ?, description = ?,
          stat_main = ?, stat_sub = ?,
          website_url = ?, cover_image = ?, lat = ?, lng = ?,
          color = ?, show_on_map = ?, is_published = ?
         WHERE id = ?`
      )
      .bind(
        body.client_name,
        body.city,
        body.domain,
        body.description ?? null,
        body.stat_main ?? null,
        body.stat_sub ?? null,
        body.website_url ?? null,
        body.cover_image ?? null,
        body.lat ?? null,
        body.lng ?? null,
        body.color ?? '#00E0FF',
        body.show_on_map ? 1 : 0,
        body.is_published !== false ? 1 : 0,
        body.id
      )
      .run();
    await purgeCache(REALISATION_CACHE_URLS, locals.runtime?.env);
    return json({ success: true });
  } catch (e) {
    logger.error('admin_realisations_put_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};

export const DELETE: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  let raw: unknown;
  try { raw = await request.json(); }
  catch { return json({ error: 'JSON invalide' }, 400); }

  const parsed = realisationDeleteSchema.safeParse(raw);
  if (!parsed.success) return json({ error: 'id manquant ou invalide' }, 400);

  try {
    await db.prepare('DELETE FROM realisations WHERE id = ?').bind(parsed.data.id).run();
    await purgeCache(REALISATION_CACHE_URLS, locals.runtime?.env);
    return json({ success: true });
  } catch (e) {
    logger.error('admin_realisations_delete_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};
