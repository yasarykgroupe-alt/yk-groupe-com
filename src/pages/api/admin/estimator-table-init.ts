export const prerender = false;

import type { APIRoute } from 'astro';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';
import { getDb } from '@lib/db';
import { logger } from '@lib/logger';

// ─────────────────────────────────────────────────────────────────────────────
//  POST /api/admin/estimator-table-init
//
//  Crée la table estimator_leads + ses index s'ils n'existent pas encore.
//  Idempotent (CREATE TABLE IF NOT EXISTS) → sûr en production sans guard.
//  Utilisé quand la table est absente (ex. init-db exécuté avant que la table
//  soit ajoutée au schéma, ou guard prod qui bloquait init-db).
// ─────────────────────────────────────────────────────────────────────────────

const MIGRATION = [
  `CREATE TABLE IF NOT EXISTS estimator_leads (
    id                INTEGER PRIMARY KEY AUTOINCREMENT,
    email             TEXT    NOT NULL,
    name              TEXT,
    phone             TEXT,
    service           TEXT    NOT NULL,
    choices_json      TEXT    NOT NULL,
    recommended_plan  TEXT    NOT NULL,
    recommended_price TEXT    NOT NULL,
    total_raw         INTEGER,
    total_final       INTEGER,
    discount_pct      INTEGER DEFAULT 0,
    is_monthly        INTEGER DEFAULT 0,
    breakdown_json    TEXT,
    message           TEXT,
    contacted_at      TEXT,
    notes             TEXT,
    created_at        TEXT    NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_estimator_leads_created ON estimator_leads(created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_estimator_leads_service ON estimator_leads(service)`,
];

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  if (!(await isAdmin(cookies, locals.runtime?.env))) {
    return json({ error: 'Non autorisé' }, 401);
  }
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) {
    return json({ error: 'Origine non autorisée' }, 403);
  }

  let db: D1Database;
  try { db = getDb(locals); } catch { return json({ error: 'D1 non configuré — ajoutez le binding DB dans Cloudflare Pages.' }, 503); }

  try {
    await db.batch(MIGRATION.map((sql) => db.prepare(sql)));
    logger.info('estimator_table_init_success', {});
    return json({ success: true, message: 'Table estimator_leads créée (ou déjà existante).' });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error('estimator_table_init_error', { error: msg });
    return json({ error: msg }, 500);
  }
};
