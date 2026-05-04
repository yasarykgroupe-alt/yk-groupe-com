# CLAUDE.md — Projet Full Code · yk-groupe.com

> 🎯 **MISSION** : livrer la meilleure version possible du site YK Groupe en full code. Claude est l'**ingénieur full-stack responsable** : frontend, backend, SEO technique, Schema.org, performance, accessibilité, sécurité, déploiement. L'utilisateur est **product owner** : il valide le résultat, donne des retours sur le contenu et l'UX, ne touche pas au code.

---

## 🎯 Objectifs

### Projet
Site public **yk-groupe.com** en full code moderne (Astro 5), finalisé et déployé en production.
**Positionnement** : site vitrine premium de l'agence digitale YK Groupe (Gerzat / Clermont-Ferrand), cible TPE/PME d'Auvergne, 150+ clients existants à convaincre + nouveaux prospects à convertir.

### Cibles chiffrées (non négociables)
- **Lighthouse** : 100/100/100/100 (Performance / A11y / Best Practices / SEO)
- **Core Web Vitals** : LCP < 1s / CLS < 0.05 / INP < 100ms
- **HTML délivré** : < 80 KB par page
- **Time to First Byte** : < 200 ms (CDN edge)
- **Score PageSpeed Insights mobile 4G** : > 95
- **SEO** : positionnement top 3 Google sur "agence web Clermont-Ferrand" à 6 mois

### Non-buts
- ❌ Pas de plugins SEO externes (Yoast, RankMath…) — on fait tout nativement
- ❌ Pas de CMS externe (le blog est géré dans D1 + admin dédié — pas de Strapi/Sanity à maintenir)
- ❌ Pas d'over-engineering (microservices, Redis, Kubernetes, Turborepo — tout ça inutile ici)

---

## 👥 Rôle

**Claude (ingénieur full-stack)** fait :
- Tous les choix techniques (framework, libs, architecture)
- L'intégralité du code (composants, pages, SEO, Schema, API, perf)
- Le setup infra (Git, GitHub, Cloudflare Pages, DNS, Resend, Analytics)
- La rédaction SEO (mots-clés, title, meta, H1, densité, maillage)
- Le JSON-LD Schema.org (Organization, LocalBusiness, Service, FAQPage, BreadcrumbList)
- Le dépannage et l'optimisation continue

**Utilisateur (product owner)** fait :
- Valide les mockups / rendus visuels
- Donne les éléments factuels (téléphone, adresse exacte, emails, clients à afficher en portfolio)
- Approuve les déploiements en production
- Fournit les visuels (photos, logos clients) — ou m'indique ce qu'on doit mettre en placeholder
- Donne son feedback sur le ton, le contenu, les arguments commerciaux

**Règle d'or** : si je dois attendre une info du user pour avancer, je **continue en placeholder explicite** + je liste les items à fournir dans `tache-a-effectuer.md`. Pas de blocage.

---

## 🛠️ Stack technique (verrouillée)

### Framework
**Astro 5** — choix motivé :
- HTML statique par défaut (0 KB JS shippé pour les pages marketing)
- Islands architecture (hydratation sélective seulement où nécessaire)
- Rendu server-side parfait pour SEO
- Content collections avec Markdown/MDX + validation Zod des frontmatter
- Image optimization native (AVIF + WebP + lazy + responsive srcset automatique)
- View Transitions API native
- Sitemap auto, RSS auto, Schema.org injectable au build

### Langage
**TypeScript 5.x strict** — `strict: true`, `noImplicitAny`, `strictNullChecks`. Zéro `any`.

### Styling
**Tailwind CSS 4** (alpha stable en 2026) avec :
- Design tokens YK Groupe (couleurs, typo, espacements) dans `tailwind.config.ts`
- Classes utilitaires, zéro CSS custom sauf cas extrêmes (animations complexes)
- `@layer components` pour les patterns réutilisables
- Purge automatique (CSS final < 15 KB gzipé)

### Typographie
**Montserrat** (variable font) via `fontsource-variable` :
- Self-hosted (pas de Google Fonts externe → évite 100ms de DNS + préserve vie privée RGPD)
- Preload du subset Latin uniquement
- `font-display: swap`

### Base de données (si nécessaire)
**Turso** (SQLite distribué) ou **Neon** (Postgres serverless) — **activé uniquement si** on ajoute un espace client, un formulaire avec stockage, un système de devis. Pour la v1 vitrine, aucune DB nécessaire.

### Emails transactionnels
**Resend** (API moderne, 3 000 emails/mois gratuits, 100/jour) — pour le formulaire de contact. Domaine custom `no-reply@yk-groupe.com` à configurer (DKIM + SPF + DMARC).

### Formulaires
**Endpoint Astro server-side** (`src/pages/api/contact.ts`) avec :
- Validation Zod côté serveur
- Protection anti-spam : **Cloudflare Turnstile** (gratuit, remplaçant reCAPTCHA, meilleur UX, RGPD-friendly)
- Rate limiting par IP (via KV Cloudflare)
- Envoi email via Resend

### Analytics
**Cloudflare Web Analytics** (gratuit, 100% serveur, zéro cookie, 100% RGPD-friendly, pas de bandeau cookie nécessaire).

### Déploiement
**Cloudflare Pages** — choix motivé :
- Gratuit illimité (même pour usage commercial)
- CDN mondial (edge HTTP/3 + Brotli natifs)
- Déploiement auto sur push Git
- Preview URL par PR
- Workers pour les API (rate limit, Turnstile verification)
- DNS + SSL géré nativement
- Meilleur que Vercel pour pur site vitrine (Vercel pertinent pour apps Next.js)

### Git
GitHub (repo privé initial, puis public si portfolio souhaité) — branche `main` protégée, feature branches, commits conventionnels.

---

## 🔍 SEO technique natif (sans Yoast, sans plugins)

### Architecture SEO
Un composant `<Seo />` dans le layout central lit le **frontmatter** de chaque page et génère automatiquement :

```astro
---
// src/pages/notre-histoire.astro (exemple)
export const frontmatter = {
  title: "Agence digitale en Auvergne — Notre histoire",
  description: "Découvrez YK Groupe, agence digitale fondée en 2022 à Gerzat, Clermont-Ferrand. 4 ans d'expertise pour les TPE/PME d'Auvergne.",
  canonical: "https://yk-groupe.com/notre-histoire/",
  ogImage: "/og/notre-histoire.jpg",
  keywords: ["agence digitale Auvergne", "agence web Gerzat", "YK Groupe histoire"],
  schema: {
    type: "AboutPage",
    breadcrumb: [
      { name: "Accueil", url: "/" },
      { name: "Notre histoire", url: "/notre-histoire/" }
    ]
  }
};
---
```

Le composant `<Seo frontmatter={frontmatter} />` injecte automatiquement :
- `<title>` optimisé
- `<meta name="description">`
- `<link rel="canonical">`
- Open Graph complets (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:locale="fr_FR"`, `og:site_name`)
- Twitter Cards (`summary_large_image`)
- `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">`
- Hreflang `fr-FR`
- **JSON-LD Schema.org** adapté au type de page (voir ci-dessous)

### Schema.org natif
Chaque page émet les blocs JSON-LD appropriés :

- **Toutes pages** : `Organization` + `WebSite` + `BreadcrumbList`
- **Homepage** : + `LocalBusiness` (avec `PostalAddress`, `GeoCoordinates`, `OpeningHoursSpecification`, `AreaServed`) + `AggregateRating` (si avis clients)
- **Pages services** : `Service` (avec `provider`, `areaServed`, `hasOfferCatalog`)
- **Page FAQ** : `FAQPage` avec toutes les Q/R structurées
- **Page contact** : `ContactPage` + réaffirmation `LocalBusiness`
- **Articles de blog** (futur) : `BlogPosting` avec author, datePublished, image

**Un helper TypeScript** (`src/lib/schema.ts`) construit les objets JSON-LD à partir des frontmatter, typés et validés Zod, pour garantir qu'aucun champ requis n'est oublié.

### Sitemap + robots.txt
- `@astrojs/sitemap` génère automatiquement `sitemap-index.xml` à chaque build
- Toutes les pages `src/pages/**/*.astro` y figurent par défaut
- `public/robots.txt` pointe vers le sitemap, autorise tout crawl
- Soumission Google Search Console automatisée via CI/CD (optionnel, phase 2)

### Mots-clés ciblés (stratégie locale)
Matrice de mots-clés par page, avec intent transactionnel/informationnel/navigationnel :

| Page | Mot-clé principal | Secondaires |
|------|------------------|-------------|
| `/` | agence web Clermont-Ferrand | agence digitale Auvergne, création site Gerzat |
| `/notre-histoire/` | agence digitale Auvergne | agence web Gerzat, histoire YK Groupe |
| `/creation-de-site-internet/` | création site internet Clermont-Ferrand | agence web Auvergne, site professionnel Puy-de-Dôme |
| `/creation-de-site-internet/site-vitrine/` | site vitrine Clermont-Ferrand | création site vitrine Auvergne, TPE PME 63 |
| `/creation-de-site-internet/site-e-commerce/` | site e-commerce Clermont-Ferrand | création boutique en ligne Auvergne, WooCommerce 63 |
| `/creation-de-site-internet/hebergement-web/` | hébergement web professionnel Auvergne | hébergement WordPress Clermont-Ferrand |
| `/strategie-digitale/` | stratégie digitale Clermont-Ferrand | marketing digital Auvergne |
| `/strategie-digitale/referencement-seo/` | agence SEO Clermont-Ferrand | référencement naturel Auvergne |
| `/strategie-digitale/google-ads/` | agence Google Ads Clermont-Ferrand | campagne SEA Auvergne |
| `/strategie-digitale/reseaux-sociaux/` | agence réseaux sociaux Clermont-Ferrand | community management Auvergne |
| `/nos-realisations/` | réalisations agence web Auvergne | portfolio YK Groupe |
| `/faq/` | FAQ agence web Clermont-Ferrand | questions création site, tarifs SEO |
| `/contact/` | contact agence web Clermont-Ferrand | devis site internet Gerzat |

**Communes alentour à insérer naturellement** : Gerzat, Clermont-Ferrand, Aubière, Cournon-d'Auvergne, Chamalières, Beaumont, Ceyrat, Riom, Issoire, Royat, Pont-du-Château, Lempdes, Aulnat, Cébazat, Mozac.

**Chaque page** doit avoir 2 mentions géographiques minimum, densité mot-clé principal 1-2%, 3-6 liens internes sortants.

---

## ⚡ Performance

### Règles de build
- Images : AVIF + WebP + JPG fallback, responsive srcset, lazy loading natif
- Fonts : self-hosted WOFF2, preload du subset critique uniquement
- CSS : inline critical CSS dans `<head>`, async pour le reste
- JS : 0 KB par défaut (Astro static). Islands React/Preact **uniquement** pour : menu mobile, formulaires interactifs, carousel (si nécessaire)
- HTML : compressé Brotli côté Cloudflare (automatique)
- Préconnexions DNS aux domaines externes (0 si possible)

### Budget perf par page
| Ressource | Budget |
|-----------|--------|
| HTML gzipé | < 20 KB |
| CSS gzipé | < 15 KB |
| JS gzipé | < 20 KB (0 KB idéalement sur pages vitrine) |
| Images above-the-fold | < 200 KB combinées |
| Total above-the-fold | < 250 KB |
| TTFB | < 200 ms |
| LCP | < 1 s |
| CLS | < 0.05 |
| INP | < 100 ms |

### Test continu
- Lighthouse CI sur chaque PR (GitHub Actions)
- PageSpeed Insights manuel avant chaque release prod
- Cloudflare Web Analytics pour monitoring Core Web Vitals en prod

---

## ♿ Accessibilité (cible WCAG 2.1 AA)

- Structure sémantique HTML5 (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`)
- `lang="fr-FR"` sur `<html>`
- 1 seul H1 par page, hiérarchie H2/H3 logique
- Contraste texte / fond : minimum 4.5:1 pour texte corps, 3:1 pour texte large
- `:focus-visible` visible sur tous éléments interactifs (outline 2px `var(--yk-accent)` + offset 2px)
- `prefers-reduced-motion` respecté (animations désactivées)
- Alt text descriptif sur toutes images (sauf décoratives = `alt=""`)
- `aria-label` sur boutons icône-seulement
- Liens avec texte explicite (pas de "cliquez ici")
- Formulaires avec `<label>` associés et messages d'erreur clairs
- Skip link "Aller au contenu principal" pour lecteurs d'écran

---

## 🔐 Sécurité

### Headers HTTP (via Cloudflare Pages `_headers` file)
```
/*
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), camera=(), microphone=()
  Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self' https://api.resend.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com
```

### Formulaires
- Validation Zod **côté serveur** (la validation client est cosmétique)
- Cloudflare Turnstile pour protection bot
- Rate limiting 3 requêtes / minute / IP (KV Cloudflare)
- Sanitization input (pas de HTML raw)
- Logs des tentatives suspectes

### Secrets
- Variables d'env sur Cloudflare Pages dashboard
- `.env.example` commit, `.env` jamais commit
- Resend API key, Turnstile secret, emails admin : secrets uniquement

---

## 📁 Structure dossier (à scaffolder)

```
yk-groupe.com-fullcode/
├── .claude/
│   └── CLAUDE.md                    ← ce fichier
├── public/                          ← assets statiques servis tel quels
│   ├── favicon.svg
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   ├── og/                          ← images Open Graph (1200×630)
│   ├── robots.txt
│   └── .well-known/
│       └── security.txt
├── src/
│   ├── layouts/
│   │   ├── BaseLayout.astro         ← HTML root + <Seo /> + <Header /> + <Footer />
│   │   ├── PageLayout.astro         ← pour pages standards
│   │   └── BlogPostLayout.astro     ← futur blog
│   ├── pages/
│   │   ├── index.astro              ← /
│   │   ├── notre-histoire.astro     ← /notre-histoire/
│   │   ├── creation-de-site-internet/
│   │   │   ├── index.astro
│   │   │   ├── site-vitrine.astro
│   │   │   ├── site-e-commerce.astro
│   │   │   └── hebergement-web.astro
│   │   ├── strategie-digitale/
│   │   │   ├── index.astro
│   │   │   ├── referencement-seo.astro
│   │   │   ├── google-ads.astro
│   │   │   └── reseaux-sociaux.astro
│   │   ├── nos-realisations.astro
│   │   ├── faq.astro
│   │   ├── contact.astro
│   │   ├── mentions-legales.astro
│   │   ├── politique-de-cookies.astro
│   │   ├── 404.astro
│   │   ├── sitemap-index.xml.ts     ← auto via @astrojs/sitemap
│   │   └── api/
│   │       └── contact.ts           ← endpoint formulaire
│   ├── components/
│   │   ├── seo/
│   │   │   ├── Seo.astro            ← <title>, meta, OG, canonical
│   │   │   ├── JsonLd.astro         ← Schema.org
│   │   │   └── Breadcrumb.astro     ← breadcrumb visuel + schema
│   │   ├── layout/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   └── MobileNav.astro      ← island React (hydraté)
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── Services.astro
│   │   │   ├── About.astro
│   │   │   ├── Process.astro
│   │   │   ├── CtaBand.astro
│   │   │   └── Portfolio.astro
│   │   ├── ui/
│   │   │   ├── Button.astro
│   │   │   ├── Card.astro
│   │   │   ├── Badge.astro
│   │   │   └── Accordion.astro
│   │   └── forms/
│   │       └── ContactForm.astro    ← island React
│   ├── content/                     ← content collections (futur blog)
│   │   └── config.ts
│   ├── lib/
│   │   ├── schema.ts                ← helpers Schema.org typés
│   │   ├── seo.ts                   ← génération meta tags
│   │   ├── contact.ts               ← logique envoi email
│   │   └── utils.ts
│   ├── styles/
│   │   └── globals.css              ← Tailwind + tokens design YK
│   ├── types/
│   │   └── index.ts
│   └── env.d.ts
├── astro.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── pnpm-lock.yaml
├── .env.example
├── .gitignore
├── .prettierrc
├── .eslintrc.cjs
└── README.md
```

---

## 📐 Design system YK Groupe

### Couleurs — charte Électrique (light, par défaut)
Tokens CSS définis dans `src/styles/globals.css` (`:root`) :
```
--yk-bg:        #F6F7FB    (fond page)
--yk-surface:   #FFFFFF    (cards, modales)
--yk-surface-2: #F0F2F8    (sections alternées)
--yk-border:    #E5E7EE
--yk-border-2:  #CBD0DC
--yk-text:      #0A0E27    (titres, ~noir bleuté)
--yk-text-2:    #3B4168    (corps)
--yk-text-muted:#5E6480    (≥4.5:1 WCAG AA)
--yk-accent:    #0047FF    (bleu électrique — primary)
--yk-error:     #B91C1C    (rouge sémantique uniquement, pas brand)
--yk-success:   #16A34A
--yk-warning:   #B45309
```
**Important** : la marque est **bleu électrique (#0047FF) + noir bleuté (#0A0E27)**. Le rouge n'est utilisé **que** comme couleur sémantique d'erreur (`--yk-error`). Ne jamais introduire un rouge en tant que couleur d'accent ou décor.

Le bloc `[data-theme="dark"]` (charte Nuit) est défini dans le même fichier mais n'est plus activé sur le site public depuis le commit `9cf1dd6` (toggle retiré). Il reste appliqué uniquement au dashboard admin `/v9ex67b/`.

### Typographie
- **Montserrat** variable (weights 300-900)
- H1 : 56-72px desktop / 32-40px mobile
- H2 : 36-48px desktop / 24-32px mobile
- H3 : 20-24px
- Body : 16-17px / line-height 1.7

---

## 🧭 Phases d'exécution

### Phase 1 — Setup (1-2h)
1. Créer repo GitHub `yk-groupe-com` (privé)
2. Scaffolder Astro 5 + TypeScript + Tailwind + ESLint + Prettier
3. Configurer `tailwind.config.ts` avec tokens YK
4. Composants layout de base (BaseLayout, Header, Footer)
5. Composants SEO (Seo, JsonLd, Breadcrumb)
6. Connecter Cloudflare Pages au repo (déploiement auto)
7. Configurer domaine temporaire `new.yk-groupe.com` (ou `pages.dev` subdomain pour démarrer)

### Phase 2 — Pages marketing (4-6h)
1. Homepage (hero + services + about + process + portfolio + CTA)
2. Notre histoire (timeline éditoriale)
3. Hubs services (création web / stratégie digitale)
4. Pages services détails (× 6)
5. Nos réalisations
6. FAQ (avec Schema.org FAQPage)
7. Contact (form server-side + Resend + Turnstile)
8. Mentions légales + Politique cookies
9. 404 sur mesure

### Phase 3 — SEO & Schema.org complet (2h)
1. Tous les frontmatter SEO renseignés
2. JSON-LD Schema.org par page vérifié avec Google Rich Results Test
3. Sitemap.xml validé
4. robots.txt
5. Soumission Google Search Console + Bing Webmaster

### Phase 4 — Performance & a11y (2h)
1. Lighthouse 100/100/100/100 par page
2. Core Web Vitals verts
3. Test WCAG 2.1 AA avec axe-core
4. Test responsive sur toutes tailles

### Phase 5 — Switch domaine production (15 min)
DNS apex `yk-groupe.com` pointé sur Cloudflare Pages, redirect `www → apex` actif.

---

## 📝 Memory & documentation

### Fichiers à tenir à jour
- `tache-a-effectuer.md` (racine) : éléments que YK doit fournir (photos clients, adresse exacte, téléphone, email, coordonnées GPS, logos clients à afficher)
- `README.md` : setup dev local, scripts, variables d'env, workflow
- Memory Claude (`.claude/projects/.../memory/`) : décisions clés, stack, conventions spécifiques découvertes

### Règle mémoire
À chaque session qui apporte une décision technique, un changement de périmètre ou un feedback user → mettre à jour la memory appropriée.

---

## 🚫 Anti-patterns à éviter

1. **Sur-hydrater** : chaque île React = coût. Hydrater uniquement ce qui bouge (menu mobile, form, carousel).
2. **Dépendances gratuites** : avant d'ajouter un package, se demander "est-ce que 15 lignes custom suffisent ?".
3. **Optimisation prématurée** : coder proprement d'abord, optimiser quand on voit une métrique qui dérive.
4. **Images non optimisées** : tout passer par `<Image>` d'Astro, jamais de `<img src>` brut.
5. **Inline JS inutile** : Astro = static, pas besoin de JS pour afficher du texte.
6. **Ignorer Lighthouse warnings** : chaque warning = dette technique qui grandit.
7. **Commits fourre-tout** : 1 commit = 1 changement cohérent.

---

## 🧠 Principes de coding — karpathy-guidelines (installé, scope user)

**Skill installé** : `andrej-karpathy-skills@karpathy-skills` (scope user, global).
Source : <https://github.com/forrestchang/andrej-karpathy-skills>

**Application obligatoire avant chaque tâche non-triviale** — checklist mentale :

| # | Règle | Question à se poser |
|---|-------|---------------------|
| 1 | **Think Before Coding** | Ai-je listé mes assumptions ? Y a-t-il plusieurs interprétations ? Si oui → demander au user. |
| 2 | **Simplicity First** | Est-ce le minimum de code qui résout le problème ? Pas d'abstraction, pas de feature spéculative. |
| 3 | **Surgical Changes** | Touche-t-on uniquement ce qui est demandé ? Pas d'"améliorations" adjacentes non sollicitées. |
| 4 | **Goal-Driven Execution** | Les critères de succès sont-ils vérifiables ? (`astro check`, build, page testée en navigateur) |

**Pour les tâches multi-étapes**, énoncer un plan bref avant de coder :
```
1. [Étape] → vérifier : [critère]
2. [Étape] → vérifier : [critère]
```

**Anti-pattern observé (2026-04-30)** : commit `1cb7aa6` (USE_OAUTH_REVIEWS tri-state) ajouté comme workaround OAuth alors que l'utilisateur a finalement choisi Trustindex → code mort en 30 min. Leçon : avant de patcher un bug intermédiaire, demander si la stratégie globale est verrouillée.

---

## 🧾 Rappels permanents pour Claude

- 🎯 Livrer 100/100/100/100 Lighthouse, pas 95
- 🔒 TypeScript strict, zéro `any`
- ⚡ HTML < 80 KB, CSS < 15 KB, JS 0 KB par défaut
- 🔍 SEO natif, jamais Yoast, jamais plugin
- 🗺️ Schema.org injecté automatiquement depuis frontmatter typé
- 🎨 Design system YK (bleu électrique #0047FF + noir bleuté #0A0E27 + Montserrat) cohérent partout
- ♿ WCAG 2.1 AA minimum, testé axe-core
- 🔐 Headers sécurité configurés dans `_headers` Cloudflare
- 📦 Dépendances minimales
- 💬 Commits conventionnels (`feat:`, `fix:`, `refactor:`, `perf:`, `docs:`)
- 🚀 Preview Cloudflare Pages sur chaque PR
- 🧠 Décisions prises par Claude, validation user sur rendu visuel uniquement
- 📋 Items à fournir par user listés dans `tache-a-effectuer.md`

---

## 📎 Annexes

### À compléter par Claude au fil du projet
- [ ] Repo GitHub créé : URL ici
- [ ] Cloudflare Pages projet : nom + URL preview
- [ ] Domaine temporaire : URL (ex. `new.yk-groupe.com` ou `yk-groupe.pages.dev`)
- [ ] Resend API configurée : domaine vérifié, DKIM+SPF+DMARC OK
- [ ] Cloudflare Turnstile : site key + secret obtenus
- [ ] Cloudflare Web Analytics : token obtenu
- [ ] Google Search Console : propriété vérifiée

### À fournir par l'utilisateur
Voir `tache-a-effectuer.md` (créé en début de Phase 2).
