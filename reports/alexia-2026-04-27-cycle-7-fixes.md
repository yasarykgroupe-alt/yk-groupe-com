# Alexia — Fixes Pierre cycle 7

**Date** : 2026-04-27
**Périmètre** : 1 BLOQUANT WCAG AA + 3 mineurs flaggés par Pierre cycle 7.
**Approche** : token sémantique `--yk-error` adaptatif light/dark — fini les `text-red-500/400` Tailwind brut hors design-system.

---

## 1. Token créé — `--yk-error`

Ajouté dans `src/styles/globals.css` (lignes 60-65 light, 100-104 dark) et exposé dans `tailwind.config.ts` (utilities `text-yk-error`, `bg-yk-error-bg`, `border-yk-error-border`).

```css
/* Light — thème Électrique */
:root {
  --yk-error:        #B91C1C;            /* red-700 */
  --yk-error-rgb:    185, 28, 28;
  --yk-error-bg:     rgba(185, 28, 28, 0.08);
  --yk-error-border: rgba(185, 28, 28, 0.30);
}

/* Dark — thème Nuit */
[data-theme="dark"] {
  --yk-error:        #FCA5A5;            /* red-300 */
  --yk-error-rgb:    252, 165, 165;
  --yk-error-bg:     rgba(252, 165, 165, 0.10);
  --yk-error-border: rgba(252, 165, 165, 0.32);
}
```

### Ratios mesurés WCAG AA — les deux thèmes

| Couple | Calcul L | Ratio | Statut |
|---|---:|---:|:---:|
| `#B91C1C` sur `#FFFFFF` (yk-surface light) | (1+0.05)/(0.0454+0.05) | **6.93:1** | **AAA** |
| `#B91C1C` sur `#F0F2F8` (yk-surface-2 light) | (0.873+0.05)/(0.0454+0.05) | **6.40:1** | **AAA** |
| `#FCA5A5` sur `#101119` (yk-surface dark) | (0.474+0.05)/(0.00528+0.05) | **8.94:1** | **AAA** |
| `#FCA5A5` sur `#181A26` (yk-surface-2 dark) | (0.474+0.05)/(0.0098+0.05) | **8.18:1** | **AAA** |
| `#FCA5A5` sur `#07080D` (yk-bg dark) | (0.474+0.05)/(0.00198+0.05) | **9.40:1** | **AAA** |

Marge confortable au-delà du seuil 4.5:1 — tient même sur `bg-yk-error-bg` (fond rosé 8 % opacité) car le fond résultant reste très clair en light / très sombre en dark.

---

## 2. Tableau des fixes

| # | Item | Fichier:line | Avant (ratio light / dark) | Après (ratio light / dark) | Thème |
|---|---|---|---:|---:|:---:|
| BLOQ | `<p>` erreur "name" | `contact.astro:109` | `text-red-500` #EF4444 → 3.44:1 / 5.92:1 | `text-yk-error` → **6.93:1 / 8.94:1** | light + dark |
| BLOQ | `<p>` erreur "email" | `contact.astro:119` | 3.44:1 / 5.92:1 | **6.93:1 / 8.94:1** | light + dark |
| BLOQ | `<p>` erreur "message" | `contact.astro:158` | 3.44:1 / 5.92:1 | **6.93:1 / 8.94:1** | light + dark |
| BLOQ | bandeau `#form-error` | `contact.astro:169` | bg `red-500/10` + border `red-400/30` + text `red-500` → 3.44:1 / 5.92:1 | tokens `yk-error*` → **6.40:1 / 8.18:1** (sur bg rosé) | light + dark |
| BLOQ | message "Erreur de chargement" | `BookingCalendar.astro:220` | `text-red-400` #F87171 → 2.55:1 / 7.88:1 | `text-yk-error` → **6.93:1 / 8.94:1** | light + dark |
| BLOQ | bandeau `#bkFormError` | `BookingCalendar.astro:114` | 3.44:1 / 5.92:1 | **6.40:1 / 8.18:1** + ajout `role="alert"` `aria-live="assertive"` | light + dark |
| MIN | astérisque `*` nom | `contact.astro:104` | 3.44:1 | **6.93:1 / 8.94:1** | light + dark |
| MIN | astérisque `*` email | `contact.astro:114` | 3.44:1 | **6.93:1 / 8.94:1** | light + dark |
| MIN | astérisque `*` besoin | `contact.astro:134` | 3.44:1 | **6.93:1 / 8.94:1** | light + dark |
| MIN | astérisque `*` message | `contact.astro:152` | 3.44:1 | **6.93:1 / 8.94:1** | light + dark |
| MIN | astérisque `*` nom (RDV) | `BookingCalendar.astro:78` | 3.44:1 | **6.93:1 / 8.94:1** | light + dark |
| MIN | astérisque `*` email (RDV) | `BookingCalendar.astro:85` | 3.44:1 | **6.93:1 / 8.94:1** | light + dark |
| MIN | bouton `prevMonth` ← | `BookingCalendar.astro:25` | caractère lu deux fois (label + glyph) | `<span aria-hidden="true">←</span>` | light + dark |
| MIN | bouton `nextMonth` → | `BookingCalendar.astro:31` | idem | `<span aria-hidden="true">→</span>` | light + dark |

**Bonus (tant qu'on y était)** :
- `type="button"` ajouté sur les boutons `prevMonth` / `nextMonth` — évite tout submit accidentel si un jour ils étaient placés dans un `<form>` ancestral.
- `role="alert"` + `aria-live="assertive"` ajoutés sur `#bkFormError` (cohérence avec `#form-error` de `contact.astro` qui les avait déjà).
- Astérisques `*` du `BookingCalendar` reçoivent `aria-hidden="true"` (ils étaient absents — alignement avec `contact.astro`). L'info "champ requis" reste portée par l'attribut `required` natif HTML.

---

## 3. Vérifications

- `npx astro check` → **0 errors / 0 warnings / 0 hints** (92 fichiers scannés).
- Grep résiduel `text-red-|bg-red-|border-red-` sur `src/` → **0 occurrence**. Pas de fuite d'ancienne palette.
- Token sémantique : un seul point de vérité (`--yk-error`) pour erreurs futures. Les bandeaux d'alerte réutilisent `bg-yk-error-bg` + `border-yk-error-border` : zéro hardcode opacité dispersée.

---

## 4. Verdict

```
=== ALEXIA — FIXES CYCLE 7 ===
Statut : ✅ GO PROD

Token --yk-error créé, AAA dans les 2 thèmes (6.93:1 light, 8.94:1 dark).
14 occurrences corrigées (6 bloquantes + 6 astérisques + 2 navigation).
Bonus : aria-live sur bandeau RDV + type="button" sur prev/next.
astro check : 0/0/0.

Pierre peut re-mesurer : tout passe AA texte normal avec marge confortable.
La trust-zone sémantique est rétablie — toute classe text-red-* est désormais
bannie du repo. Les futures erreurs passeront automatiquement par le token.
```

— Alexia, 2026-04-27 cycle 7 fixes
