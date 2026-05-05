---
name: Carte des modules — identifiants et fichiers
description: Référence de tous les modules/sections du projet avec leurs fichiers et statuts
type: project
originSessionId: 3edf3fbb-22e1-411a-b79f-329e76f8829f
---
# Modules du projet YK Groupe

Chaque module a un identifiant court. Pour travailler sur un module spécifique, le mentionner dans le prompt : ex. "travaille sur [ADMIN]".

---

## [SITE] — Site public (pages marketing)
**Statut** : ✅ En ligne (v2.yk-groupe.com)
**Pages** :
- `src/pages/index.astro` — Accueil (SSR, fetch 6 dernières réalisations)
- `src/pages/notre-histoire.astro`
- `src/pages/nos-realisations.astro` — (SSR, fetch toutes réalisations publiées)
- `src/pages/contact.astro` — (SSR, tabs Message + RDV)
- `src/pages/faq.astro`
- `src/pages/mentions-legales.astro`
- `src/pages/politique-de-cookies.astro`
- `src/pages/404.astro`
- `src/pages/creation-de-site-internet/index.astro`
- `src/pages/creation-de-site-internet/site-vitrine.astro`
- `src/pages/creation-de-site-internet/site-e-commerce.astro`
- `src/pages/creation-de-site-internet/hebergement-web.astro`
- `src/pages/strategie-digitale/index.astro`
- `src/pages/strategie-digitale/referencement-seo.astro`
- `src/pages/strategie-digitale/google-ads.astro`
- `src/pages/strategie-digitale/reseaux-sociaux.astro`
**Composants clés** : `Header.astro`, `Footer.astro`, `Hero.astro`, `Services.astro`, `About.astro`, `Process.astro`, `CtaBand.astro`, `FaqTeaser.astro`, `TestimonialsGrid.astro`, `ClientLogos.astro`
**Layout** : `src/layouts/PageLayout.astro` → `BaseLayout.astro`
**Note** : page `/rendez-vous/` supprimée — fonctionnalité dans `/contact/` tab RDV

---

## [ADMIN] — Dashboard administrateur
**Statut** : ✅ Multi-pages (v0.9.3 — commit ab7b69e — session dashboard 2026-04-27)
**URL** : `/v9ex67b/` (slug sécurisé) — login : `/v9ex67b/login/`
**Layout partagé** : `src/layouts/AdminLayout.astro`
- Auth SSR centralisée (cookie `yk_admin` vérifié une seule fois dans le layout)
- Sidebar 6 liens avec indicateur page active
- Focus trap JS natif pour la sidebar mobile
- Dialog `<confirm-dialog>` avec role="alertdialog" + aria-modal (WCAG AA)
- color-scheme: dark forcé, zéro onclick inline (event delegation)
**Pages** :
- `src/pages/v9ex67b/index.astro` — Vue d'ensemble KPIs (refactorisé 915→130 lignes)
- `src/pages/v9ex67b/login.astro` — Formulaire de connexion
- `src/pages/v9ex67b/realisations/index.astro` — CRUD portfolio (table + modal)
- `src/pages/v9ex67b/reservations/index.astro` — RDV + 3 onglets CSS (à venir / passés / planning)
- `src/pages/v9ex67b/medias/index.astro` — Galerie R2 + upload drag & drop
- `src/pages/v9ex67b/avis/index.astro` — Gestion avis clients
- `src/pages/v9ex67b/parametres/index.astro` — Maintenance BDD + statut bindings Cloudflare
**Patterns techniques** :
- event delegation sur tous les tableaux (pas de listener par ligne)
- `AbortSignal.timeout(5000)` sur fetch (remplace setTimeout manuel)
- `aria-busy="true"` sur les zones en chargement
**Auth** : cookie `yk_admin` = `ADMIN_TOKEN` (secret Cloudflare)
**SEO** : exclu du sitemap.xml + X-Robots-Tag: noindex sur les routes admin
**Points résiduels Jeremy** : DOM update partiel après édition · toasts snackbar · tabindex tables breakpoints

---

## [MAP] — Carte clients Google Maps
**Statut** : ✅ Fonctionnel (clé configurée dans Cloudflare)
**Fichiers** :
- `src/components/sections/ClientsMap.astro`
- `src/pages/api/clients.ts` — endpoint public GET
**Fonctionnement** : charge `/api/clients` (D1) → fallback 47 hardcodés si DB vide
**Condition affichage** : `show_on_map=1` + `lat/lng` renseignés
**Clé** : `PUBLIC_GOOGLE_MAPS_API_KEY` (runtime env Cloudflare)

---

## [BOOKING] — Système de réservation RDV
**Statut** : ✅ Fonctionnel
**Fichiers** :
- `src/components/sections/BookingCalendar.astro` — widget calendrier réutilisable
- `src/pages/contact.astro` — tab "Prendre un RDV" (BookingCalendar intégré)
- `src/pages/api/slots.ts` — créneaux disponibles
- `src/pages/api/book.ts` — création RDV
- `src/pages/api/cancel.ts` — annulation RDV (lien email)
- `src/pages/api/admin/availability.ts` — gestion dispo admin
- `src/pages/api/admin/cancel-booking.ts` — annulation admin
**DB tables** : `bookings`, `availability`, `blocked_dates`, `settings`
**Note** : page `/rendez-vous/` supprimée — accès uniquement depuis `/contact/` onglet RDV

---

## [PORTFOLIO] — Réalisations clients
**Statut** : ✅ Fonctionnel
**Fichiers** :
- `src/components/sections/PortfolioTeaser.astro` — 6 dernières sur accueil (prop optionnelle `projects`)
- `src/pages/nos-realisations.astro` — toutes les réalisations publiées
- `src/pages/api/admin/realisations.ts` — CRUD admin (GET/POST/PUT/DELETE)
- `src/pages/api/admin/upload.ts` — upload image vers R2
**DB table** : `realisations`
**Conditions affichage** : `is_published=1` (nos-realisations) / `is_published=1 AND cover_image IS NOT NULL` (accueil, LIMIT 6)
**Seed** : 47 clients pré-seedés (6 publiés avec cover_image, 41 carte-only avec is_published=0)
**R2** : code prêt, ⏳ configuration Cloudflare manquante (bucket yk-images + binding IMAGES)

---

## [CONTACT] — Formulaire de contact
**Statut** : ✅ Fonctionnel
**Fichiers** :
- `src/pages/contact.astro` — tabs Message + RDV
- `src/pages/api/contact.ts` — validation Zod + Turnstile + Resend
**Intégrations** : Resend (email), Cloudflare Turnstile (anti-spam)

---

## [LOCAL] — Landing pages locales
**Statut** : ✅ Créées (v0.9 — 2026-04-27) — schema à corriger (CRITIQUE)
**Pages** :
- `src/pages/agence-web-riom.astro` — prerender=true, schema WebPage ⚠️ → doit être Service
- `src/pages/agence-web-issoire.astro` — idem
- `src/pages/agence-web-vichy.astro` — idem
- `src/pages/agence-web-thiers.astro` — idem
- `src/pages/agence-web-aubiere.astro` — idem
- À créer : `agence-web-cournon-dauvergne.astro` + `agence-web-chalieres.astro`
**Pattern** : FAQ locale + CTA + maillage interne vers services
**SEO** : scores 75-76/100 actuellement — amélioration attendue après schema Service + areaServed

---

## [SEO] — SEO & Schema.org
**Statut** : ✅ Implémenté
**Fichiers** :
- `src/components/seo/Seo.astro` — title, meta, OG, canonical
- `src/components/seo/JsonLd.astro` — Schema.org JSON-LD
- `src/lib/seo.ts` — type SeoFrontmatter
- `src/pages/robots.txt.ts` — robots.txt dynamique (SSR, bypass Cloudflare AI Audit)
**Pattern** : chaque page déclare un objet `frontmatter: SeoFrontmatter` passé au layout
**Sitemap** : `@astrojs/sitemap` — filtre `/v9ex67b/` automatiquement

---

## [DB] — Base de données Cloudflare D1
**Statut** : ✅ Configurée
**Binding** : `DB` dans Cloudflare Pages
**Tables** : `availability`, `blocked_dates`, `bookings`, `settings`, `realisations`
**Migration** : `POST /api/admin/init-db` (bouton "Appliquer les migrations" dans [ADMIN])
**Fichier** : `src/pages/api/admin/init-db.ts`

---

## [API] — Endpoints publics
**Statut** : ✅ Fonctionnels
- `GET /api/clients` — clients carte (public)
- `GET /api/slots?date=YYYY-MM-DD` — créneaux dispo (public)
- `POST /api/book` — créer RDV (public)
- `GET /api/cancel?token=xxx` — annuler RDV (public, par token)
- `POST /api/contact` — envoyer message (public)
- `GET /api/reviews` — avis Google (public)
- `POST /api/admin/upload` — upload image R2 (admin)
- `GET|POST|PUT|DELETE /api/admin/realisations` — CRUD réalisations (admin)
- `POST /api/admin/init-db` — migrations BDD (admin)
- `GET|POST /api/admin/availability` — disponibilités (admin)
- `POST /api/admin/login` — connexion admin
- `POST /api/admin/logout` — déconnexion admin
- `POST /api/admin/cancel-booking` — annuler RDV (admin)

---

## MODULES PLANIFIÉS

### [BLOG] — Blog Content Collections
**Statut** : ✅ LIVRÉ (v0.9 — 2026-04-27)
- Content Collections Astro (MDX + MD) + Zod strict (`src/content/config.ts`)
- Pages `/blog/` + `/blog/[slug]/` + `BlogPostLayout.astro`
- 6 articles publiés + BlogTeaser en homepage + lien Header
- Schema.org BlogPosting : ⚠️ hors @graph (script inline — à corriger CRITIQUE)

### [CRM] — CRM léger leads
**Statut** : 🔴 PLANIFIÉ (priorité basse)
- Stockage soumissions contact dans D1
- Interface admin qualification leads
- Statuts pipeline

### [CLIENT] — Espace client
**Statut** : 🔴 PLANIFIÉ (priorité basse)
- Portail suivi projets + factures
- Auth par token email

### [DEVIS] — Système devis automatisé
**Statut** : 🔴 PLANIFIÉ (priorité basse)
- Formulaire qualification → PDF devis → Resend
