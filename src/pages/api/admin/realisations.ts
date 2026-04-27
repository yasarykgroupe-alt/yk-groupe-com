export const prerender = false;

import type { APIRoute } from 'astro';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

function isSafeUrl(url: unknown): boolean {
  if (!url) return true;
  const s = String(url);
  // On n'autorise que HTTPS pour éviter les mixed-content et les redirections HTTP
  return s.startsWith('https://');
}

interface RealisationRow {
  id: number;
  client_name: string;
  city: string;
  domain: string;
  description: string | null;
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
    console.error('[realisations GET]', e);
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  let body: Record<string, unknown>;
  try { body = (await request.json()) as Record<string, unknown>; }
  catch { return json({ error: 'JSON invalide' }, 400); }

  const { client_name, city, domain, description, website_url, cover_image, lat, lng, color, show_on_map, is_published } = body;

  if (!client_name || !city || !domain) {
    return json({ error: 'Champs obligatoires : client_name, city, domain' }, 400);
  }

  if (!isSafeUrl(website_url))
    return json({ error: 'website_url doit commencer par https://' }, 400);
  if (!isSafeUrl(cover_image))
    return json({ error: 'cover_image doit commencer par https://' }, 400);

  if (lat != null) {
    const latN = Number(lat);
    if (isNaN(latN) || latN < -90 || latN > 90)
      return json({ error: 'lat invalide (doit être entre -90 et 90)' }, 400);
  }
  if (lng != null) {
    const lngN = Number(lng);
    if (isNaN(lngN) || lngN < -180 || lngN > 180)
      return json({ error: 'lng invalide (doit être entre -180 et 180)' }, 400);
  }
  if ((lat != null) !== (lng != null))
    return json({ error: 'lat et lng doivent être fournis ensemble' }, 400);

  try {
    const result = await db
      .prepare(
        `INSERT INTO realisations (client_name, city, domain, description, website_url, cover_image, lat, lng, color, show_on_map, is_published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        String(client_name),
        String(city),
        String(domain),
        description ? String(description) : null,
        website_url ? String(website_url) : null,
        cover_image ? String(cover_image) : null,
        lat != null ? Number(lat) : null,
        lng != null ? Number(lng) : null,
        String(color ?? '#00E0FF'),
        show_on_map ? 1 : 0,
        is_published !== false ? 1 : 0
      )
      .run();
    return json({ success: true, id: result.meta.last_row_id });
  } catch (e) {
    console.error('[realisations POST]', e);
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};

export const PUT: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  let body: Record<string, unknown>;
  try { body = (await request.json()) as Record<string, unknown>; }
  catch { return json({ error: 'JSON invalide' }, 400); }

  const { id, client_name, city, domain, description, website_url, cover_image, lat, lng, color, show_on_map, is_published } = body;

  if (!id) return json({ error: 'id manquant' }, 400);

  if (String(client_name ?? '').trim() === '')
    return json({ error: 'client_name ne peut pas être vide' }, 400);
  if (String(city ?? '').trim() === '')
    return json({ error: 'city ne peut pas être vide' }, 400);
  if (String(domain ?? '').trim() === '')
    return json({ error: 'domain ne peut pas être vide' }, 400);

  if (!isSafeUrl(website_url))
    return json({ error: 'website_url doit commencer par https://' }, 400);
  if (!isSafeUrl(cover_image))
    return json({ error: 'cover_image doit commencer par https://' }, 400);

  if (lat != null) {
    const latN = Number(lat);
    if (isNaN(latN) || latN < -90 || latN > 90)
      return json({ error: 'lat invalide (doit être entre -90 et 90)' }, 400);
  }
  if (lng != null) {
    const lngN = Number(lng);
    if (isNaN(lngN) || lngN < -180 || lngN > 180)
      return json({ error: 'lng invalide (doit être entre -180 et 180)' }, 400);
  }
  if ((lat != null) !== (lng != null))
    return json({ error: 'lat et lng doivent être fournis ensemble' }, 400);

  try {
    await db
      .prepare(
        `UPDATE realisations SET
          client_name = ?, city = ?, domain = ?, description = ?,
          website_url = ?, cover_image = ?, lat = ?, lng = ?,
          color = ?, show_on_map = ?, is_published = ?
         WHERE id = ?`
      )
      .bind(
        String(client_name ?? ''),
        String(city ?? ''),
        String(domain ?? ''),
        description ? String(description) : null,
        website_url ? String(website_url) : null,
        cover_image ? String(cover_image) : null,
        lat != null ? Number(lat) : null,
        lng != null ? Number(lng) : null,
        String(color ?? '#00E0FF'),
        show_on_map ? 1 : 0,
        is_published !== false ? 1 : 0,
        Number(id)
      )
      .run();
    return json({ success: true });
  } catch (e) {
    console.error('[realisations PUT]', e);
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};

export const DELETE: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  let body: { id?: number };
  try { body = (await request.json()) as { id?: number }; }
  catch { return json({ error: 'JSON invalide' }, 400); }

  if (!body.id) return json({ error: 'id manquant' }, 400);

  try {
    await db.prepare('DELETE FROM realisations WHERE id = ?').bind(body.id).run();
    return json({ success: true });
  } catch (e) {
    console.error('[realisations DELETE]', e);
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};
