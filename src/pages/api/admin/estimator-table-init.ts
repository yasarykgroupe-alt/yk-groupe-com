export const prerender = false;

import type { APIRoute } from 'astro';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';
import { getDb } from '@lib/db';
import { logger } from '@lib/logger';

// ─────────────────────────────────────────────────────────────────────────────
//  POST /api/admin/estimator-table-init
//
//  1. Crée la table estimator_leads si absente (CREATE TABLE IF NOT EXISTS).
//  2. Détecte les colonnes manquantes via PRAGMA table_info et les ajoute
//     (ALTER TABLE ADD COLUMN) — gère les tables créées avec un schéma ancien.
//  3. Crée les index si absents.
//  Idempotent → sûr à appeler plusieurs fois.
// ─────────────────────────────────────────────────────────────────────────────

const CREATE_TABLE = `CREATE TABLE IF NOT EXISTS estimator_leads (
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
)`;

const CREATE_INDEXES = [
  `CREATE INDEX IF NOT EXISTS idx_estimator_leads_created ON estimator_leads(created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_estimator_leads_service ON estimator_leads(service)`,
];

// Colonnes ajoutées après la création initiale du schéma v1.
// Chaque entrée : { col: nom_colonne, sql: ALTER TABLE complet }.
const COLUMN_MIGRATIONS: Array<{ col: string; sql: string }> = [
  { col: 'total_raw',      sql: 'ALTER TABLE estimator_leads ADD COLUMN total_raw INTEGER' },
  { col: 'total_final',    sql: 'ALTER TABLE estimator_leads ADD COLUMN total_final INTEGER' },
  { col: 'discount_pct',   sql: 'ALTER TABLE estimator_leads ADD COLUMN discount_pct INTEGER DEFAULT 0' },
  { col: 'is_monthly',     sql: 'ALTER TABLE estimator_leads ADD COLUMN is_monthly INTEGER DEFAULT 0' },
  { col: 'breakdown_json', sql: 'ALTER TABLE estimator_leads ADD COLUMN breakdown_json TEXT' },
  { col: 'contacted_at',   sql: 'ALTER TABLE estimator_leads ADD COLUMN contacted_at TEXT' },
  { col: 'notes',          sql: 'ALTER TABLE estimator_leads ADD COLUMN notes TEXT' },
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
    // 1. Créer la table si absente
    await db.prepare(CREATE_TABLE).run();

    // 2. Détecter les colonnes existantes via PRAGMA
    const pragma = await db
      .prepare('PRAGMA table_info(estimator_leads)')
      .all<{ name: string }>();
    const existingCols = new Set((pragma.results ?? []).map((r) => r.name));

    // 3. Ajouter les colonnes manquantes (ALTER TABLE ne supporte pas IF NOT EXISTS)
    const added: string[] = [];
    for (const m of COLUMN_MIGRATIONS) {
      if (!existingCols.has(m.col)) {
        await db.prepare(m.sql).run();
        added.push(m.col);
      }
    }

    // 4. Index
    for (const sql of CREATE_INDEXES) {
      await db.prepare(sql).run();
    }

    const msg = added.length > 0
      ? `Table mise à jour — colonnes ajoutées : ${added.join(', ')}.`
      : 'Table estimator_leads OK (schéma complet, aucune migration nécessaire).';

    logger.info('estimator_table_init_success', { added });
    return json({ success: true, message: msg, columnsAdded: added });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error('estimator_table_init_error', { error: msg });
    return json({ error: msg }, 500);
  }
};
