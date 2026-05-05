---
name: Feedback technique — pièges et conventions découverts
description: Bugs rencontrés, anti-patterns, conventions à respecter
type: feedback
originSessionId: 294c2acd-4c12-4068-ad54-cca9e6638068
---
## Ne pas utiliser les tokens bg-noir-* pour les fonds sombres
Les tokens `bg-noir-0a`, `bg-noir-111`, etc. ont été réévalués en couleurs claires (surfaces Électrique). Utiliser ces tokens sur des sections devant rester sombres produit du contenu invisible (blanc sur blanc).
**Why:** Bug critique découvert sur v2 — footer entièrement invisible (logo blanc + text-white sur bg-noir-0a = #F6F7FB).
**How to apply:** Sections sombres (hero, footer, CTA band) → toujours `bg-[#0A0E27]` ou inline style explicite. Jamais de token pour les fonds sombres.

## Apostrophes françaises dans les strings TypeScript/Astro
Les apostrophes françaises (`'`) dans des strings entre guillemets simples cassent le parsing TypeScript (640 erreurs rencontrées).
**Why:** Le parser traite l'apostrophe comme la fermeture du string.
**How to apply:** Toujours utiliser des guillemets doubles pour les strings contenant des apostrophes françaises. Ex : `"l'Auvergne"` et non `'l'Auvergne'`.

## placeholder-white/* sur bg-white = invisible
Les inputs du formulaire de contact avaient `placeholder-white/30` sur `bg-white` = placeholders totalement invisibles.
**Why:** Résidu du thème Nuit non mis à jour.
**How to apply:** Placeholders sur fond clair → `placeholder-[#9BA5C0]`.

## Le script de remplacement global ne touche pas les composants
Le script Node.js de remplacement Nuit→Électrique a été appliqué uniquement sur `src/pages/**`. Les composants (`src/components/**`, `src/layouts/**`) ont dû être mis à jour manuellement.
**Why:** Par précaution pour ne pas casser des éléments intentionnellement sombres dans les composants.
**How to apply:** Lors de futurs changements de palette globaux, vérifier aussi les composants manuellement.

## Turnstile theme = dark en thème Nuit
Widget Cloudflare Turnstile : utiliser `data-theme="dark"` cohérent avec le thème sombre actuel.

## imageService: compile incompatible avec SSR Cloudflare Workers
`imageService: compile` dans astro.config.mjs génère une erreur de compilation dans l'environnement Workers.
**Why:** Le service d'image `compile` tente d'accéder au système de fichiers, non disponible dans Cloudflare Workers.
**How to apply:** Ne pas utiliser `imageService: compile` en mode SSR. Pour les images critiques (above-the-fold), générer les variantes physiques (sharp resize) localement et les servir depuis `/public/images/` avec srcset HTML natif.

## Cloudflare AI Audit injecte dans les robots.txt statiques
Cloudflare a un service "AI Audit" qui modifie les fichiers `robots.txt` statiques pour bloquer les crawlers IA.
**Why:** Un `robots.txt` dans `/public/robots.txt` est un fichier statique que Cloudflare peut altérer.
**How to apply:** Utiliser un endpoint Astro SSR `src/pages/robots.txt.ts` avec `export const prerender = false` pour générer le robots.txt dynamiquement et court-circuiter l'injection.

## Prefetch Astro crée un fichier JS dans le critical path
Activer `prefetch` (même partiel) dans Astro génère un fichier `/_astro/page.js` (2.88 KB) chargé sur toutes les pages.
**Why:** Ce fichier est dans le critical path et pénalise le Lighthouse Performance.
**How to apply:** Ne pas configurer de préfetch dans astro.config.mjs. Les navigateurs modernes gèrent déjà le préchargement via speculation rules natifs ou la connexion persistante HTTP/2.

## text-muted WCAG AA — valeur corrigée
La couleur `--yk-text-muted` était `#6B7390` (ratio 3.82:1 sur `#07080D` = échec WCAG AA).
**How to apply:** Utiliser `#5E6480` (ratio 5.46:1 = conforme WCAG AA). Ne pas revenir à #6B7390.

## Touch targets mobile — minimum 44px
Lors des audits UI/UX, de nombreux boutons et liens avaient des zones cliquables < 44px.
**How to apply:** Tout élément interactif doit avoir `min-height: 44px` et `min-width: 44px` sur mobile. Utiliser `py-3 px-4` minimum sur les boutons `sm`. Vérifier systématiquement avec DevTools mobile.

## ClientLogos — grille statique = DOM lourd
La grille ClientLogos avec 16+ logos répétés alourdissait le DOM inutilement.
**How to apply:** Limiter à 8 logos visibles (grille statique). Pas de carousel JS pour les logos — coût DOM/JS non justifié.

## export const prerender = true — obligatoire sur toutes les pages statiques
En mode SSR Cloudflare (adapter cloudflare), les pages sans fetch DB ni runtime env sont servies en SSR par défaut, ce qui consomme du CPU inutilement.
**Why:** 18 pages statiques tournaient en SSR après la mise en place du blog et des landing pages locales (session 2026-04-27). Corrigé par Michel.
**How to apply:** Toute page `.astro` sans `Astro.locals.runtime.env`, sans `DB`, sans fetch d'API → ajouter `export const prerender = true` en première ligne. Pages SSR obligatoires : index, contact, nos-realisations, /api/*, /v9ex67b/*.

## imageService: 'compile' — réactivé correctement pour build SSR
La correction v0.8 avait retiré `imageService: 'compile'` complètement, mais Michel a trouvé la bonne position : dans le bloc adapter cloudflare, pas au niveau root.
**Why:** Supprime le warning sharp au build sans causer d'erreur runtime Worker.
**How to apply:** Configurer dans `adapter: cloudflare({ imageService: 'compile' })`, pas dans les options root de defineConfig.

## Timing attack sur comparaison de mot de passe admin
La comparaison `body.password !== adminToken` avec `!==` est vulnérable aux timing attacks (comparaison court-circuit selon la longueur).
**Why:** Un attaquant peut déduire partiellement le token en mesurant le temps de réponse.
**How to apply:** Double-hash SHA-256 : `hashToken(body.password) !== hashToken(adminToken)` — les deux opérandes ont toujours la même longueur (64 hex chars), éliminant le timing leak.

## isSafeUrl() — HTTPS uniquement
La fonction `isSafeUrl()` dans `api/admin/realisations.ts` autorisait `http://` et `https://`.
**Why:** Les URLs HTTP dans `cover_image` ou `website_url` créent du mixed-content sur un site HTTPS.
**How to apply:** Restreindre à `url.startsWith('https://')` uniquement.

## Inline event handlers CSP — anti-pattern bloquant
`onmousedown="this.style.transform='scale(0.98)'"` dans CtaBand.astro était potentiellement bloqué par `script-src 'self'` (pas d'unsafe-inline sur les handlers).
**Why:** CSP strict bloque les inline event handlers HTML.
**How to apply:** Utiliser `active:scale-[0.98]` Tailwind ou centraliser dans `.yk-btn-primary:active { transform: scale(0.98); }` dans globals.css.

## text-white sur bg-yk-accent = fail WCAG AA
En thème Nuit, `--yk-accent = #00E0FF` (cyan). Le blanc sur cyan donne un ratio ~1.3:1 = échec total WCAG AA.
**Why:** Découvert sur le badge "Populaire" dans hebergement-web.astro.
**How to apply:** Sur fond cyan/accent → utiliser `text-yk-bg` (quasi-noir `#07080D`, ratio ~7:1). Jamais `text-white` sur `bg-yk-accent`.

## text-red-500 / text-red-400 = fail WCAG AA sur fond clair
`text-red-500` (#EF4444) sur blanc = 3.44:1, `text-red-400` (#F87171) = 2.55:1 — les deux fail WCAG AA (seuil texte normal 4.5:1).
**Why:** Tailwind colors hors palette yk-* jamais auditées sur 4 cycles (angle mort Pierre).
**How to apply:** Utiliser le token `--yk-error` (#B91C1C light → 6.93:1 AAA, #FCA5A5 dark → 8.94:1 AAA). Jamais text-red-* dans le repo. Grep `text-red-|bg-red-|border-red-` dans `src/` doit retourner 0.

## Inline script JSON-LD en plus du @graph = doublon Schema.org
Toute page avec `<JsonLd />` + un `<script type="application/ld+json">` inline génère 2 blocs JSON-LD — Google dédoublonne de manière non garantie.
**Why:** hebergement-web.astro avait un OfferCatalog inline en plus du @graph, passé inaperçu 4 cycles.
**How to apply:** Grep `application/ld+json` dans `dist/**/*.html` (pas seulement `src/`). 1 occurrence exactement par fichier HTML = règle d'or. Passer par `frontmatter.service.hasOfferCatalog` → `buildServiceSchema` pour intégrer les catalogues dans le @graph.

## Audit empirique : toujours grep dist/ post-build, jamais src/ seul
`astro check` ne couvre pas : sitemap (nombre de URLs), blocs JSON-LD rendus, warnings esbuild CSS minifier, budget HTML octets.
**Why:** Michel a raté le sitemap mono-URL en cycle 2 et le doublon JSON-LD hebergement-web car il n'auditait que les sources.
**How to apply:** Après tout fix critique : `npm run build` + grep `dist/**/*.html`. Règle empiriste permanente.

## Tailwind JIT : patterns regex dans le code source = arbitrary properties
Un string comme `[-:.]` dans un fichier scanné par Tailwind JIT est interprété comme `[-:]` propriété arbitraire CSS → warning esbuild minifier.
**Why:** Présent dans upload.ts (SigV4 date format). Découvert cycle 6 par Alexia.
**How to apply:** Remplacer les regex character-class en chained `.replace()` dans les fichiers scannés par Tailwind. Pattern safe : `.replace(/-/g,'').replace(/:/g,'').replace(/\./g,'')` au lieu de `replace(/[-:.]/g,'')`.

## imageAlt : ne jamais utiliser le pattern `alt={imageAlt ?? title}`
Si `imageAlt` est undefined, le titre de l'article n'est pas une description visuelle — WCAG a11y et Google Image Search dégradés.
**Why:** Pattern corrigé par Cléa cycle 7, après que Christelle a signalé la dérive.
**How to apply:** Rendre `imageAlt: z.string().min(10)` **requis** dans `src/content/config.ts`. Le build casse si un article est publié sans alt descriptif (garde-fou permanent).

## AdminLayout.astro — auth SSR centralisée dans le layout
En mode multi-pages admin, chaque nouvelle page ajoutée devait copier/coller le check cookie auth.
**Why:** Oubli possible d'auth sur une page admin = faille sécurité critique.
**How to apply:** Toute page admin hérite de `AdminLayout.astro` qui vérifie `Astro.cookies.get('yk_admin')` et redirige vers `/v9ex67b/login/` si invalide. Zéro vérification dupliquée dans les pages elles-mêmes.

## Event delegation — tableaux admin
Ajouter un listener click/keydown sur chaque `<tr>` génère des centaines de listeners si la table a de nombreuses lignes.
**Why:** Performance et memory leaks. Découvert par Jeremy session dashboard.
**How to apply:** Poser un seul listener sur le `<tbody>` parent, lire `event.target.closest('[data-action]')` pour identifier l'action. Pattern unifié sur tous les tableaux admin.

## AbortSignal.timeout() — remplace setTimeout + AbortController manuel
Pattern habituel : `const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 5000)` = 2 variables + cleanup à gérer.
**Why:** Verbeux et risque de leak si le fetch termine avant le timeout.
**How to apply:** Utiliser directement `fetch(url, { signal: AbortSignal.timeout(5000) })`. Disponible dans tous les environnements Workers Cloudflare + navigateurs modernes.

## aria-busy — zone en chargement asynchrone
Les zones qui se rechargent après une action admin (tableaux, galeries) doivent signaler leur état aux assistants vocaux.
**Why:** Sans feedback, les lecteurs d'écran ne savent pas qu'une opération est en cours.
**How to apply:** Poser `aria-busy="true"` sur le conteneur lors du fetch, retirer à la résolution. Combiner avec un spinner visible pour les utilisateurs voyants.

## CRITIQUE : Astro.redirect() ne fonctionne pas dans les layouts
`Astro.redirect()` appelé dans un composant layout (ex : `AdminLayout.astro`) n'est **pas** propagé à la page parente en Astro 5 SSR. La page s'affiche quand même malgré le redirect retourné par le layout.
**Why:** En Astro 5 SSR, le retour de `Astro.redirect()` doit être retourné par la page elle-même (via `return Astro.redirect(...)` dans le frontmatter de la page). Un layout ne peut pas court-circuiter le rendu de la page parente.
**How to apply:** Toujours faire le check d'authentification au niveau de chaque page, jamais uniquement dans le layout. Pattern correct :
```astro
---
// src/pages/v9ex67b/ma-page.astro
import { isAdmin } from '@/lib/admin-auth';
if (!isAdmin(Astro)) return Astro.redirect('/v9ex67b/login/');
---
```
Le layout peut inclure des éléments UI conditionnels mais ne peut pas bloquer le rendu via redirect. Cette règle s'applique à TOUTES les pages admin présentes et futures.

## Toujours vérifier dans un vrai navigateur après un push — jamais déclarer "résolu" sur analyse seule
Après avoir corrigé un bug et pushé, je déclarais le problème résolu sur la base d'une analyse de code et d'un `astro check`. Le user a signalé que le problème n'était pas résolu car il n'avait pas été testé directement.
**Why:** `astro check` vérifie la compilation TypeScript, pas le comportement runtime. Un fix de code peut être syntaxiquement correct et fonctionnellement cassé (scroll, animation, focus, etc.).
**How to apply:** Après chaque push correctif : ouvrir le navigateur (ou lancer Playwright), tester le comportement exact décrit par le user, constater soi-même que c'est résolu avant de le déclarer. Si le test n'est pas possible (pas de navigateur dispo en session), dire explicitement "à vérifier en navigateur" plutôt que "corrigé".

## Mobile GPU : désactiver toutes les animations continues ≤ 767px
`filter:blur()` sur éléments animés + `animation` continue (breathe, yk-aurora, cta-border-spin, yk-particle) provoquent des chutes à 15-20 FPS sur mobile.
**Why:** Chaque frame : recomposite GPU → épuisement VRAM mobile en quelques secondes. Confirmé sur iPhone 15 émulé (deviceScaleFactor:3).
**How to apply:** Bloc `@media (max-width: 767px)` dans globals.css : `.yk-aurora, .yk-particle-a/b/c, .yk-hero-orb { animation: none !important }` + `.yk-cta-band span[aria-hidden] { animation: none !important; filter: none !important }` + `.yk-cta-band::before { animation: none !important }` + `filter: brightness()` sur boutons désactivé. Toujours vérifier avec `getComputedStyle` via Playwright après déploiement.

## Turnstile Cloudflare — boucle infinie = 3 bugs combinés
Le formulaire de contact rebouclait sur le CAPTCHA à chaque soumission.
**Why:** (1) Pas de `data-callback` → token jamais capturé → `turnstile: ""` envoyé. (2) `form.reset()` réinitialise le widget Turnstile → token perdu. (3) Bouton submit jamais disabled → soumission avant validation.
**How to apply:** Pattern correct : `data-callback="ykContactTsOk"` + `data-error-callback="ykContactTsReset"` + `data-expired-callback="ykContactTsReset"`. Token dans variable `_tsToken`. Bouton disabled si `hasTurnstile && !_tsToken`. `resetTurnstile()` explicite après succès (appelle `window.turnstile.reset(el)`). Sur erreur serveur : NE PAS réinitialiser le widget (token reste valide quelques minutes). `setLoading(false)` doit respecter l'état Turnstile : `disabled = loading || (hasTurnstile && !_tsToken)`.

## D1 meta.changes — ne pas vérifier pour un INSERT standard
Pour un plain `INSERT` (non `INSERT OR IGNORE`), `ins.meta?.changes` peut être `undefined` dans certaines configs D1 preview, produisant un faux négatif (`leadSaved = false` alors que la ligne est bien insérée).
**Why:** Découvert en production sur l'estimateur (session 2026-05-04) — le lead n'apparaissait pas dans le dashboard, la vérification `meta.changes > 0` retournait false alors que la DB était correcte.
**How to apply:** Pour un INSERT standard, si `.run()` ne throw pas → INSERT réussi. `leadSaved = true` directement. Réserver la vérification `meta.changes` aux `INSERT OR IGNORE` / `INSERT ... WHERE NOT EXISTS` (où 0 changes est fonctionnel et attendu).

## Migrations D1 — CREATE TABLE IF NOT EXISTS ne met pas à jour le schéma
Si une table existe avec un schéma ancien (colonnes manquantes), `CREATE TABLE IF NOT EXISTS` est un no-op idempotent → les nouvelles colonnes ne sont JAMAIS ajoutées.
**Why:** La table `estimator_leads` avait été créée avec le schéma v1 (sans `total_raw`, `total_final`, `discount_pct`, `is_monthly`, `breakdown_json`). Les INSERTs échouaient avec `D1_ERROR: table has no column named total_raw`.
**How to apply:** Pattern de migration Cloudflare D1 / SQLite : (1) `CREATE TABLE IF NOT EXISTS` pour créer si absente. (2) `PRAGMA table_info(table_name)` → `Set` des colonnes existantes. (3) `ALTER TABLE ADD COLUMN` uniquement pour les colonnes absentes. SQLite ne supporte pas `ALTER TABLE ADD COLUMN IF NOT EXISTS`, d'où la nécessité du PRAGMA + Set check.

## window.location.reload() après CRUD — anti-pattern
Recharger toute la page pour refléter une modification d'une ligne de tableau coûte un round-trip complet (DB + HTML + CSS + JS).
**Why:** Dégradé UX (flash, scroll perdu) et inutile si seule la ligne modifiée doit changer.
**How to apply:** Patcher le DOM directement : `row.querySelector('.col-titre').textContent = data.titre` après confirmation du fetch PUT. Réserver location.reload() aux opérations qui affectent les KPIs ou la structure globale.
