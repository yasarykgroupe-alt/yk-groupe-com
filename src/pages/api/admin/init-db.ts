export const prerender = false;

import type { APIRoute } from 'astro';

function isAdmin(cookies: Parameters<APIRoute>[0]['cookies'], env: CloudflareRuntimeEnv | undefined): boolean {
  const token = env?.ADMIN_TOKEN;
  if (!token) return false;
  return cookies.get('yk_admin')?.value === token;
}

// SQL inliné (impossible de lire des fichiers à runtime dans un Worker Cloudflare)
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS availability (
    day_of_week INTEGER NOT NULL PRIMARY KEY,
    start_time  TEXT    NOT NULL DEFAULT '09:00',
    end_time    TEXT    NOT NULL DEFAULT '18:00',
    is_active   INTEGER NOT NULL DEFAULT 1
  )`,
  `CREATE TABLE IF NOT EXISTS blocked_dates (
    id     INTEGER PRIMARY KEY AUTOINCREMENT,
    date   TEXT    NOT NULL UNIQUE,
    reason TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS bookings (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    date         TEXT    NOT NULL,
    time         TEXT    NOT NULL,
    duration     INTEGER NOT NULL DEFAULT 30,
    client_name  TEXT    NOT NULL,
    client_email TEXT    NOT NULL,
    client_phone TEXT,
    service      TEXT,
    message      TEXT,
    status       TEXT    NOT NULL DEFAULT 'confirmed',
    token        TEXT    UNIQUE NOT NULL,
    created_at   TEXT    NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS settings (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS realisations (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    client_name  TEXT    NOT NULL,
    city         TEXT    NOT NULL,
    domain       TEXT    NOT NULL DEFAULT 'Digital',
    description  TEXT,
    website_url  TEXT,
    cover_image  TEXT,
    lat          REAL,
    lng          REAL,
    color        TEXT    NOT NULL DEFAULT '#00E0FF',
    show_on_map  INTEGER NOT NULL DEFAULT 1,
    is_published INTEGER NOT NULL DEFAULT 1,
    created_at   TEXT    NOT NULL DEFAULT (datetime('now'))
  )`,
  `INSERT OR IGNORE INTO settings (key, value) VALUES
    ('slot_duration','30'),('advance_booking_days','60'),
    ('min_notice_hours','24'),('buffer_minutes','0')`,
  `INSERT OR IGNORE INTO availability (day_of_week, start_time, end_time, is_active) VALUES
    (0,'09:00','18:00',0),(1,'09:00','18:00',1),(2,'09:00','18:00',1),
    (3,'09:00','18:00',1),(4,'09:00','18:00',1),(5,'09:00','18:00',1),
    (6,'09:00','12:00',0)`,
];

export const POST: APIRoute = async ({ locals, cookies }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  if (!isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'D1 non configuré — ajoutez le binding DB dans Cloudflare Pages.' }, 503);

  try {
    await db.batch(SCHEMA.map((sql) => db.prepare(sql)));
    return json({ success: true, message: 'Base de données initialisée avec succès.' });
  } catch (err) {
    console.error('[init-db]', err);
    return json({ error: String(err) }, 500);
  }
};
