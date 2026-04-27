# Michel — Cycle 8 (validation finale fixes Jeremy)

**Date** : 2026-04-27
**Auteur** : Michel (sceptique paranoïaque)
**Mission** : valider empiriquement les 3 fixes Jeremy cycle 7 avant GO PROD final.

---

## Runs obligatoires

### `npx astro check`
```
Result (92 files):
- 0 errors
- 0 warnings
- 0 hints
```
**0 / 0 / 0** — RAS.

### `npm run build`
- Build OK en 6.48s server bundle
- 33 routes prerendered (homepage, services, blog × 6, FAQ, contact, mentions, agences locales × 7, etc.)
- `sitemap-index.xml` généré
- robots.txt SSR émis
- Vite client transformed 8 modules, gzip 2.68 kB
- **Aucun warning esbuild minify** (regression cycle 6 Alexia → toujours fixée après modifs Cléa)
- Note non-bloquante : « Upload R2 ignoré — vars manquantes » (env local, attendu)

**Statut : OK**.

---

## Checks empiriques sceptiques

### 1. `/api/reviews.ts` — rate limit
**Hypothèse à valider :** `checkRateLimit` est-il vraiment au début du handler ?
- Lignes 61-74 : `ip` capté via `CF-Connecting-IP`, fallback `'unknown'`.
- `checkRateLimit({ kv: cfEnv.RATE_LIMIT, key: 'reviews', limit: 30, windowSeconds: 60 })`.
- Réponse 429 avec message FR si refus.
- **Position** : juste après extraction `cfEnv`, AVANT toute logique OAuth/Places. Bon.
- **Fail-open KV absent** : confirmé via `src/lib/security.ts:73` (`if (!opts.kv) return true`) + commentaire explicite ligne 60. Cohérent avec contact/book.
- **OK**.

### 2. `src/db/schema.sql` — UNIQUE INDEX
Ligne 43 : `CREATE UNIQUE INDEX IF NOT EXISTS idx_bookings_date_time ON bookings(date, time);`
Précédé d'un commentaire explicatif (lignes 37-42) sur la limitation `ALTER TABLE ADD CONSTRAINT` de SQLite/D1. **OK**.

### 3. `src/pages/api/admin/init-db.ts` — index dans batch
Ligne 38 : `CREATE UNIQUE INDEX IF NOT EXISTS idx_bookings_date_time ON bookings(date, time)` présent dans le tableau `SCHEMA`, après le `CREATE TABLE bookings` (ligne 33). Idempotent, applicable à chaud sur prod via batch. Commentaire migration ligne 34-37. **OK**.

### 4. `src/content/config.ts` — coexistence 3 modifs
**Hypothèse à valider :** les changements Jeremy + Cléa sont-ils tous présents sans conflit ?
- Ligne 25 : `dateModified: z.coerce.date().optional()` (Cléa, EEAT).
- Ligne 34 : `image: z.union([z.string().min(1), image()]).optional()` (Jeremy, anti-string-vide).
- Ligne 38 : `imageAlt: z.string().min(10)` (Cléa, requis sans default).
- Les 3 coexistent, ordre logique, schema cohérent. Build green confirme la validité Zod sur tous les 6 articles blog. **OK**.

### 5. Non-régression
- **checkOrigin sur 9 routes admin** : vérifié 9 handlers (POST availability, login, init-db, cancel-booking, upload, logout + POST/PUT/DELETE realisations) — chacun appelle `checkOrigin(request, env?.ALLOWED_ORIGINS)` ou variante `locals.runtime?.env?.ALLOWED_ORIGINS`. **OK 9/9**.
- **init-db prod guard** : lignes 132-140, `isProd && !overrideAllowed` → 403. Override via `ALLOW_DB_INIT_IN_PROD=1`. Intact. **OK**.
- **Prerender** : `export const prerender = false` confirmé sur reviews.ts (ligne 1) et init-db.ts (ligne 1). Routes statiques (33 pages) toujours prerenderées au build. **OK**.

### 6. Build local — pas de warning esbuild
`npm run build 2>&1 | grep -iE "warn|error|esbuild|minif"` retourne uniquement `0 errors / 0 warnings` (de astro check). Aucune trace esbuild minify warning. Le fix cycle 6 Alexia tient après les modifs Cléa/Jeremy cycle 7. **OK**.

---

## Verdict

```
=== VERDICT MICHEL — CYCLE 8 ===
Score : 100/100
npx astro check : 0/0/0
npm run build : OK
Statut : ✅ GO PROD
```

**Hypothèse à valider :** ai-je raté quelque chose ? — J'ai croisé : code source des 4 fichiers cibles, lib/security.ts (fail-open KV), grep checkOrigin sur tout `src/pages/api`, output build complet (zéro warning esbuild). Les 3 fixes Jeremy sont chirurgicaux, alignés sur les patterns existants, sans régression mesurable. Les 3 modifs Cléa/Jeremy dans `content/config.ts` coexistent proprement. **Rien à signaler.**

Action user pour finaliser migration prod (rappel Jeremy) :
1. `ALLOW_DB_INIT_IN_PROD=1` temporairement sur Cloudflare Pages.
2. POST `/api/admin/init-db/` (admin authentifié).
3. Vérif index : `wrangler d1 execute yk-bookings --command "SELECT name FROM sqlite_master WHERE type='index' AND name='idx_bookings_date_time'"`.
4. Retirer `ALLOW_DB_INIT_IN_PROD`.

— Michel
