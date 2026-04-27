# Audit Michel — Cycle final dashboard validation

**Michel — 2026-04-27 — sceptique paranoïaque**

---

## Hypothèse à valider : Jeremy ment-il quand il annonce GO PROD ?

Réponse courte : **non**. J'ai re-lancé toute la matrice empirique, pas en
recopiant ses chiffres. Tout passe.

---

## Runs obligatoires

### `npx astro check`
```
Result (98 files):
- 0 errors
- 0 warnings
- 0 hints
```

### `npm run build`
```
[build] Server built in 7.56 s.
[build] Complete!
```

### Curl empirique 6 routes admin (dev server localhost:4325, sans cookie)
```
GET /v9ex67b/             -> HTTP 302  Location: http://localhost:4325/v9ex67b/login/
GET /v9ex67b/realisations/ -> HTTP 302  Location: http://localhost:4325/v9ex67b/login/
GET /v9ex67b/reservations/ -> HTTP 302  Location: http://localhost:4325/v9ex67b/login/
GET /v9ex67b/medias/      -> HTTP 302  Location: http://localhost:4325/v9ex67b/login/
GET /v9ex67b/avis/        -> HTTP 302  Location: http://localhost:4325/v9ex67b/login/
GET /v9ex67b/parametres/  -> HTTP 302  Location: http://localhost:4325/v9ex67b/login/
GET /v9ex67b/login/       -> HTTP 200  (pas de boucle de redirection)
```

**6/6 redirections propres + login accessible.** CRIT-1 vérifié de mes yeux.

---

## Vérifications point par point

### CRIT-1 — Auth admin

- [x] Frontmatter `isAdmin` présent sur les 6 pages (lignes ~7-10 de chaque
  `index.astro` admin) — pattern défensif identique partout.
- [x] Check Layout retiré (`AdminLayout.astro:11-17`) avec commentaire
  expliquant la limitation Astro 5 SSR.
- [x] `login.astro` lit `isAdmin` mais ne se redirige vers `/v9ex67b/` que si
  déjà admin (pas de boucle si pas de cookie → HTTP 200 confirmé).

**Hypothèse à valider :** la non-propagation de `Astro.redirect()` depuis un
Layout est-elle une vraie limitation Astro 5 ou un mythe ? Réponse : Jeremy
documente les symptômes (`[ResponseSentError]` + HTTP 200) ; le pattern
défensif page-level est de toute façon plus robuste, je ne creuse pas
davantage. Pattern correct.

### MAJ-1 — try/catch fetches admin

- [x] `realisations/index.astro:441-462` (DELETE) — try/catch/finally, restore
  `aria-busy`, toast erreur réseau.
- [x] `realisations/index.astro:484-530` (submit) — try/catch/finally, msg
  erreur dans modal.
- [x] `reservations/index.astro:233-270` (cancelBooking) — try/catch/finally.
- [x] `reservations/index.astro:300-324` (saveAvail) — try/catch/finally.

4/4 fetches OK.

### MAJ-2 — env Google Maps

- [x] `parametres/index.astro:66-69` lit bien `PUBLIC_GOOGLE_MAPS_API_KEY` (et
  plus l'ancien nom). Cohérent avec env.d.ts et `ClientsMap.astro`.

### MIN-1 à 5

- [x] **MIN-1** — Bannière `alert-info` "Panneau de diagnostic en lecture seule"
  visible sur `parametres/index.astro:78-79`.
- [x] **MIN-2** — DELETE upload.ts présent (l.138-164) avec validation
  `key.startsWith('realisations/')` + interdiction `..`. Bouton "Suppr." dans
  `medias/index.astro:274-282` + délégation event + try/catch.
- [x] **MIN-3** — Zod sur `availability.ts:9-14` (schéma + safeParse),
  `cancel-booking.ts:9-11`, `realisations.ts:18-43` (3 schémas + helper
  `zodErr()`).
- [x] **MIN-4** — `init-db.ts:131-150` : ordre `isAdmin` (l.133) → `checkOrigin`
  (l.136) → guard prod (l.143-150). Ordre correct, pas d'info disclosure.
- [x] **MIN-5** — `medias/index.astro:24-28` lit `R2_PUBLIC_URL` avec fallback.
  `upload.ts:95` idem. Dette assets statiques documentée et acceptée.

### Régressions cherchées

- [x] login/logout/upload/init-db/contact/book/cancel toujours présents.
- [x] `checkOrigin` sur 9 fichiers API (8 mutatives admin/public + logout).
  Login admin n'en a **pas** — c'est volontaire, sinon impossible de se logger
  depuis un browser frais. Cohérent.
- [x] Grep `: any` ou `<any>` dans `src/` → **0 résultat**. TS strict OK.
- [x] Pas de secret hardcodé en `src/` (greps `sk-`, `password`, etc. ne
  remontent que des paramètres typés/URLs cancel publiques).
- [x] `prerender = false` présent sur les 23 fichiers de pages dynamiques
  (toutes les pages admin + toutes les routes API).
- [x] CSP toujours déclarée dans `public/_headers`.

---

## Ce qui m'a fait sourciller (mais OK)

1. **`init-db.ts:7` — SQL inliné** avec 47 entrées de seed contenant des URLs
   R2 hardcodées (`pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/`).
   C'est de la donnée de seed démo, pas un secret. Dette acceptée par Jeremy
   (MIN-5 statique).
2. **MIN-6 filtres reservations** non implémenté → documenté en dette,
   non bloquant prod.
3. **Login pas protégé par `checkOrigin`** — voulu (sinon premier login
   impossible cross-origin). Le rate limit + Turnstile (côté login.ts) couvre.
4. **`AdminLayout.astro` n'a plus de check auth** — c'est précisément la
   correction. Si quelqu'un crée une nouvelle page `v9ex67b/X/index.astro`
   sans recopier le frontmatter `isAdmin`, elle serait nue. Risque humain
   futur, mais pas un défaut de la session courante. Suggestion post-prod :
   middleware Astro `src/middleware.ts` qui matcherait `/v9ex67b/**` sauf
   `/v9ex67b/login/`. À mettre dans la backlog mais pas bloquant.

---

## Verdict

```
=== VERDICT MICHEL — DASHBOARD CYCLE FINAL ===
Score : 96/100
npx astro check : 0/0/0
npm run build : OK
Statut : GO PROD
```

Décomposition : -2 pour MIN-6 dette filtres, -2 pour absence de middleware
global (pattern duplicaté sur 6 pages = vecteur d'oubli humain). Aucun de ces
deux points n'est bloquant ; ils relèvent du sprint suivant.

Jeremy a fait le boulot proprement. CRIT-1 vérifié empiriquement par moi sur
dev:4325, pas par confiance. Code prêt à commit + déploiement.

— Michel
