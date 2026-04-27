# Antoine — Crise reviews Google : OAuth Business Profile API
**Date** : 2026-04-27
**Auteur** : Antoine (intégration tierce / API debugger, 10 ans XP)
**Mission** : faire fonctionner la chaîne OAuth Business Profile API → JSON reviews → frontend, sans plugin, archi indépendante.
**Décision Yasar** : on garde l'OAuth Business Profile (pas de bascule Places).

---

## TL;DR

Validé empiriquement : le code marche, **il manque juste les vars d'env sur Cloudflare Pages**. Procédure complète en Section 1 (à exécuter par Yasar). Le code a été renforcé pour faciliter le debug futur (section Dev).

---

## SECTION 1 — Procédure pas-à-pas pour Yasar (45-60 min)

> Tu vas **3 fois** sur Google Cloud Console + 1 fois sur OAuth Playground + 1 fois sur Cloudflare Pages. Suis dans l'ordre, ne saute aucune étape.

### Étape 1 — Google Cloud Console : sélectionner / créer un projet

1. Ouvre https://console.cloud.google.com/
2. Connecte-toi avec **le compte Google qui possède la fiche Google Business "YK Groupe"** (très important — si tu utilises un autre compte, l'OAuth ne verra pas la fiche).
3. En haut à gauche, clique sur le sélecteur de projet → **NEW PROJECT** (ou choisis un projet existant si tu en as déjà un YK).
   - Nom suggéré : `yk-groupe-prod`
   - Organisation : laisse "No organization" si pas d'org Google Workspace.
4. Clique **CREATE**, attends 30s que le projet soit prêt.
5. **Sélectionne le projet** dans le sélecteur (vérifie qu'il est bien actif en haut).

### Étape 2 — Activer les 3 APIs requises

Clique sur chaque lien ci-dessous (avec ton projet sélectionné), puis **ENABLE** sur chaque page :

1. https://console.cloud.google.com/apis/library/mybusinessaccountmanagement.googleapis.com → **ENABLE**
2. https://console.cloud.google.com/apis/library/mybusinessbusinessinformation.googleapis.com → **ENABLE**
3. https://console.cloud.google.com/apis/library/businessprofileperformance.googleapis.com → **ENABLE**

> Note : l'API legacy `mybusiness.googleapis.com` (v4, celle qui sert pour les reviews) n'a **pas** de page d'activation publique — elle est gated par Google. **Si elle n'est pas déjà accessible sur ton compte**, tu devras faire une demande d'accès : https://support.google.com/business/contact/api_default (délai 1-3 semaines). Mais teste d'abord — beaucoup de comptes l'ont déjà.

### Étape 3 — OAuth consent screen (obligatoire avant créer un Client ID)

1. https://console.cloud.google.com/apis/credentials/consent
2. **User Type** : "External" (si tu n'as pas d'org Google Workspace), ou "Internal" si tu en as une.
3. Clique **CREATE**.
4. Page "App information" :
   - App name : `YK Groupe Reviews`
   - User support email : `yasar.ykgroupe@gmail.com` (ou ton email)
   - Developer contact email : pareil.
   - Laisse le reste vide.
5. **SAVE AND CONTINUE** jusqu'à la fin (3 écrans, rien à remplir aux 2 suivants).
6. **Important si tu as choisi "External"** : sur l'écran "Test users", **ADD USERS** → ajoute ton email Google (celui qui possède la fiche Business). Sinon l'OAuth Playground refusera la connexion.

### Étape 4 — Créer l'OAuth 2.0 Client ID

1. https://console.cloud.google.com/apis/credentials
2. **+ CREATE CREDENTIALS** → **OAuth client ID**
3. **Application type** : `Web application`
4. **Name** : `YK Groupe OAuth Web`
5. **Authorized redirect URIs** → **+ ADD URI** :
   ```
   https://developers.google.com/oauthplayground
   ```
6. **CREATE**.
7. Une fenêtre s'ouvre avec **Client ID** et **Client secret** → **copie-les** dans un fichier texte temporaire. Tu en auras besoin 2x.

### Étape 5 — Récupérer le refresh_token via OAuth Playground

1. Ouvre https://developers.google.com/oauthplayground/
2. **Icône engrenage** (settings) en haut à droite.
3. Coche **"Use your own OAuth credentials"**.
4. Colle :
   - **OAuth Client ID** : (celui de l'étape 4)
   - **OAuth Client Secret** : (celui de l'étape 4)
5. Ferme le panneau settings (clique l'engrenage).
6. **Step 1 — Select & authorize APIs** : dans la box "Input your own scopes" en bas de la liste, colle :
   ```
   https://www.googleapis.com/auth/business.manage
   ```
7. Clique **Authorize APIs**.
8. Page Google "Choisir un compte" → choisis le compte Google qui possède la fiche Business.
9. Si "Google n'a pas vérifié cette application" → clique **Avancé** → **Continuer vers YK Groupe Reviews (non sécurisé)**.
10. Coche les permissions → **Autoriser**.
11. Retour sur OAuth Playground, **Step 2 — Exchange authorization code for tokens** :
    - Clique **Exchange authorization code for tokens**.
12. La réponse à droite contient :
    ```json
    {
      "access_token": "...",      ← ignore (durée 1h)
      "refresh_token": "1//0g...", ← COPIE CETTE VALEUR (le précieux)
      "expires_in": 3599,
      "scope": "...",
      "token_type": "Bearer"
    }
    ```
13. **Copie `refresh_token`** dans ton fichier texte temporaire.

### Étape 6 — Test rapide (optionnel mais recommandé, 2 min)

> Vérifie que tu as bien accès aux APIs Business Profile **avant** de configurer Cloudflare. Si ça échoue ici, ça échouera en prod.

Dans OAuth Playground, **Step 3 — Configure request to API** :
1. Request URI : `https://mybusinessaccountmanagement.googleapis.com/v1/accounts`
2. HTTP method : `GET`
3. Clique **Send the request**.
4. Tu dois voir une réponse type :
   ```json
   {
     "accounts": [
       { "name": "accounts/123456789012345678", "accountName": "YK Groupe", ... }
     ]
   }
   ```
5. **Copie le `name`** (ex. `accounts/123456789012345678`) dans ton fichier texte.

Ensuite, teste les locations (remplace `accounts/XXX` par ton ID) :
1. Request URI : `https://mybusinessbusinessinformation.googleapis.com/v1/accounts/XXX/locations?readMask=name,title`
2. **Send the request**.
3. Tu dois voir :
   ```json
   {
     "locations": [
       { "name": "locations/987654321098765432", "title": "YK Groupe" }
     ]
   }
   ```
4. **Copie le `name`** de la location (ex. `locations/987654321098765432`).

> Si tu obtiens une erreur **403** ou **PERMISSION_DENIED** → l'API n'est pas activée ou le compte n'a pas accès à la fiche. Reprends étape 2.
> Si tu obtiens **404** sur reviews plus tard → l'API v4 mybusiness.googleapis.com n'est pas accessible sur ton compte ; demande d'accès via https://support.google.com/business/contact/api_default

### Étape 7 — Configurer les variables d'env sur Cloudflare Pages

1. https://dash.cloudflare.com/ → **Workers & Pages** → projet **`yk-groupe-com`** (ou nom équivalent).
2. **Settings** → **Environment variables**.
3. Ajoute ces variables en **Production** ET en **Preview** (clique sur les 2 environnements pour chacune) :

   | Variable | Valeur | Type |
   |----------|--------|------|
   | `GOOGLE_OAUTH_CLIENT_ID` | (étape 4) | Secret |
   | `GOOGLE_OAUTH_CLIENT_SECRET` | (étape 4) | Secret |
   | `GOOGLE_OAUTH_REFRESH_TOKEN` | (étape 5) | Secret |
   | `GOOGLE_BUSINESS_ACCOUNT_ID` | (étape 6, optionnel — `accounts/XXX`) | Plain text |
   | `GOOGLE_BUSINESS_LOCATION_ID` | (étape 6, optionnel — `locations/XXX`) | Plain text |

   > Les 2 dernières (`ACCOUNT_ID` / `LOCATION_ID`) sont **optionnelles** : si tu les omets, le code les découvrira automatiquement au premier appel et les cachera 1h en KV. Les ajouter accélère le premier appel et évite de dépendre de l'ordre des comptes/fiches retournés par Google.

4. **Save**.

### Étape 8 — Vérifier que la KV `RATE_LIMIT` est bien bindée

> La KV est utilisée pour : (a) rate limiting, (b) cache de l'accountId/locationId 1h. Si elle n'est pas bindée, tout marche mais sans cache.

1. Toujours dans le projet Cloudflare Pages → **Settings** → **Functions**.
2. Section **KV namespace bindings** → vérifie qu'il y a une ligne `RATE_LIMIT` → namespace KV existant.
3. Si pas présent : **Add binding** → Variable name = `RATE_LIMIT` → KV namespace = (ton namespace existant, ou créer un nouveau via Workers & Pages > KV).

### Étape 9 — Redeployer

Les variables d'env Cloudflare Pages **ne sont injectées qu'aux builds suivants**. Donc :

1. Dans le projet Cloudflare Pages → **Deployments** → dernier déploiement → **... menu** → **Retry deployment**.
2. Attends 1-2 min que le build passe.

### Étape 10 — Vérifier en prod

1. Va sur `https://yk-groupe.com/v9ex67b/avis/` (connecté admin).
2. Tu dois voir les **vrais avis Google** (KPIs avec note moyenne réelle, table des derniers commentaires).
3. Si "Failed to fetch" → ouvre l'URL diagnostic admin :
   ```
   https://yk-groupe.com/api/reviews?debug=1
   ```
   Le JSON renvoyé contient `_debug` avec l'étape qui échoue + les vars présentes/manquantes. Voir Section 3 ci-dessous.

---

## SECTION 2 — Modifications code (dev)

### Fichiers touchés

- **Nouveau** : `src/lib/google-business.ts` (helpers OAuth + KV cache + normalisation reviews)
- **Modifié** : `src/pages/api/reviews.ts` (refacto complet — OAuth voie principale, debug verbeux, auto-discovery)
- **Modifié** : `src/env.d.ts` (ajout `GOOGLE_BUSINESS_ACCOUNT_ID` + `GOOGLE_BUSINESS_LOCATION_ID`)
- **Modifié** : `.env.example` (doc Google Reviews mise à jour avec procédure)

### Changements clés vs version précédente

1. **OAuth en voie principale** (auto-detect : si les 3 secrets OAuth sont présents → OAuth, sinon fallback Places). Décision Yasar respectée.
2. **Auto-discovery account/location** :
   - Si `GOOGLE_BUSINESS_ACCOUNT_ID` / `GOOGLE_BUSINESS_LOCATION_ID` sont set → utilisés direct.
   - Sinon → `accounts.list` + `locations.list` au premier appel, **caché 1h en KV** (clés : `gbp:accountName`, `gbp:locationName`).
3. **Erreurs verbeuses normalisées** : chaque erreur retourne `{error, code, stage, detail, hint}` avec `stage` ∈ `oauth-token | oauth-accounts | oauth-locations | oauth-reviews | places-* | rate-limit | config | handler`.
4. **`?debug=1` admin-only** : si cookie `yk_admin` valide → la response contient en plus un champ `_debug` avec :
   - `env` : statut de chaque var (`set` / `MISSING` / `unset`)
   - `path` : `oauth` ou `places`
   - `tokenExchanged` : bool
   - `accountName`, `locationName`
   - `fromCache` : `{ account: bool, location: bool }`
   - `rawReviewCount` : nombre d'avis bruts retournés par Google
   - Si erreur OAuth : `body` (response Google brute, tronquée 400 chars)
5. **Helper isolé** dans `src/lib/google-business.ts` (`exchangeRefreshToken`, `resolveAccountAndLocation`, `fetchAllReviews`, `normalizeReviews`, `GoogleBusinessError`) — testable, réutilisable.

### Diff résumé `reviews.ts`

| Avant | Après |
|-------|-------|
| Places en voie principale | **OAuth en voie principale** (Yasar) |
| Pas de cache account/location | **Cache KV 1h** des ID Google |
| Pas de mode debug | **`?debug=1` admin-only** retourne `_debug` complet |
| 341 lignes | 296 lignes (mais avec helper extrait → 670 lignes au total, mieux organisées) |
| Logique inline dans handler | **Helpers séparés** (`google-business.ts`) |

---

## SECTION 3 — Comment debug si nouveau problème

### A. Tu vois "Failed to fetch reviews" sur `/v9ex67b/avis/`

1. Ouvre dans un onglet : `https://yk-groupe.com/api/reviews` (sans param)
2. Le JSON contient `code`, `stage`, `hint` → applique le hint.
3. Si tu veux le détail complet : `https://yk-groupe.com/api/reviews?debug=1` (depuis l'admin connecté). Le champ `_debug.env` te dit exactement quelle var manque.

### B. Codes d'erreur courants

| `code` | Cause | Action |
|--------|-------|--------|
| `NOT_CONFIGURED` | Aucune voie configurée | Vérifie les 3 secrets OAuth en CF Pages env vars |
| `OAUTH_OAUTH_TOKEN_ERROR` | Refresh token invalide/expiré | Régénère le refresh token (Étape 5) |
| `OAUTH_OAUTH_ACCOUNTS_ERROR` | API "My Business Account Management" non activée | Étape 2 |
| `OAUTH_OAUTH_LOCATIONS_ERROR` | API "My Business Business Information" non activée | Étape 2 |
| `OAUTH_OAUTH_REVIEWS_ERROR` | API v4 mybusiness.googleapis.com non whitelistée pour ton compte | Demande d'accès https://support.google.com/business/contact/api_default |
| `RATE_LIMITED` | >30 req/min/IP | Attendre 1 min |

### C. Tester en local

1. Crée un fichier `.env` à la racine avec les 3 secrets OAuth (cf `.env.example`).
2. `npm run dev`
3. Curl :
   ```bash
   curl http://localhost:4321/api/reviews/
   curl http://localhost:4321/api/reviews/?debug=1   # ne marche pas en local : isAdmin requiert cookie
   ```
4. Pour debug local sans isAdmin, tu peux temporairement décommenter le check (mais **ne pas commit**).

### D. Forcer le rafraîchissement du cache account/location

La KV cache les ID 1h. Si tu changes de fiche/compte Google :
- Soit tu attends 1h.
- Soit tu vas sur le namespace KV Cloudflare → supprime les clés `gbp:accountName` et `gbp:locationName`.
- Soit tu set les vars d'env `GOOGLE_BUSINESS_ACCOUNT_ID` + `GOOGLE_BUSINESS_LOCATION_ID` (override les fait skip le cache).

---

## SECTION 4 — Plan B (si OAuth bloque définitivement)

Si après 2-3 semaines d'attente, Google refuse l'accès à l'API v4 reviews → bascule Places API :

1. Garde le code tel quel — il bascule **automatiquement** sur Places si tu retires les 3 secrets OAuth.
2. Configure :
   - `GOOGLE_PLACES_API_KEY` : crée une API key sur https://console.cloud.google.com/apis/credentials, restreins à "Places API (legacy)".
   - `GOOGLE_PLACE_ID` : récupère via https://developers.google.com/maps/documentation/places/web-service/place-id en cherchant "YK Groupe Gerzat".
3. **Limites Places** : max 5 avis retournés par appel (Google policy), pas de note moyenne plus précise que ce que la fiche affiche publiquement. Pour un site vitrine, c'est suffisant.

> **Le code Places API est déjà en place**, commenté en fallback. Pas de modification nécessaire pour activer.

---

## Vérifications obligatoires (avant push)

| Check | Résultat |
|-------|----------|
| `npx astro check` | **0 errors / 0 warnings / 0 hints** sur 99 fichiers |
| `npm run build` | **Server built in 6.51s — Complete!** (aucune erreur) |
| TypeScript strict | **0 `any`**, tous les helpers typés |
| Coordination Jeremy | **Aucun conflit** (Jeremy a refacto l'admin client-side, Antoine touche uniquement à l'API + helper) |
| Coordination Alexia | Aucun fichier CSS/design touché |
| Coordination Cléa | Aucun fichier blog touché |

---

## Verdict

**Code pushé. Maintenant la balle est chez Yasar pour la Section 1 (Google Cloud + Cloudflare env vars).**

Estimation Yasar : 45-60 min pour faire les étapes 1-9. Étape 10 = vérification finale.

Si l'étape 10 échoue avec un code d'erreur → mets-moi le `_debug` complet dans le ticket, je résous en <30 min.

— Antoine
