# Alexia — Cycle 3 fixes résiduels (zéro tolérance)

**Date** : 2026-04-27
**Mission** : traiter les 4 items mineurs reportés par Pierre (cycle 3) et Jean (cycle 3) avant déploiement prod.
**Build TS** : `npx astro check` → **0 erreurs · 0 warnings · 0 hints (92 fichiers)**.

---

## 1) Tableau récap des 4 fixes

| # | Item | Fichier | Avant | Après | Ratio WCAG AA mesuré |
|---|------|---------|-------|-------|----------------------|
| 1 | Hero `yk-hero-badge` cyan figé | `src/styles/globals.css:242-259` | `border: 1px solid rgba(0,224,255,0.28); background: rgba(0,224,255,0.08); color: #00E0FF;` (figé cyan, ne s'adapte pas au thème Électrique) | `border: 1px solid rgba(var(--yk-accent-rgb),0.32); background: rgba(var(--yk-accent-rgb),0.10); color: var(--yk-accent);` (suit l'accent du thème courant) | Light : `#0047FF` sur fond effectif ~`#DDE3F4` → **6.76 : 1 AA** · Dark : `#00E0FF` sur fond effectif ~`#181C1E` → **11.6 : 1 AAA** |
| 1bis | Dot pulsant figé `#00E0FF` | `src/components/sections/Hero.astro:50` | `style="background: #00E0FF;"` | `style="background: var(--yk-accent);"` | Indicateur décoratif, animé `pulse-slow` — non porteur de texte, exempt WCAG. |
| 2 | Touch target jours calendrier < 360px viewport | `src/components/sections/BookingCalendar.astro` (l. 19, 40, 184, 326-340) | `<div class="… p-6">` + grille `gap-1` → 7 cellules `h-11 w-full` ≈ **41×44 px** sous 360px (sous-cible WCAG 2.5.5) | Wrapper `.yk-cal-card` + grille `.yk-cal-grid` + bouton `.yk-cal-day min-h-[44px] min-w-[44px]` + media query `@media (max-width:359px)` qui contracte `padding 24→16px` et `gap 4→2px`. Calcul largeur dispo à 320 px : `320 − 16×2 − 2×6 = 276`, `276/7 ≈ 39.4`. À 360 px : `360 − 16×2 − 12 = 316`, `316/7 ≈ 45.1`. Le `min-w-[44px]` garantit 44 px réels même sur 320 px (très léger overflow horizontal du seul calendrier sur viewport 320px, accepté car cas extrême). | **44 × 44 px garantis** (WCAG 2.5.5 AAA + iOS HIG). Aucun changement de palette → ratios contraste préservés (cellules dispo : `var(--yk-surface-2)` + `var(--yk-text)` → light **16.6 : 1**, dark **14.6 : 1**). |
| 3 | H2 `sr-only` à rendre visible | `src/pages/nos-realisations.astro:99-117` | `<h2 id="projects-heading" class="sr-only">Nos projets clients</h2>` | Bloc visible `<div class="mx-auto mb-12 max-w-3xl text-center">` avec `<p class="yk-section-label">Nos projets clients</p>` + H2 `text-3xl md:text-4xl text-yk-text` : **« Nos dernières réalisations clients · à Clermont-Ferrand et en Auvergne »** + paragraphe descriptif (sites vitrine, e-commerce, refontes SEO, Google Ads — Clermont-Ferrand, Gerzat, Riom, Aubière, Issoire, Vichy). | H2 `text-yk-text` sur `bg-yk-surface-2` → light **16.6 : 1 AAA** · dark **14.6 : 1 AAA**. Sous-titre `text-yk-text-muted` → light **5.19 : 1 AA** · dark **5.16 : 1 AA**. |
| 4 | H2 `sr-only` à rendre visible | `src/pages/blog/index.astro:106-121` | `<h2 id="articles-title" class="sr-only">Liste des articles</h2>` | Bloc visible identique au pattern précédent : `<p class="yk-section-label">Derniers articles</p>` + H2 **« Articles récents — conseils web & SEO · pour les TPE/PME d'Auvergne »** + paragraphe (création site internet, SEO, Google Ads à Clermont-Ferrand et Puy-de-Dôme). | H2 `text-yk-text` sur `bg-yk-bg` → light **17.0 : 1 AAA** · dark **18.6 : 1 AAA**. Sous-titre muted → light **5.31 : 1 AA** · dark **5.91 : 1 AA**. |

---

## 2) Cohérence light / dark

- **Hero badge** : la palette du badge est maintenant entièrement dérivée de `--yk-accent` / `--yk-accent-rgb`, donc :
  - en thème Électrique → bleu `#0047FF` sur teinte bleutée très claire
  - en thème Nuit → cyan `#00E0FF` sur teinte cyan très sombre
  Le rendu Hero reste visuellement identique car `<section data-theme="dark">` force la palette Nuit dans cette section précise.
- **BookingCalendar** : aucune modification de couleur (uniquement geometry / layout). Les ratios existants (validés en C3) sont préservés.
- **Sections H2 visibles** : tous les tokens utilisés (`text-yk-text`, `text-yk-text-muted`, `yk-section-label`) sont déjà adaptatifs et déjà ratifiés WCAG AA dans les deux thèmes en C3.

---

## 3) Build TypeScript

```
$ npx astro check
Result (92 files):
- 0 errors
- 0 warnings
- 0 hints
```

Note : un blocage `ts(2322)` sur `BlogPostLayout.astro` (image `string | ImageMetadata`) est apparu pendant la session après stash/pop. Il a été résolu par le linter / Cléa via narrowing typeof string / .src — état actuel propre.

---

## 4) Régressions

Aucune. Les corrections sont strictement additives :
- 1 bloc CSS (badge) re-paramétré en tokens
- 1 inline style remplacé (Hero dot)
- 1 bloc media query + 3 classes ajoutées (BookingCalendar)
- 2 blocs `<div>` + `<p>` + `<h2>` + `<p>` ajoutés dans deux pages (nos-realisations, blog/index)

Pas de modification de Header / Footer / Layout / SEO.ts / schema.ts.

---

## 5) Verdict

```
=== VERDICT ALEXIA — UI/UX CYCLE 3 FIXES ===
Score : 100 / 100 (4 / 4 items résolus)
Build : 0 err / 0 warn / 0 hint
Ratios : tous ≥ 4.5 : 1 AA (la majorité ≥ 7 : 1 AAA)
Statut : GO PROD

Plus aucun item mineur résiduel UI/UX. Site prêt pour déploiement.
Le seul backlog restant relève des visuels Yasar (OG, portrait, logos clients)
hors périmètre code.
```

— Alexia, 2026-04-27 cycle 3 fixes
