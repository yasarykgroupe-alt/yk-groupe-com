export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { isAdmin } from '@lib/admin-auth';
import { logger } from '@lib/logger';
import { checkOrigin } from '@lib/security';

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const VALID_SERVICES = [
  'hebergement', 'site-vitrine', 'site-ecommerce',
  'referencement-seo', 'google-ads', 'reseaux-sociaux',
] as const;

const planUpdateSchema = z.object({
  id: z.number().int().positive(),
  price: z.string().trim().min(1, 'requis').max(60),
  price_detail: z.string().trim().max(60).nullable().optional(),
  is_highlight: z.boolean().optional(),
  is_published: z.boolean().optional(),
});

const featureSchema = z.object({
  plan_id: z.number().int().positive(),
  feature_text: z.string().trim().min(1).max(200),
  sort_order: z.number().int().min(0).optional(),
});

const featureDeleteSchema = z.object({ id: z.number().int().positive() });

interface PlanRow {
  id: number;
  service: string;
  plan_name: string;
  ideal_for: string;
  price: string;
  price_detail: string | null;
  is_highlight: number;
  sort_order: number;
  is_published: number;
}

interface FeatureRow {
  id: number;
  plan_id: number;
  feature_text: string;
  sort_order: number;
}

export const GET: APIRoute = async ({ url, locals, cookies }) => {
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  const serviceRaw = url.searchParams.get('service');
  const service = serviceRaw !== null
    ? z.enum(VALID_SERVICES).safeParse(serviceRaw)
    : null;
  if (service !== null && !service.success)
    return json({ error: 'Service invalide' }, 400);
  const serviceValue = service?.data ?? null;

  try {
    const query = serviceValue
      ? 'SELECT * FROM pricing_plans WHERE service = ? ORDER BY sort_order ASC'
      : 'SELECT * FROM pricing_plans ORDER BY service ASC, sort_order ASC';

    const plans = serviceValue
      ? await db.prepare(query).bind(serviceValue).all<PlanRow>()
      : await db.prepare(query).all<PlanRow>();

    const planIds = (plans.results ?? []).map((p) => p.id);
    let features: FeatureRow[] = [];

    if (planIds.length > 0) {
      const placeholders = planIds.map(() => '?').join(',');
      const fRows = await db
        .prepare(`SELECT * FROM pricing_features WHERE plan_id IN (${placeholders}) ORDER BY plan_id ASC, sort_order ASC`)
        .bind(...planIds)
        .all<FeatureRow>();
      features = fRows.results ?? [];
    }

    const featuresByPlan: Record<number, FeatureRow[]> = {};
    for (const f of features) {
      (featuresByPlan[f.plan_id] ??= []).push(f);
    }

    return json({
      plans: (plans.results ?? []).map((p) => ({
        ...p,
        is_highlight: p.is_highlight === 1,
        is_published: p.is_published === 1,
        features: featuresByPlan[p.id] ?? [],
      })),
    });
  } catch (e) {
    logger.error('admin_pricing_get_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Erreur technique' }, 500);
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

  const parsed = planUpdateSchema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return json({ error: `${first?.path.join('.')}: ${first?.message}` }, 400);
  }
  const body = parsed.data;

  try {
    await db
      .prepare(
        `UPDATE pricing_plans SET price = ?, price_detail = ?, is_highlight = ?, is_published = ?
         WHERE id = ?`
      )
      .bind(
        body.price,
        body.price_detail ?? null,
        body.is_highlight ? 1 : 0,
        body.is_published !== false ? 1 : 0,
        body.id
      )
      .run();
    return json({ success: true });
  } catch (e) {
    logger.error('admin_pricing_put_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Erreur technique' }, 500);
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

  // POST is used for adding features to an existing plan
  const parsed = featureSchema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return json({ error: `${first?.path.join('.')}: ${first?.message}` }, 400);
  }
  const body = parsed.data;

  try {
    const result = await db
      .prepare(
        `INSERT OR IGNORE INTO pricing_features (plan_id, feature_text, sort_order)
         VALUES (?, ?, ?)`
      )
      .bind(body.plan_id, body.feature_text, body.sort_order ?? 0)
      .run();
    return json({ success: true, id: result.meta.last_row_id });
  } catch (e) {
    logger.error('admin_pricing_post_feature_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Erreur technique' }, 500);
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

  const parsed = featureDeleteSchema.safeParse(raw);
  if (!parsed.success) return json({ error: 'id invalide' }, 400);

  try {
    await db.prepare('DELETE FROM pricing_features WHERE id = ?').bind(parsed.data.id).run();
    return json({ success: true });
  } catch (e) {
    logger.error('admin_pricing_delete_feature_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Erreur technique' }, 500);
  }
};

// Expose valid services list for admin UI
export { VALID_SERVICES };
