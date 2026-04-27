export const prerender = false;

import type { APIRoute } from 'astro';
import { isAdmin } from '@lib/admin-auth';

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
  `INSERT OR IGNORE INTO realisations (id,client_name,city,domain,description,cover_image,lat,lng,color,show_on_map,is_published) VALUES
    (1,'Kaan Auto','Clermont-Ferrand','Automobile','Top 3 Google "garage auto Clermont-Ferrand" en 3 mois','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-1.webp',45.774,3.082,'#00E0FF',1,1),
    (2,'Pro Façade Toiture','Clermont-Ferrand','BTP','+280% de demandes de devis depuis la refonte','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-2.webp',45.779,3.091,'#A78BFA',1,1),
    (3,'Kiné Rehab 63','Aubière','Santé','Fiche Google optimisée — 200+ avis positifs','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-3.webp',45.743,3.112,'#2BE090',1,1),
    (4,'Habitat Construction','Clermont-Ferrand','Construction','× 4 de leads qualifiés en 6 mois','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-4.webp',45.762,3.097,'#FBBF24',1,1),
    (5,'Hookah Shop','Clermont-Ferrand','Commerce','Boutique en ligne lancée — 50+ commandes/mois','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-5.webp',45.770,3.107,'#F472B6',1,1),
    (6,'Cabinet Médical Royat','Royat','Santé',NULL,NULL,45.765,3.067,'#2BE090',1,0),
    (7,'Opticien Clermont','Chamalières','Optique',NULL,NULL,45.770,3.076,'#00E0FF',1,0),
    (8,'Pharmacie Aubière','Aubière','Santé',NULL,NULL,45.739,3.118,'#2BE090',1,0),
    (9,'Coiffure Chamalières','Chamalières','Beauté',NULL,NULL,45.768,3.072,'#F472B6',1,0),
    (10,'Maison Etix','Clermont-Ferrand','Commerce',NULL,NULL,45.776,3.085,'#F472B6',1,0),
    (11,'Carreau Design','Clermont-Ferrand','Design',NULL,NULL,45.773,3.099,'#A78BFA',1,0),
    (12,'BK Assurance','Clermont-Ferrand','Assurance',NULL,NULL,45.780,3.096,'#2BE090',1,0),
    (13,'Altuntas Midi Primeur','Clermont-Ferrand','Alimentation',NULL,NULL,45.772,3.081,'#FBBF24',1,0),
    (14,'Meca63','Clermont-Ferrand','Automobile',NULL,NULL,45.768,3.094,'#00E0FF',1,0),
    (15,'LP Borne','Clermont-Ferrand','Commerce',NULL,NULL,45.775,3.093,'#F472B6',1,0),
    (16,'Limagne Bati','Clermont-Ferrand','Construction',NULL,NULL,45.761,3.104,'#FBBF24',1,0),
    (17,'Otantik','Clermont-Ferrand','Restauration',NULL,NULL,45.769,3.088,'#FBBF24',1,0),
    (18,'Menuiserie Auvergne','Gerzat','Artisan',NULL,NULL,45.828,3.117,'#FB923C',1,0),
    (19,'Restaurant Le Gerzat','Gerzat','Restauration',NULL,NULL,45.831,3.121,'#FBBF24',1,0),
    (20,'Flash Auto','Gerzat','Automobile',NULL,NULL,45.825,3.112,'#00E0FF',1,0),
    (21,'ACC63 Assurance','Gerzat','Assurance',NULL,NULL,45.826,3.118,'#2BE090',1,0),
    (22,'FNAH Invest','Gerzat','Immobilier',NULL,NULL,45.824,3.115,'#A78BFA',1,0),
    (23,'Kaan Auto','Aulnat','Automobile',NULL,NULL,45.782,3.168,'#00E0FF',1,0),
    (24,'Habitat Construction','Aulnat','Construction',NULL,NULL,45.778,3.172,'#FBBF24',1,0),
    (25,'Électricien 63','Cébazat','Artisan',NULL,NULL,45.813,3.103,'#FB923C',1,0),
    (26,'Mike Artisan Peintre','Riom','Artisan','Calendrier complet 2 mois après la mise en ligne','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-6.webp',45.893,3.113,'#FB923C',1,1),
    (27,'Immobilier Riom','Riom','Immobilier',NULL,NULL,45.897,3.119,'#A78BFA',1,0),
    (28,'Transport Puy-de-Dôme','Pont-du-Château','Logistique',NULL,NULL,45.797,3.252,'#00E0FF',1,0),
    (29,'Centre de l''Auto','Cournon-d''Auvergne','Automobile',NULL,NULL,45.723,3.196,'#00E0FF',1,0),
    (30,'Meat Palace Steak House','Aubière','Restauration',NULL,NULL,45.745,3.115,'#FBBF24',1,0),
    (31,'KOSE Construction','Issoire','Construction',NULL,NULL,45.548,3.252,'#FBBF24',1,0),
    (32,'Plomberie Issoire','Issoire','Artisan',NULL,NULL,45.544,3.249,'#FB923C',1,0),
    (33,'Création by Altuntas','Thiers','Commerce',NULL,NULL,45.856,3.547,'#F472B6',1,0),
    (34,'Altuntas Midi Primeur','Cusset','Alimentation',NULL,NULL,46.131,3.453,'#FBBF24',1,0),
    (35,'Altuntas Midi Primeur','Vichy','Alimentation',NULL,NULL,46.128,3.427,'#FBBF24',1,0),
    (36,'Pro Façade Toiture','La Souterraine','BTP',NULL,NULL,46.236,1.489,'#A78BFA',1,0),
    (37,'Mike Artisan Peintre','Pibrac','Artisan',NULL,NULL,43.637,1.286,'#FB923C',1,0),
    (38,'Jardinier Paysagiste D. Baptista','Trévoux','Artisan',NULL,NULL,45.944,4.771,'#FB923C',1,0),
    (39,'Steel Kebab','Saint-Étienne','Restauration',NULL,NULL,45.440,4.387,'#FBBF24',1,0),
    (40,'Artisan Bâti Loire','Saint-Étienne','Artisan',NULL,NULL,45.446,4.393,'#FB923C',1,0),
    (41,'Cabinet Expert Lyon','Lyon','Conseil',NULL,NULL,45.748,4.847,'#A78BFA',1,0),
    (42,'Transport Rhône','Lyon','Logistique',NULL,NULL,45.762,4.831,'#00E0FF',1,0),
    (43,'Restaurant Lyon Centre','Lyon','Restauration',NULL,NULL,45.756,4.840,'#FBBF24',1,0),
    (44,'Startup Paris 75','Paris','Digital',NULL,NULL,48.872,2.352,'#00E0FF',1,0),
    (45,'Cabinet Paris 8','Paris','Conseil',NULL,NULL,48.877,2.308,'#A78BFA',1,0),
    (46,'Restaurant Marseille','Marseille','Restauration',NULL,NULL,43.296,5.381,'#FBBF24',1,0),
    (47,'Commerce Marseille Sud','Marseille','Commerce',NULL,NULL,43.302,5.374,'#F472B6',1,0)`,
  `UPDATE realisations
   SET cover_image = REPLACE(cover_image, '/images/', 'https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/')
   WHERE cover_image LIKE '/images/%'`,
];

export const POST: APIRoute = async ({ locals, cookies }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'D1 non configuré — ajoutez le binding DB dans Cloudflare Pages.' }, 503);

  try {
    await db.batch(SCHEMA.map((sql) => db.prepare(sql)));
    return json({ success: true, message: 'Base de données initialisée avec succès.' });
  } catch (err) {
    console.error('[init-db]', err);
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};
