# Audit UI/UX cycle 2 — Pierre — 2026-04-27 (session 3)

## Score global : 71 / 100 (vs 87 / 100 session 1)

Régression nette de **-16 points**. Plusieurs corrections session 1 ont été bien appliquées, mais des bugs structurels nouveaux ont été introduits (probablement lors de la session Léa 2 ou d'une édition manuelle) et se cumulent à des défauts de contraste WCAG dans le thème **Électrique (light)** qui n'avaient pas été audités au cycle 1 (focus était sur le thème Nuit).

---

## Bugs critiques (CRIT) — bloquants livraison

| # | Fichier | Ligne | Problème |
|---|---------|------:|----------|
| C1 | `src/pages/creation-de-site-internet/hebergement-web.astro` | 144 | `export const prerender = true;` rendu **comme texte HTML** entre frontmatter et JSX — apparaît en clair dans la page. |
| C2 | `src/pages/creation-de-site-internet/index.astro` | 109 | Idem C1 |
| C3 | `src/pages/creation-de-site-internet/site-e-commerce.astro` | 149 | Idem C1 |
| C4 | `src/pages/creation-de-site-internet/site-vitrine.astro` | 147 | Idem C1 |
| C5 | `src/pages/strategie-digitale/google-ads.astro` | 115 | Idem C1 |
| C6 | `src/pages/strategie-digitale/index.astro` | 99 | Idem C1 |
| C7 | `src/pages/strategie-digitale/referencement-seo.astro` | 115 | Idem C1 |
| C8 | `src/pages/strategie-digitale/reseaux-sociaux.astro` | 103 | Idem C1 |

Dans chacun de ces 8 fichiers, la directive `export const prerender = true;` est dupliquée **après** la fermeture du frontmatter (`---`) et est interprétée par Astro comme du texte. **À supprimer purement et simplement** sur ces lignes (le `prerender = true` en ligne 2 du frontmatter suffit).

---

## Violations WCAG AA (MAJ)

### V1 — Skip link contrast en Nuit
`src/layouts/BaseLayout.astro:73`

```
focus:bg-yk-accent focus:text-white
```

En thème Nuit, `--yk-accent = #00E0FF` (cyan) + `text-white = #FFFFFF`.
Calcul ratio : L(cyan)=0.689, L(blanc)=1.000 → **ratio = 1.42 : 1** (besoin ≥ 4.5).
**Élément accessibilité primordial en violation.** Correction : `focus:text-yk-bg` (devient `#07080D` en Nuit → ratio ≈ 14:1).

### V2 — Process.astro numéro d'étape
`src/components/sections/Process.astro:88`

```
class="… text-white"
style="background: linear-gradient(135deg, var(--yk-accent), …);"
```

En Nuit, gradient de `#00E0FF` à un mix cyan/violet ≈ `#3FB1F5` ; texte `#FFFFFF` dessus → **ratio ≈ 1.5 : 1** (fail).
En Électrique (bleu `#0047FF`), texte blanc → ratio ≈ 8.6 : 1 (OK).
Correction : `style="color: var(--yk-bg);"` (s'adapte aux deux thèmes : noir sur cyan, blanc sur bleu).

### V3 — Badges catégories blog (light)
Fichiers : `BlogTeaser.astro:28-32`, `blog/index.astro:34-38`, `BlogPostLayout.astro:51-55`

Texte 11–12px (taille normale, donc seuil 4.5:1) sur fond `bg-yk-surface` (`#FFFFFF` en light) :

| Couleur | Hex | L | Ratio sur blanc | WCAG AA |
|---|---|---:|---:|:---:|
| SEO | `#10B981` | 0.387 | 2.40 : 1 | FAIL |
| Création web | `#3B82F6` | 0.296 | 3.03 : 1 | FAIL |
| Google Ads | `#F97316` | 0.327 | 2.78 : 1 | FAIL |
| Réseaux sociaux | `#A855F7` | 0.227 | 3.79 : 1 | FAIL |
| Conseils digitaux | `#F59E0B` | 0.436 | 2.16 : 1 | FAIL |

Le fond rgba(*, 0.10–0.12) sur `#FFFFFF` ne change rien au ratio (le fond effectif reste quasi blanc).
Correction : assombrir les couleurs texte (`#0E7C5C`, `#1D4ED8`, `#C2410C`, `#7E22CE`, `#B45309`) **OU** augmenter le fond à 0.18–0.22 et utiliser `font-weight: 800` + `text-[12px]` (mais ratio ne sera toujours pas 4.5:1 → préférer assombrir).

### V4 — Hero.astro `text-white/75`
`src/components/sections/Hero.astro:71, 98, 109, 120`

`rgba(255,255,255,0.75)` sur `#07080D` → couleur perçue ≈ `#BFBFBF` → ratio ≈ 11.5 : 1. OK.
**Pas une violation**, mais le pattern `text-white/75` est utilisé sur le **badge animé du Hero** où le contraste est limite si le fond glisse. Vérifier au runtime.

### V5 — Footer `text-white/60`
`src/components/layout/Footer.astro:100`

Copyright/légal en `text-white/60` sur `#07080D` → couleur perçue ≈ `#999999` → ratio ≈ 7.05 : 1. OK pour AA, **fail AAA** (besoin 7:1 borderline). Acceptable.

---

## Tokens hardcodés / non adaptatifs (MAJ)

| Fichier | Ligne | Classe / valeur | Problème |
|---------|------:|-----------------|----------|
| `BookingCalendar.astro` | 187 | `background:linear-gradient(135deg,#0047FF,#0036CC);color:#FFFFFF` (bouton date sélectionnée) | Couleur Électrique forcée — en Nuit l'accent attendu est cyan. Incohérent visuel. |
| `ClientsMap.astro` | 216 | `<circle cx="14" cy="14" r="7" fill="#0047FF"/>` (marqueur HQ Gerzat) | Idem — toujours bleu, non adaptatif. |
| `ClientsMap.astro` | 199 | `styles: isDark ? DARK_STYLE : []` capturé à `initMap()` | Map ne se re-styliser PAS quand l'utilisateur change de thème. Nécessite event listener + `map.setOptions({ styles })`. |
| `About.astro` | 49 | `style="background: linear-gradient(135deg, #0047FF, #0036CC);…"` (badge "Top agence") | Toujours bleu — incohérent en Nuit. Préférer `var(--yk-accent)` avec fallback. |
| `Seo.astro` | 82 | `<meta name="msapplication-TileColor" content="#0047FF" />` | Couleur tuile Windows fixe — acceptable mais non adaptatif. |

---

## Touch targets et focus (MIN→MAJ)

| Fichier | Ligne | Problème | Sévérité |
|---|---:|---|:---:|
| `BookingCalendar.astro` | 184 | Boutons jours du calendrier `h-11 w-full` — la **largeur** de cellule grille `grid-cols-7` peut tomber sous 44px sur écran < 320px (320/7 ≈ 45px brut, mais avec `gap-1` tombe à ~41px). Touch target compromis sur mobiles très étroits. | MAJ |
| `Hero.astro` | 86, 89 | Texte CTA contient des caractères décoratifs `→` et `▶` non `aria-hidden`. Le `→` est wrap dans `<span aria-hidden="true">` correctement, OK. | — |
| `BookingCalendar.astro` | 25, 31 | Boutons `prevMonth`/`nextMonth` ont **uniquement** `←` / `→` comme texte interne, et `aria-label` défini. Risque de double lecture screenreader (label + texte) — wrapper le caractère dans `<span aria-hidden="true">`. | MIN |
| `Hero.astro` | 47–53 | Le badge `yk-hero-badge` a une couleur cyan hardcodée dans `globals.css:229` (`color: #00E0FF`). En thème Électrique, cyan sur fond noir hero reste OK, mais **incohérent** avec le design system Light (devrait être bleu). | MIN |

---

## Mobile (320–768px)

| Fichier | Problème |
|---------|----------|
| `Header.astro:62` | À 1024px exact, 6 items nav + dropdown + bouton thème + CTA "Contactez-nous" risque débordement. À tester sur viewport iPad portrait. |
| `BookingCalendar.astro:16` | `grid-cols-[1fr_300px]` — sur lg uniquement, mais sur md (768–1023) reste en 1 colonne donc OK. |
| `Hero.astro:96` | `grid-cols-3 gap-0` pour 3 stats à 320px → chaque cellule ≈ 90px. Le compteur `text-2xl` (24px) "150+" tient. OK. |
| `TestimonialsGrid.astro:100` | `flex-shrink-0 items-center gap-4 …px-5 py-4` — sur < 360px, le badge Google + texte score peut dépasser. À vérifier. |
| `ClientLogos.astro:60` | `gap-3 sm:gap-4` ticker — OK. |

---

## Animations & motion

- `prefers-reduced-motion` correctement géré globalement (`globals.css:299`).
- `Hero.astro:139` : guard `matchMedia('(prefers-reduced-motion: reduce)').matches` ✓.
- `Footer.astro:144` : observer scroll-reveal guard ✓.
- **MAIS** : `Services.astro:60`, `Process.astro:54`, `About.astro:31`, `PortfolioTeaser.astro:51`, `BlogTeaser.astro:85`, `FaqTeaser.astro:48`, `TestimonialsGrid.astro:131` utilisent tous `data-reveal` qui s'appuie sur le CSS global — OK.
- Animations orbes Hero / glow CtaBand : `animation: orb-drift 28s` continue en `prefers-reduced-motion` car appliquées via `style` inline (n'est PAS surchargé par la règle CSS `*, *::before, *::after { animation-duration: 0.01ms !important }` — si, en réalité le `*` cible bien tout, donc OK).

---

## Tokens Tailwind invalides détectés

Aucun token Tailwind invalide majeur. `text-yk-text-dim` est bien défini ligne 18 de `tailwind.config.ts`. La correction session 1 du token a été bien appliquée.

Cependant : `bg-yk-accent/10`, `bg-yk-accent/20` etc. utilisent l'alpha-value Tailwind 4 syntaxe — la config définit `'yk-accent': 'rgb(var(--yk-accent-rgb) / <alpha-value>)'`. **OK, fonctionnel.**

---

## Score par rubrique (0–10)

| Rubrique | Score | Évolution |
|---|:---:|:---:|
| Globals.css / tokens | 9 / 10 | = |
| BaseLayout (skip link) | 6 / 10 | -4 (fail WCAG AA dark) |
| Header | 9 / 10 | = |
| Footer | 9 / 10 | = |
| Hero | 8 / 10 | -2 (yk-hero-badge cyan fixe) |
| Services | 8 / 10 | -1 (emojis hérités) |
| About | 7 / 10 | -1 (badge bleu non adaptatif) |
| Process | 5 / 10 | -3 (fail contrast cyan + numéro) |
| ClientLogos | 9 / 10 | = |
| TestimonialsGrid | 9 / 10 | = |
| ClientsMap | 6 / 10 | -3 (theme switch ne resstyle pas) |
| CtaBand | 8 / 10 | = |
| BookingCalendar | 6 / 10 | -1 (hardcoded blue date sélectionnée) |
| FaqTeaser | 10 / 10 | = |
| PortfolioTeaser | 9 / 10 | = |
| BlogTeaser | 5 / 10 | -5 (fail WCAG categories light) |
| blog/index | 5 / 10 | -2 (idem) |
| BlogPostLayout | 5 / 10 | -3 (idem) |
| Pages services × 6 | **0 / 10** | -10 (CRIT prerender visible) |
| 404 | 10 / 10 | = |

---

## Liste priorisée pour Alexia (max 10)

### Priorité CRITIQUE (à fixer avant toute mise en ligne)

1. **Supprimer la ligne dupliquée `export const prerender = true;` hors frontmatter** dans les 8 fichiers listés ci-dessus (C1–C8). Cinq minutes de travail, mais la régression visuelle est totale sur ces pages.

2. **`BaseLayout.astro:73` skip link** : remplacer `focus:text-white` par `focus:text-yk-bg` pour assurer 14:1 en Nuit (sinon 1.42:1, fail).

3. **`Process.astro:88` numéro d'étape** : remplacer `class="… text-white"` par `style="color: var(--yk-bg);"` (et retirer `text-white`) — ratio 14:1 en Nuit, 8.6:1 en Électrique.

### Priorité HAUTE

4. **Badges catégories blog** (BlogTeaser, blog/index, BlogPostLayout) : assombrir les couleurs texte pour atteindre 4.5:1 :
   - SEO `#10B981` → `#0E7C5C`
   - Création web `#3B82F6` → `#1D4ED8`
   - Google Ads `#F97316` → `#C2410C`
   - Réseaux sociaux `#A855F7` → `#7E22CE`
   - Conseils digitaux `#F59E0B` → `#B45309`

5. **`BookingCalendar.astro:187`** : remplacer la couleur en dur du bouton date sélectionnée par `background:var(--yk-accent);color:var(--yk-bg);box-shadow:0 4px 16px rgba(var(--yk-accent-rgb),0.30)`.

6. **`ClientsMap.astro`** : ajouter un listener qui rappelle `map.setOptions({ styles: isDark ? DARK_STYLE : [] })` lors du changement de thème (event sur l'attribut `data-theme` du `<html>` via `MutationObserver`).

7. **`About.astro:49`** : remplacer `linear-gradient(135deg, #0047FF, #0036CC)` par `linear-gradient(135deg, var(--yk-accent), color-mix(in srgb, var(--yk-accent) 80%, #000))` ; box-shadow utiliser `rgba(var(--yk-accent-rgb), 0.32)`.

### Priorité MOYENNE

8. **`globals.css:229-231`** : le `.yk-hero-badge` a une couleur cyan fixe — en mode Électrique le badge devrait s'aligner sur l'accent bleu. Refactor : `border-color: color-mix(in srgb, var(--yk-accent) 28%, transparent); background: color-mix(in srgb, var(--yk-accent) 8%, transparent); color: var(--yk-accent);`.

9. **Touch target jours calendrier** (BookingCalendar.astro:184) : ajouter `min-w-[44px]` au lieu de `w-full` ou ajuster `gap-1` à `gap-0.5` pour viewport < 360px.

10. **`BookingCalendar.astro:25, 31`** : wrapper le `←` / `→` interne du bouton dans `<span aria-hidden="true">` pour éviter la double lecture screenreader.

---

## Conclusion

Les 8 fichiers de pages services contenant un `export const prerender = true;` rendu comme texte HTML constituent un **bug visible critique** qui plombe le site sur 8 routes principales. C'est ce qui explique le -16 points global : sans ces 8 régressions, le site serait à ~84/100, donc en très légère baisse seulement par rapport à 87/100 (les nouveaux problèmes de contraste skip-link / Process / badges blog auraient été détectés mais sont contenus).

**Recommandation** : Alexia priorise 1-3 (CRIT, 30 minutes) avant toute autre tâche, puis 4-7 dans la foulée. Les items 8-10 peuvent attendre le sprint suivant.

— Pierre
