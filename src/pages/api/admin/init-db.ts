export const prerender = false;

import type { APIRoute } from 'astro';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';
import { logger } from '@lib/logger';

// SQL inliné (impossible de lire des fichiers à runtime dans un Worker Cloudflare)
const SCHEMA = [
  // ── Blog ────────────────────────────────────────────────────────────────────
  `CREATE TABLE IF NOT EXISTS blog_categories (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL,
    slug       TEXT UNIQUE NOT NULL,
    color      TEXT NOT NULL DEFAULT '#0047FF',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS blog_articles (
    id                 INTEGER PRIMARY KEY AUTOINCREMENT,
    slug               TEXT UNIQUE NOT NULL,
    title              TEXT NOT NULL,
    excerpt            TEXT NOT NULL DEFAULT '',
    content            TEXT NOT NULL DEFAULT '',
    category_id        INTEGER REFERENCES blog_categories(id) ON DELETE SET NULL,
    author             TEXT NOT NULL DEFAULT 'Yasar KESKIN',
    featured_image_url TEXT,
    featured_image_alt TEXT,
    og_image_url       TEXT,
    meta_description   TEXT,
    focus_keyword      TEXT,
    status             TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
    schema_type        TEXT NOT NULL DEFAULT 'BlogPosting',
    reading_time_min   INTEGER NOT NULL DEFAULT 1,
    word_count         INTEGER NOT NULL DEFAULT 0,
    faq_json           TEXT,
    published_at       TEXT,
    created_at         TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at         TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_blog_articles_status ON blog_articles(status, published_at)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS idx_blog_articles_slug ON blog_articles(slug)`,
  `INSERT OR IGNORE INTO blog_categories (id,name,slug,color) VALUES
    (1,'Création web','creation-web','#1D4ED8'),
    (2,'SEO & Référencement','seo','#0E7C5C'),
    (3,'Google Ads','google-ads','#C2410C'),
    (4,'Réseaux sociaux','reseaux-sociaux','#7E22CE'),
    (5,'Conseils digitaux','conseils','#B45309')`,
  // ── Rendez-vous ──────────────────────────────────────────────────────────────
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
  // Garantit l'unicité (date, time) au niveau DB (defense-in-depth contre
  // double-réservation simultanée). Compatible avec les bases existantes
  // grâce à IF NOT EXISTS — sera également appliqué lors d'une migration
  // sur la base prod (le batch est idempotent).
  `CREATE UNIQUE INDEX IF NOT EXISTS idx_bookings_date_time ON bookings(date, time)`,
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
  /* Seed démo — noms fictifs inspirés du tissu local Auvergne / Rhône-Alpes.
     Aucune donnée client réelle n'est exposée ici. Pour repeupler une vraie
     base prod après init, utiliser l'admin /v9ex67b/realisations/ qui passe
     par l'API CRUD validée (isSafeUrl, lat/lng range checks, isAdmin). */
  `INSERT OR IGNORE INTO realisations (id,client_name,city,domain,description,cover_image,lat,lng,color,show_on_map,is_published) VALUES
    (1,'Garage des Volcans','Clermont-Ferrand','Automobile','Top 3 Google "garage auto Clermont-Ferrand" en 3 mois','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-1.webp',45.774,3.082,'#00E0FF',1,1),
    (2,'Façade & Toiture Auvergne','Clermont-Ferrand','BTP','+280% de demandes de devis depuis la refonte','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-2.webp',45.779,3.091,'#A78BFA',1,1),
    (3,'Cabinet Kiné du Puy','Aubière','Santé','Fiche Google optimisée — 200+ avis positifs','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-3.webp',45.743,3.112,'#2BE090',1,1),
    (4,'Habitat & Construction 63','Clermont-Ferrand','Construction','× 4 de leads qualifiés en 6 mois','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-4.webp',45.762,3.097,'#FBBF24',1,1),
    (5,'Boutique du Centre','Clermont-Ferrand','Commerce','Boutique en ligne lancée — 50+ commandes/mois','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-5.webp',45.770,3.107,'#F472B6',1,1),
    (6,'Cabinet Médical de Royat','Royat','Santé',NULL,NULL,45.765,3.067,'#2BE090',1,0),
    (7,'Opticien des Dômes','Chamalières','Optique',NULL,NULL,45.770,3.076,'#00E0FF',1,0),
    (8,'Pharmacie d''Aubière','Aubière','Santé',NULL,NULL,45.739,3.118,'#2BE090',1,0),
    (9,'Coiffure de Chamalières','Chamalières','Beauté',NULL,NULL,45.768,3.072,'#F472B6',1,0),
    (10,'Maison du Terroir','Clermont-Ferrand','Commerce',NULL,NULL,45.776,3.085,'#F472B6',1,0),
    (11,'Atelier Carreau Design','Clermont-Ferrand','Design',NULL,NULL,45.773,3.099,'#A78BFA',1,0),
    (12,'Assurances du Puy-de-Dôme','Clermont-Ferrand','Assurance',NULL,NULL,45.780,3.096,'#2BE090',1,0),
    (13,'Primeur du Marché','Clermont-Ferrand','Alimentation',NULL,NULL,45.772,3.081,'#FBBF24',1,0),
    (14,'Mécanique Auvergne','Clermont-Ferrand','Automobile',NULL,NULL,45.768,3.094,'#00E0FF',1,0),
    (15,'Boutique du Centre-Ville','Clermont-Ferrand','Commerce',NULL,NULL,45.775,3.093,'#F472B6',1,0),
    (16,'Bâtiment Limagne','Clermont-Ferrand','Construction',NULL,NULL,45.761,3.104,'#FBBF24',1,0),
    (17,'Restaurant Authentique','Clermont-Ferrand','Restauration',NULL,NULL,45.769,3.088,'#FBBF24',1,0),
    (18,'Menuiserie de Gerzat','Gerzat','Artisan',NULL,NULL,45.828,3.117,'#FB923C',1,0),
    (19,'Restaurant Le Gerzat','Gerzat','Restauration',NULL,NULL,45.831,3.121,'#FBBF24',1,0),
    (20,'Garage Express Gerzat','Gerzat','Automobile',NULL,NULL,45.825,3.112,'#00E0FF',1,0),
    (21,'Assurances de Gerzat','Gerzat','Assurance',NULL,NULL,45.826,3.118,'#2BE090',1,0),
    (22,'Immobilier de Gerzat','Gerzat','Immobilier',NULL,NULL,45.824,3.115,'#A78BFA',1,0),
    (23,'Garage d''Aulnat','Aulnat','Automobile',NULL,NULL,45.782,3.168,'#00E0FF',1,0),
    (24,'Construction d''Aulnat','Aulnat','Construction',NULL,NULL,45.778,3.172,'#FBBF24',1,0),
    (25,'Électricien de Cébazat','Cébazat','Artisan',NULL,NULL,45.813,3.103,'#FB923C',1,0),
    (26,'Peinture Décor Riom','Riom','Artisan','Calendrier complet 2 mois après la mise en ligne','https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/portfolio-6.webp',45.893,3.113,'#FB923C',1,1),
    (27,'Agence Immobilière de Riom','Riom','Immobilier',NULL,NULL,45.897,3.119,'#A78BFA',1,0),
    (28,'Transport du Puy-de-Dôme','Pont-du-Château','Logistique',NULL,NULL,45.797,3.252,'#00E0FF',1,0),
    (29,'Centre Auto de Cournon','Cournon-d''Auvergne','Automobile',NULL,NULL,45.723,3.196,'#00E0FF',1,0),
    (30,'Steakhouse d''Aubière','Aubière','Restauration',NULL,NULL,45.745,3.115,'#FBBF24',1,0),
    (31,'Construction Issoire','Issoire','Construction',NULL,NULL,45.548,3.252,'#FBBF24',1,0),
    (32,'Plomberie Issoire','Issoire','Artisan',NULL,NULL,45.544,3.249,'#FB923C',1,0),
    (33,'Boutique Création Thiers','Thiers','Commerce',NULL,NULL,45.856,3.547,'#F472B6',1,0),
    (34,'Primeur de Cusset','Cusset','Alimentation',NULL,NULL,46.131,3.453,'#FBBF24',1,0),
    (35,'Primeur de Vichy','Vichy','Alimentation',NULL,NULL,46.128,3.427,'#FBBF24',1,0),
    (36,'Couvreur de la Creuse','La Souterraine','BTP',NULL,NULL,46.236,1.489,'#A78BFA',1,0),
    (37,'Artisan Peintre Pibrac','Pibrac','Artisan',NULL,NULL,43.637,1.286,'#FB923C',1,0),
    (38,'Paysagiste de Trévoux','Trévoux','Artisan',NULL,NULL,45.944,4.771,'#FB923C',1,0),
    (39,'Restauration Stéphanoise','Saint-Étienne','Restauration',NULL,NULL,45.440,4.387,'#FBBF24',1,0),
    (40,'Artisan du Bâti Loire','Saint-Étienne','Artisan',NULL,NULL,45.446,4.393,'#FB923C',1,0),
    (41,'Cabinet Conseil Lyon','Lyon','Conseil',NULL,NULL,45.748,4.847,'#A78BFA',1,0),
    (42,'Transport Rhône','Lyon','Logistique',NULL,NULL,45.762,4.831,'#00E0FF',1,0),
    (43,'Brasserie Lyon Centre','Lyon','Restauration',NULL,NULL,45.756,4.840,'#FBBF24',1,0),
    (44,'Startup Paris 75','Paris','Digital',NULL,NULL,48.872,2.352,'#00E0FF',1,0),
    (45,'Cabinet Paris 8','Paris','Conseil',NULL,NULL,48.877,2.308,'#A78BFA',1,0),
    (46,'Restaurant du Vieux Port','Marseille','Restauration',NULL,NULL,43.296,5.381,'#FBBF24',1,0),
    (47,'Commerce Marseille Sud','Marseille','Commerce',NULL,NULL,43.302,5.374,'#F472B6',1,0)`,
  `UPDATE realisations
   SET cover_image = REPLACE(cover_image, '/images/', 'https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/')
   WHERE cover_image LIKE '/images/%'`,
  /* ── Tarifs / Pricing ─────────────────────────────────────────────────────
     pricing_plans  : offre par service (prix modifiable depuis le dashboard)
     pricing_features: liste des inclus par plan (cascade delete)              */
  `CREATE TABLE IF NOT EXISTS pricing_plans (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    service      TEXT    NOT NULL,
    plan_name    TEXT    NOT NULL,
    ideal_for    TEXT    NOT NULL,
    price        TEXT    NOT NULL DEFAULT 'Sur devis',
    price_detail TEXT,
    is_highlight INTEGER NOT NULL DEFAULT 0,
    sort_order   INTEGER NOT NULL DEFAULT 0,
    is_published INTEGER NOT NULL DEFAULT 1,
    created_at   TEXT    NOT NULL DEFAULT (datetime('now')),
    UNIQUE(service, plan_name)
  )`,
  `CREATE TABLE IF NOT EXISTS pricing_features (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    plan_id      INTEGER NOT NULL,
    feature_text TEXT    NOT NULL,
    sort_order   INTEGER NOT NULL DEFAULT 0,
    UNIQUE(plan_id, feature_text),
    FOREIGN KEY(plan_id) REFERENCES pricing_plans(id) ON DELETE CASCADE
  )`,
  `INSERT OR IGNORE INTO pricing_plans (id,service,plan_name,ideal_for,price,price_detail,is_highlight,sort_order) VALUES
    (1,'hebergement','Essentiel',"Sites vitrine jusqu''à 20 pages",'Sur devis',NULL,0,1),
    (2,'hebergement','Pro','Sites vitrine et e-commerce actifs','Sur devis',NULL,1,2),
    (3,'hebergement','Business',"E-commerce et sites à fort trafic",'Sur devis',NULL,0,3),
    (4,'site-vitrine','Essentiel',"Site clé en main, jusqu''à 5 pages",'Dès 590 €','projet unique',0,1),
    (5,'site-vitrine','Pro',"Site complet, jusqu''à 12 pages",'Dès 1 300 €','projet unique',1,2),
    (6,'site-vitrine','Sur mesure','Projet complexe, fonctionnalités avancées','Sur devis',NULL,0,3),
    (7,'site-ecommerce','Boutique',"Catalogue jusqu''à 50 produits",'Dès 1 900 €','projet unique',0,1),
    (8,'site-ecommerce','E-commerce Pro','Catalogue étendu + marketing','Dès 2 900 €','projet unique',1,2),
    (9,'site-ecommerce','Sur mesure','Marketplace, B2B, intégrations','Sur devis',NULL,0,3),
    (10,'referencement-seo','Essentiel','Audit + optimisation on-page','Dès 190 €/mois','sans engagement',0,1),
    (11,'referencement-seo','Pro','Positionnement top 10 garanti','Dès 390 €/mois','sans engagement',1,2),
    (12,'referencement-seo','Autorité','Top 3 sur mots-clés ciblés','Dès 690 €/mois','sans engagement',0,3),
    (13,'google-ads','Starter','Budget pub 200–500 €/mois','290 €/mois','gestion campagne',0,1),
    (14,'google-ads','Business','Budget pub 500–2 000 €/mois','490 €/mois','gestion campagne',1,2),
    (15,'google-ads','Performance','Budget 2 000 €+/mois','Sur devis',NULL,0,3),
    (16,'reseaux-sociaux','Starter','1 réseau social, 8 posts/mois','290 €/mois','sans engagement',0,1),
    (17,'reseaux-sociaux','Pro','2 réseaux sociaux, 16 posts/mois','490 €/mois','sans engagement',1,2),
    (18,'reseaux-sociaux','Agence','3 réseaux sociaux, 24 posts/mois','890 €/mois','sans engagement',0,3)`,
  /* ── Estimateur de prix interactif ────────────────────────────────────────
     estimator_questions : questions configurables par service (admin)
     estimator_leads     : leads capturés (email + choix + plan recommandé)

     Le prix recommandé n'est PAS stocké ici — on lit directement la table
     pricing_plans (single source of truth). Seul un snapshot textuel est
     conservé dans estimator_leads pour traçabilité historique.            */
  `CREATE TABLE IF NOT EXISTS estimator_questions (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    service         TEXT    NOT NULL,
    question_key    TEXT    NOT NULL,
    question_label  TEXT    NOT NULL,
    question_help   TEXT,
    question_type   TEXT    NOT NULL DEFAULT 'radio',
    options_json    TEXT    NOT NULL DEFAULT '[]',
    is_required     INTEGER NOT NULL DEFAULT 1,
    sort_order      INTEGER NOT NULL DEFAULT 0,
    is_published    INTEGER NOT NULL DEFAULT 1,
    created_at      TEXT    NOT NULL DEFAULT (datetime('now')),
    UNIQUE(service, question_key)
  )`,
  `CREATE INDEX IF NOT EXISTS idx_estimator_questions_service ON estimator_questions(service, sort_order)`,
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
    lead_source       TEXT,
    referrer_url      TEXT,
    utm_campaign      TEXT,
    contacted_at      TEXT,
    notes             TEXT,
    created_at        TEXT    NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_estimator_leads_created ON estimator_leads(created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_estimator_leads_service ON estimator_leads(service)`,
  /* ── Contrats clients — MRR tracking (Agent 3 R2 + Agent 7 R1) ───────────
     Permet de calculer le MRR réel, l'ARPU, et d'activer le lifecycle N1→N3.
     Le champ delivered_at déclenche le template Resend post-livraison J+30.  */
  `CREATE TABLE IF NOT EXISTS client_contracts (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    client_name    TEXT    NOT NULL,
    contract_type  TEXT    NOT NULL DEFAULT 'one-shot' CHECK(contract_type IN ('one-shot','recurring')),
    service        TEXT,
    amount_monthly INTEGER,
    status         TEXT    NOT NULL DEFAULT 'active' CHECK(status IN ('active','paused','churned')),
    start_date     TEXT,
    delivered_at   TEXT,
    notes          TEXT,
    created_at     TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at     TEXT    NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_client_contracts_status ON client_contracts(contract_type, status)`,
  /* Seed des questions par défaut. Les options_json sont des arrays JSON
     ["1-5 pages","6-12 pages","13+ pages"]. La logique de classification
     (besoins → plan recommandé) est dans src/lib/estimator-classifier.ts. */
  `INSERT OR IGNORE INTO estimator_questions (id,service,question_key,question_label,question_help,question_type,options_json,sort_order) VALUES
    (1,'site-vitrine','pages_count','Combien de pages exactement ?','Une page = une section indépendante (Accueil, À propos, Services, Contact…). Saisissez le nombre estimé.','number','{"min":1,"max":100,"step":1,"default":5,"unit":"pages"}',1),
    (2,'site-vitrine','has_blog','Souhaitez-vous un blog intégré ?','Pour publier des articles régulièrement et améliorer votre SEO','radio','["Oui","Non"]',2),
    (3,'site-vitrine','has_analytics','Google Analytics + Google My Business optimisés ?','Pour mesurer votre trafic et apparaître dans la recherche locale','radio','["Oui","Non"]',3),
    (4,'site-vitrine','has_member_area','Voulez-vous un espace membre ou un espace client privé ?','Connexion utilisateur, contenu réservé, dashboard personnel','radio','["Oui","Non"]',4),
    (5,'site-vitrine','has_api_integrations','Intégrations à des outils tiers (CRM, ERP, paiement avancé) ?','API tierces, automatisations Make/Zapier, sync avec votre logiciel métier','radio','["Oui","Non"]',5),
    (6,'site-ecommerce','products_count','Combien de produits exactement ?','Estimez votre catalogue à terme (1ère année). Saisissez le nombre.','number','{"min":1,"max":5000,"step":1,"default":50,"unit":"produits"}',1),
    (7,'site-ecommerce','has_marketing','Email marketing + filtres de recherche avancée ?','Newsletters automatiques, recherche multi-critères, recommandations','radio','["Oui","Non"]',2),
    (8,'site-ecommerce','has_multi_payment','Plusieurs moyens de paiement (PayPal, Apple Pay, paiement en plusieurs fois) ?','Au-delà de la carte bancaire et Stripe basique','radio','["Oui","Non"]',3),
    (9,'site-ecommerce','has_erp','Connexion à un ERP, CRM ou PIM ?','Synchronisation automatique avec votre logiciel de gestion','radio','["Oui","Non"]',4),
    (10,'site-ecommerce','is_b2b','B2B, marketplace ou abonnements/paiements récurrents ?','Vente entre professionnels, plusieurs vendeurs, ou modèle subscription','radio','["Oui","Non"]',5),
    (11,'referencement-seo','keywords_count','Combien de mots-clés cibler exactement ?','Plus de mots-clés = plus de trafic potentiel. Saisissez le nombre visé.','number','{"min":1,"max":100,"step":1,"default":5,"unit":"mots-clés"}',1),
    (12,'referencement-seo','content_freq','Combien de contenus optimisés par mois ?','Articles de blog, fiches services, pages locales — moteur principal du SEO','radio','["1 contenu par mois","4 contenus par mois","8 contenus par mois"]',2),
    (13,'referencement-seo','needs_link_building','Stratégie de backlinks (link building) ?','Obtenir des liens depuis d''autres sites pour booster votre autorité','radio','["Oui","Non"]',3),
    (14,'referencement-seo','needs_pr','Relations presse digitale (RP) ?','Publications dans la presse en ligne pour gagner en notoriété','radio','["Oui","Non"]',4),
    (15,'referencement-seo','geo_scope','Périmètre géographique ciblé ?','Local = Auvergne / quelques départements ; National = France entière','radio','["Local","National"]',5)`,
  /* Force le passage aux questions type "number" si on re-init après un seed
     antérieur où elles étaient en "radio". Idempotent. */
  `UPDATE estimator_questions SET question_type='number',
    question_label='Combien de pages exactement ?',
    question_help='Une page = une section indépendante (Accueil, À propos, Services, Contact…). Saisissez le nombre estimé.',
    options_json='{"min":1,"max":100,"step":1,"default":5,"unit":"pages"}'
   WHERE service='site-vitrine' AND question_key='pages_count'`,
  `UPDATE estimator_questions SET question_type='number',
    question_label='Combien de produits exactement ?',
    question_help='Estimez votre catalogue à terme (1ère année). Saisissez le nombre.',
    options_json='{"min":1,"max":5000,"step":1,"default":50,"unit":"produits"}'
   WHERE service='site-ecommerce' AND question_key='products_count'`,
  `UPDATE estimator_questions SET question_type='number',
    question_label='Combien de mots-clés cibler exactement ?',
    question_help='Plus de mots-clés = plus de trafic potentiel. Saisissez le nombre visé.',
    options_json='{"min":1,"max":100,"step":1,"default":5,"unit":"mots-clés"}'
   WHERE service='referencement-seo' AND question_key='keywords_count'`,
  `INSERT OR IGNORE INTO pricing_features (plan_id,feature_text,sort_order) VALUES
    (1,"5 Go d''espace disque",1),(1,'SSL inclus',2),(1,'Sauvegardes hebdomadaires',3),(1,'Support email',4),(1,'1 compte email professionnel',5),
    (2,"20 Go d''espace disque",1),(2,'SSL premium',2),(2,'Sauvegardes quotidiennes',3),(2,'Support prioritaire',4),(2,'5 comptes email',5),(2,'Monitoring uptime 24h/24',6),(2,'Mises à jour incluses',7),
    (3,"50 Go d''espace disque",1),(3,'SSL premium EV',2),(3,'Sauvegardes temps réel',3),(3,'Support téléphonique',4),(3,'Emails illimités',5),(3,'CDN global',6),(3,'Rapports mensuels',7),
    (4,'Design responsive mobile-first',1),(4,'SEO on-page inclus',2),(4,'Formulaire de contact',3),(4,'3 révisions incluses',4),(4,'Mise en ligne incluse',5),
    (5,'Tout du plan Essentiel',1),(5,'Blog intégré',2),(5,'Google Analytics configuré',3),(5,'Google My Business optimisé',4),(5,'SSL + hébergement 1 an offert',5),(5,'5 révisions incluses',6),
    (6,'Architecture personnalisée',1),(6,'Espace membre / espace client',2),(6,"Intégrations e-commerce",3),(6,'Intégrations API tierces',4),(6,'Support dédié post-livraison',5),
    (7,'WooCommerce configuré',1),(7,'Paiement CB + Stripe',2),(7,'Gestion des stocks',3),(7,'Fiches produits optimisées SEO',4),(7,'Tunnel de commande optimisé',5),
    (8,'Tout du plan Boutique',1),(8,"Jusqu''à 500 produits",2),(8,'Filtres et recherche avancée',3),(8,'Email marketing intégré',4),(8,'Tableau de bord analytique',5),
    (9,'Architecture sur mesure',1),(9,'Gestion multi-boutiques',2),(9,'API ERP / CRM',3),(9,'Abonnements et paiements récurrents',4),(9,'Support prioritaire',5),
    (10,'Audit SEO complet',1),(10,'5 mots-clés ciblés',2),(10,'Optimisation on-page',3),(10,'Rapport mensuel',4),(10,'1 contenu optimisé/mois',5),
    (11,'Tout du plan Essentiel',1),(11,'15 mots-clés ciblés',2),(11,'Link building',3),(11,'4 contenus optimisés/mois',4),(11,'Google My Business inclus',5),(11,'Suivi positions hebdomadaire',6),
    (12,'Tout du plan Pro',1),(12,'30 mots-clés ciblés',2),(12,'Stratégie de contenu complète',3),(12,'8 contenus/mois',4),(12,'Relations presse digitale',5),(12,'Call mensuel stratégique',6),
    (13,'Campagne Search Google',1),(13,'2 groupes d''annonces',2),(13,'Rapport mensuel',3),(13,'Optimisation hebdomadaire',4),(13,'Suivi des conversions',5),
    (14,'Tout du plan Starter',1),(14,'Campagnes Display + Remarketing',2),(14,'5 groupes d''annonces',3),(14,'Optimisation bi-hebdomadaire',4),(14,'A/B testing annonces',5),
    (15,'Tout du plan Business',1),(15,'Shopping / YouTube / DemandGen',2),(15,'Stratégie full-funnel',3),(15,'Rapport temps réel',4),(15,'Account manager dédié',5),
    (16,'Community management',1),(16,'8 publications/mois',2),(16,'Création visuels',3),(16,'Réponse aux commentaires',4),(16,'Rapport mensuel',5),
    (17,'Tout du plan Starter',1),(17,'Stories / Reels inclus',2),(17,'Stratégie éditoriale',3),(17,'16 publications/mois',4),(17,'Campagnes organiques',5),
    (18,'Tout du plan Pro',1),(18,'Campagnes payantes incluses',2),(18,'Partenariats influenceurs locaux',3),(18,'24 publications/mois',4),(18,'Shooting photo mensuel',5),(18,'Rapport analytique détaillé',6)`,
];

// ALTER TABLE migrations — run individually after main batch (idempotent: ignore errors)
const MIGRATIONS = [
  `ALTER TABLE estimator_leads ADD COLUMN lead_source TEXT`,
  `ALTER TABLE estimator_leads ADD COLUMN referrer_url TEXT`,
  `ALTER TABLE estimator_leads ADD COLUMN utm_campaign TEXT`,
  `ALTER TABLE bookings ADD COLUMN lead_source TEXT`,
  `ALTER TABLE bookings ADD COLUMN referrer_url TEXT`,
  // stat_main/stat_sub : ADD first, then seed — errors ignored if already exist
  `ALTER TABLE realisations ADD COLUMN stat_main TEXT`,
  `ALTER TABLE realisations ADD COLUMN stat_sub TEXT`,
  `UPDATE realisations SET stat_main='Top 3', stat_sub='sur Google en 3 mois' WHERE id=1 AND stat_main IS NULL`,
  `UPDATE realisations SET stat_main='+280%', stat_sub='de devis depuis la refonte' WHERE id=2 AND stat_main IS NULL`,
  `UPDATE realisations SET stat_main='200+', stat_sub='avis positifs en ligne' WHERE id=3 AND stat_main IS NULL`,
  `UPDATE realisations SET stat_main='×4', stat_sub='leads qualifiés en 6 mois' WHERE id=4 AND stat_main IS NULL`,
  `UPDATE realisations SET stat_main='50+', stat_sub='commandes par mois' WHERE id=5 AND stat_main IS NULL`,
  `UPDATE realisations SET stat_main='2 mois', stat_sub='calendrier complet' WHERE id=26 AND stat_main IS NULL`,
];

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  const env = locals.runtime?.env;

  // 1) Auth en premier : un attaquant non authentifié ne doit rien apprendre
  // sur l'environnement (prod/dev) ni sur la config CSRF via les messages d'erreur.
  if (!await isAdmin(cookies, env)) return json({ error: 'Non autorisé' }, 401);

  // 2) CSRF defense-in-depth : vérifier l'origine sur cette route mutative
  if (!checkOrigin(request, env?.ALLOWED_ORIGINS)) {
    return json({ error: 'Origine non autorisée' }, 403);
  }

  // 3) Production guard : on refuse l'init/seed en prod sauf override explicite.
  // Le but est d'empêcher un accident (re-seed, écrasement) une fois en prod.
  // Pour migration légitime : poser temporairement ALLOW_DB_INIT_IN_PROD=1.
  const isProd = import.meta.env.PROD === true || env?.NODE_ENV === 'production';
  const overrideAllowed = env?.ALLOW_DB_INIT_IN_PROD === '1';
  if (isProd && !overrideAllowed) {
    return json(
      { error: 'init-db désactivé en production. Définir ALLOW_DB_INIT_IN_PROD=1 pour autoriser temporairement.' },
      403
    );
  }

  const db = env?.DB;
  if (!db) return json({ error: 'D1 non configuré — ajoutez le binding DB dans Cloudflare Pages.' }, 503);

  try {
    await db.batch(SCHEMA.map((sql) => db.prepare(sql)));
    // Run ALTER TABLE migrations individually — column-already-exists errors are safe to ignore
    for (const sql of MIGRATIONS) {
      try {
        await db.prepare(sql).run();
      } catch {
        // duplicate column name → migration already applied, continue
      }
    }
    return json({ success: true, message: 'Base de données initialisée avec succès.' });
  } catch (err) {
    logger.error('init_db_error', { error: err instanceof Error ? err.message : String(err) });
    return json({ error: 'Une erreur technique est survenue' }, 500);
  }
};
