---
name: État du projet — YK Groupe Platform
description: État actuel du projet, décisions clés, contexte général
type: project
originSessionId: 3edf3fbb-22e1-411a-b79f-329e76f8829f
---
## Contexte
Refonte complète de yk-groupe.com (WordPress/Avada → Astro 5 full code).
Site vitrine premium d'agence digitale YK Groupe, cible TPE/PME Auvergne.
CA ~100-200k€/an, ~100 projets/an. Stack 100% Cloudflare (décision validée 2026-04-26).

## État actuel : v1.0-rc (estimateur + perf LCP — 2026-05-04 — commit 68b1a50)
- Site public : ✅ **DÉPLOYÉ EN PROD** sur yk-groupe.com — commit 1a76797 (2026-04-27)
- Admin dashboard : ✅ **REFAIT en multi-pages** — commit ab7b69e — 915→130 lignes (index), AdminLayout partagé
- Architecture admin : `AdminLayout.astro` (auth SSR centralisé, sidebar 6 sections, focus trap, dialog confirm accessible)
- Sections admin : index (vue d'ensemble) · realisations · reservations (3 onglets CSS) · medias (galerie R2 drag&drop) · avis · parametres
- Base de données D1 : ✅ 47 clients seedés, UNIQUE INDEX bookings(date,time) ajouté
- Upload R2 : ⏳ code prêt + skip gracieux local, configuration Cloudflare manquante
- Blog : ✅ 6 articles + BlogTeaser + nav + BlogPosting dans @graph (CRIT fixé)
- Landing pages locales : ✅ 7 pages (Riom, Issoire, Vichy, Thiers, Aubière, Cournon, Chamalières)
- Schema.org : ✅ 29 pages, 1 @graph par page, 0 doublon JSON-LD, Service schema 7 landings
- WCAG AA : ✅ token --yk-error (AAA light/dark), 0 text-red-* résiduel
- RGPD : ✅ 87 anonymisations complètes (6 fichiers publics couverts)
- Score audit dashboard : Michel 97/100, Alexia 9.3/10, Pierre WCAG AA, Jeremy 0 onclick inline
- npx astro check : **0/0/0 sur 92 fichiers** (avant refacto dashboard)
- npm run build : **OK 6.48s, 33 routes, sitemap 29 URLs**
- Switch domaine DNS prod : ⏳ pas encore fait (site live Cloudflare Pages, DNS à repointer)
- IMAGES-CHECKLIST.md : ✅ créée (85 visuels, 3 sprints documentés)
- Équipe agents : ✅ 10 membres + 9 personnalités documentées dans agents.md

## Décisions architecturales
- **100% Cloudflare** pour tout (Pages + D1 + R2 + Workers) — décision définitive 2026-04-26
- Astro 5 SSR via @astrojs/cloudflare adapter
- `export const prerender = true` **obligatoire** sur toutes les pages statiques
- `imageService: 'compile'` dans le bloc adapter cloudflare (pas au root)
- Prefetch Astro désactivé — élimine `/_astro/page.js` du critical path
- robots.txt dynamique (SSR endpoint) — bypass Cloudflare AI Audit
- Timing attack admin corrigée : double-hash SHA-256 sur comparaison password
- `isSafeUrl()` : HTTPS uniquement (plus d'HTTP)
- checkOrigin sur 9 routes admin POST/PUT/DELETE — vérifié 9/9
- Trap Tailwind JIT : patterns `[char1:char2]` (regex JS) = arbitrary properties — éviter

## Problèmes non résolus (après session dashboard)
- **Action Yasar CRIT** : activer UNIQUE INDEX prod (ALLOW_DB_INIT_IN_PROD=1 → POST /v9ex67b/api/admin/init-db/ → retirer la var)
- **Visuels Yasar bloquants** : IMAGES-CHECKLIST.md Sprint 1 (12 visuels humains) avant bascule DNS publique
- **Doublons public/images ↔ src/assets** : 10 fichiers .webp (330 KB), arbitrage Yasar
- **Lighthouse Performance** : ~85-90 → cible 100 (LCP hero, CLS vérification)
- **Jeremy résiduels (non-bloquants)** :
  - `window.location.reload()` après édition réalisation → DOM update partiel serait mieux
  - Toasts snackbar auto-disparaissants pour les succès non-destructifs
  - Tables larges : `tabindex="0"` ajouté mais pas encore testé sur tous les breakpoints
- **Bindings Cloudflare** : D1 `DB`, KV `RATE_LIMIT`, R2 `IMAGES` + `R2_PUBLIC_URL` à confirmer actifs en prod

## Session 2026-05-04 — Estimateur de prix + Perf LCP (v1.0-rc — commits 1118e39→68b1a50)

### Nouveaux modules livrés
- **`/estimer-mon-projet/`** : page publique estimateur de prix (`prerender=true`, SEO complet, query string `?service=` côté client)
- **`PriceEstimator.astro`** (1 075 lignes) : tunnel multi-étapes (3 services : vitrine/e-comm/SEO), modèle mathématique, envoi email via Resend, leads stockés D1
- **`EstimatorBanner.astro`** : banner CTA vers l'estimateur, intégrée sur les pages services
- **`/v9ex67b/estimator/index.astro`** : admin estimator — liste des leads reçus, CRUD
- **`/api/estimator/lead.ts`** (711 lignes) : endpoint principal (validation Zod, Turnstile fail-closed, D1 insert, Resend)
- **`/api/estimator/questions.ts`** : questions dynamiques depuis D1
- **`/api/admin/estimator-leads.ts`** : CRUD admin leads
- **`estimator-classifier.ts`** : logique de classification et de pricing
- **Audit tool refacto** : `/api/audit.ts` → `/api/audit/init.ts` + `/api/audit/save.ts` (flow async, audits >30s supportés)
- **Footer CTA estimateur** + lien dans plan du site
- **Email templates** bulletproof (dark mode Gmail, mobile, logo brand)
- **Prix harmonisés** : source unique DB (590 € / 990 € / 590 €/mois selon service)
- **Turnstile fail-closed** sur estimator + audit (était bypassable)

### Perf LCP (critique corrigée)
- PSI réelle 2026-05-04 : LCP 4.6s ❌ → fix appliqué
- `inlineStylesheets: 'always'` dans astro.config.mjs : CSS Astro inlinés dans `<head>`, plus de request chain bloquante (−780ms render-blocking)
- Preconnects conditionnels (seulement si Maps/Trustindex présents sur la page)
- Sticky CTA : `translate-y` → `opacity + pointer-events` (CLS ~0.10 → ~0.01)
- `ClientsMap` : IntersectionObserver rootMargin 400px → 200px
- `TestimonialsGrid` : Trustindex script CDN injecté à la visibilité (IntersectionObserver)
- `rAF` sur scroll listener sticky CTA (throttle)
- **Note** : HTML brut est passé de 102 KB → 170 KB (CSS inline) — à surveiller sur mobile

### A11y (session c365acf)
- `@media (prefers-reduced-motion: reduce)` global universel dans globals.css (yk-particle, yk-aurora, orb-drift, hero-fade-in)
- `SeoAuditTool` : `role="status"` + `aria-live="polite"` + `aria-atomic="true"` sur zone résultats
- `astro check` : 0 erreurs / 0 warnings / 3 hints sur 125 fichiers

### Action manuelle CRITIQUE post-déploiement
- **Init DB estimateur** : aller sur `/v9ex67b/parametres/` → "Init DB" pour créer `estimator_questions` + `estimator_leads` et seeder les 15 questions. L'estimateur ne fonctionnera pas sans ça.

## Session 2026-05-09 — Fix scroll BookingCalendar

- `BookingCalendar.astro` : suppression `window.scrollTo()` dans `onSlotSelect` + `scrollIntoView()` dans `btnChangeCreneau` — plus de saut de page lors de la sélection d'un créneau RDV
- `focus({ preventScroll: true })` conservé pour l'accessibilité
- Commit `04b75b2`, pushé sur `main` → déploiement Cloudflare Pages auto

## Items livrés depuis dernière mémoire (d8ae26e → 04b75b2)
- ✅ **FaqAccordion.astro** — composant partagé, 7 pages refactorisées (-455 lignes)
- ✅ **H1 AdminLayout** — prop `pageTitle` + `<h1>` injecté sur toutes les pages admin
- ✅ **14 images OG dédiées** — script `scripts/generate-og.mjs`, plus de fallback `default.jpg`
- ✅ **Portrait fondateur depuis R2** — `photo-portrait-yk.jpg` sur `notre-histoire.astro`
- ✅ **Fix auth admin** — `isAdmin` guard dans chaque page (10 pages), `AdminLayout` commenté
- ✅ **Fix scroll RDV** — sélection créneau sans saut de page

## Note auth admin (résolu)
Fix auth `isAdmin` dans chaque page admin : ✅ déjà en place dans le code — `AdminLayout.astro` a le commentaire explicatif, toutes les pages ont leur guard individuel.

## Session 2026-05-02 — Audit responsive mobile/tablet (v0.9.5)

### Corrections livrées (22 fichiers, commit 7f407f8)
- tailwind.config.ts : hero-xl 36px + hero-lg 52px
- Hero : 100svh mobile / 100dvh sm+, H1 text-hero-xl intermédiaire
- CtaBand : padding mobile px-5, flex-col→flex-row md
- PageLayout : padding responsive pb-12→lg:pb-20
- Footer : grid md:grid-cols-[2fr_1fr_1fr] (élimine orpheline)
- About : aspect ratio md:aspect-[1/1]
- Services : inclus sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6
- Contact : Turnstile data-size=flexible, grid md intermédiaire
- FAQ : catégories overflow-x-auto mobile
- notre-histoire : widths image, valeurs sm:grid-cols-2
- nos-realisations : grilles sm:grid-cols-2
- 8 pages services/hubs : features sm: + process md: breakpoints ajoutés

## Session 2026-05-02 — Audit SEO/UX 3 rounds + Analyse concurrentielle réelle

### Corrections livrées (3 rounds d'audit)
- **Round 1** (commit bbb573c) : Header tab key nav, Hero SVG aria-hidden, BaseLayout sticky CTA, title agence-web-CF dedup, mentions-légales + politique-cookies keywords, body font-size globals.css
- **Round 2** (commit fe4519c) : Services focus-outline fix, prix "HT" label, Contact aria-describedby + aria-invalid, réseaux-sociaux zone géo 8 communes, Process CTA post-grid
- **Round 3** (commit 400a431) : FAQ aria-hidden groups synchro, Contact tab focus management, Process step aria-labels explicites

### Scores finaux atteints
- SEO : **9,2/10** (plafond technique — le reste = autorité domaine, avis Google, temps)
- UX : **9,3/10** (plafond technique — le reste = visuels réels, portfolio étoffé)
- Branche : **à jour avec origin/main** (pas de commit en attente)

### Analyse concurrentielle réelle (62 pages, 11 KW, mai 2026)
- Voir `competitive_analysis.md` pour le rapport complet
- **Découverte clé** : 0/62 pages concurrentes utilisent JSON-LD Schema.org — avantage structurel YK unique sur tout le marché CLF
- Résultats par niche : voir fichier dédié

## Session 2026-05-03 — Global re-audit + fix loop (v0.9.6)

### Résumé de session
- 6 rounds de correctifs (commits bdee115 → 5544564) + 7 rounds d'audits sur 26+ fichiers
- 28+ fichiers modifiés, 6 commits appliqués
- Score global : **~55.3/70 (79%) → ~63.1/70 (90.1%)**

### Scores finaux par fichier (post tous correctifs)

**Pages publiques**
| Fichier | Score |
|---|---|
| index.astro | 60/70 |
| notre-histoire.astro | 63/70 |
| creation-de-site-internet/index.astro | 62/70 |
| creation-de-site-internet/site-vitrine.astro | 62/70 |
| creation-de-site-internet/hebergement-web.astro | 60/70 |
| creation-de-site-internet/site-e-commerce.astro | 61/70 |
| strategie-digitale/index.astro | 63/70 |
| strategie-digitale/referencement-seo.astro | 66/70 |
| strategie-digitale/google-ads.astro | 63/70 |
| strategie-digitale/reseaux-sociaux.astro | 62/70 |
| nos-realisations.astro | 61/70 |
| faq.astro | 63/70 |
| contact.astro | 66/70 |
| mentions-legales.astro | 59/70 |
| politique-de-cookies.astro | 59/70 |
| 404.astro | 66/70 |

**Pages admin**
| Fichier | Score |
|---|---|
| v9ex67b/index.astro | 62/70 |
| v9ex67b/blog/index.astro | 65/70 |
| v9ex67b/realisations/index.astro | 61/70 |
| v9ex67b/reservations/index.astro | 66/70 |

**Composants partagés & API**
| Fichier | Score |
|---|---|
| Header.astro | 63/70 |
| Footer.astro | 66/70 |
| BaseLayout.astro | 68/70 |
| PageLayout.astro | 59/70 |
| api/contact.ts | 68/70 |
| api/admin/blog.ts | 66/70 |

### Corrections appliquées
- **Schema.org** : suppression de `priceRange` invalide sur le type `Offer`
- **AbortController** : ajouté sur TOUS les fetch admin (blog, realisations, reservations)
- **ARIA tabs** : pattern complet (tablist/tab/tabpanel/aria-selected/aria-controls/aria-hidden sur panneaux inactifs/navigation clavier ArrowKey) sur contact.astro et reservations
- **A11y** : aria-label sur chaque section sans label sur toutes les pages services
- **Header** : Escape clavier + gestion du focus pour menu mobile/sous-menus, role=menuitem sur liens dropdown
- **Footer** : h2→p pour les titres colonnes de nav, `<nav>` landmarks autour de chaque colonne
- **Multiples pages** : titres de cartes promus en h3/h4, textes de liens ambigus corrigés avec aria-label
- **FAQ** : h2→h3 pour les titres de catégories, throw→guard dans le script client, aria-live sur les résultats
- **404** : fix sémantique H1 (le texte descriptif est le H1, le nombre est aria-hidden)
- **Code** : `formatDateFr` consolidé dans utils.ts, alias mort `projectsView` supprimé, destructuration env dans contact.ts

### Problèmes résiduels connus (faible priorité ou architecturaux)
- **Toutes pages** : `ogImage` utilise encore `/og/default.jpg` (problème de contenu, pas de code)
- **PageLayout.astro** : `set:html` sur les props title/subtitle (risque architectural — nécessite un type de marque `SafeHtml`)
- **AdminLayout** : aucun H1 injecté dans le DOM (les pages admin ont des H2 sans H1)
- **Composant FAQ** : `<details>`/`<style>`/`<script>` identiques dupliqués sur 6 pages services (candidats pour un composant partagé `FaqAccordion.astro`)
- **blog/index.astro** (public) et **blog/[slug].astro** : non ré-audités lors de cette session

## Session 2026-05-04 (fin) — Fix estimateur INSERT D1 (commits 7ca9bcc, 1662a0e)

- **Turnstile** : `execute(tsEl, { callback, 'error-callback', 'expired-callback' })` inline — plus fiable que `data-callback` global
- **Dashboard date** : `.slice(0, 10)` au lieu de `.split('T')[0]` (SQLite datetime = espace, pas T)
- **`estimator-table-init.ts`** : bouton "Créer la table" rendu permanent dans `<details>` (was conditionnel sur dbError)
- **Bug INSERT résolu** : la table existait avec schéma v1 sans colonnes numériques → `ALTER TABLE ADD COLUMN` via PRAGMA table_info. `meta.changes` false positive corrigé.
- **Statut** : estimateur opérationnel en prod après que Yasar clique "Créer / vérifier la table" une dernière fois

## Session 2026-05-06 — SEO Audit complet + Fix Testimonials (commits 55547ca, 11edb44)

### SEO Audit Agent 5 (local-seo-strategist)
- **Rapport** : `reports/2026-05-06-mode1-agent5-local-seo-audit.md` — score global **64/100**
- **22 pages villes** : toutes ont 4 FAQ (seuil min 6) et 0 preuve sociale → corrections systémiques en cours
- **7 PILIERs identifiés** : CLF, Aubière, Mozac, Chamalières, Riom, Issoire, Vichy
- **Corrections Cat.1 appliquées** :
  - `JsonLd.astro` : `OfferCatalog` Level 2 sur `/tarifs/` (4 offres avec `UnitPriceSpecification`)
  - `JsonLd.astro` : `AggregateRating` ajouté sur hebergement-web, strategie-digitale, reseaux-sociaux (manquaient)
  - `villes.ts` : FAQ 4→6 sur Aubière + Mozac + contexte économique enrichi
  - `agence-web-clermont-ferrand.astro` : FAQ 4→6 + contexte CLF enrichi (La Pardieu, Brezet, Michelin, CHU, Limagrain)
- **Corrections Cat.1 RESTANTES** : FAQ 4→6 sur Chamalières, Riom, Issoire, Vichy (4 PILIERs)
- **Corrections Cat.2 EN ATTENTE** : preuve sociale (7 clients pour témoignages nommés) → validation Yasar requise

### Fix TestimonialsGrid (bug prod)
- **Bug** : si `PUBLIC_TRUSTINDEX_WIDGET_ID` est défini en CF Pages et que Trustindex CDN échoue → section testimonials vide
- **Fix** : grille statique toujours rendue au build SSG. Trustindex = progressive enhancement. MutationObserver détecte succès → masque fallback. Timeout 5s → fallback reste visible si échec CDN.
- **Cause probable prod** : widget ID configuré en CF Pages, compte Trustindex expiré/invalide

## Prochaine session prioritaire (sprint 8)
1. **[SEO Cat.1]** FAQ 4→6 sur les 4 PILIERs restants : Chamalières, Riom, Issoire, Vichy (dans `villes.ts`)
2. **[SEO Cat.1]** Maillage géo inter-villes : liens vers ≥3 communes voisines dans template `agence-web-[ville].astro` (critère d profondeur topique)
3. **[SEO Cat.2]** Preuve sociale locale : obtenir accord de 7 clients (1 par PILIER) — prénom + secteur + ville → à valider avec Yasar
4. **[TRUSTINDEX]** Vérifier `PUBLIC_TRUSTINDEX_WIDGET_ID` dans CF Pages dashboard — si expiré, vider l'env var (la grille statique s'affiche désormais automatiquement)
5. **[INFRA CRITIQUE]** Init DB estimateur prod : `/v9ex67b/parametres/` → "Init DB" (tables `estimator_questions` + `estimator_leads`)
6. **[PERF]** Vérifier LCP après fix inlineStylesheets — mesurer PSI sur `/` et `/agence-web-clermont-ferrand/`
7. **[SEO]** Pages villes secondaires : `/riom/`, `/issoire/`, `/aubiere/` (2 000 mots, Schema.org Service)
8. **[ESTIMATEUR]** Tester estimateur en prod (vérifier emails Resend + stockage D1)
