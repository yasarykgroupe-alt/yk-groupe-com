---
name: Patchnotes — historique des versions livrées
description: Historique complet de toutes les fonctionnalités livrées, session par session
type: project
originSessionId: 3edf3fbb-22e1-411a-b79f-329e76f8829f
---
# Patchnotes — YK Groupe Platform

Format : `v[N] — YYYY-MM-DD — [MODULE] Description`

---

## v0.1 — Setup initial
- [SITE] Scaffolding Astro 5 + TypeScript strict + Tailwind CSS 4
- [SITE] Tokens design YK Groupe, Header/Footer, BaseLayout/PageLayout
- [SEO] Composants Seo.astro + JsonLd.astro
- [SITE] 15 pages marketing créées (accueil + inner pages)
- [SITE] Images WordPress intégrées (portfolio 1-6, about, logos)

## v0.2 — Thème Nuit + contenus réels
- [SITE] Thème Nuit dark/cyan appliqué sur tout le site
- [SITE] Téléphone réel 06 35 06 10 66
- [SITE] Mentions légales complètes (SARLU, SIRET, RCS, TVA)
- [SITE] 6 vrais avis Google hardcodés + badge live via Business Profile OAuth2 API

## v0.3 — Carte clients
- [MAP] Carte CSS/SVG self-hosted (zéro dépendance)
- [MAP] Migration vers Google Maps JS API thème sombre
- [MAP] 47 marqueurs colorés par secteur sur toute la France
- [MAP] fitBounds auto + card détail client au clic
- [MAP] Chargement lazy via IntersectionObserver

## v0.4 — Admin + CRUD réalisations
- [ADMIN] Slug sécurisé `/v9ex67b/` (remplace `/admin/`)
- [ADMIN] Dashboard complet : stats RDV, table réalisations, modal CRUD
- [ADMIN] Géocodage Nominatim (ville → lat/lng auto)
- [DB] Table `realisations` ajoutée au schéma D1
- [MAP] Carte dynamique : fetch `/api/clients` → fallback hardcodé
- [CONTACT] Tabs "Message" + "Prendre un RDV" avec ARIA roles
- [BOOKING] BookingCalendar extrait en composant réutilisable

## v0.5 — Audits sécurité + corrections
- [ADMIN] Bouton "Appliquer les migrations" toujours visible (fix D1_ERROR: no such table)
- [SEO] Suppression preload font avec hash variable (fix 404)
- [SITE] CSP : ajout nominatim.openstreetmap.org dans connect-src
- [ADMIN] Auth centralisée dans `src/lib/admin-auth.ts`
- [SITE] aria-haspopup="menu" (fix ARIA invalide)

## v0.6 — Seed DB + Maps key + SSR accueil
- [MAP] Fix clé Google Maps : lecture depuis runtime env (Cloudflare Workers) en priorité
- [DB] 47 clients seedés via INSERT OR IGNORE dans init-db (6 publiés + 41 carte-only)
- [SITE] index.astro → SSR + fetch 6 dernières réalisations depuis D1
- [PORTFOLIO] PortfolioTeaser : prop optionnelle `projects` avec fallback hardcodé

## v0.7 — Upload images R2
- [PORTFOLIO] Endpoint `POST /api/admin/upload` → Cloudflare R2
- [ADMIN] Modal réalisations : bouton "Choisir un fichier" + aperçu image + fallback URL
- [DB] Types R2Bucket + binding IMAGES dans env.d.ts
- ⏳ **Action requise** : créer bucket R2 `yk-images` + configurer binding IMAGES + R2_PUBLIC_URL

## v0.8 — Audits UI/UX + Accessibilité + Performance + SEO — 2026-04-26
- [SITE] **Audit UI/UX (4 cycles)** : mobile-first complet — touch targets ≥44px sur toutes les pages, grilles adaptatives, timeline responsive, cohérence nav desktop/mobile
- [BOOKING] Suppression page `/rendez-vous/` — fonctionnalité préservée dans onglet RDV de `/contact/`
- [SITE] **Audit accessibilité WCAG AA** : `--yk-text-muted` corrigé `#6B7390 → #5E6480` (ratio 5.46:1, conforme AA)
- [PERF] **Audit Lighthouse performance** :
  - Suppression Astro prefetch (`prefetch: false`) — élimine 2.88 KB `/_astro/page.js` du critical path
  - Tous les assets R2 déplacés vers `/images/` local (cache Cloudflare Pages long-lived, immutable)
  - `about-team.webp` : srcset physique @400w (9.7 KB) @800w (16.7 KB) via sharp resize local
  - `ClientLogos` : 8 → 6 items/rangée + grille statique réduite 16 → 8 items (DOM size réduit)
  - `TestimonialsGrid` : stars SVG → Unicode ★☆ (élimine SVG inline répétés)
- [SEO] `robots.txt` dynamique via endpoint Astro `src/pages/robots.txt.ts` (bypass injection Cloudflare AI Audit)
- [SEO] Sitemap filtre `/v9ex67b/` — pages admin exclues de l'indexation
- [PERF] Cache headers `/_astro/*`, `/images/*`, `/fonts/*` : `max-age=31536000, immutable`
- [PERF] `astro.config.mjs` : suppression `imageService: compile` (incompatible SSR) + `build.inlineStylesheets: 'always'`
- [SITE] COOP/CORP headers ajoutés dans `public/_headers`

## v0.9 — Blog + Landing pages locales + Audits 3 agents — 2026-04-27 — commit 2c8232b
- [BLOG] 6 articles créés (MDX + MD) : combien-coute, seo-local-clermont, google-ads-vs-seo, 7-signes-wordpress, site-vitrine-artisan, agence-web-clermont-guide
- [BLOG] `src/pages/blog/index.astro` + `src/layouts/BlogPostLayout.astro` + `src/content/config.ts`
- [BLOG] `BlogTeaser.astro` ajouté en homepage + lien Blog dans Header.astro
- [SITE] 5 landing pages locales créées : agence-web-riom, agence-web-issoire, agence-web-vichy, agence-web-thiers, agence-web-aubiere
- [PERF/BUILD] `export const prerender = true` ajouté sur 18 pages statiques (faq, notre-histoire, mentions-legales, politique-de-cookies, 404, 5 landing pages, pages services, hubs…)
- [PERF/BUILD] `imageService: 'compile'` réactivé dans astro.config.mjs (dans le bloc adapter cloudflare) → supprime warning sharp
- [SECURITE] api/admin/login.ts : timing attack corrigée → double-hash SHA-256
- [SECURITE] api/admin/realisations.ts : isSafeUrl() restreint à HTTPS uniquement
- [SEO] 12 corrections meta (titles, descriptions) dans articles blog + pages (Jean)
- [SEO] Liens internes ajoutés : notre-histoire, nos-realisations (Jean)
- [UI] 9 corrections UI/UX : CtaBand inline handlers → CSS, BookingCalendar 44px, hebergement-web badge contrast, About group fix, blog h2→h3, badges blog inline styles (Pierre)
- [AGENTS] Léa ajoutée dans agents.md (9ème membre de l'équipe)
- [RAPPORTS] Dossier reports/ créé : 3 premiers rapports d'audit (Pierre, Jean, Michel)

## v0.9.1 — Équipe agents élargie — 2026-04-27 — commit 2a880d8
- [AGENTS] Noélia ajoutée dans `agents.md` — experte images, pipeline en 2 phases : Phase 1 brief créatif (rapport pour humain), Phase 2 intégration optimisée (AVIF/WebP/LCP/CLS)
- [AGENTS] Christelle ajoutée dans `agents.md` — audit systématique de Noélia Phase 2, distingue corrections code (Noélia) vs visuels (humain), 2 listes séparées dans son rapport
- [AGENTS] Léa formalisée dans `agents.md` avec prompt de référence complet
- [WORKFLOW] Flux images intégré dans le flux standard : Noélia P1 → Humain → Noélia P2 → Christelle
- [WORKFLOW] Règle 11 ajoutée : `<Image>` Astro obligatoire, jamais `<img>` brut, AVIF+WebP, width/height stricts, alt descriptif

## v0.9.2 — Audit 8 cycles équipe + déploiement prod — 2026-04-27 — commit 1a76797
- [SEO] BlogPosting intégré dans @graph (suppression inline script, 29 pages × 1 JSON-LD)
- [SEO] hebergement-web.astro : OfferCatalog 3 plans dans @graph (doublon supprimé)
- [SEO] dateModified 6/6 articles blog + imageAlt z.string().min(10) Zod guard
- [SEO] 7 landings locales schema Service + areaServed (+ 2 nouvelles : Cournon, Chamalières)
- [A11Y] Token --yk-error créé (AAA light/dark : 6.93:1 / 8.94:1) — 14 occurrences text-red-* corrigées
- [A11Y] aria-live="assertive" + role="alert" sur #bkFormError BookingCalendar
- [A11Y] Boutons prev/next BookingCalendar : <span aria-hidden> + type="button"
- [RGPD] 87 anonymisations totales (init-db + ClientsMap + ClientLogos + PortfolioTeaser + nos-realisations + TestimonialsGrid)
- [SECURITE] rate limit /api/reviews (30 req/min/IP via KV fail-open)
- [SECURITE] UNIQUE INDEX bookings(date,time) dans schema.sql + init-db.ts batch
- [BUILD] Fix regex [-:.] dans upload.ts (Tailwind JIT arbitrary property trap → warning esbuild éliminé)
- [IMAGES] Migration <Image> Astro sur 7 composants/pages + src/assets/ (12 fichiers)
- [IMAGES] IMAGES-CHECKLIST.md créée (85 visuels documentés, 3 sprints Sprint 1 CRIT avant DNS)
- [AGENTS] 9 personnalités documentées agents.md + 2 nouvelles règles équipe (apprentissage rétroactif, audit post-correction)
- [PROD] **Déployé en prod** : yk-groupe.com (Cloudflare Pages) — build 6.48s, 33 routes, 0 warning

## v0.9.3-fix — Fix auth login checkOrigin — 2026-04-27 — commit 7dd95ba
- [SECURITE] `api/admin/login.ts` : suppression du check `checkOrigin` qui bloquait les connexions légitimes en production
- [BUG] Identifié : `Astro.redirect()` dans `AdminLayout.astro` ne propage pas le redirect à la page parente en Astro 5 SSR
- [FIX PARTIEL] Import `isAdmin` retiré du layout, check auth déplacé dans chaque page individuellement (7 fichiers)
- ⚠️ **FIX NON COMMITÉ** : `astro check` non exécuté avant interruption de session — commit en attente début session suivante

## v0.9.3 — Dashboard admin multi-pages — 2026-04-27 — commit ab7b69e
- [ADMIN] `src/layouts/AdminLayout.astro` créé — layout partagé toutes pages admin
  - Auth SSR centralisée (cookie yk_admin vérifié une seule fois dans le layout)
  - Sidebar 6 liens (index, réalisations, réservations, médias, avis, paramètres)
  - Focus trap JS natif pour la sidebar mobile
  - Dialog `<confirm-dialog>` accessible avec role="alertdialog" + aria-modal
  - color-scheme: dark forcé sur toutes les pages admin
- [ADMIN] `src/pages/v9ex67b/index.astro` — refactorisé de 915 → 130 lignes (vue d'ensemble KPIs)
- [ADMIN] `src/pages/v9ex67b/realisations/index.astro` — CRUD portfolio (table + modal)
- [ADMIN] `src/pages/v9ex67b/reservations/index.astro` — RDV + 3 onglets CSS (à venir / passés / planning)
- [ADMIN] `src/pages/v9ex67b/medias/index.astro` — galerie R2 + upload drag & drop
- [ADMIN] `src/pages/v9ex67b/avis/index.astro` — gestion avis clients
- [ADMIN] `src/pages/v9ex67b/parametres/index.astro` — maintenance BDD + bindings Cloudflare
- [QUALITE] Michel 97/100 · Alexia 9.3/10 · Pierre WCAG AA · Jeremy 0 onclick inline
- [TECHNIQUE] event delegation sur tableaux (pas de listeners par cellule)
- [TECHNIQUE] AbortSignal.timeout(5000) sur fetch admin (remplace setTimeout manuel)
- [SECURITE] auth SSR dans layout = 0 risque d'oubli sur une nouvelle page admin

## v0.9.4 — Audit SEO/UX 3 rounds + Analyse concurrentielle — 2026-05-02 — commits bbb573c, fe4519c, 400a431

### Round 1 (commit bbb573c) — 7 fichiers
- [A11Y] Header.astro : navigation clavier Tab (tabindex + focus management)
- [A11Y] Hero.astro : SVG décoratifs aria-hidden="true"
- [A11Y] BaseLayout.astro : sticky CTA mobile avec aria-label
- [SEO] agence-web-clermont-ferrand.astro : title tag dedup (mot-clé x2 éliminé)
- [SEO] mentions-legales.astro + politique-cookies.astro : keywords et meta enrichis
- [PERF] globals.css : body font-size 16px explicite (évite FOUT sur iOS)

### Round 2 (commit fe4519c) — 4 fichiers
- [A11Y] Services.astro : focus-visible outline fix (était inset invisible → offset-2 visible)
- [UX] Services.astro : label "HT" ajouté aux prix indicatifs
- [A11Y] Contact.astro : aria-describedby sur inputs + aria-invalid dans JS showError/clearErrors
- [SEO] reseaux-sociaux.astro : section zone géographique 8 communes Auvergne
- [UX] Process.astro : CTA "Démarrer l'étape 1 — Devis gratuit" post-grille

### Round 3 (commit 400a431) — 3 fichiers
- [A11Y] FAQ.astro : aria-hidden synchronisé avec data-hidden sur les groupes de questions
- [A11Y] Contact.astro : focus management tab switch (panelMsg/panelRdv.focus() après switchTab)
- [A11Y] Process.astro : aria-label explicite sur chaque step card (Étape N sur 4 : Titre — Durée)

### Analyse concurrentielle (session 2026-05-02)
- 62 pages analysées · 11 mots-clés · 5 tops Google sondés en direct
- Découverte : 0/62 concurrents utilisent JSON-LD Schema.org correctement
- Scores moyens concurrents : SEO 5,8/10 · UX 6,2/10 vs YK 9,2/10 · 9,3/10
- Rapport complet → `competitive_analysis.md`

## v0.9.5 — Audit responsive complet mobile/tablet — 2026-05-02 — commit 7f407f8

### Corrections (22 fichiers, 3 rounds)
- [PERF] tailwind.config.ts : hero-xl 36px (breakpoint intermédiaire sm) + hero-lg 52px
- [RESP] Hero.astro : min-h 100svh mobile / 100dvh sm+ (clavier iOS), H1 text-hero-xl sm
- [RESP] CtaBand.astro : padding mobile px-5 (évite overflow 320px), flex-col → flex-row md
- [RESP] PageLayout.astro : padding header responsive pb-12→lg:pb-20, pt-8→lg:pt-14
- [RESP] Footer.astro : grid 3-col md (élimine col orpheline tablette 768-1023px)
- [RESP] About.astro : aspect ratio md:aspect-[1/1] (adapté 2-col à 768px)
- [RESP] Services.astro : grille inclus sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6
- [RESP] BlogPostLayout.astro : widths image [360,640,864,1200] responsive
- [RESP] Contact.astro : Turnstile data-size=flexible + overflow-hidden, grid md intermédiaire
- [RESP] FAQ.astro : catégories overflow-x-auto mobile (scroll horizontal, plus de coupure)
- [RESP] notre-histoire.astro : image widths [400,600,900,1200], timeline max-w, valeurs sm:grid-cols-2
- [RESP] nos-realisations.astro : grilles sm:grid-cols-2 projets + témoignages
- [RESP] Header.astro : mobile menu max-h-[calc(100svh-68px)] overflow-y-auto
- [RESP] creation-de-site-internet/index.astro : grilles features sm: + process md:
- [RESP] site-vitrine.astro + site-e-commerce.astro : features sm:, process md:, inclus md:
- [RESP] hebergement-web.astro : features sm:grid-cols-2 lg:grid-cols-3
- [RESP] strategie-digitale/index.astro : features sm:, process md:
- [RESP] google-ads.astro : process md:grid-cols-2
- [RESP] referencement-seo.astro : process md:grid-cols-2 md:items-center
- [RESP] reseaux-sociaux.astro : services md:grid-cols-2
- [RESP] agence-web-clermont-ferrand.astro : services sm:grid-cols-2, why md:grid-cols-2

## v0.9.6 — Sprint post-audit — 2026-05-03 — commits d8ae26e→defe4cc

- [REFACTO] `FaqAccordion.astro` créé — composant partagé, 7 pages refactorisées (~455 lignes supprimées)
- [A11Y] `AdminLayout.astro` : prop `pageTitle` + `<h1>` injecté — toutes les pages admin ont un H1
- [SEO] 14 images OG branded générées (`scripts/generate-og.mjs`, 1200×630, rouge+noir YK) — plus de fallback `default.jpg`
- [SITE] `notre-histoire.astro` : portrait fondateur servi depuis R2 CDN (`photo-portrait-yk.jpg`) — import Astro supprimé
- [A11Y] `notre-histoire.astro` : badges fondateur texte blanc sur fond sombre (contraste WCAG)
- [BUILD] `faq.astro` : fix Rollup (`return` module-level → guard dans `if(input)` block)
- [UX] `contact.astro` : `focus({ preventScroll: true })` — déjà corrigé lors de la session précédente

## v1.0-rc — Estimateur de prix + Perf LCP — 2026-05-04 — commits 1118e39→68b1a50

### [ESTIMATEUR] Outil estimation interactif (nouveau module complet)
- `PriceEstimator.astro` (1 075 lignes) : tunnel multi-étapes, 3 services, modèle mathématique
- `/estimer-mon-projet.astro` : page publique, SEO complet, pré-sélection via `?service=` (client-side)
- `/v9ex67b/estimator/index.astro` : admin — liste leads, CRUD
- `estimator-classifier.ts` : logique pricing + classification
- `/api/estimator/lead.ts` (711 lignes) : Turnstile fail-closed, Zod, D1, Resend
- `/api/estimator/questions.ts` : questions dynamiques depuis D1
- `/api/admin/estimator-leads.ts` : CRUD leads admin
- `EstimatorBanner.astro` : CTA banner sur pages services
- Footer CTA estimateur + lien plan du site
- **Email templates** bulletproof (dark mode Gmail, logo brand bleu, mobile)
- **Prix harmonisés** : source unique DB (590 € vitrine / 990 € e-comm / 590 €/mois SEO)
- **Turnstile fail-closed** : bypassable → corrigé (estimateur + audit)

### [AUDIT] Flow async refacto
- `/api/audit.ts` supprimé → `/api/audit/init.ts` + `/api/audit/save.ts` (audits >30s supportés)

### [PERF] Fix LCP critique
- `inlineStylesheets: 'always'` : CSS inlinés dans `<head>` — élimine 780ms render-blocking
- HTML brut : 102 KB → 170 KB (CSS inline — acceptable, gzipé < 40 KB)
- Sticky CTA CLS : `translate-y` → `opacity + pointer-events` (CLS ~0.10 → ~0.01)
- `ClientsMap` : rootMargin 400px → 200px
- `TestimonialsGrid` : Trustindex injecté à la visibilité (IntersectionObserver)
- Preconnects conditionnels (zéro préconnexion inutile sur pages sans Maps/Trustindex)
- `rAF` throttle sur scroll listener sticky CTA
- PSI avant : LCP 4.6s ❌ — après fix : à re-mesurer

### [A11Y] Correctifs globaux (session c365acf)
- `@media (prefers-reduced-motion: reduce)` universel dans globals.css
- `SeoAuditTool` : `role="status"` + `aria-live="polite"` sur résultats
- Tailwind : fix `bg-yk-accent` (CSS invalide → transparent) + cast type fonction couleur

### [FIX TAILWIND] 2 bugs Tailwind/CSS
- `bg-yk-accent` affiché transparent (CSS color function invalide)
- Cast TypeScript sur la fonction de couleur `yk-accent`

## v0.9.7 — Fix scroll RDV — 2026-05-04 — commit 04b75b2

- [UX] `BookingCalendar.astro` : suppression `window.scrollTo()` dans `onSlotSelect` — plus de saut en haut de page lors du choix d'un créneau
- [UX] `BookingCalendar.astro` : suppression `scrollIntoView()` dans `btnChangeCreneau` — plus de scroll au retour calendrier
- Focus `{ preventScroll: true }` conservé pour l'accessibilité clavier

## v1.0.1 — Fix estimateur INSERT D1 — 2026-05-04 — commits 7ca9bcc, 1662a0e

- [BUG] `lead.ts` : `meta.changes` peut être `undefined` sur D1 preview → faux négatif `leadSaved = false` alors que la ligne était insérée. Supprimé : `leadSaved = true` si `.run()` ne throw pas.
- [BUG] `estimator-table-init.ts` : `CREATE TABLE IF NOT EXISTS` ne mettait pas à jour le schéma existant (table créée avec schéma v1, sans `total_raw` etc.). Fix : `PRAGMA table_info()` + `ALTER TABLE ADD COLUMN` pour les colonnes manquantes. Idempotent.
- [DEBUG] `PriceEstimator.astro` : badge orange dans l'écran résultat si `leadSaved === false` — affiche le message d'erreur D1 exact sans DevTools.
- [DIAGNOSTIC] Erreur identifiée par le user : `D1_ERROR: table estimator_leads has no column named total_raw`. Root cause : init-db avait créé la table avant que les colonnes numériques soient ajoutées au schéma.

---

## À venir (voir roadmap.md)
- v0.10 — Toasts snackbar, DOM update partiel après édition, tests tabindex tables
- v0.11 — Pages services enrichies (contenu long SEO 800-1200 mots) + Lighthouse 100 + visuels Sprint 1
- v0.12 — [JEAN] Offer+priceSpecification services, maillage hub↔landing, /devis-*/, /audit-seo-gratuit/
- v1.0 — Lighthouse 100/100/100/100 + Switch domaine DNS prod yk-groupe.com + visuels complets
