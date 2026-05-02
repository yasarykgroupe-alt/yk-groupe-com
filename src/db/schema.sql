-- YK Groupe — Base de données complète (rendez-vous + blog)
-- Cloudflare D1 (SQLite)

-- ── Blog ─────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS blog_categories (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  slug       TEXT UNIQUE NOT NULL,
  color      TEXT NOT NULL DEFAULT '#0047FF',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS blog_articles (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  slug                TEXT UNIQUE NOT NULL,
  title               TEXT NOT NULL,
  excerpt             TEXT NOT NULL DEFAULT '',
  content             TEXT NOT NULL DEFAULT '',
  category_id         INTEGER REFERENCES blog_categories(id) ON DELETE SET NULL,
  author              TEXT NOT NULL DEFAULT 'Yasar KESKIN',
  featured_image_url  TEXT,
  featured_image_alt  TEXT,
  og_image_url        TEXT,
  meta_description    TEXT,
  focus_keyword       TEXT,
  status              TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
  schema_type         TEXT NOT NULL DEFAULT 'BlogPosting',
  reading_time_min    INTEGER NOT NULL DEFAULT 1,
  word_count          INTEGER NOT NULL DEFAULT 0,
  faq_json            TEXT,
  published_at        TEXT,
  created_at          TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at          TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_blog_articles_status ON blog_articles(status, published_at);
CREATE UNIQUE INDEX IF NOT EXISTS idx_blog_articles_slug ON blog_articles(slug);

INSERT OR IGNORE INTO blog_categories (id, name, slug, color) VALUES
  (1, 'Création web',       'creation-web',   '#1D4ED8'),
  (2, 'SEO & Référencement','seo',             '#0E7C5C'),
  (3, 'Google Ads',         'google-ads',      '#C2410C'),
  (4, 'Réseaux sociaux',    'reseaux-sociaux', '#7E22CE'),
  (5, 'Conseils digitaux',  'conseils',        '#B45309');

-- ── Système de rendez-vous ────────────────────────────────────────────────────
-- YK Groupe — Système de rendez-vous
-- Cloudflare D1 (SQLite)
-- Exécuter via : wrangler d1 execute yk-bookings --file=src/db/schema.sql
-- Ou via le bouton "Initialiser la BDD" dans /admin/

-- Disponibilités par jour (0=Dim, 1=Lun, 2=Mar, 3=Mer, 4=Jeu, 5=Ven, 6=Sam)
CREATE TABLE IF NOT EXISTS availability (
  day_of_week INTEGER NOT NULL PRIMARY KEY,
  start_time  TEXT    NOT NULL DEFAULT '09:00',
  end_time    TEXT    NOT NULL DEFAULT '18:00',
  is_active   INTEGER NOT NULL DEFAULT 1
);

-- Dates bloquées (jours fériés, congés, etc.)
CREATE TABLE IF NOT EXISTS blocked_dates (
  id     INTEGER PRIMARY KEY AUTOINCREMENT,
  date   TEXT    NOT NULL UNIQUE,  -- YYYY-MM-DD
  reason TEXT
);

-- Réservations
CREATE TABLE IF NOT EXISTS bookings (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  date         TEXT    NOT NULL,                        -- YYYY-MM-DD
  time         TEXT    NOT NULL,                        -- HH:MM
  duration     INTEGER NOT NULL DEFAULT 30,             -- minutes
  client_name  TEXT    NOT NULL,
  client_email TEXT    NOT NULL,
  client_phone TEXT,
  service      TEXT,
  message      TEXT,
  status       TEXT    NOT NULL DEFAULT 'confirmed',   -- confirmed | cancelled | done
  token        TEXT    UNIQUE NOT NULL,                 -- UUID pour lien d'annulation
  created_at   TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- Contrainte d'unicité (date, time) — garantit qu'un même créneau ne peut
-- pas être réservé deux fois simultanément (race condition niveau DB).
-- SQLite/D1 ne supporte pas ALTER TABLE ADD CONSTRAINT, donc on utilise un
-- INDEX UNIQUE qui joue le même rôle et est compatible D1 + transparent
-- pour le code applicatif (createBooking continue de gérer le conflit via
-- l'INSERT … WHERE NOT EXISTS, l'index est une garantie defense-in-depth).
CREATE UNIQUE INDEX IF NOT EXISTS idx_bookings_date_time ON bookings(date, time);

-- Paramètres globaux
CREATE TABLE IF NOT EXISTS settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- Valeurs par défaut (idempotent)
INSERT OR IGNORE INTO settings (key, value) VALUES
  ('slot_duration',        '30'),   -- durée d'un créneau en minutes
  ('advance_booking_days', '60'),   -- réservation possible jusqu'à X jours à l'avance
  ('min_notice_hours',     '24'),   -- préavis minimum en heures
  ('buffer_minutes',       '0');    -- temps tampon entre créneaux

-- Disponibilités par défaut : Lun-Ven 9h-18h, Sam-Dim fermé
INSERT OR IGNORE INTO availability (day_of_week, start_time, end_time, is_active) VALUES
  (0, '09:00', '18:00', 0),  -- Dimanche : fermé
  (1, '09:00', '18:00', 1),  -- Lundi    : ouvert
  (2, '09:00', '18:00', 1),  -- Mardi    : ouvert
  (3, '09:00', '18:00', 1),  -- Mercredi : ouvert
  (4, '09:00', '18:00', 1),  -- Jeudi    : ouvert
  (5, '09:00', '18:00', 1),  -- Vendredi : ouvert
  (6, '09:00', '12:00', 0);  -- Samedi   : fermé
