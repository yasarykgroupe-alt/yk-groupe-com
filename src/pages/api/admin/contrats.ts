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

const ContractSchema = z.object({
  client_name: z.string().trim().min(1).max(200),
  contract_type: z.enum(['one-shot', 'recurring']),
  service: z.string().trim().max(100).nullable().optional(),
  amount_monthly: z.number().int().min(0).nullable().optional(),
  status: z.enum(['active', 'paused', 'churned']).default('active'),
  start_date: z.string().trim().max(10).nullable().optional(),
  delivered_at: z.string().trim().max(10).nullable().optional(),
  notes: z.string().trim().max(2000).nullable().optional(),
});

const UpdateSchema = ContractSchema.extend({
  id: z.number().int().positive(),
});

interface ContractRow {
  id: number;
  client_name: string;
  contract_type: string;
  service: string | null;
  amount_monthly: number | null;
  status: string;
  start_date: string | null;
  delivered_at: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export const GET: APIRoute = async ({ url, locals, cookies }) => {
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  const type = url.searchParams.get('type');
  const status = url.searchParams.get('status');

  try {
    let query = 'SELECT * FROM client_contracts';
    const conditions: string[] = [];
    const binds: string[] = [];

    if (type && ['one-shot', 'recurring'].includes(type)) {
      conditions.push('contract_type = ?');
      binds.push(type);
    }
    if (status && ['active', 'paused', 'churned'].includes(status)) {
      conditions.push('status = ?');
      binds.push(status);
    }

    if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');
    query += ' ORDER BY created_at DESC';

    const rows = binds.length
      ? await db.prepare(query).bind(...binds).all<ContractRow>()
      : await db.prepare(query).all<ContractRow>();

    const mrrRow = await db
      .prepare(`SELECT COALESCE(SUM(amount_monthly),0) as mrr FROM client_contracts WHERE contract_type='recurring' AND status='active'`)
      .first<{ mrr: number }>();

    return json({ contracts: rows.results ?? [], mrr: mrrRow?.mrr ?? 0 });
  } catch (e) {
    logger.error('contrats_get_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Erreur lors de la récupération des contrats' }, 500);
  }
};

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) return json({ error: 'Origine non autorisée' }, 403);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: 'JSON invalide' }, 400); }

  const parsed = ContractSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return json({ error: `${first?.path.join('.')}: ${first?.message}` }, 422);
  }
  const d = parsed.data;

  try {
    const result = await db
      .prepare(`INSERT INTO client_contracts (client_name, contract_type, service, amount_monthly, status, start_date, delivered_at, notes)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(d.client_name, d.contract_type, d.service ?? null, d.amount_monthly ?? null,
            d.status, d.start_date ?? null, d.delivered_at ?? null, d.notes ?? null)
      .run();
    logger.info('contrat_created', { client: d.client_name, type: d.contract_type });
    return json({ success: true, id: result.meta?.last_row_id });
  } catch (e) {
    logger.error('contrat_create_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Erreur lors de la création du contrat' }, 500);
  }
};

export const PUT: APIRoute = async ({ request, locals, cookies }) => {
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) return json({ error: 'Origine non autorisée' }, 403);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: 'JSON invalide' }, 400); }

  const parsed = UpdateSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return json({ error: `${first?.path.join('.')}: ${first?.message}` }, 422);
  }
  const d = parsed.data;

  try {
    await db
      .prepare(`UPDATE client_contracts
                SET client_name=?, contract_type=?, service=?, amount_monthly=?,
                    status=?, start_date=?, delivered_at=?, notes=?,
                    updated_at=datetime('now')
                WHERE id=?`)
      .bind(d.client_name, d.contract_type, d.service ?? null, d.amount_monthly ?? null,
            d.status, d.start_date ?? null, d.delivered_at ?? null, d.notes ?? null, d.id)
      .run();
    logger.info('contrat_updated', { id: d.id });
    return json({ success: true });
  } catch (e) {
    logger.error('contrat_update_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Erreur lors de la mise à jour du contrat' }, 500);
  }
};

export const DELETE: APIRoute = async ({ request, locals, cookies }) => {
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) return json({ error: 'Origine non autorisée' }, 403);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: 'JSON invalide' }, 400); }

  const parsed = z.object({ id: z.number().int().positive() }).safeParse(body);
  if (!parsed.success) return json({ error: 'ID invalide' }, 422);

  try {
    await db.prepare('DELETE FROM client_contracts WHERE id = ?').bind(parsed.data.id).run();
    logger.info('contrat_deleted', { id: parsed.data.id });
    return json({ success: true });
  } catch (e) {
    logger.error('contrat_delete_error', { error: e instanceof Error ? e.message : String(e) });
    return json({ error: 'Erreur lors de la suppression du contrat' }, 500);
  }
};
