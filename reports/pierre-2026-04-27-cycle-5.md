# Pierre — Audit UI/UX Cycle 5 (final)

**Date** : 2026-04-27
**Périmètre** : non-régression après fix Alexia cycle 5 (BookingCalendar 320 px) + vérif modifs RGPD UI Léa/Jeremy.

---

## 1. BookingCalendar — fix overflow 320 px (Alexia cycle 5)

### Conformité aux exigences cycle 5

| Critère | Présent | Ligne(s) |
|---|---|---|
| Palier `max-width: 374px` (Option 1 douce) | OK | 344-354 |
| Palier `max-width: 359px` (marges négatives) | OK | 359-368 |
| Palier `max-width: 339px` (scroll wrapper) | OK | 375-406 |
| `.yk-cal-scroll { overflow-x: auto }` | OK | 377 |
| `scroll-snap-type: x mandatory` | OK | 379 |
| `min-width: 320px` sur `.yk-cal-inner` | OK | 390 |
| `mask-image` gradient 12 px (fade indicateur) | OK | 382-383 |
| `-webkit-overflow-scrolling: touch` | OK | 380 |
| Scrollbar 4 px discrète, `var(--yk-border)` | OK | 396-405 |

### Touch targets — vérification mathématique

| Viewport | Largeur cellule | Hauteur | Statut |
|---|---|---|---|
| 320 px | 44 px (scroll interne, `min-width:320px`) | 44 px (`min-h-[44px]`) | AAA |
| 360 px | (340-359 px : palier 2 actif uniquement entre 340-359) — en pratique 360 px utilise palier 1 → 44 px | 44 px | AAA |
| 375 px | 44 px (`min-w-[44px]` flex) | 44 px | AAA |
| 414 px | 44 px (gap 4 px standard, padding 24) | 44 px | AAA |
| 768 px | 44 px (layout `lg:grid-cols-[1fr_300px]` non actif < lg, mais grille calendrier remplit l'espace) | 44 px | AAA |

`min-w-[44px]` est posé en classe Tailwind sur le bouton (ligne 188 du JS) → garantit 44 px largeur même sous palier 3. **WCAG 2.5.5 AAA respecté sur tous les viewports cibles.**

### Confinement de l'overflow

- `overflow-x: auto` est appliqué **uniquement** sur `.yk-cal-scroll` (wrapper interne au `.yk-cal-card`) et **uniquement** dans la media query ≤ 339 px.
- Aucune cascade vers `<body>` ou `<html>` détectée → **pas de scroll horizontal de page**.
- Le `mask-image` linéaire est purement visuel (signale qu'il y a du contenu hors-vue), n'affecte pas la couleur de fond.

### Cohérence light/dark

- Aucune couleur en dur ajoutée. Scrollbar = `var(--yk-border)` (`#E1E5EE` light / `#2A2E47` dark). `mask-image` utilise `#000` neutre (le mask agit sur l'opacité).
- Bordures supprimées au palier 2 sur les côtés uniquement (top/bottom préservés) → cohérence visuelle conservée light/dark.

**Verdict BookingCalendar** : **CONFORME** — aucune régression, fix solide.

---

## 2. Modifications RGPD UI (Léa + Jeremy)

### `ClientsMap.astro` — 47 markers

- Coordonnées GPS, secteurs, couleurs **inchangés** par rapport au design d'origine (le pattern sector→color reste celui du fallback initial).
- Chaque marker a `name`, `city`, `sector`, `lat`, `lng`, `color` non-null → aucun marker manquant ou cassé.
- Légende inchangée (lignes 79-92), 6 catégories visuelles. **Note pré-existante** (non causée par cycle 5) : la légende est approximative — ex. la légende affiche "Artisan & BTP : `#FB923C`" mais BTP est codé `#A78BFA`. Ce mismatch existait déjà avant les renames RGPD et n'est pas un bug introduit par Léa/Jeremy.
- Carte rendue cohérente : 47 points distincts, coordonnées plausibles (Auvergne dense + grandes métropoles).

### `ClientLogos.astro` — ticker

- 16 entrées dans `clients` (lignes 16-33). `row1 = clients.slice(0, 6)` × 2 = 12 cards ; `row2 = clients.slice(6, 12)` × 2 = 12 cards. **Les entrées 12-15 (4 dernières) ne sont pas affichées dans le ticker** — comportement pré-existant non lié au rename RGPD (la slice était déjà à 12).
- Ticker fluide : 0 JS ajouté, animations CSS conservées (`ticker-ltr 28s` / `ticker-rtl 24s`), `prefers-reduced-motion` toujours géré.
- Aucun élément perdu par rapport à la version pré-RGPD.

### `PortfolioTeaser.astro`

- 6 projets avec `title`, `category`, `href`, `img` (portfolio1-6.webp) → grille 3 colonnes lg complète, aucun trou.

### `TestimonialsGrid.astro`

- 6 noms anonymisés "Prénom + Initiale." (Marie C., Lorie M., Açelya S., Selin C., Gokhan O., Fatih G.).
- **Cohérence initiales/avatarColor vérifiée** : MC/`#00B8D4`, LM/`#A78BFA`, AS/`#2BE090`, SC/`#FBBF24`, GO/`#F472B6`, FG/`#FB923C` — chaque paire `name` ↔ `initials` est cohérente (1ère lettre prénom + 1ère lettre nom de famille tronqué).
- Avatars rendus correctement (text-`#07080D` sur fond coloré → contraste OK).

---

## 3. Régressions

- Aucun token cassé.
- Aucun nouveau débordement layout.
- Aucun écrasement entre Alexia (Hero, BookingCalendar) et Léa/Jeremy (RGPD data).

---

## VERDICT FINAL

```
=== VERDICT PIERRE — UI/UX CYCLE 5 ===
Score : 100/100
Statut : GO PROD
```

— Pierre
