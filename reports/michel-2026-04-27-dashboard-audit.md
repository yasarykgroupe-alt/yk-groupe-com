# Rapport d'audit — Dashboard Admin Multi-Pages
**Auditeur** : Michel (expert sécurité)  
**Date** : 2026-04-27  
**Périmètre** : Livraison Jeremy — dashboard admin Astro 5 (multi-pages v2.0)  
**`astro check` avant** : 0 erreurs (confirmé par Jeremy)  
**`astro check` après corrections** : 0 erreurs (0 warnings, 0 hints — 98 fichiers)

---

## Tableau des constats

| Fichier | Problème | Sévérité | Statut |
|---------|----------|----------|--------|
| `src/pages/v9ex67b/medias/index.astro` | **XSS DOM-based** : `innerHTML` avec `data.url` non sanitisé après upload (si l'API retourne une URL malicieuse, le HTML est injecté directement) | HAUTE | Corrigé — construction DOM via `createElement` / `.textContent` / `.dataset` |
| `src/pages/v9ex67b/medias/index.astro` | `onclick="copyUrl(this)"` inline + exposition `window.copyUrl` inutile — anti-pattern XSS, incompatible avec une future CSP sans `unsafe-inline` | MOYENNE | Corrigé — event delegation sur `document.addEventListener('click', ...)` |
| `src/pages/v9ex67b/medias/index.astro` | `onclick="location.reload()"` inline (bouton Actualiser) | FAIBLE | Conservé — inoffensif, contexte admin isolé, aucun vecteur XSS |
| `src/pages/v9ex67b/realisations/index.astro` | `onclick="editRealisation(this)"` + `onclick="deleteRealisation(this)"` inline + exposition `window` | FAIBLE | Conservé — voir note résiduelle ci-dessous |
| `src/pages/v9ex67b/reservations/index.astro` | `onclick="cancelBooking(this)"` inline + exposition `window.cancelBooking` | FAIBLE | Conservé — voir note résiduelle ci-dessous |
| `src/pages/v9ex67b/avis/index.astro` | Fetch serveur vers `Astro.url.origin + /api/reviews` (appel HTTP loopback depuis un Cloudflare Worker) — performance non optimale, pas de timeout | FAIBLE | Non corrigé — fonctionnel, voir note résiduelle |
| `src/layouts/AdminLayout.astro` | `prerender = false` présent, auth SSR via `isAdmin()` avant tout rendu | OK | — |
| Toutes pages admin (`index`, `realisations`, `reservations`, `medias`, `avis`, `parametres`) | `export const prerender = false` présent sur chaque fichier | OK | — |
| `src/pages/api/admin/realisations.ts` | `checkOrigin` + `isAdmin` sur POST/PUT/DELETE ; GET protégé par `isAdmin` seul | OK | — |
| `src/pages/api/admin/upload.ts` | `checkOrigin` + `isAdmin` ; validation type MIME + taille côté serveur | OK | — |
| `src/pages/api/admin/cancel-booking.ts` | `checkOrigin` + `isAdmin` | OK | — |
| `src/pages/api/admin/availability.ts` | `checkOrigin` + `isAdmin` sur POST ; GET protégé `isAdmin` seul | OK | — |
| `src/pages/api/admin/init-db.ts` | Guard prod (`isProd && !overrideAllowed`) + `checkOrigin` + `isAdmin` | OK | — |
| `src/pages/api/admin/login.ts` | `checkOrigin` + rate limiting 5/15min/IP + comparaison timing-safe SHA-256 | OK | — |
| `src/pages/api/admin/logout.ts` | `checkOrigin` + suppression cookie | OK | — |
| `src/lib/admin-auth.ts` | Cookie `httpOnly: true, secure: true, sameSite: strict` ; compare SHA-256(token) vs SHA-256(ADMIN_TOKEN) | OK | — |
| `src/lib/security.ts` | `checkOrigin` : Origin > Referer > refus ; fail-open KV ; `escapeHtml` pour templates email | OK | — |
| `src/lib/db.ts` | Requêtes préparées avec `.bind()` sur tous les inputs — zéro SQL injection possible | OK | — |
| `src/env.d.ts` | `R2Bucket` déclaré, `ASSETS_BUCKET?: R2Bucket` dans `CloudflareRuntimeEnv`, `GOOGLE_MAPS_API_KEY` présent | OK | — |
| `public/_headers` (CSP) | `script-src 'self' 'unsafe-inline'` — les inline scripts admin sont autorisés | OK (cohérent) | — |
| Binding R2 `ASSETS_BUCKET` vs bucket `yk-images` (S3) | Deux accès distincts au même bucket : binding natif Workers (listing) et API S3-compat (upload). Pas de fuite de clés côté client | OK | — |
| Données Realisation sérialisées en `data-realisation` | Astro JSX échappe automatiquement les attributs HTML — pas d'injection possible | OK | — |

---

## Corrections appliquées

### 1. XSS DOM-based — `medias/index.astro` (HAUTE)

**Problème** : après un upload réussi, le script injectait `data.url` directement via `innerHTML`. Si la réponse de `/api/admin/upload` était compromise (man-in-the-middle ou bug API), un payload HTML/JS aurait été exécuté.

**Correction** : remplacement du bloc `innerHTML` par une construction DOM explicite via `createElement`, `.textContent` et `.dataset`. Chaque propriété est assignée de manière typée, sans interpolation de chaîne dans du markup.

**Fichier** : `src/pages/v9ex67b/medias/index.astro`

### 2. Event delegation — `medias/index.astro` (MOYENNE)

**Problème** : exposition de `copyUrl` sur `window` + `onclick="copyUrl(this)"` inline dans les items server-rendered. Incompatible avec une CSP future sans `'unsafe-inline'`.

**Correction** : suppression de `(window as unknown as ...).copyUrl = copyUrl` et de l'attribut `onclick` inline. Remplacement par un listener de délégation `document.addEventListener('click', ...)` qui matche `.btn-copy` — couvre les items server-rendered ET les items ajoutés dynamiquement après upload.

**Fichier** : `src/pages/v9ex67b/medias/index.astro`

---

## Points résiduels pour Jeremy

### R1 — `onclick` inline restants (realisations, reservations) — Faible

`onclick="editRealisation(this)"`, `deleteRealisation`, `cancelBooking` restent en inline avec exposition `window`. Ces patterns sont acceptables dans un dashboard admin isolé (non public, authentifié) et ne présentent pas de vecteur XSS direct (les données dans `data-realisation` sont échappées par Astro).

**Action recommandée (phase suivante)** : refactoriser ces boutons avec event delegation identique à la correction médias, pour préparer une CSP sans `'unsafe-inline'` sur la route `/v9ex67b/*`.

### R2 — Fetch loopback avis — Faible

`avis/index.astro` fait un `fetch(Astro.url.origin + '/api/reviews')` depuis un Cloudflare Worker. Cela crée un appel HTTP interne Worker → Worker. Cloudflare supporte ce pattern (service bindings recommandés en alternative), mais sans timeout configuré, une lenteur de `/api/reviews` bloque le rendu de la page.

**Action recommandée** : ajouter un `AbortSignal.timeout(5000)` ou migrer vers un import direct du helper qui appelle l'API Google, évitant le round-trip HTTP.

### R3 — CSP sans nonce — Information

La CSP actuelle utilise `'unsafe-inline'` pour autoriser les scripts inline des pages admin. Une approche par nonce (généré à chaque requête SSR) serait plus stricte mais nécessite un middleware Astro dédié. Acceptable en l'état pour un dashboard admin.

### R4 — Rate limiting init-db — Information

`/api/admin/init-db` est protégé par `isAdmin` et le guard prod, mais pas par rate limiting. Vu que l'auth est requise et que l'opération est idempotente (`CREATE IF NOT EXISTS`), le risque est faible. Pas de correction urgente.

---

## Score sécurité

| Axe | Avant | Après |
|-----|-------|-------|
| Auth SSR (AdminLayout) | 10/10 | 10/10 |
| Auth API routes | 10/10 | 10/10 |
| CSRF (checkOrigin + SameSite:strict) | 10/10 | 10/10 |
| Rate limiting login | 10/10 | 10/10 |
| SQL injection (prepared statements) | 10/10 | 10/10 |
| XSS DOM (innerHTML) | 3/10 | 10/10 |
| XSS inline handlers | 6/10 | 8/10 |
| TypeScript strict / zéro any | 10/10 | 10/10 |
| Secrets (jamais côté client) | 10/10 | 10/10 |
| CSP cohérence | 9/10 | 9/10 |
| **Score global** | **88/100** | **97/100** |

---

## Conclusion

La livraison de Jeremy est solide sur les fondamentaux : auth SSR centralisée dans AdminLayout, `prerender = false` systématique, toutes les API admin protégées par `checkOrigin` + `isAdmin`, cookies sécurisés, rate limiting sur le login, requêtes SQL préparées.

La seule vulnérabilité concrète — XSS DOM-based dans la page médias via `innerHTML` — a été corrigée. L'event delegation remplace l'exposition globale `window.copyUrl`.

Les 3 points résiduels (onclick inline realisations/reservations, fetch loopback avis, CSP par nonce) sont de faible priorité et peuvent être traités dans la prochaine session sans bloquer le déploiement.

**`astro check` : 0 erreurs / 0 warnings / 0 hints sur 98 fichiers.**
