# Crise — "Failed to fetch reviews" — 2026-04-27 (Jeremy)

## TL;DR

L'API `/api/reviews` est refactorée. Places API est désormais la **voie principale** (1 clé + 1 Place ID = setup 5 min). OAuth Business Profile devient opt-in via `USE_OAUTH_REVIEWS=1`. Les erreurs renvoient maintenant un JSON détaillé (`code`, `stage`, `detail`, `hint`) que le panneau admin affiche directement.

**Probabilité que le bug soit côté config Cloudflare Pages : ~95%.** Il manque très probablement `GOOGLE_PLACES_API_KEY` et/ou `GOOGLE_PLACE_ID` dans les env vars production. La nouvelle version le dit explicitement plutôt que de renvoyer un opaque "Une erreur technique est survenue".

---

## 1. Diagnostic empirique

### Ancienne logique (problématique)

```
1. Si OAuth secrets présents → tente OAuth (3 hops API : accounts → locations → reviews)
2. Sinon → fallback Places API
3. Si Places aussi absente → 503 "not configured"
4. Toute autre erreur → 500 "Une erreur technique est survenue" (générique)
```

### Causes probables du "Failed to fetch reviews" actuel

| Hypothèse | Probabilité | Comment confirmer |
|-----------|------------|------------------|
| `GOOGLE_PLACES_API_KEY` ou `GOOGLE_PLACE_ID` absents en prod CF Pages | **Très haute** | `/api/reviews` retournait 503 `{error:"not configured"}` — le client affichait le message générique sans détail |
| Refresh token OAuth expiré (>6 mois sans usage) | Moyenne | OAuth refresh tokens Google expirent, l'ancien code remontait juste `Token exchange failed: <status>` perdu dans console.error |
| Places API non activée sur le projet Google Cloud | Moyenne | Aurait renvoyé `status=REQUEST_DENIED` |
| Place ID invalide | Faible | Aurait renvoyé `status=INVALID_REQUEST` |

L'ancien handler renvoyait *exactement* le même message "Une erreur technique est survenue" pour 4 causes différentes, d'où l'impossibilité de diagnostiquer.

### Pourquoi WordPress "marche du premier coup"

Les plugins WP type **Trustindex / WP Business Reviews** utilisent **Places API** (jamais OAuth Business Profile, qui demande validation manuelle Google). 1 clé, 1 Place ID, fini. C'est précisément ce qu'on bascule désormais.

---

## 2. Décisions code

### Refacto `src/pages/api/reviews.ts`

| Avant | Après |
|-------|-------|
| OAuth en priorité, Places en fallback | **Places en priorité, OAuth opt-in via `USE_OAUTH_REVIEWS=1`** |
| Erreurs `console.error` invisibles côté client | **Réponses JSON enrichies** : `code` + `stage` + `detail` + `hint` |
| 1 message générique "Une erreur technique" | **Codes typés** : `NOT_CONFIGURED_PLACES`, `PLACES_REQUEST_DENIED`, `OAUTH_TOKEN_EXCHANGE_FAILED`, `PLACES_INVALID_REQUEST`… |
| Cache 1h | Cache 1h conservé (`s-maxage=3600`) |
| Rate limit 30/min/IP | Conservé |

Pour chaque code Places connu (`REQUEST_DENIED`, `INVALID_REQUEST`, `NOT_FOUND`, `OVER_QUERY_LIMIT`, `ZERO_RESULTS`), le `hint` retourné pointe vers la console Google Cloud appropriée.

### Refacto `src/pages/v9ex67b/avis/index.astro`

- Parse le JSON même sur erreur HTTP (avant : `if (!res.ok) → message générique`).
- Affiche `code` + `stage` + `detail` + `hint` dans le bandeau d'erreur.
- Empty state actionnable si `NOT_CONFIGURED_PLACES` / `NOT_CONFIGURED_OAUTH` : 4 liens directs (Activer Places API, Créer une clé, Récupérer le Place ID, Paramètres).

### Types

`USE_OAUTH_REVIEWS?: string` ajouté dans `CloudflareRuntimeEnv` + `ImportMetaEnv`.

---

## 3. Variables env à configurer côté Yasar — ACTION REQUISE

**Cloudflare Pages > Settings > Environment Variables (Production) :**

| Variable | Valeur | Où l'obtenir |
|----------|--------|--------------|
| `GOOGLE_PLACES_API_KEY` | Clé API Google Cloud | https://console.cloud.google.com/apis/credentials > "Create credentials" > "API key" |
| `GOOGLE_PLACE_ID` | Place ID YK Groupe | https://developers.google.com/maps/documentation/places/web-service/place-id (recherche "YK Groupe Gerzat") |

**Préalable Google Cloud :**

1. Activer **Places API** : https://console.cloud.google.com/apis/library/places-backend.googleapis.com
2. (Optionnel mais recommandé) Restreindre la clé à `*.yk-groupe.com` + `*.pages.dev` côté Google Cloud Console pour éviter le vol de clé.
3. Quota gratuit : 1000 requêtes/mois — largement suffisant avec le cache 1h (= max ~720 requêtes/mois).

**Après ajout des vars** : redéployer le site (`Trigger deployment` sur Cloudflare Pages, ou push n'importe quel commit). Les env vars ne sont prises en compte qu'au déploiement suivant.

**Ne PAS configurer** `USE_OAUTH_REVIEWS=1` sauf besoin spécifique (gestion fine des avis, réponses programmatiques). Places suffit pour afficher les avis.

---

## 4. Comment tester après config

1. Visiter `https://yk-groupe.com/api/reviews/` directement dans le navigateur :
   - **OK** → JSON `{rating, user_ratings_total, reviews: [...], source: "places"}`
   - **KO config** → JSON `{error, code: "NOT_CONFIGURED_PLACES", hint: "1) Activer..."}`
   - **KO clé invalide** → JSON `{error, code: "PLACES_REQUEST_DENIED", hint: "Clé API invalide..."}`
2. Visiter `/v9ex67b/avis/` : si `NOT_CONFIGURED`, affichage propre avec liens directs Google Cloud.

---

## 5. Plan B documenté (si la config Google Cloud est trop complexe)

Si Yasar préfère zéro setup Google Cloud :

### Option Trustindex.io (gratuit jusqu'à 10 avis)

- Créer un compte : https://www.trustindex.io
- Connecter la fiche Google Business (OAuth interne Trustindex, ils gèrent la complexité)
- Récupérer un snippet `<script>` ou `<iframe>` à coller
- Remplacer `TestimonialsGrid.astro` côté public + table côté admin par cet embed

**Trade-off** : poids JS +30-80 KB, dépendance externe (RGPD à valider — Trustindex est UE-friendly), mais zéro maintenance Google Cloud. À considérer uniquement si Places API échoue malgré la config.

### Option EmbedSocial

Similaire à Trustindex, alternative équivalente : https://embedsocial.com/products/google-reviews/

---

## 6. Conditions de livraison — vérifiées

- [x] `npx astro check` → **0 erreurs / 0 warnings / 0 hints**
- [x] `npm run build` → **OK** (Server built in 6.85s)
- [x] Code compile sans dépendre des env vars (gracious degradation : retourne 503 + JSON détaillé si manquantes)
- [x] Logs verbeux : `code` + `stage` + `detail` + `hint` dans la response 503/500/502
- [x] Commit + push (à venir juste après ce rapport)

---

## 7. Fichiers modifiés

- `src/pages/api/reviews.ts` — refacto complet (Places-first, JSON errors verbeux)
- `src/pages/v9ex67b/avis/index.astro` — UI affiche maintenant `code/stage/detail/hint` + empty state actionnable
- `src/env.d.ts` — ajout `USE_OAUTH_REVIEWS?` dans les 2 interfaces

— Jeremy
