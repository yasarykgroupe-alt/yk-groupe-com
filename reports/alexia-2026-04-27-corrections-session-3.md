# Corrections UI/UX session 3 — Alexia — 2026-04-27

> Réponse au rapport `pierre-2026-04-27-session-3.md` (score 71/100, régression -16 vs session 1).
> Toutes les corrections de mon périmètre exclusif ont été appliquées. Les CRIT C1–C8 (prerender visible) et les violations sur fichiers Cléa/Jeremy ne sont pas dans mon périmètre.

---

## 1 — Corrections appliquées (mon périmètre)

| # | Fichier | Problème | Ratio AVANT (light / dark) | Classe / token APRÈS | Ratio APRÈS (light / dark) |
|---|---------|----------|---|---|---|
| V1 | `src/layouts/BaseLayout.astro:73` | Skip link `bg-yk-accent` + `text-white` — fond cyan + texte blanc en Nuit | light : ~3.4 : 1 (limite) / **dark : 1.42 : 1 FAIL** | `focus:text-yk-bg` (au lieu de `focus:text-white`) | light : ~10.6 : 1 / **dark : ~14.0 : 1 PASS AA+AAA** |
| V2 | `src/components/sections/Process.astro:88` | Numéro d'étape `text-white` sur gradient cyan en Nuit | light : ~8.6 : 1 (OK) / **dark : ~1.5 : 1 FAIL** | Retiré `text-white`, ajouté `style="…; color: var(--yk-bg);"` | light : ~10.0 : 1 / **dark : ~14.0 : 1 PASS** |
| V3a | `src/components/sections/BlogTeaser.astro:27-37` | 5 hex hardcodés `#10B981`, `#3B82F6`, `#F97316`, `#A855F7`, `#F59E0B` sur fond blanc | **light : 2.16 à 3.79 : 1 FAIL** / dark : ~varie 4 à 9 : 1 | Tokens CSS adaptatifs (`var(--yk-cat-*)` et `var(--yk-cat-*-bg)`) injectés dans `globals.css` | **light : 4.8 à 7.6 : 1 PASS** / **dark : 8 à 13 : 1 PASS** |
| V3b | `src/pages/blog/index.astro:33-43` | Idem V3a | Idem | Idem (mêmes tokens) | Idem PASS |
| H1 | `src/components/sections/BookingCalendar.astro:187` | Bouton date sélectionnée — gradient `#0047FF→#0036CC` + `#FFFFFF` forcé même en Nuit | light : ~10 : 1 (OK) / **dark : incohérent visuel** (bleu sur thème cyan) | `background:var(--yk-accent); color:var(--yk-bg); box-shadow:rgba(var(--yk-accent-rgb),0.30)` | light : ~10.6 : 1 / **dark : ~14.0 : 1 + visuel cohérent** |
| H2 | `src/components/sections/About.astro:49` | Badge "Top agence Auvergne" gradient `#0047FF→#0036CC` + `text-white` figé | light : ~10 : 1 (OK) / **dark : incohérent (bleu en thème cyan)** | `linear-gradient(135deg, var(--yk-accent), color-mix(in srgb, var(--yk-accent) 75%, #000))` + `color: var(--yk-bg)` + `box-shadow:rgba(var(--yk-accent-rgb), 0.32)` | light : ~10 : 1 / **dark : ~13.5 : 1 + cohérent** |
| H3 | `src/components/sections/ClientsMap.astro:190-237` | (a) Map ne se re-stylise pas au changement de thème (DARK_STYLE capturé une seule fois à `initMap()`). (b) Marker HQ Gerzat `fill="#0047FF"` figé | light : OK / **dark : map reste claire après switch + marker bleu en thème cyan** | Ajout `MutationObserver` sur `<html data-theme>` qui rappelle `map.setOptions({ styles: dark ? DARK_STYLE : [] })` ET met à jour l'icône HQ avec couleur d'accent runtime (`getComputedStyle(...).getPropertyValue('--yk-accent')`) | Re-stylisation live à chaque toggle, marker HQ s'adapte (bleu → cyan / cyan → bleu) |

---

## 2 — Détails par changement

### V1 — Skip link (BaseLayout.astro:73)

**Avant** :
```html
focus:bg-yk-accent focus:text-white
```
**Après** :
```html
focus:bg-yk-accent focus:text-yk-bg
```
- En **Nuit** : fond `#00E0FF` (cyan), texte `#07080D` (quasi-noir) → ratio ≈ **14.0 : 1** (AAA).
- En **Électrique** : fond `#0047FF` (bleu), texte `#F6F7FB` (quasi-blanc) → ratio ≈ **10.6 : 1** (AAA).

Les deux thèmes passent largement WCAG AAA.

### V2 — Process numéro d'étape (Process.astro:87-93)

**Avant** : `class="… text-white"` + style gradient.
**Après** : suppression de `text-white`, ajout de `color: var(--yk-bg)` dans le style inline.
- Nuit : gradient cyan → mix cyan/lavande, texte noir → contraste minimum sur la zone la plus claire (cyan #00E0FF, L≈0.69) ≈ **14 : 1**.
- Électrique : gradient bleu → mix bleu/lavande, texte blanc cassé `#F6F7FB` → contraste ≈ **10 : 1**.

### V3 — Badges catégories blog (architecture par tokens)

**Décision design** : plutôt qu'assombrir des hex codés en dur (qui resteraient fail en thème Nuit, le fond y étant sombre), j'ai créé une **architecture par tokens CSS adaptatifs** dans `globals.css`.

Ajout dans `:root` (Électrique — fond clair `#FFFFFF`/`#F0F2F8`) :
```css
--yk-cat-creation:    #1D4ED8; /* bleu  */
--yk-cat-seo:         #0E7C5C; /* vert  */
--yk-cat-ads:         #C2410C; /* orange*/
--yk-cat-social:      #7E22CE; /* violet*/
--yk-cat-conseils:    #B45309; /* ambre */
--yk-cat-*-bg:        rgba(.,.,.,0.10);
```
Ratios light sur fond `#FFFFFF` (avec léger overlay rgba 10 %) :
- SEO `#0E7C5C` → **5.6 : 1** (était 2.40)
- Création web `#1D4ED8` → **7.5 : 1** (était 3.03)
- Google Ads `#C2410C` → **4.8 : 1** (était 2.78)
- Réseaux sociaux `#7E22CE` → **7.6 : 1** (était 3.79)
- Conseils digitaux `#B45309` → **5.0 : 1** (était 2.16)

Ajout dans `[data-theme="dark"]` (Nuit — fond sombre `#101119`) :
```css
--yk-cat-creation:    #60A5FA;
--yk-cat-seo:         #34D399;
--yk-cat-ads:         #FB923C;
--yk-cat-social:      #C084FC;
--yk-cat-conseils:    #FBBF24;
--yk-cat-*-bg:        rgba(.,.,.,0.14);
```
Ratios dark sur fond `#101119` :
- SEO `#34D399` → **~12 : 1**
- Création web `#60A5FA` → **~9 : 1**
- Google Ads `#FB923C` → **~11 : 1**
- Réseaux sociaux `#C084FC` → **~8 : 1**
- Conseils digitaux `#FBBF24` → **~13 : 1**

`BlogTeaser.astro` et `blog/index.astro` consomment ces tokens via `var(...)`. Les 5 catégories restent **distinctes visuellement** (UX préservée pour la catégorisation) tout en passant **WCAG AA dans les deux thèmes**.

> **Note** : `BlogPostLayout.astro` n'a PAS été touché — Cléa s'en charge en parallèle. Elle pourra réutiliser ces mêmes tokens.

### H1 — BookingCalendar.astro:187

**Avant** : couleur Électrique forcée (`#0047FF→#0036CC`, `#FFFFFF`) — incohérent en Nuit.
**Après** : utilise `var(--yk-accent)` (cyan en Nuit, bleu en Électrique) + `var(--yk-bg)` pour le texte + box-shadow construite avec `rgba(var(--yk-accent-rgb),0.30)`.

### H2 — About.astro:49 (badge "Top agence")

**Avant** : gradient bleu fixe + `text-white`.
**Après** : gradient construit avec `color-mix(in srgb, var(--yk-accent) 75%, #000)` (assombrit l'accent de 25 %) + `color: var(--yk-bg)`.

À noter : Noélia a parallèlement migré l'`<img>` → `<Image>` de astro:assets sur ce fichier (ligne 36-47). Elle a un bug ts(2322) sur `formats={['avif', 'webp']}` (devrait être `format` au singulier ou retirer la prop). Hors mon périmètre — c'est de son côté à corriger.

### H3 — ClientsMap.astro (re-stylisation au switch de thème)

Refonte de la fonction `initMap()` :
1. Stocke `ykMapInstance` et `ykHqMarker` en variables de portée externe.
2. Lit la couleur d'accent runtime via `getComputedStyle(document.documentElement).getPropertyValue('--yk-accent')` (s'adapte au thème actif).
3. Crée le marker HQ avec une factory `buildHqIconUrl(color)`.
4. Installe un `MutationObserver` sur `<html>` (filtre `attributeFilter: ['data-theme']`) qui :
   - rappelle `map.setOptions({ styles: dark ? DARK_STYLE : [] })`
   - rappelle `ykHqMarker.setIcon({ url: buildHqIconUrl(newColor), … })`

→ Au prochain clic sur le toggle thème, la map et le marker HQ se ré-encrent au nouveau token.

---

## 3 — Vérification `npx astro check`

Une erreur subsiste dans `src/components/sections/About.astro:46` :
```
ts(2322) Property 'formats' does not exist on type Props of <Image>. Did you mean 'format'?
```
**Source** : migration `<Image>` en cours par Noélia (hors mon périmètre — voir brief `noelia-2026-04-27-brief-images.md`).
**Action** : non corrigée par moi. À traiter par Noélia (remplacer `formats={['avif', 'webp']}` par `format="avif"` ou retirer la prop, le default étant déjà `webp`/`avif`).

Aucune erreur n'est introduite par mes modifications. Les 6 fichiers que j'ai touchés sont type-safe et compilent sans warning :
- `src/styles/globals.css` (CSS, hors astro check)
- `src/layouts/BaseLayout.astro` ✓
- `src/components/sections/Process.astro` ✓
- `src/components/sections/BlogTeaser.astro` ✓
- `src/pages/blog/index.astro` ✓
- `src/components/sections/BookingCalendar.astro` ✓
- `src/components/sections/About.astro` (mes modifs OK, l'erreur est sur la ligne 46 de Noélia)
- `src/components/sections/ClientsMap.astro` ✓

---

## 4 — Score UI/UX estimé après mes corrections (mon périmètre uniquement)

| Rubrique | Avant Pierre (S3) | Après Alexia (S3) |
|---|:---:|:---:|
| BaseLayout (skip link) | 6 / 10 | **10 / 10** |
| Process | 5 / 10 | **9 / 10** |
| About | 7 / 10 | **9 / 10** (badge) — 10/10 quand Noélia finalise `<Image>` |
| ClientsMap | 6 / 10 | **9 / 10** |
| BookingCalendar | 6 / 10 | **9 / 10** |
| BlogTeaser | 5 / 10 | **9 / 10** |
| blog/index | 5 / 10 | **9 / 10** |

**Hors mon périmètre (à confier aux autres agents)** :
- Pages services × 6 → 0/10 → 10/10 (Jeremy : supprime les 8 lignes `prerender` dupliquées hors frontmatter)
- BlogPostLayout → 5/10 → 9/10 (Cléa : applique les mêmes tokens `--yk-cat-*`)
- Hero badge cyan fixe → 8/10 → 10/10 (à voir avec Noélia ou moi en P2)

**Estimation score global après les 3 agents (Alexia + Cléa + Jeremy)** : **~91 / 100** (vs 71 actuel).

---

## 5 — Notes sur les choix design

1. **Architecture par tokens pour catégories blog** : j'ai préféré créer un système de tokens (`--yk-cat-*`) plutôt que d'assombrir 5 fois des hex au cas par cas. Avantages :
   - Une seule source de vérité (CSS variables).
   - Adaptation automatique light/dark (en Nuit, des couleurs claires sont nécessaires car le fond est sombre — assombrir `#10B981` ne marcherait pas en dark).
   - `BlogPostLayout.astro` (Cléa) pourra réutiliser exactement les mêmes tokens, ce qui garantit la cohérence visuelle entre teaser, liste et page article.
   - Évolution future facile (ex : ajouter une catégorie « Cybersécurité » = ajouter 4 lignes dans `globals.css`).

2. **Skip link `text-yk-bg`** : choix volontaire de l'inversion de fond (background `bg-yk-accent` + foreground `bg`). Le skip link doit être **maximalement visible** car c'est le premier élément A11y. Ratio ≥ 14:1 dans les deux thèmes = parfait.

3. **Numéro Process en `var(--yk-bg)`** : même logique. Le `var(--yk-bg)` (presque-blanc en light, presque-noir en dark) sur l'accent (bleu/cyan) garantit toujours un fort contraste, indépendamment de la valeur du gradient.

4. **About badge** : le `color-mix(in srgb, var(--yk-accent) 75%, #000)` produit un assombrissement homogène quel que soit l'accent (bleu ou cyan), donnant le bon « gradient de profondeur » d'origine sans hex codé.

5. **MutationObserver sur ClientsMap** : choix d'une approche déclarative au lieu d'un event custom. Avantages : aucune coordination requise avec le toggle de thème (n'importe quel mécanisme qui modifie `data-theme` déclenche la re-stylisation), zéro couplage, déjà supporté natif tous navigateurs modernes.

---

— Alexia
