=== VERDICT MICHEL — DASHBOARD TECH/FONCTIONNEL ===
**Score : 78/100**
**`npx astro check` : 0 errors / 0 warnings / 0 hints (98 fichiers)**
**`npm run build` : OK (175 ms prerender + 5.76 s server)**
**Statut : ⚠️ FIXES NÉCESSAIRES (1 CRIT, 2 MAJ, 5 MIN)**

---

## Hypothèses validées empiriquement

1. `npx astro check` clean — confirmé output ci-dessus.
2. Build clean — pages admin compilées dans `dist/_worker.js/pages/v9ex67b/` (toutes SSR, aucun HTML statique en `dist/v9ex67b/`).
3. `prerender = false` présent sur les 7 fichiers admin (grep validé).
4. Aucun `any` ni `as any` dans `src/pages/v9ex67b/**` ni `src/pages/api/admin/**` (grep validé).
5. Aucun secret hardcodé.
6. `git status` propre — **mais** ce n'est pas une bonne nouvelle (cf CRIT-1).

---

## CRIT-1 — Fix auth de Léa **JAMAIS COMMITÉ** (sécurité)

**Engagement empirique** : `git log` montre que le dernier commit `44422f8` ne contient **que le rapport `lea-2026-04-27-session-auth.md`** (1 fichier, 64 insertions). Les **7 fichiers admin** que Léa déclare avoir modifiés n'ont **pas été commités**.

État actuel vérifié :
- `src/layouts/AdminLayout.astro:14-17` : check `isAdmin` + `Astro.redirect('/v9ex67b/login/')` toujours présent dans le LAYOUT.
- `src/pages/v9ex67b/{index,realisations,reservations,medias,avis,parametres}/*.astro` : aucun `isAdmin` au frontmatter (seul `login.astro:7` en a un, c'est l'inverse — redirige si déjà loggé).

**Risque** : Léa documente que `Astro.redirect()` retourné dans un Layout n'est **pas propagé** à la page parente en Astro 5 SSR (cf `lea-2026-04-27-session-auth.md:30`). Elle disait avoir préparé un fix qui déplace le check au niveau de chaque page. **Ce fix n'existe pas dans le code actuel.**

Si Léa avait raison, **toutes les pages admin sont accessibles sans cookie valide** — fuite directe des données réservations + clients. Si elle se trompait, le code actuel est OK.

**Vérification définitive impossible sans test live SSR** (pas de `wrangler pages dev` ici). Mais : le doute écrit noir sur blanc par un membre de l'équipe + fix préparé non commité = **présomption critique**.

**Action immédiate** : reproduire le fix Léa documenté, OU vérifier en preview Cloudflare Pages que `curl -i https://preview.../v9ex67b/` SANS cookie renvoie bien 302 vers `/v9ex67b/login/`.

**Sévérité : CRIT** — `src/layouts/AdminLayout.astro:14-17` + 6 pages admin.

---

## MAJ-1 — Fetches admin sans `try/catch` (UX cassée si réseau down)

`src/pages/v9ex67b/realisations/index.astro:436-451` (DELETE) et `:495-510` (POST/PUT)
`src/pages/v9ex67b/reservations/index.astro:229-255` (cancelBooking) + `:286-307` (saveAvail)
`src/pages/v9ex67b/medias/index.astro:208-260` (handleUpload — wrappé en try/catch, OK)

Si `fetch` reject (timeout, offline, DNS), aucun handler. Le bouton reste avec `aria-busy="true"` et `disabled`, modal bloquée, l'admin ne peut plus rien faire jusqu'au reload manuel.

**Correction** : wrapper chaque `fetch` dans un `try/catch` qui restore l'état des boutons et affiche le `confirmDialog('Erreur réseau')`.

**Sévérité : MAJ**.

---

## MAJ-2 — Indicateur `GOOGLE_MAPS_API_KEY` cassé (lecture mauvaise variable)

`src/pages/v9ex67b/parametres/index.astro:60-62`
```ts
name: 'GOOGLE_MAPS_API_KEY',
ok: !!(env?.GOOGLE_MAPS_API_KEY ?? import.meta.env.GOOGLE_MAPS_API_KEY),
```

Or `env.d.ts:60` et `:92` ne déclarent QUE `PUBLIC_GOOGLE_MAPS_API_KEY` (cf `ClientsMap.astro:3-4` qui lit la bonne variable). **L'indicateur "Google Maps actif" sera TOUJOURS faux** dans le panel paramètres, même si la clé est configurée. Bug fonctionnel confirmé empiriquement par grep.

**Correction** : remplacer par `env?.PUBLIC_GOOGLE_MAPS_API_KEY ?? import.meta.env.PUBLIC_GOOGLE_MAPS_API_KEY`.

**Sévérité : MAJ** (UX trompeuse, l'admin pense que la clé manque).

---

## MIN-1 — Page `/v9ex67b/parametres/` ne sauvegarde rien (placeholder)

Cette page liste les bindings Cloudflare en lecture seule + bouton "init-db". **Aucun formulaire de paramètres modifiables**. Le brief audit demandait "validation Zod côté client + serveur" — il n'y a rien à valider car rien n'est sauvegardé.

**Statut fonctionnel** : panneau de diagnostic, pas vrais "paramètres". Renommer en "Diagnostic" ou ajouter au moins : modification des plages horaires `slot_duration` / `advance_booking_days` / `min_notice_hours` / `buffer_minutes` (déjà en DB via init-db, mais aucune UI pour les modifier).

**Sévérité : MIN**.

---

## MIN-2 — Page `/v9ex67b/medias/` sans suppression d'image

`medias/index.astro:124-128` : seul bouton par item est "Copier URL". **Pas de bouton supprimer** alors qu'on est dans un dashboard d'admin et que R2 supporte `delete()` (cf `env.d.ts:43`). Une image supprimée d'une réalisation reste indéfiniment dans R2.

**Statut fonctionnel** : galerie en lecture seule + upload. Suppression manquante.

**Sévérité : MIN**.

---

## MIN-3 — Page `/v9ex67b/avis/` lecture seule (modération impossible)

`avis/index.astro` : affiche la moyenne + table avis lus depuis Google Business via `/api/reviews`. **Aucune action de modération** (renvoyer vers business.google.com). C'est conforme au comportement Google Business API (modération uniquement dans Google Business Profile), donc **non corrigeable côté code**. Documenté dans le footer de la page (l.161-166).

**Statut** : implémentation correcte du périmètre API Google. Pas un bug.

---

## MIN-4 — Aucune route admin n'utilise Zod (incohérence avec CLAUDE.md)

CLAUDE.md exige "Validation Zod **côté serveur**" pour les formulaires. Or `grep -l "zod" src/pages/api/admin/*.ts` retourne **vide**. Validation manuelle (réalisations.ts:67-87, availability.ts:47-55, cancel-booking.ts:29-31). C'est correct fonctionnellement (URLs HTTPS-only, range lat/lng, format HH:MM) mais incohérent avec la convention.

**Sévérité : MIN** (cosmétique, validations actuelles solides).

---

## MIN-5 — `init-db.ts` ordre des checks leak l'env de prod

`src/pages/api/admin/init-db.ts:135-139` : le guard prod est avant `checkOrigin` et avant `isAdmin`. Conséquence : un attaquant non authentifié peut deviner si l'environnement est prod via le message d'erreur 403 spécifique. Pas exploitable directement, mais info disclosure mineur.

**Correction** : déplacer `if (!await isAdmin(...))` en première vérification.

**Sévérité : MIN**.

---

## MIN-6 — Filtres date/statut absents dans `/v9ex67b/reservations/`

3 onglets (à venir / historique / dispos) mais aucun filtre par date, par service, ou par statut. Pour 50+ RDV ça va devenir illisible. Pas un bug, manque produit.

**Sévérité : MIN**.

---

## MIN-7 — `pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev` hardcodé

`src/pages/v9ex67b/medias/index.astro:18`, `src/pages/v9ex67b/login.astro:75`, `src/pages/api/admin/upload.ts:18`, `src/pages/api/admin/init-db.ts:70-115`. URL R2 publique en dur dans le code. Pas un secret mais devrait être en `R2_PUBLIC_URL` env var (déjà déclarée en env.d.ts, mais pas utilisée partout).

**Sévérité : MIN**.

---

## Vérifications sécurité (PASSÉES)

- `checkOrigin` présent sur 7 routes admin mutatives : `cancel-booking.ts:15`, `upload.ts:88`, `availability.ts:36`, `realisations.ts:54,117,189`, `logout.ts:8`, `init-db.ts:143`. ✅
- `checkOrigin` retiré de `login.ts:13` avec commentaire justificatif (commit `7dd95ba`). **Justification valide** : avant authentification il n'y a pas de session à protéger contre CSRF. Le pré-auth POST avec mauvais mot de passe ne mute rien (rate-limit + comparaison timing-safe). Cookie SameSite:strict protège les routes post-login. ✅
- Rate limiting login `5/15min/IP` actif (`login.ts:18-28`). ✅
- Cookie admin : `httpOnly: true, secure: true, sameSite: strict, path: '/'`, contenu = SHA-256(token) (`login.ts:51-57` + `admin-auth.ts:13-14`). ✅
- `init-db` prod guard fonctionnel (`init-db.ts:133-140`) avec override explicite `ALLOW_DB_INIT_IN_PROD=1`. ✅
- CSP couvre les pages admin (`public/_headers:14`) — `script-src 'self' 'unsafe-inline'` autorise les scripts inline des pages admin (cohérent avec l'architecture). ✅
- SQL injection : 100% des requêtes en `.bind()` paramétré, aucune interpolation directe (vérifié sur `realisations.ts`, `availability.ts`, `cancel-booking.ts`, `init-db.ts`). ✅
- Pas de XSS DOM : la correction Michel cycle précédent (`medias/index.astro` createElement) tient. ✅
- 0 `any` dans le code admin. ✅
- 0 secret hardcodé. ✅

---

## Statut fonctionnel par page

| Page | Statut |
|------|--------|
| `/v9ex67b/` (dashboard) | **Implémentée** — KPIs DB réels, RDV à venir top 5, dernières réalisations, historique. Pas de graphique mais stats fonctionnelles. |
| `/v9ex67b/realisations/` | **Implémentée** — CRUD complet, upload R2, géocodage Nominatim, modal accessible. ⚠️ MAJ-1 sur fetch errors. |
| `/v9ex67b/reservations/` | **Implémentée** — 3 onglets, cancel via API, dispos POST. ⚠️ MAJ-1 + MIN-6 (filtres). |
| `/v9ex67b/medias/` | **Implémentée partiellement** — upload + galerie. ⚠️ MIN-2 (suppression manquante). |
| `/v9ex67b/avis/` | **Implémentée** (lecture seule, conforme API Google). |
| `/v9ex67b/parametres/` | **Placeholder déguisé** — diagnostic seul, rien de modifiable. ⚠️ MAJ-2 (bug Maps key) + MIN-1 (renommer ou enrichir). |
| `/v9ex67b/login.astro` | **Implémentée** — flow complet, différenciation 401/429/503. |

---

## Priorité Jeremy (top 10 actionable)

1. **CRIT-1** — Reproduire le fix Léa : ajouter `if (!await isAdmin(Astro.cookies, Astro.locals.runtime?.env)) return Astro.redirect('/v9ex67b/login/');` au frontmatter de chacune des 6 pages admin (`index, realisations, reservations, medias, avis, parametres`). OU tester empiriquement en preview Cloudflare que le check Layout fonctionne.
2. **MAJ-2** — `parametres/index.astro:62` : remplacer `GOOGLE_MAPS_API_KEY` par `PUBLIC_GOOGLE_MAPS_API_KEY` (et l60 le name affiché).
3. **MAJ-1** — Wrapper try/catch sur les fetches : `realisations` (PUT/POST/DELETE), `reservations` (cancelBooking, saveAvail), avec restoration `aria-busy` + `disabled`.
4. **MIN-5** — `init-db.ts` : déplacer `isAdmin` check avant le guard prod.
5. **MIN-2** — Ajouter bouton supprimer dans `medias/` + endpoint `DELETE /api/admin/upload?key=...`.
6. **MIN-7** — Remplacer `pub-...r2.dev` hardcodé par `R2_PUBLIC_URL` env var partout (4 fichiers).
7. **MIN-6** — Filtres date/statut sur `reservations/`.
8. **MIN-1** — Soit renommer "Paramètres" en "Diagnostic", soit ajouter UI pour `slot_duration`, `advance_booking_days`, `min_notice_hours`, `buffer_minutes`.
9. **MIN-4** — Migrer validation manuelle en Zod sur les 4 routes admin (cohérence CLAUDE.md).
10. Bonus : commiter le rapport Michel courant.

---

## Synthèse Michel

Hypothèse à valider : "le dashboard est prêt prod" → **REFUSÉ tant que CRIT-1 n'est pas tranché**.

Le doute documenté par Léa sur `Astro.redirect()` dans un Layout, combiné au fait que son fix n'a **pas été commité**, est un drapeau rouge majeur. Sans test live SSR (impossible ici sans wrangler dev), je ne peux pas certifier que les pages admin sont protégées en runtime. Le code actuel **pourrait** fonctionner — ou laisser tout l'admin accessible en lecture seule sans cookie. La probabilité que Léa se trompe existe, mais je ne valide rien sans preuve empirique.

Tout le reste du dashboard est solide : architecture, types stricts, prepared statements, checkOrigin sur les 7 routes mutatives, rate limiting login, cookies sécurisés, CSP cohérente. **Le delta entre 78/100 et 95/100 = 1 commit (CRIT-1) + 2 corrections de 10 lignes (MAJ-1, MAJ-2)**.

Pas de GO PROD avant que CRIT-1 soit testé empiriquement (curl ou navigateur en navigation privée sur `/v9ex67b/realisations/` sans cookie → doit retourner 302 vers login).
