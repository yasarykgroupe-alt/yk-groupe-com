---
name: Intégrations techniques — routes SSR, APIs, pièges TS
description: Détail des intégrations externes actives et des règles techniques critiques
type: project
originSessionId: 3edf3fbb-22e1-411a-b79f-329e76f8829f
---
## Règle SSR critique (mise à jour v0.9)
- Pages statiques (sans fetch DB, sans runtime env) → `export const prerender = true`
- Pages dynamiques (fetch DB, API calls) → `export const prerender = false`
- Routes API → toujours `export const prerender = false`
- Pages admin → toujours `export const prerender = false`

**Statique (prerender=true)** : notre-histoire, faq, mentions-legales, politique-de-cookies, 404, toutes les pages services, toutes les landing pages locales, blog/index, blog/[slug], robots.txt.ts
**Dynamique (prerender=false)** : index.astro (fetch réalisations), contact.astro, nos-realisations.astro, toutes les `/api/*`, `/v9ex67b/*`

Les secrets se lisent via `Astro.locals.runtime.env.MA_VARIABLE` (pas `import.meta.env`).
Exception : `PUBLIC_GOOGLE_MAPS_API_KEY` → lire les deux : `runtime?.env?.PUBLIC_GOOGLE_MAPS_API_KEY ?? import.meta.env.PUBLIC_GOOGLE_MAPS_API_KEY`

## Auth admin centralisée
```ts
import { isAdmin } from '@lib/admin-auth';
// Usage dans une APIRoute :
if (!isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);
```
Fichier : `src/lib/admin-auth.ts`

## Google Maps JS API (carte clients)
- Clé : `PUBLIC_GOOGLE_MAPS_API_KEY` (runtime env Cloudflare)
- Chargement : lazy via `IntersectionObserver` (rootMargin: 500px)
- Thème : dark custom
- 47 marqueurs colorés par secteur + fitBounds auto
- Fallback : 47 clients hardcodés si D1 vide

## Google Business Profile API (avis Google)
Flow OAuth2 avec refresh token (long-lived) :
1. POST `https://oauth2.googleapis.com/token` → access_token
2. GET accounts → GET locations → GET reviews
Secrets : `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, `GOOGLE_OAUTH_REFRESH_TOKEN`

## Google Places API (TestimonialsGrid)
- Clé : `GOOGLE_PLACES_API_KEY` (runtime env)
- Place ID : `GOOGLE_PLACE_ID`
- Endpoint : `GET /api/reviews`
- Stars rendu : Unicode ★☆ (plus de SVG inline — performance)

## Cloudflare Turnstile (anti-spam contact)
- Widget côté client : `data-sitekey={PUBLIC_TURNSTILE_SITE_KEY}`, `data-theme="dark"`
- Vérification serveur : POST `https://challenges.cloudflare.com/turnstile/v0/siteverify`
- Secret : `TURNSTILE_SECRET_KEY`

## Resend (emails transactionnels)
- Contact : `POST /api/contact` → validation Zod + Turnstile → Resend API
- Booking : `src/lib/booking-email.ts` → email confirmation + lien annulation
- `SITE_URL` pour les liens : `import.meta.env.SITE ?? 'https://v2.yk-groupe.com'`
- Lien admin dans les emails de booking : `/v9ex67b/`
- Domaine expéditeur : `no-reply@yk-groupe.com` (DKIM+SPF+DMARC configurés)

## Cloudflare D1 (base de données SQLite)
- Binding : `DB` (via `Astro.locals.runtime.env.DB`)
- Tables : `availability`, `blocked_dates`, `bookings`, `settings`, `realisations`
- Migration via bouton admin : `POST /api/admin/init-db`

## Cloudflare R2 (stockage images)
- Binding : `IMAGES` (⏳ à créer dans dashboard Cloudflare)
- Variable : `R2_PUBLIC_URL` = URL publique du bucket
- Endpoint upload : `POST /api/admin/upload`
- Images servies localement dans `/public/images/` (cache long-lived) en attendant R2

## Cloudflare Web Analytics
- Token : `PUBLIC_CF_ANALYTICS_TOKEN` (configuré côté Cloudflare)
- ⏳ À intégrer dans `BaseLayout.astro` pour monitoring CWV prod

## Nominatim (géocodage admin)
- URL : `https://nominatim.openstreetmap.org/search?q={ville}, France&format=json&limit=1`
- Header requis : `User-Agent: YKGroupe-Admin/1.0`
- Autorisé dans CSP connect-src

## TypeScript — pièges critiques
- `astro check` tourne dans le build Cloudflare → erreur TS = déploiement bloqué
- Apostrophes françaises : toujours guillemets doubles `"l'Auvergne"` pas `'l'Auvergne'`
- Typer explicitement tous les paramètres de fonctions
- Dans `<script>` admin (TypeScript) : fonctions exposées globalement via `window.maFonction`
- `is:inline define:vars` dans les composants publics → vanilla JS uniquement (pas TS)
- `imageService: compile` → NE PAS UTILISER en mode SSR Cloudflare Workers (compile error)

---

## INTÉGRATIONS FUTURES PLANIFIÉES

### Blog (Content Collections)
- Astro Content Collections + MDX + validation Zod
- `src/content/blog/*.mdx` → pages `/blog/[slug]/`
- Schema.org BlogPosting automatique

### CRM léger (D1)
- Table `leads` dans D1 : nom, email, message, date, statut
- Dashboard admin : liste leads + pipeline (Nouveau/Contacté/Devis/Gagné/Perdu)

### Système de devis (Resend + D1)
- Formulaire qualificatif → stockage D1 → génération PDF → Resend
- Librairie PDF : `@react-pdf/renderer` ou `pdfmake` (à évaluer)

### Chatbot Claude API (optionnel)
- Qualification de leads via Claude API
- Widget flottant côté client → API endpoint SSR → Claude API
- Redirection vers formulaire si lead qualifié
