# Christelle — Audit images cycle 7 FINAL matinée

**Date** : 2026-04-27
**Méthode** : œil + mesure (rendu visuel ressenti ET métrique sharp/Get-ChildItem)

---

## Méta — 3 angles morts + 2 patterns + 1 leçon

**Angles morts passés**
1. PortfolioTeaser ratio 640×320 forcé sur source 1079×1079 : j'ai mis **2 cycles** à proposer la correction 640×640. Leçon : *delta ratio source÷conteneur >10% = alerte rouge immédiate.*
2. OG `default.jpg` 1080×1350 noté cycle 1 mais écrit "non bloquant prod" cycles 3-5, en oubliant que **6 articles blog l'utilisent comme hero LCP** via `image:` du frontmatter. Pas un défaut OG, un défaut visuel principal. Leçon : *asset partagé OG+hero audité dans les 2 contextes simultanément.*
3. Cycle 5 j'ai validé "10 fichiers `src/assets/` conforme" — mais les **3 mêmes orphelins `about-team@{400,600,800}.webp` restent dans `public/images/`** (41.8 KB déployés). Leçon : *audit orphelins balaye `public/` ET `src/` croisé avec `grep -rn`.*

**Patterns acceptés "techniquement OK" mais défigurés**
- `nos-realisations.astro:128-137` : conteneur 320×208 (ratio 1.54) × source 1080×1080 (ratio 1.0) → `object-cover` rogne **36% vertical**. Sur mockups de sites web, on coupe le hero du site présenté. Validé "OK" cycles 3-4-5. À l'œil : pas OK.
- `BlogTeaser.astro:92-115` + `BlogPostLayout.astro:166-195` : conteneur 16:9 × source 1080×1350 portrait → **45% hauteur rognée**. C'est le LCP des 6 articles. Toujours pas corrigé.

**Leçon visuelle intégrée**
> *Avant validation d'une migration `<Image>`, je teste mentalement les ratios responsive `widths` × ratio conteneur × ratio source. Si l'un ne matche pas, je refuse jusqu'à recrop.*

---

## Audit final repo cycle 7 (commit 011fabc)

### Inventaire

| Zone | Constat |
|---|---|
| `src/assets/` | **10 fichiers** (`about-team`, `developpement`, `founder-yasar-keskin`, `objectif`, `portfolio-1..6`) — conforme cycle 5 ✓ |
| `public/images/` | **22 fichiers** dont **8 orphelins non référencés dans `src/`** (vérif `grep -rn`) : `about-team@400/600/800.webp` (41.8 KB), `cta-bg.png` (66.5 KB), `logo-yk-groupe-{black,mono,transparent,white}.png` (110 KB), `logo-yk-groupe.png` (33.8 KB), `services-bg-1.jpg` (257.7 KB), `services-bg-2.jpg` (664.3 KB) = **~1.17 MB déployé inutilement** |
| `public/og/` | 1 seul fichier `default.jpg` 1080×1350 (livrable Yasar — non bloquant prod, mais bloque les hero blog) |
| `dist/_astro/` post-build | 17 variantes WebP générées (cohérent `imageService: 'compile'` Cloudflare adapter — variantes responsive servies par le Worker au runtime, pas au build → c'est le contrat normal de ce mode, pas un défaut) |

### LCP / fetchpriority
Un seul `fetchpriority="high"` actif (`BlogPostLayout.astro:176`/`:189`, branches ternary mutuellement exclusives). Header logo `eager` sans `fetchpriority`. ✓

### CLS-safety — 3 régressions visuelles jamais corrigées
1. `nos-realisations.astro:128-137` : `<img 640×640>` dans conteneur 320×208 → crop 36% vertical. Fix : `aspect-square` ou mockups 16:9.
2. `BlogTeaser.astro:104-114` : `aspect-video` × source 1080×1350 portrait → 45% rogné.
3. `BlogPostLayout.astro:181-192` : LCP `<Image 864×486>` × `/og/default.jpg` 1080×1350 → même crop agressif sur le visuel principal article.

### Alt SEO
Tous descriptifs, aucun générique. **Mais** : `alt={imageAlt ?? title}` (BlogTeaser, BlogPostLayout, blog/index) dégrade l'a11y si `imageAlt` manque (titre ≠ description visuelle). Fix : passer `imageAlt` en requis dans `src/content/config.ts`.

### Upload admin (faux problème)
`src/pages/api/admin/upload.ts:115` génère le slug serveur `Date.now()-random.ext`. Noms client jamais persistés. Aucun risque accents/symboles. ✓

### Doublonnage `public/images/` ↔ `src/assets/`
Les 10 fichiers en double (compat DB+R2). Justifié cycle 3. ✓

---

## VERDICT

```
=== VERDICT CHRISTELLE — IMAGES FINAL MATINEE ===
Score : 88/100
Statut : ⚠️ FIXES NECESSAIRES (cosmetique/perf — pas bloquant deploy mais visiblement degrade)

Lecons integrees (methodologie Christelle) :
1. Ratios source/declare audites systematiquement (delta >10% = rouge)
2. Asset partage OG+hero audite dans les 2 contextes simultanement
3. Audit orphelins balaye public/ ET src/ + grep -rn croise

Engagement Christelle : je ne valide plus aucune migration <Image>
sans avoir mentalement teste les 4 ratios responsive vs ratio conteneur
vs ratio source. Si delta visuel >10%, je bloque la migration jusqu'a
recrop ou ajustement width/height. Plus de "techniquement OK" qui
defigure le sujet.
```

**Actions cycle 8** :
1. Supprimer 8 orphelins `public/images/` (~1.17 MB) → +5 pts
2. Aligner `nos-realisations.astro:128` ratio (aspect-square ou 16:9 livrable) → +3 pts
3. Yasar livre `/og/default.jpg` 1200×630 + 6 covers blog 1600×900 → +4 pts (débloque LCP article)

— Christelle, cycle 7 final
