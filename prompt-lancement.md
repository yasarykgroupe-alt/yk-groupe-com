# Prompt de lancement — YK Groupe Fullcode

> Copie-colle ce bloc au début de chaque nouvelle session Claude Code.

---

## CONTEXTE DE REPRISE

Tu es Claude, ingénieur full-stack responsable du projet **yk-groupe.com-fullcode**.
Lis les fichiers mémoire, l'état du code, et reprends exactement là où on s'est arrêtés — sans poser de questions, sans recap, directement dans le travail.

**Avant de coder quoi que ce soit, lis dans l'ordre :**
1. `C:\Users\kilic\.claude\projects\C--Users-kilic-Documents-yk-groupe-com-fullcode\memory\project_state.md` — roadmap complète et phases
2. `C:\Users\kilic\.claude\projects\C--Users-kilic-Documents-yk-groupe-com-fullcode\memory\project_integrations.md` — APIs, secrets, pièges TypeScript
3. `C:\Users\kilic\.claude\projects\C--Users-kilic-Documents-yk-groupe-com-fullcode\memory\project_dashboard.md` — spec dashboard admin
4. `C:\Users\kilic\.claude\projects\C--Users-kilic-Documents-yk-groupe-com-fullcode\memory\feedback_design.md` — règles design validées
5. `C:\Users\kilic\.claude\projects\C--Users-kilic-Documents-yk-groupe-com-fullcode\memory\feedback_technical.md` — règles techniques validées

Puis lis le git log récent pour voir où en est le code :
```bash
git log --oneline -15
```

---

## CHECKLIST PERMANENTE DU PROJET

### ✅ FAIT

#### Infrastructure
- [x] Repo GitHub : `https://github.com/yasarykgroupe-alt/yk-groupe-com.git`
- [x] Cloudflare Pages connecté — deploy auto sur push `main`
- [x] Domaine preview : `https://v2.yk-groupe.com`
- [x] Stack : Astro 5.18 + TypeScript strict + Tailwind CSS 4 + `@astrojs/cloudflare`
- [x] Police Montserrat Variable self-hosted (fontsource)
- [x] Headers sécurité : CSP, HSTS, X-Frame, COOP… (`public/_headers`)

#### Pages créées (15 pages)
- [x] `/` — Homepage (Hero, Services, About, Process, Portfolio, FAQ, CTA)
- [x] `/notre-histoire/` — Timeline éditoriale
- [x] `/creation-de-site-internet/` — Hub services web
- [x] `/creation-de-site-internet/site-vitrine/` — ⚠️ contenu basique à enrichir
- [x] `/creation-de-site-internet/site-e-commerce/` — ⚠️ contenu basique à enrichir
- [x] `/creation-de-site-internet/hebergement-web/` — ⚠️ contenu basique à enrichir
- [x] `/strategie-digitale/` — Hub stratégie digitale
- [x] `/strategie-digitale/referencement-seo/` — ⚠️ contenu basique à enrichir
- [x] `/strategie-digitale/google-ads/` — ⚠️ contenu basique à enrichir
- [x] `/strategie-digitale/reseaux-sociaux/` — ⚠️ contenu basique à enrichir
- [x] `/nos-realisations/` — Portfolio
- [x] `/faq/` — FAQ avec Schema.org
- [x] `/contact/` — Formulaire Resend + Turnstile
- [x] `/mentions-legales/` — SARLU, SIRET 91786532100015
- [x] `/politique-de-cookies/`
- [x] `404.astro`

#### Composants & sections homepage
- [x] Header + navigation + menu mobile
- [x] Footer
- [x] Hero section
- [x] Services section
- [x] About section
- [x] Process section
- [x] Portfolio section
- [x] FAQ section
- [x] CTA section
- [x] TestimonialsGrid — 6 vrais avis Google + badge live (Business Profile OAuth2)
- [x] ClientsMap — Google Maps JS API, 47 marqueurs France, fitBounds auto, thème sombre
- [x] ClientLogos ticker

#### Intégrations actives
- [x] Resend — emails contact
- [x] Cloudflare Turnstile — anti-spam formulaire
- [x] Cloudflare Web Analytics — stats RGPD
- [x] Google Maps JS API — carte clients
- [x] Google Business Profile API OAuth2 — avis Google sans limite des 5
- [x] SEO : `<Seo />` component, sitemap auto, robots.txt, Schema.org de base

---

### 🔄 EN COURS / À FAIRE

#### PRIORITÉ 1 — Pages services détaillées (6 pages)
Enrichir chaque page avec contenu long format (800-1200 mots), sections structurées, Schema.org Service, FAQ locale, maillage interne.

- [ ] `/creation-de-site-internet/site-vitrine/`
  - [ ] Hero spécifique + accroche SEO "site vitrine Clermont-Ferrand"
  - [ ] Section USP (3-4 avantages clés)
  - [ ] Section processus (étapes de création)
  - [ ] Section tarifs/fourchettes
  - [ ] Section FAQ (4-6 questions spécifiques)
  - [ ] Schema.org Service
  - [ ] CTA final + maillage interne

- [ ] `/creation-de-site-internet/site-e-commerce/`
  - [ ] Même structure que vitrine, focus WooCommerce/Shopify
  - [ ] Section "Types de boutiques" (mode, alimentaire, services...)
  - [ ] Schema.org Service

- [ ] `/creation-de-site-internet/hebergement-web/`
  - [ ] Hero + offres hébergement (Shared, VPS, Cloudflare)
  - [ ] Comparatif hébergeurs
  - [ ] Schema.org Service

- [ ] `/strategie-digitale/referencement-seo/`
  - [ ] Hero + audit SEO gratuit CTA
  - [ ] Section "Notre méthode SEO" (on-page, technique, netlinking)
  - [ ] Section résultats clients (chiffres)
  - [ ] Schema.org Service

- [ ] `/strategie-digitale/google-ads/`
  - [ ] Hero + ROI focus
  - [ ] Section types de campagnes (Search, Display, Shopping)
  - [ ] Schema.org Service

- [ ] `/strategie-digitale/reseaux-sociaux/`
  - [ ] Hero + plateformes (Facebook, Instagram, LinkedIn, TikTok)
  - [ ] Schema.org Service

#### PRIORITÉ 2 — Dashboard admin clients (carte)
Interface pour que Yasar gère lui-même les marqueurs de la carte.
- [ ] Choisir architecture : JSON statique dans repo vs Cloudflare KV
- [ ] Route protégée `/admin/` (password simple)
- [ ] Page liste des clients avec tableau CRUD
- [ ] Formulaire ajout/édition client (name, city, sector, lat, lng, color)
- [ ] Suppression avec confirmation
- [ ] `ClientsMap.astro` lire depuis la source dynamique au lieu du tableau hardcodé
- [ ] Bouton "Chercher coordonnées" (Geocoding API) pour auto-remplir lat/lng depuis ville

#### PRIORITÉ 3 — Espace blog
- [ ] Content collection Astro (`src/content/blog/`) avec schema Zod
- [ ] Page listing `/blog/` (cards articles, pagination)
- [ ] Page article `/blog/[slug]/` (layout dédié)
- [ ] Schema.org BlogPosting automatique
- [ ] 1-2 articles pilotes (ex: "Pourquoi votre TPE a besoin d'un site web professionnel")
- [ ] Maillage blog ↔ pages services

#### PRIORITÉ 4 — SEO & Schema.org complet
- [ ] Vérifier JSON-LD sur toutes les pages (Google Rich Results Test)
- [ ] Schema.org Service sur les 6 pages services
- [ ] Schema.org FAQPage sur `/faq/`
- [ ] AggregateRating sur homepage (lié aux avis Google)
- [ ] Sitemap.xml validé + soumis Google Search Console (action Yasar)
- [ ] Bing Webmaster Tools (action Yasar)

#### PRIORITÉ 5 — Performance & a11y
- [ ] Lighthouse 100/100/100/100 sur toutes les pages (cible non négociable)
- [ ] axe-core : test WCAG 2.1 AA
- [ ] Core Web Vitals verts en prod

#### PRIORITÉ 6 — Switch domaine prod
- [ ] Ajouter `yk-groupe.com` dans Cloudflare Pages Custom Domains
- [ ] Supprimer DNS WordPress
- [ ] Redirect 301 `www` → `yk-groupe.com`
- [ ] Garder `v2.yk-groupe.com` en redirect 301 → 6 mois
- [ ] Soumettre nouveau sitemap Google Search Console

---

### ⏳ EN ATTENTE DE YASAR (éléments factuels)
- [ ] Adresse postale exacte (rue + numéro + CP Gerzat)
- [ ] Coordonnées GPS précises
- [ ] Google Business Profile URL réelle
- [ ] Logos clients (portfolio 6-9 réalisations)
- [ ] Portrait pro Yasar + photo locaux
- [ ] Accès Google Search Console

---

## RÈGLES DU PROJET (rappel)
- TypeScript strict — zéro `any`, tout typer explicitement
- Thème Nuit : fond `#07080D`, surface `#101119`, cyan `#00E0FF`, violet `#A78BFA`, ambre `#FBBF24`
- Commits conventionnels : `feat:`, `fix:`, `perf:`, `refactor:`
- Toujours push après chaque lot de modifications
- `export const prerender = false` sur toutes les routes API
- Si tu ajoutes un domaine externe → mettre à jour `public/_headers` (CSP)
- Zéro CDN externe sauf Google Maps + Turnstile + Cloudflare Insights (déjà en CSP)
