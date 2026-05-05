---
name: Config baseline — stack, secrets, bindings, CSP
description: Référence complète de la configuration technique du projet (source de vérité)
type: project
originSessionId: 3edf3fbb-22e1-411a-b79f-329e76f8829f
---
# Configuration baseline — YK Groupe Platform

## Stack (verrouillée)
- **Framework** : Astro 5.1.1 + `@astrojs/cloudflare` adapter v12
- **Langage** : TypeScript strict — `astro check` tourne au build, toute erreur bloque le déploiement
- **CSS** : Tailwind CSS 3.4 (pas v4 — reste sur v3 stable) + tokens design YK Groupe
- **Police** : Montserrat Variable (`@fontsource-variable/montserrat`, self-hosted)
- **Déploiement** : Cloudflare Pages — push `main` → deploy auto
- **SSR** : `export const prerender = false` sur chaque route dynamique
- **Secrets runtime** : `Astro.locals.runtime.env.MA_VARIABLE` (pas `import.meta.env` pour les secrets)
- **Prefetch** : désactivé (`prefetch: false` dans astro.config ou non configuré) — élimine `/_astro/page.js` du critical path

## astro.config.mjs — état actuel (v0.9)
```js
export default defineConfig({
  site: 'https://yk-groupe.com',
  adapter: cloudflare({
    imageService: 'compile',  // ← ajouté v0.9 (Michel) — supprime warning sharp
    routes: { extend: { exclude: ['/sitemap*.xml', '/og/*', '/fonts/*'] } }
  }),
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  vite: { css: { transformer: 'postcss' } },
  integrations: [sitemap({ filter: (page) => !page.includes('/v9ex67b/') })],
  compressHTML: true,
});
```
**Règle** : `imageService: 'compile'` doit rester DANS le bloc adapter cloudflare, pas au niveau root defineConfig.
**Règle** : `export const prerender = true` obligatoire sur toutes les pages sans fetch DB/runtime.

## Repo & URLs
- **GitHub** : https://github.com/yasarykgroupe-alt/yk-groupe-com.git (branche `main`)
- **Preview** : https://v2.yk-groupe.com
- **Production** : https://yk-groupe.com (à basculer depuis WordPress)

## Secrets Cloudflare Pages — Variables and Secrets

| Variable | Module | Statut |
|---|---|---|
| `ADMIN_TOKEN` | [ADMIN] | ✅ Configuré |
| `DB` | [DB] | ✅ Binding D1 |
| `RESEND_API_KEY` | [CONTACT][BOOKING] | ✅ Configuré |
| `CONTACT_EMAIL_FROM` | [CONTACT] | ✅ Configuré |
| `CONTACT_EMAIL_TO` | [CONTACT] | ✅ Configuré |
| `PUBLIC_TURNSTILE_SITE_KEY` | [CONTACT] | ✅ Configuré |
| `TURNSTILE_SECRET_KEY` | [CONTACT] | ✅ Configuré |
| `PUBLIC_CF_ANALYTICS_TOKEN` | [SITE] | ✅ Configuré |
| `PUBLIC_GOOGLE_MAPS_API_KEY` | [MAP] | ✅ Configuré (runtime env) |
| `GOOGLE_PLACES_API_KEY` | [SITE] | ✅ Configuré |
| `GOOGLE_PLACE_ID` | [SITE] | ✅ Configuré |
| `GOOGLE_OAUTH_CLIENT_ID` | [SITE] | ✅ Configuré |
| `GOOGLE_OAUTH_CLIENT_SECRET` | [SITE] | ✅ Configuré |
| `GOOGLE_OAUTH_REFRESH_TOKEN` | [SITE] | ✅ Configuré |
| `IMAGES` | [PORTFOLIO] | ⏳ À configurer (binding R2 bucket `yk-images`) |
| `R2_PUBLIC_URL` | [PORTFOLIO] | ⏳ À configurer (URL publique du bucket R2) |

## Bindings Cloudflare Pages

| Binding | Type | Nom | Statut |
|---|---|---|---|
| `DB` | D1 Database | yk-groupe-db | ✅ Actif |
| `IMAGES` | R2 Bucket | yk-images | ⏳ À créer |

## Headers HTTP — public/_headers (état actuel complet)
```
/*
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), camera=(), microphone=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
  Cross-Origin-Embedder-Policy: unsafe-none
  Content-Security-Policy: [voir ci-dessous]
  X-Robots-Tag: index, follow

/assets/* + /_astro/* + /fonts/* + /images/*
  Cache-Control: public, max-age=31536000, immutable

/robots.txt
  Cache-Control: public, max-age=86400
```

## CSP — connect-src complet
```
connect-src 'self'
  https://api.resend.com
  https://challenges.cloudflare.com
  https://cloudflareinsights.com
  https://maps.googleapis.com
  https://maps.gstatic.com
  https://places.googleapis.com
  https://mybusiness.googleapis.com
  https://mybusinessaccountmanagement.googleapis.com
  https://mybusinessbusinessinformation.googleapis.com
  https://oauth2.googleapis.com
  https://nominatim.openstreetmap.org
```
**Règle** : tout nouveau service externe → mettre à jour `public/_headers`.

## SEO technique — fichiers critiques
- `src/pages/robots.txt.ts` — endpoint Astro SSR dynamique (bypass Cloudflare AI Audit qui injecte dans les robots.txt statiques)
- Sitemap généré par `@astrojs/sitemap` — filtre `/v9ex67b/` automatiquement
- `src/components/seo/Seo.astro` — title, meta, OG, canonical, hreflang
- `src/components/seo/JsonLd.astro` — Schema.org JSON-LD

## Design system — Thème NUIT (validé, ne pas changer)
- Fond principal : `#07080D`
- Surface 1 : `#101119` / Surface 2 : `#181A26`
- Bordures : `#22253A` / `#343855`
- Texte : `#F4F5FA` / `#C9CCE0`
- Text muted (WCAG AA) : `#5E6480` (ratio 5.46:1 sur #07080D — ne pas remettre #6B7390)
- Primaire : `#00E0FF` (cyan)
- Accent : `#A78BFA` (violet) / `#FBBF24` (ambre)
- Rouge : `#B2353B`
- Bouton CTA : gradient `linear-gradient(135deg, #00E0FF, #A78BFA)`, texte `#07080D`
- Logo header : `logo-yk-groupe-white.png`, taille `h-12`

## TypeScript — règles strictes
- Toujours typer explicitement les paramètres de fonctions
- Jamais de `any` implicite
- Apostrophes françaises → guillemets doubles : `"l'Auvergne"` pas `'l'Auvergne'`
- Scripts `is:inline` : utiliser `.ts` dans les `<script>` du dashboard (pas dans les composants publics)
- Lib admin auth centralisée : `src/lib/admin-auth.ts` → `isAdmin(cookies, env)`
- `is:inline define:vars` dans les composants publics → vanilla JS uniquement (pas TS)
