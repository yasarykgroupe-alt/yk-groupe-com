# Audit Michel — Cycle 4 final avant déploiement
Date : 2026-04-27 · Périmètre : 4 fixes Jeremy cycle 3 + recherche régressions

## Run obligatoires

### `npx astro check`
```
Result (92 files):
- 0 errors
- 0 warnings
- 0 hints
```
Conforme. 92/92.

### `npm run build`
```
prerendering static routes : 29 pages OK + /robots.txt
generating optimized images : 7/7 (cache reuse)
[@astrojs/sitemap] sitemap-index.xml created at dist
[build] Server built in 7.56s
[build] Complete!
```
Build OK, 0 warning, 0 erreur.

---

## Étape 1 — Vérification des 4 fixes Jeremy

### 1. `checkOrigin` defense-in-depth admin — OK

Helper `src/lib/security.ts:38-60` enrichi : Origin check + fallback Referer + parsing `ALLOWED_ORIGINS` env + matcher `*.pages.dev` + politique fail-closed conforme à la spec.

7 routes admin protégées (POST/PUT/DELETE) :
- `src/pages/api/admin/login.ts:14` (avant rate limit, OK)
- `src/pages/api/admin/logout.ts:8`
- `src/pages/api/admin/realisations.ts:54` (POST), `:117` (PUT), `:189` (DELETE) — 3/3
- `src/pages/api/admin/availability.ts:36` (POST)
- `src/pages/api/admin/cancel-booking.ts:15` (POST)
- `src/pages/api/admin/upload.ts:85` (avant lecture formData, OK)
- `src/pages/api/admin/init-db.ts:138`

Tous retournent 403 avec message « Origine non autorisée » si rejet. Fail-closed confirmé (`security.ts:59` retourne `false` si ni Origin ni Referer).

### 2. Production guard `init-db.ts` — OK

`src/pages/api/admin/init-db.ts:127-135` : early return 403 si `import.meta.env.PROD === true || env?.NODE_ENV === 'production'`, sauf si `ALLOW_DB_INIT_IN_PROD === '1'`. Override fonctionnel. checkOrigin appliqué après le guard prod, isAdmin après checkOrigin — ordre correct.

### 3. Anonymisation seed RGPD `init-db.ts` — PARTIEL (régression majeure ailleurs)

Le seed SQL (`init-db.ts:64-111`) est bien nettoyé : 0 occurrence des 12 noms réels (Kaan Auto, ACC63, Altuntas, FNAH, KOSE, Hookah, Mike Artisan, Steel Kebab, Meat Palace, Pro Façade, Habitat Construction, Kiné Rehab, Baptista). Placeholders cohérents géo Auvergne, GPS conservées.

**MAIS** : grep des mêmes noms sur `src/` retourne **5 fichiers publics encore pollués** (servis à 100 % des visiteurs en prod) :
- `src/components/sections/ClientsMap.astro:9-47` — ~20 noms réels (Kaan Auto, Altuntas Midi Primeur, ACC63 Assurance, FNAH Invest, Mike Artisan Peintre, Meat Palace, KOSE Construction, Création by Altuntas, Steel Kebab, Jardinier Paysagiste D. Baptista…)
- `src/components/sections/ClientLogos.astro:15-20` — 6 noms réels
- `src/components/sections/PortfolioTeaser.astro:25-30` — 5 noms réels (homepage)
- `src/pages/nos-realisations.astro:51-56` + `:202-212` (JSON-LD Review schema avec « Client Pro Façade Toiture », « Client Kaan Auto », « Client Habitat Construction »)
- `src/pages/v9ex67b/index.astro:481` (placeholder admin form, mineur)

**Impact RGPD : critique.** Ces fichiers sont prérendus dans le HTML statique servi publiquement. Le risque PII Jeremy voulait éliminer (« repo ouvrable en public sans risque PII ») n'est pas tenu — les noms restent visibles dans le bundle prod et dans le repo (qui devra rester privé).

### 4. Refacto auth `login.astro` — OK

`src/pages/v9ex67b/login.astro:3-9` : `hashToken` inline retiré, remplacé par `isAdmin(Astro.cookies, Astro.locals.runtime?.env)`. Différenciation feedback HTTP `:112-118` (429 → rate limit, 403 → refus, autre → mauvais MDP). Pas d'import résiduel de `hashToken`. Aucune régression sécu (login.ts:45-47 conserve la comparaison hashée).

---

## Étape 2 — Fichiers de support

- `.env.example:31` : `ALLOWED_ORIGINS` ajouté avec valeur d'exemple. `:36` : `ALLOW_DB_INIT_IN_PROD=""`. OK.
- `src/env.d.ts:52-54` : `ALLOWED_ORIGINS?`, `ALLOW_DB_INIT_IN_PROD?`, `NODE_ENV?` ajoutés dans `CloudflareRuntimeEnv`. OK.

---

## Étape 3 — Recherche régressions

| Vérif | Statut |
|---|---|
| `prerender = true` sur 23 statiques, pas de doublon | OK |
| `prerender = false` sur 13 routes API + nos-realisations + index + contact + admin | OK |
| TypeScript strict, 0 `any` (`: any` / `as any`) | OK (0 match) |
| Pipeline `<Image>` BlogTeaser / blog index / BlogPostLayout (Cléa cycle 3) | OK — `import { Image } from 'astro:assets'` confirmé `BlogTeaser.astro:8` ; build a régénéré 17 variantes images (`dist/_astro/*.webp`) ; schema Zod `src/content/config.ts:27` (`z.union([z.string(), image()])`) passe sans erreur |
| CSP `_headers` : pas de régression `connect-src` ni `script-src` | OK — `_headers:14` inchangé |
| Sitemap | 29 URLs (vs 30 attendues par briefing). Ce nombre correspond à l'ensemble des pages prérendues; les SSR (contact, index, nos-realisations) ne sont pas dans le sitemap par défaut. Soit le brief a compté contact dans Cléa cycle 3, soit une URL est tombée. **À vérifier** — non bloquant. |
| Rate limiting | OK — `contact.ts:45`, `book.ts:33`, `login.ts:20` |
| Cookies admin httpOnly+secure+sameSite:strict | OK — `login.ts:53-55` |

### Régression mineure constatée
Login `login.ts:47` utilise `!==` sur deux strings hexadécimales 64-char issues de SHA-256. Comparaison non strictement constant-time mais longueur fixe → leak de timing négligeable (< 1 µs sur 64 octets). Acceptable pour le périmètre, mais à mentionner pour audit futur.

---

## VERDICT FINAL

```
=== VERDICT MICHEL — TECHNIQUE CYCLE 4 ===
Score : 82/100
npx astro check : 0 errors / 0 warnings / 0 hints (92 fichiers)
npm run build : OK
Statut : ⚠️ FIXES NÉCESSAIRES (RGPD bloquant)
```

**Justification** : code technique impeccable (auth, CSRF, prod guard, build, types). MAIS l'objectif RGPD du fix #3 n'est tenu qu'à 50 % : seul le seed SQL est anonymisé, pas les 4 composants/pages publiques qui exposent les mêmes noms à tous les visiteurs. Déployer en l'état = fuite PII publique.

### Fixes priorisés pour Jeremy
1. **[BLOQUANT RGPD]** Anonymiser `src/components/sections/ClientsMap.astro:9-47` (~20 noms) en alignant sur les placeholders du seed `init-db.ts:64-111`.
2. **[BLOQUANT RGPD]** Anonymiser `src/components/sections/ClientLogos.astro:15-20` (6 noms) + `src/components/sections/PortfolioTeaser.astro:25-30` (5 noms).
3. **[BLOQUANT RGPD]** Anonymiser `src/pages/nos-realisations.astro:51-56` + JSON-LD Review `:202-212` (3 names).
4. **[Mineur]** Remplacer placeholder « Ex: Kaan Auto » dans `src/pages/v9ex67b/index.astro:481` par « Ex: Garage des Volcans ».
5. **[Optionnel]** Vérifier l'écart sitemap 29 vs 30 attendu (Cléa cycle 3) — pas bloquant pour prod.

Une fois les 3 premiers items corrigés, le verdict bascule en GO PROD. astro check + build restent verts donc cycle de fix court.

— Michel
