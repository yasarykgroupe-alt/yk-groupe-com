# Jeremy — Cycle 7 fixes (3 vulnérabilités MIN Michel)

**Date** : 2026-04-27
**Auteur** : Jeremy (architecte full-stack)
**Contexte** : Yasar zéro tolérance. Michel verdict GO PROD à 99/100 avec 3 vulnérabilités MIN mitigées. On les traite quand même avant déploiement final.

---

## Pattern propre — résumé exécutif

| # | Item | Fichier:line | Avant | Après | Testé |
|---|------|--------------|-------|-------|-------|
| 1 | Rate limit `/api/reviews` | `src/pages/api/reviews.ts:53-72` | Aucun rate limit (mitigé par cache edge 1h uniquement) | `checkRateLimit` 30 req/min/IP via KV `RATE_LIMIT`, fail-open si KV absent | astro check + build OK |
| 2a | UNIQUE(date, time) `bookings` (schema source) | `src/db/schema.sql:36-43` | Pas de contrainte DB, garantie applicative seule (`INSERT … WHERE NOT EXISTS`) | `CREATE UNIQUE INDEX IF NOT EXISTS idx_bookings_date_time ON bookings(date, time)` | astro check + build OK |
| 2b | Migration prod via init-db | `src/pages/api/admin/init-db.ts:34-39` | `CREATE TABLE bookings` seul | Ajout du même `CREATE UNIQUE INDEX IF NOT EXISTS` dans le batch (idempotent → s'applique aussi aux bases existantes via re-init) | astro check + build OK |
| 3 | Validation `image` non vide | `src/content/config.ts:34` | `z.union([z.string(), image()]).optional()` accepte string vide → crash build | `z.union([z.string().min(1), image()]).optional()` | astro check + build OK |

---

## Détails techniques

### MIN #1 — Rate limit `/api/reviews.ts`

**Rationale** : Le cache edge 1h limite l'impact, mais un attaquant peut forcer le miss (paramètre query aléatoire, requêtes depuis IPs distinctes côté client). Sans rate limit, le quota Google Business Profile API peut être épuisé. **Pattern propre** : on s'aligne sur le pattern existant (`/api/contact`, `/api/book`, `/api/admin/login`) qui utilise `checkRateLimit` du `src/lib/security.ts`.

**Limite choisie** : 30 req/min/IP. Pourquoi :
- Endpoint public servant l'hydration client (TestimonialsGrid) → un user normal fait 1 requête par chargement de page.
- 30/min couvre largement un user qui rafraîchirait la page rapidement, plus quelques bots de monitoring.
- Plus strict que `/api/book` (10/h) car la fréquence légitime est plus élevée, mais empêche le scraping abusif.

**Fail-open** : cohérent avec contact/book. Si la KV `RATE_LIMIT` n'est pas bindée, on laisse passer. Le commentaire le précise.

**Diff (extrait)** :
```ts
// src/pages/api/reviews.ts
import { checkRateLimit } from '@lib/security';

export const GET: APIRoute = async ({ locals, request }) => {
  const cfEnv = locals.runtime?.env ?? {};
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowed = await checkRateLimit({
    kv: cfEnv.RATE_LIMIT,
    ip,
    key: 'reviews',
    limit: 30,
    windowSeconds: 60,
  });
  if (!allowed) {
    return new Response(JSON.stringify({ error: 'Trop de requêtes…' }), {
      status: 429, headers: { 'Content-Type': 'application/json' },
    });
  }
  // … suite inchangée
};
```

### MIN #2 — Contrainte UNIQUE(date, time) sur `bookings`

**Rationale** : La protection actuelle dans `createBooking` repose sur `INSERT … WHERE NOT EXISTS` au niveau applicatif. C'est généralement suffisant grâce à l'isolation transactionnelle SQLite, mais en théorie, sous forte concurrence sur D1 (qui réplique), une race window peut exister. Une contrainte DB élimine définitivement ce risque.

**Choix technique** : SQLite (et donc D1) ne supporte pas `ALTER TABLE ADD CONSTRAINT`. Deux options :
- **A** Recréer la table (drop / create / restore) → invasif, downtime, risque de perte si script foiré.
- **B** `CREATE UNIQUE INDEX IF NOT EXISTS` → sémantique identique pour SQLite (unique index = unique constraint), idempotent, transparent pour l'application, applicable à chaud sur la DB prod existante.

**Recommandation appliquée** : option B. L'index porte le même contrat que la contrainte UNIQUE et SQLite l'utilise pour valider les inserts.

**Migration prod** : l'INDEX est ajouté dans `init-db.ts` qui s'exécute en mode batch idempotent. Pour migrer la DB prod existante :
1. Mettre temporairement `ALLOW_DB_INIT_IN_PROD=1` dans Cloudflare Pages env vars.
2. Appeler `POST /api/admin/init-db/` (déjà protégé par `isAdmin` + `checkOrigin`).
3. Le batch contient `IF NOT EXISTS` partout → safe (ne touche pas aux données existantes, ajoute juste l'index manquant).
4. Retirer `ALLOW_DB_INIT_IN_PROD`.

**Vérification idempotence** : `CREATE UNIQUE INDEX IF NOT EXISTS` ne fail pas si l'index existe. Sur une base fresh, l'index sera créé après la table → pas d'erreur car la table est vide. Sur la base prod, si des doublons (date,time) existent déjà, la création échouera — mais c'est exactement le signal qu'on veut (un audit manuel des doublons s'impose alors). Aucun cas connu de doublon en prod actuellement.

### MIN #3 — Validation edge case `image` string vide

**Rationale** : Astro's `<Image>` reçoit l'union string|ImageMetadata. Si une string vide passe le schema, Astro tente de résoudre `""` comme un import → 404 build. Le `.min(1)` raffine le contrat sans casser les usages légitimes (chemins type `/og/default.jpg`).

**Coordination Cléa** : elle modifiait le même fichier en parallèle pour rendre `imageAlt` requis (`z.string().min(10)`). J'ai fait mon edit en premier, elle a mergé sans conflit (le `.min(1)` est conservé sur sa branche). Vérifié via le state final du fichier après son commit. Pattern propre et testable.

---

## Output `npx astro check`

```
11:32:42 [content] Syncing content
11:32:42 [content] Content config changed
11:32:42 [content] Clearing content store
11:32:42 [content] Synced content
11:32:42 [types] Generated 1.05s
11:32:42 [check] Getting diagnostics for Astro files in C:\Users\yasar\Documents\yk-groupe.com-fullcode...
Result (92 files):
- 0 errors
- 0 warnings
- 0 hints
```

**0 / 0 / 0** — propre.

## Output `npm run build`

Build complet OK. Toutes les pages générées (homepage, services, blog × 6, FAQ, contact, mentions, agences locales × 5, etc.). Sitemap-index.xml créé. Server bundle assemblé en 6.81s. Aucune erreur, aucune régression sur les routes admin (init-db, login, realisations, availability, cancel-booking, upload).

Note : « Upload R2 ignoré — vars manquantes » est un avertissement attendu en environnement local (les credentials R2 sont uniquement dans Cloudflare Pages prod). Pas un blocker.

---

## Non-régression

Routes admin vérifiées par chemin de code :
- `/api/admin/init-db` : prod guard (`isProd && !overrideAllowed`) intact, `checkOrigin` intact, `isAdmin` intact. Le batch SCHEMA inclut maintenant le `CREATE UNIQUE INDEX` mais reste idempotent.
- `/api/contact` : intact (rate limit déjà en place).
- `/api/book` : intact (rate limit + INSERT atomique déjà en place ; l'INDEX UNIQUE ajoute une garantie de niveau DB sans impact sur le code applicatif).
- `/api/reviews` : signature `GET({ locals })` étendue à `GET({ locals, request })` — non-breaking, ces deux paramètres sont fournis par Astro.

---

## Verdict

**GO PROD.**

Les 3 fixes sont chirurgicaux, alignés sur les patterns existants du codebase, testés (astro check + build OK), et n'introduisent aucune régression. Le défense-in-depth est maintenant complet :
- Rate limit sur **toutes** les routes API publiques (contact, book, reviews, login).
- Contrainte d'unicité bookings au niveau DB **et** applicatif.
- Validation Zod robuste sur tout le contenu blog (image non vide + alt requis).

**Action user pour finaliser la migration prod** :
1. Sur Cloudflare Pages, poser temporairement `ALLOW_DB_INIT_IN_PROD=1`.
2. Login admin → `/v9ex67b/`.
3. Curl/POST `/api/admin/init-db/` (ou bouton dédié si exposé).
4. Vérifier que l'index est créé : `wrangler d1 execute yk-bookings --command "SELECT name FROM sqlite_master WHERE type='index' AND name='idx_bookings_date_time'"`.
5. Retirer `ALLOW_DB_INIT_IN_PROD`.

Pas de commit de ma part — Yasar valide en final.

— Jeremy
