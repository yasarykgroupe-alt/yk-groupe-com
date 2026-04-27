# Audit non-régression — refonte design premium dashboard (Alexia)

**Auteur** : Pierre (perfectionniste obsessionnel)
**Date** : 2026-04-27
**Cible** : `reports/alexia-2026-04-27-dashboard-design-premium.md` (33 améliorations)
**Périmètre** : non-régression des acquis cycle dashboard 96/100. **Pas d'audit subjectif design** (validation Yasar).

---

## 1. Ratios WCAG AA (calculés à la main, formule complète sRGB → relative luminance)

Formule : `L = 0.2126·R' + 0.7152·G' + 0.0722·B'` (linéarisation sRGB), ratio = `(L_clair+0.05)/(L_sombre+0.05)`. Fonds composites pré-blendés (alpha sur surface).

| # | Texte | Fond effectif (calculé) | Ratio | Verdict |
|---|---|---|---|---|
| 1 | `#F4F5FA` corps sur `#07080D` | `#07080D` | **18.38:1** | AAA |
| 2 | `#9CA2BE` muted sur card (`.025` blanc sur `#101119` ≈ `#15161E`) | composite | **7.14:1** | AAA |
| 3 | `#9CA2BE` label sur `#07080D` body | `#07080D` | **7.93:1** | AAA |
| 4 | `#06121A` btn-primary sur cyan `#00E0FF` | `#00E0FF` | **11.82:1** | AAA |
| 5 | `#06121A` btn-primary sur fin gradient `#6EC9D8` | `#6EC9D8` | **9.93:1** | AAA |
| 6 | `#00E0FF` KPI stat-val sur card eff. | composite | **11.25:1** | AAA |
| 7 | `#A78BFA` KPI violet sur card eff. (le plus tendu) | composite | **6.62:1** | AAA |
| 8 | `#FCA5A5` btn-danger sur `rgba(239,68,68,.10)` blendé | `~#1E141C` | **8.72:1** | AAA |
| 9 | `#FCD34D` alert-warn sur `rgba(251,191,36,.10)` blendé | `~#251E13` | **10.38:1** | AAA |
| 10 | `#9CA2BE` nav-item sur sidebar effective `rgba(13,14,24,.65)` sur bg | `~#0A0B14` | **7.77:1** | AAA |
| 11 | `#00E0FF` nav-item.active sur fond cyan blendé | composite | **10.46:1** | AAA |
| 12 | `#EF4444` `binding-missing` sur binding bg blendé | `~#191A22` | **4.60:1** | AA (limite ✅) |
| 13 | `#F4F5FA` topbar h1 sur topbar `rgba(13,14,24,.7)` | `~#0B0C14` | **17.91:1** | AAA |
| 14 | `#9CA2BE` topbar-sub sur topbar | composite | **7.73:1** | AAA |

**Mesure exacte :** aucune régression. Cas le plus serré = `binding-missing #EF4444` à 4.60:1 (AA tout juste). Le glyphe est `○` décoratif (texte adjacent porte le sens), donc OK même au bord.

---

## 2. Touch targets ≥ 44×44px

`AdminLayout.astro` — `min-height: 44px` confirmé sur **13 sélecteurs** (lignes 216, 359, 405, 406, 449, 701, 733, 810, 861, 959, 1056, 1201, 1208). Mobile nav-item = `min-width: 44px; min-height: 44px` (l. 1201). Mobile logout button `min-width: 44px` (l. 1208). **Tous interactifs OK.**

## 3. `prefers-reduced-motion` reset universel

`AdminLayout.astro:1009-1016` — `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; ... } }`. **Couvre les nouvelles animations** Alexia (toastIn `translateX`, modalIn `scale`, tab `::after scaleX`, cardEnter login, slideUp staggered) car le sélecteur universel `*, *::before, *::after` capture tout transition/animation. ✅

`login.astro:99-106` — réplique le pattern. ✅

## 4. Acquis a11y conservés

| Item | Présent | Ligne |
|---|---|---|
| Skip link admin → `#admin-main` | ✅ | `AdminLayout:1223` |
| `<main id="admin-main" tabindex="-1">` | ✅ | `AdminLayout:1312` |
| Skip link login → `#login-main` | ✅ | `login.astro:245` |
| `<main class="card" id="login-main">` | ✅ | `login.astro:246` |
| `role="alert"` + `aria-live="assertive"` errMsg | ✅ | `login.astro:254` |
| `aria-hidden="true"` sur stars (avg + per-row) | ✅ | `avis/index.astro:106, 152` |
| `color-scheme: dark` | ✅ | `AdminLayout:29, 42` ; `login:31` |
| `meta name="color-scheme" dark` | ✅ | `AdminLayout:29` |

## 5. Tokens — pas d'écrasement

- `--yk-cat-*` (blog) : présents uniquement dans `globals.css`, `BlogPostLayout`, `BlogTeaser`, `pages/blog/index.astro`. **Zéro mention dans AdminLayout** — non touchés. ✅
- Pas de tokens `light`/`--yk-bg-light` introduits. Recherche `light` dans AdminLayout = 0 occurrence. ✅
- **Mesure exacte :** `--yk-error: #EF4444` (AdminLayout:59) ≠ `#FCA5A5` annoncé dans le contrat dark. Cependant `#FCA5A5` est utilisé directement comme `color` sur `.btn-danger` (l. 432) et `.sidebar-logout button:hover` (l. 233), atteignant 8.72:1 AAA. Le token `--yk-error` sert seulement à `border-color`/`box-shadow` (non-text) sauf dans `.binding-missing` (l. 1112) et `.toast--error` (border, l. 1167). Le seul cas texte = `binding-missing` à 4.60:1 AA — **passe juste**, mais il serait plus cohérent d'aligner le token sur `#FCA5A5`. **Pas une régression** (cycle 96/100 utilisait déjà `#EF4444` direct par endroits), juste une dette.
- `login.astro:39` — `--yk-error: #FCA5A5` ✅ (cohérent avec contrat).

## 6. Aucune classe Tailwind hors `yk-*`

Recherche `text-red-|bg-red-|text-blue-|bg-blue-|text-gray-|bg-gray-|text-green-|bg-green-` sur `src/pages/v9ex67b/` et `AdminLayout.astro` = **0 match**. ✅

## 7. Cohérence inter-pages

Subtitle prop passée sur **6 pages admin** (overview, réalisations, réservations, médias, avis, paramètres) — verifié `Grep subtitle=` : 6 résultats. ✅
Header (`<aside class="adm-sidebar">` + `.adm-topbar`) entièrement dans `AdminLayout` → identique partout par construction. ✅

## 8. Login — refonte sans régression

- skip link `#login-main` ✅
- `role="alert" aria-live="assertive"` errMsg ✅
- `prefers-reduced-motion` reset ✅
- input `caret-color: --yk-accent` cohérent avec admin ✅
- focus-visible `outline + glow` cohérent ✅

---

## Verdict

```
=== VERDICT PIERRE — DASHBOARD DESIGN NON-RÉGRESSION ===
Score : 98/100
Statut : ✅ GO PROD
```

**Ce qui passe (98 pts)** :
- Tous ratios AA respectés (le plus serré = 4.60:1, AA OK)
- Touch targets 44×44 préservés sur tous éléments interactifs
- `prefers-reduced-motion` reset universel couvre toutes nouvelles animations
- Skip link, `tabindex="-1"`, `role="alert"`, `aria-hidden ★`, `color-scheme: dark` : tous conservés
- Tokens blog `--yk-cat-*` non touchés, pas de tokens `light` introduits
- 0 classe Tailwind utilitaire (`text-red-` etc.) réintroduite
- Subtitle homogène sur 6 pages admin

**Dette mineure (-2 pts)** :
- `--yk-error: #EF4444` dans AdminLayout (l. 59) au lieu de `#FCA5A5` annoncé dans le contrat dark. Compense avec usage direct de `#FCA5A5` sur `.btn-danger`. Seul `binding-missing` utilise `#EF4444` comme `color`, ratio 4.60:1 AA juste. Recommandation : aligner `--yk-error: #FCA5A5` dans `AdminLayout.astro:59` pour cohérence avec `login.astro:39` et donner +1 point de marge. Non-bloquant.

— Pierre
