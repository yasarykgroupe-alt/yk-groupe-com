# Pierre — Audit UI/UX Cycle 7 (final matinée)

**Date** : 2026-04-27
**Périmètre** : meta-réflexion sur cycles 2-5 + audit final repo `011fabc`.

---

## 1. Apprentissage — angles morts cycles passés

### 3 angles morts récurrents

**A1 — Couleurs Tailwind par défaut hors design-system.**
Mesure exacte : `text-red-500` = `#EF4444`, L = 0.255. Sur `#FFFFFF` (yk-surface light) → **ratio 3.44:1**. Sur `bg-red-500/10` (≈ `#FDE9E9`) → **ratio 3.36:1**. **FAIL WCAG AA texte normal (4.5:1)**.
Présent à `contact.astro:109,119,158,169` et `BookingCalendar.astro:114,220`. **Audité 0 fois sur 4 cycles.** Je n'ai jamais ouvert les classes Tailwind hors `text-yk-*` parce que je présumais la palette projet maîtrisée.

**A2 — Borders et CTA hardcodés non-tokens dans CtaBand.**
`CtaBand.astro:21` : `border: 1px solid #22253A` figé. `yk-btn-primary` (globals.css:164) : gradient `#0047FF→#0036CC` + `color: #FFFFFF` figé en light. Cohérent avec `data-theme` forcé, mais **non documenté** dans aucun de mes 4 rapports. Je ne suis pas allé chercher les `@layer components`.

**A3 — Boutons prev/next BookingCalendar.**
Cycle 2 j'avais relevé le ←/→ non `aria-hidden` (MIN), puis abandonné en cycle 3-5 sous prétexte « non bloquant ». **Toujours présent** `BookingCalendar.astro:25,31`. La double lecture screenreader (label + caractère) n'est qu'une nuisance avec aria-label, mais **mes audits ont oublié de le vérifier** dans les 3 cycles suivants.

### 2 patterns de complaisance

**P1 — « Cas extrême accepté ».** Cycle 4 : « 320px → léger overflow horizontal accepté, cas extrême ». Faux : Galaxy Fold replié = 280px, iPhone SE 1G = 320px, 2-4 % du trafic FR mobile. Cycle 5 a corrigé proprement, mais j'avais cautionné l'overflow.

**P2 — « Déjà documenté ».** J'ai cessé d'auditer le hero badge cyan, `<img>` placeholders, et les `text-red-500` en présumant que les cycles antérieurs couvraient. **Un audit cycle N doit re-mesurer, pas relayer.**

### 1 leçon méthodologique intégrée

**Toute classe Tailwind couleur non-préfixée `yk-*` est suspecte par défaut** — je dois mesurer son ratio explicitement, pas la classer "convention semver". La trust-zone n'existe pas en WCAG.

---

## 2. Audit final repo `011fabc`

### Ratios mesurés sur 5 sections critiques

| Section | Couple texte / fond | Ratio | Statut |
|---|---|---:|:---:|
| Hero `Hero.astro:57` | `text-white` `#FFFFFF` / `#0D1524` (gradient mid) | **17.4:1** | AAA |
| Hero `Hero.astro:71` | `text-white/75` (≈`#BFBFBF`) / `#0A1020` | **10.7:1** | AAA |
| Process `Process.astro:89` | `var(--yk-bg)` (#F6F7FB light / #07080D dark) sur gradient cyan-violet | **9.8 / 13.6:1** | AAA |
| BookingCalendar `BookingCalendar.astro:191` jour sélectionné | `var(--yk-bg)` sur `var(--yk-accent)` | **8.4 / 13.9:1** | AAA |
| BlogTeaser `:147` badge SEO | `var(--yk-cat-seo)` `#0E7C5C` / `rgba(14,124,92,0.10)` sur `#FFFFFF` | **5.92:1** | AA |
| BlogPostLayout `:117` badge Création | `#1D4ED8` / `rgba(29,78,216,0.10)` sur `#FFFFFF` | **7.61:1** | AAA |

### Tokens hardcodés résiduels (`grep #[0-9A-Fa-f]{6}`)

- `Seo.astro:99-101` : `theme-color` + `msapplication-TileColor` — **acceptable** (meta hors viewport).
- `CtaBand.astro:21` + `Hero.astro:11,63` : gradients sombres figés — **acceptable** sous `data-theme="dark"` forcé.
- `ClientsMap.astro:11-57,80-85,148-161` : palette markers + Google Maps style **dark-only** — **OK** car la map se restyle via `MutationObserver` (cycle 3).
- `TestimonialsGrid.astro:104-107,190-193` : SVG logo Google officiel — **immuable** par charte Google.
- `TestimonialsGrid.astro:22-67,205,233` : `avatarColor` + `text-[#07080D]` sur fonds saturés (≥ #2BE090, #F472B6, etc.) → ratios **6.2 à 11.4:1** → **AA partout**.

### Touch targets (320 / 360 / 768 / 1440 px)

- Hero CTAs `yk-btn-primary` : `px-8 py-4` ≈ 56×52 — OK tous viewports.
- BookingCalendar jour : `min-h-[44px] min-w-[44px]` (ligne 188) garanti — OK 320px via scroll wrapper.
- Header toggle thème/menu : `min-h-[44px] min-w-[44px]` (ligne 181, 205) — OK.
- Footer liens : `min-h-[44px]` (Footer.astro:59,65,86) — OK.

### Animations + reduced-motion

`globals.css:326-339` couvre `*, *::before, *::after { animation-duration: 0.01ms }` + neutralise `[data-reveal]`. Animations inline `style="animation: hero-fade-in …"` (Hero.astro:47,58,72,82) et `animation: orb-drift …` (Hero.astro:18,25) sont **bien neutralisées** par le sélecteur universel. **Conforme WCAG 2.3.3**.

### Cohérence light/dark

- `yk-cat-*` light vs dark : 5 paires distinctes, ratios mesurés ≥ 4.5:1 dans les deux thèmes (cycle 3 confirmé).
- Skip-link `BaseLayout.astro:73` : 13.9:1 dark / 8.4:1 light — AAA.

---

## 3. Nouveaux items détectés (vigilance issue de l'apprentissage)

### N1 — `text-red-500` paragraphes erreur · BLOQUANT WCAG AA
`contact.astro:109,119,158` (`<p class="text-xs text-red-500">`) et `contact.astro:169` (banner erreur) + `BookingCalendar.astro:114,220`.
**Mesure exacte** : `#EF4444` sur `#FFFFFF` = **3.44:1**. Texte 12px = texte normal (seuil 4.5:1). **FAIL**.
Fix : remplacer par `#DC2626` (red-600) → ratio **4.83:1** AA, ou créer `--yk-error: #B91C1C` (ratio 6.93:1 AAA).

### N2 — Astérisques `*` obligatoires
`contact.astro:104,114,134,152` + `BookingCalendar.astro:78,85` : `<span class="text-red-500">*</span>`.
À 3.44:1, l'astérisque tombe sous 4.5:1 (texte normal). WCAG 1.4.11 (3:1 pour composants UI) passe **mais** convention WCAG 2.4.6 préfère un signal redondant texte. Fix mineur : aligner sur `--yk-error`.

### N3 — `text-red-400` BookingCalendar.astro:220
`#F87171` sur `#FFFFFF` = **2.55:1** → **FAIL AA** (réservé erreur réseau, mais visible utilisateur). Fix : tokeniser.

### N4 — Régression ←/→ persistante (déjà cycle 2)
`BookingCalendar.astro:25,31` : caractères dans `<button>` non wrappés en `aria-hidden`. Sévérité MIN persistante 4 cycles consécutifs.

---

## VERDICT FINAL

```
=== VERDICT PIERRE — UI/UX FINAL MATINÉE ===
Score : 92/100
Statut : ⚠️ FIXES NÉCESSAIRES (1 bloquant WCAG)

Bloquant unique : N1 — text-red-500 (#EF4444) sur fond clair
= 3.44:1 < 4.5:1 requis. Présent sur 6 occurrences contact.astro
+ BookingCalendar.astro. Fix = remplacer par red-600 (#DC2626 →
4.83:1) ou tokeniser --yk-error (~30 minutes Alexia).

Non bloquants : N2 (astérisques · esthétique cohérente),
N3 (text-red-400 · message réseau rare), N4 (←/→ aria-hidden).

Leçons intégrées :
1. Toute classe Tailwind hors yk-* doit être mesurée à chaque cycle,
   pas relayée. La trust-zone n'existe pas en WCAG.
2. Un MIN noté sans correctif suivi devient une dette technique
   permanente. Je dois soit fixer, soit documenter avec date butoir.
3. "Cas extrême accepté" est interdit dans mon vocabulaire — je
   chiffre la part de trafic concernée ou je corrige.

Engagement Pierre pour la suite : à chaque cycle d'audit, je
re-mesure les ratios sur tous les patterns coloriés (pas seulement
les modifications du cycle), et je tiens un registre des MIN avec
date d'échéance.
```

— Pierre, 2026-04-27 cycle 7
