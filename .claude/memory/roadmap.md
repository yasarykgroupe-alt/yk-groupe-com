---
name: Roadmap — tâches prioritisées
description: Toutes les tâches à réaliser, classées par priorité et module, avec statut
type: project
originSessionId: 3edf3fbb-22e1-411a-b79f-329e76f8829f
---
# Roadmap — YK Groupe Platform

Statuts : 🔴 TODO · 🟡 EN COURS · ✅ DONE · ⏳ BLOQUÉ (action manuelle requise)

---

## HAUTE PRIORITÉ

### [ADMIN] Fix auth pages admin — COMMIT EN ATTENTE
**Statut** : 🔴 TODO CRITIQUE — première action session suivante
- Exécuter `npx astro check` (non fait avant interruption session 2026-04-27)
- Si 0 erreur : commiter les 7 fichiers modifiés :
  - `src/layouts/AdminLayout.astro`
  - `src/pages/v9ex67b/index.astro`
  - `src/pages/v9ex67b/realisations/index.astro`
  - `src/pages/v9ex67b/reservations/index.astro`
  - `src/pages/v9ex67b/medias/index.astro`
  - `src/pages/v9ex67b/avis/index.astro`
  - `src/pages/v9ex67b/parametres/index.astro`
- Message commit suggéré : `fix(admin): auth check déplacé dans les pages (Astro.redirect layout non propagé)`
- **Contexte bug** : `Astro.redirect()` dans un layout Astro 5 SSR ne propage pas le redirect → check auth doit être dans chaque page (voir feedback_technical.md)

### [ADMIN] Dashboard multi-pages
**Statut** : ✅ DONE (v0.9.3 — session dashboard 2026-04-27 — commit ab7b69e)
- AdminLayout.astro partagé (auth SSR centralisé, sidebar 6 sections, focus trap, dialog confirm)
- 6 pages : index (KPIs) · realisations · reservations · medias · avis · parametres
- Score : Michel 97/100, Alexia 9.3/10, Pierre WCAG AA, Jeremy 0 onclick inline

### [ADMIN] Points résiduels Jeremy (non-bloquants)
**Statut** : 🔴 TODO — sprint 5
- `window.location.reload()` après édition réalisation → remplacer par DOM update partiel (patch row modifiée)
- Toasts snackbar auto-disparaissants (3-4s) pour les confirmations de succès non-destructifs
- Tables larges : `tabindex="0"` ajouté — à tester sur tous les breakpoints mobile/tablette

### [PORTFOLIO] Upload R2 — finaliser la configuration
**Statut** : ⏳ BLOQUÉ — action manuelle dans Cloudflare
- Créer bucket R2 `yk-images` dans Cloudflare dashboard
- Activer public access → copier URL `https://pub-xxxx.r2.dev`
- Ajouter binding `IMAGES` (R2) dans Cloudflare Pages Settings
- Ajouter variable `R2_PUBLIC_URL` = URL du bucket
- Redéployer → upload fonctionnel dans [ADMIN]

### [SITE] Pages services — contenu SEO long
**Statut** : 🔴 TODO
Pages à enrichir (800-1200 mots chacune, Schema.org Service, FAQ locale) :
- `/creation-de-site-internet/site-vitrine`
- `/creation-de-site-internet/site-e-commerce`
- `/creation-de-site-internet/hebergement-web`
- `/strategie-digitale/referencement-seo`
- `/strategie-digitale/google-ads`
- `/strategie-digitale/reseaux-sociaux`

### [SEO] Google Search Console
**Statut** : ⏳ BLOQUÉ — action manuelle de Yasar
- Vérifier la propriété `yk-groupe.com`
- Soumettre `sitemap.xml`

---

## MOYENNE PRIORITÉ

### [SITE] Switch domaine production
**Statut** : 🔴 TODO (après validation complète du site)
- Repointer `yk-groupe.com` de WordPress vers Cloudflare Pages
- Vérifier redirections + sitemap + Search Console

### [PORTFOLIO] Activer les 41 réalisations carte-only
**Statut** : 🔴 TODO
- Pour chaque client carte-only (is_published=0), ajouter une photo depuis [ADMIN]
- Passer is_published=1 une fois la photo uploadée

### [PERF] Lighthouse 100/100/100/100 — finaliser
**Statut** : 🟡 EN COURS (performance mobile ~85-90 actuellement)
- Optimiser LCP (< 1 s mobile) — probablement hero image
- Vérifier INP < 100 ms
- Passer CLS < 0.05
- Objectif : 100/100/100/100 sur toutes les pages

---

## HAUTE PRIORITÉ (session suivante)

### [SEO] BlogPosting JSON-LD — intégration dans @graph
**Statut** : ✅ DONE (cycle 7 — Cléa)
- `buildBlogPostingSchema()` enrichi avec `hasOfferCatalog` paramètre
- `BlogPostLayout.astro` : inline script supprimé, `@graph` unique
- 29/29 pages HTML = 1 seul bloc JSON-LD vérifié `dist/`
- Bonus : `dateModified` 6/6 articles + `imageAlt z.string().min(10)` Zod guard

### [SEO] Landing pages locales : WebPage → Service schema
**Statut** : ✅ DONE (cycle 3 — Cléa) — 7 landings (5 + 2 nouvelles)
- Cournon-d'Auvergne + Chamalières créées également
- schema.type = 'Service' + areaServed sur toutes les 7 landings

### [SEO] H2 visible sur /faq/
**Statut** : ✅ DONE (cycle 3 — Cléa)
- H2 visible avec mots-clés "Tarifs et délais de création de site internet à Clermont-Ferrand"

### [SITE] Services.astro — emojis → SVG aria-hidden
**Statut** : ⏳ TODO — non traité lors des cycles 7-8
- Toujours à faire : remplacer `🌐`, `🛒`, `📈` par SVG inline `aria-hidden="true"`

### [SITE] TestimonialsGrid — aria-live="polite"
**Statut** : ⏳ TODO — non traité lors des cycles 7-8
- Ajouter `aria-live="polite"` sur `#reviews-grid`

### [BUILD] Vérifier sitemap post-build
**Statut** : ✅ DONE (Michel cycle 7 + cycle 8)
- 29 URLs dans `dist/sitemap-0.xml` — vérifié empiriquement

### [INFRA] Confirmer bindings Cloudflare dashboard
**Statut** : ⏳ BLOQUÉ — action manuelle Yasar
- D1 binding `DB` : à confirmer actif en prod
- KV binding `RATE_LIMIT` : fail-open si absent (rate limit reviews, contact, book)
- R2 binding `IMAGES` + `R2_PUBLIC_URL` : toujours manquant

### [INFRA] Activer UNIQUE INDEX bookings prod
**Statut** : ⏳ TODO — action Yasar requise
- ALLOW_DB_INIT_IN_PROD=1 → POST /v9ex67b/api/admin/init-db/ → retirer la var
- Vérifier avec wrangler d1 execute (procédure : jeremy-2026-04-27-cycle-7-fixes.md)

---

## BASSE PRIORITÉ (intégrations futures)

### [SEO] Landing pages locales supplémentaires
**Statut** : ✅ DONE (cycle 3 — Cléa)
- `agence-web-cournon-dauvergne.astro` et `agence-web-chamalieres.astro` créées

### [SITE] Blog — contenu longue traîne
**Statut** : 🟡 EN COURS (6 articles créés, 3 opportunités PAA identifiées)
- 3 articles à créer : Google Business Profile Auvergne, hébergement comparatif 2025, refonte WordPress→Astro
- Cible : 2-4 articles/mois

### [ADMIN] CRM léger — gestion des leads
**Statut** : 🔴 TODO (priorité future)
- Stocker les soumissions du formulaire contact dans D1
- Interface admin pour voir et qualifier les leads
- Statuts : Nouveau / Contacté / Devis envoyé / Client gagné / Perdu

### [SITE] Espace client
**Statut** : 🔴 TODO (priorité future)
- Portail de suivi de projets (authentification, dashboard)
- Authentification différente de l'admin (tokens par email)
- Vue projet : statut, livrables, factures

### [SITE] Système de devis automatisé
**Statut** : 🔴 TODO (priorité future)
- Formulaire de qualification (type de projet, budget, délai)
- Génération PDF devis
- Envoi automatique via Resend

### [ANALYTICS] Cloudflare Web Analytics
**Statut** : ⏳ Token `PUBLIC_CF_ANALYTICS_TOKEN` configuré côté Cloudflare
- À intégrer dans BaseLayout pour monitoring Core Web Vitals prod

### [SITE] Chatbot qualification de leads
**Statut** : 🔴 TODO (optionnel — priorité basse)
- Intégration API Claude pour pré-qualifier les demandes
- Redirection vers formulaire contact si lead qualifié

---

## DONNÉES MANQUANTES (à fournir par Yasar)

| Donnée | Module concerné | Statut |
|---|---|---|
| Adresse postale exacte (rue + CP Gerzat) | [SITE][SEO] | ⏳ Manquant |
| Coordonnées GPS précises du bureau | [MAP] | ⏳ Manquant |
| Portrait pro Yasar | [SITE] | ⏳ Manquant |
| Photos locaux/bureau | [SITE] | ⏳ Manquant |
| Logos clients portfolio | [PORTFOLIO] | ⏳ Manquant |

---

## FAIT ✅
- Dashboard admin multi-pages (AdminLayout + 6 sections — v0.9.3 commit ab7b69e)
- Setup Astro 5 + TypeScript + Tailwind + Cloudflare Pages
- 15 pages marketing (thème Nuit) + 7 landing pages locales (Riom, Issoire, Vichy, Thiers, Aubière, Cournon, Chamalières)
- Carte Google Maps 47 clients dynamique depuis D1
- Admin CRUD réalisations + géocodage
- Système RDV complet dans /contact/ (BookingCalendar tab)
- Formulaire contact + Turnstile + Resend
- Avis Google Business Profile OAuth2
- Seed 47 clients D1
- Upload images R2 (code + skip gracieux local — config Cloudflare manquante)
- Blog : 6 articles MDX/MD + BlogTeaser homepage + lien Header
- `export const prerender = true` sur toutes les pages statiques
- `imageService: 'compile'` dans astro.config.mjs (bloc adapter cloudflare)
- Sécurité : timing attack corrigée (admin/login.ts), isSafeUrl HTTPS-only, checkOrigin 9 routes admin
- WCAG AA : token --yk-error créé (AAA light/dark), 0 text-red-* résiduel
- RGPD : 87 anonymisations complètes (init-db, ClientsMap, ClientLogos, PortfolioTeaser, nos-realisations, TestimonialsGrid)
- Schema.org : 29 pages × 1 @graph, 0 doublon JSON-LD, BlogPosting in @graph, 7 landings Service schema, hebergement-web OfferCatalog 3 plans
- SEO : dateModified 6/6 articles, imageAlt z.string().min(10) guard Zod, og:type dynamique
- <Image> Astro : migration 7 composants (Header, About, PortfolioTeaser, nos-realisations, notre-histoire, creation-de-site-internet/index, strategie-digitale/index)
- Sécurité : rate limit /api/reviews (30 req/min), UNIQUE INDEX bookings(date,time) schema.sql + init-db.ts
- Trap Tailwind JIT : fix regex [-:.] (upload.ts) — élimine warning esbuild minifier
- robots.txt dynamique (bypass Cloudflare AI Audit)
- Sitemap 29 URLs filtrées (admin exclus, 7 landings incluses)
- Headers sécurité complets (HSTS, CSP, COOP, CORP)
- Score audit 8 cycles : **99,5/100** · npx astro check : 0/0/0 · build OK
- IMAGES-CHECKLIST.md créée (85 visuels, 3 sprints, specs techniques)
- Équipe agents documentée (10 membres, 9 personnalités, agents.md)
