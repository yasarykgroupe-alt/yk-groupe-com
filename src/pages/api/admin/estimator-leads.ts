export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';
import { getDb } from '@lib/db';
import { logger } from '@lib/logger';

// ─────────────────────────────────────────────────────────────────────────────
//  /api/admin/estimator-leads — gestion des leads de l'estimateur
//
//  GET    : liste paginée (filtre service + recherche email/nom optionnels)
//  PATCH  : mark as contacted + notes
//  DELETE : suppression d'un lead (admin only)
// ─────────────────────────────────────────────────────────────────────────────

interface LeadRow {
  id: number;
  email: string;
  name: string | null;
  phone: string | null;
  service: string;
  choices_json: string;
  recommended_plan: string;
  recommended_price: string;
  message: string | null;
  contacted_at: string | null;
  notes: string | null;
  created_at: string;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const GET: APIRoute = async ({ url, locals, cookies }) => {
  if (!(await isAdmin(cookies, locals.runtime?.env))) {
    return json({ error: 'Non autorisé' }, 401);
  }

  let db;
  try { db = getDb(locals); } catch { return json({ error: 'DB non configurée' }, 503); }

  const limit = Math.min(parseInt(url.searchParams.get('limit') ?? '50', 10) || 50, 200);
  const offset = Math.max(parseInt(url.searchParams.get('offset') ?? '0', 10) || 0, 0);
  const serviceFilter = url.searchParams.get('service');
  const search = url.searchParams.get('q');

  const conditions: string[] = [];
  const params: (string | number)[] = [];

  if (serviceFilter && ['site-vitrine', 'site-ecommerce', 'referencement-seo'].includes(serviceFilter)) {
    conditions.push('service = ?');
    params.push(serviceFilter);
  }
  if (search && search.trim().length > 0) {
    conditions.push('(email LIKE ? OR name LIKE ?)');
    const pattern = `%${search.trim()}%`;
    params.push(pattern, pattern);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  try {
    const totalRow = await db
      .prepare(`SELECT COUNT(*) AS c FROM estimator_leads ${where}`)
      .bind(...params)
      .first<{ c: number }>();
    const total = totalRow?.c ?? 0;

    const rows = await db
      .prepare(
        `SELECT id, email, name, phone, service, choices_json, recommended_plan,
                recommended_price, message, contacted_at, notes, created_at
           FROM estimator_leads ${where}
          ORDER BY created_at DESC
          LIMIT ? OFFSET ?`
      )
      .bind(...params, limit, offset)
      .all<LeadRow>();

    return json({
      total,
      limit,
      offset,
      leads: (rows.results ?? []).map((r) => ({
        ...r,
        choices: safeParseChoices(r.choices_json),
      })),
    });
  } catch (e) {
    logger.error('admin_estimator_leads_get_error', {
      error: e instanceof Error ? e.message : String(e),
    });
    return json({ error: 'Erreur lecture base de données' }, 500);
  }
};

const PatchSchema = z.object({
  id: z.number().int().positive(),
  contacted: z.boolean().optional(),
  notes: z.string().max(2000).optional().nullable(),
});

export const PATCH: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) {
    return json({ error: 'Origine non autorisée' }, 403);
  }
  if (!(await isAdmin(cookies, locals.runtime?.env))) {
    return json({ error: 'Non autorisé' }, 401);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Requête invalide' }, 400);
  }
  const parsed = PatchSchema.safeParse(body);
  if (!parsed.success) {
    return json({ error: 'Payload invalide' }, 422);
  }
  const data = parsed.data;

  let db;
  try { db = getDb(locals); } catch { return json({ error: 'DB non configurée' }, 503); }

  try {
    const updates: string[] = [];
    const params: (string | null)[] = [];

    if (data.contacted !== undefined) {
      updates.push('contacted_at = ?');
      params.push(data.contacted ? new Date().toISOString() : null);
    }
    if (data.notes !== undefined) {
      updates.push('notes = ?');
      params.push(data.notes);
    }
    if (updates.length === 0) {
      return json({ error: 'Aucune mise à jour fournie' }, 400);
    }

    await db
      .prepare(`UPDATE estimator_leads SET ${updates.join(', ')} WHERE id = ?`)
      .bind(...params, data.id)
      .run();

    return json({ success: true });
  } catch (e) {
    logger.error('admin_estimator_leads_patch_error', {
      error: e instanceof Error ? e.message : String(e),
    });
    return json({ error: 'Erreur mise à jour' }, 500);
  }
};

export const DELETE: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) {
    return json({ error: 'Origine non autorisée' }, 403);
  }
  if (!(await isAdmin(cookies, locals.runtime?.env))) {
    return json({ error: 'Non autorisé' }, 401);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Requête invalide' }, 400);
  }
  const parsed = z.object({ id: z.number().int().positive() }).safeParse(body);
  if (!parsed.success) return json({ error: 'ID invalide' }, 422);

  let db;
  try { db = getDb(locals); } catch { return json({ error: 'DB non configurée' }, 503); }

  try {
    await db.prepare('DELETE FROM estimator_leads WHERE id = ?').bind(parsed.data.id).run();
    return json({ success: true });
  } catch (e) {
    logger.error('admin_estimator_leads_delete_error', {
      error: e instanceof Error ? e.message : String(e),
    });
    return json({ error: 'Erreur suppression' }, 500);
  }
};

function safeParseChoices(raw: string): Record<string, string> {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const out: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === 'string') out[k] = v;
      }
      return out;
    }
  } catch { /* ignore */ }
  return {};
}
