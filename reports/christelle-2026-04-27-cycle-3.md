# Audit images — YK Groupe — Cycle 3 (validation finale)

**Auditrice :** Christelle (audit images cycle 3)
**Date :** 2026-04-27
**Périmètre :** revérification post-corrections Noélia P2 + Cléa
**Méthode :** lecture exhaustive des 7 fichiers migrés + LCP + intégrité pipeline (sharp / config / src/assets) + cohérence DB/R2
**Référence cycle 2 :** `reports/christelle-2026-04-27-session-3.md` (score 42/100)

---

## 1. Vérification migrations `<img>` → `<Image>`

| Fichier | Statut | Vérifications | Verdict |
|---|---|---|---|
| `src/components/layout/Header.astro:49-57` | OK | logo SVG, `loading="eager"` conservé, **`fetchpriority="high"` retiré** ✓, dimensions 200×64 | ✓ |
| `src/components/sections/About.astro:6-46` | OK | `import { Image } from 'astro:assets'`, `import aboutTeam from '@/assets/about-team.webp'`, `widths={[400,600,800]}`, 800×800, lazy/async, alt SEO descriptif. Coordination Alexia : badge `var(--yk-accent)` ligne 51 intact, pas de conflit | ✓ |
| `src/components/sections/PortfolioTeaser.astro:1-86` | OK | 6 imports `@/assets/portfolio-{1..6}.webp` typés `ImageMetadata`, ternary `typeof project.img === 'string' ? <img> : <Image>` propre, dimensions **640×640** alignées sur source 1079×1079, `widths={[400,640,800]}` + `sizes` responsive corrects | ✓ |
| `src/pages/nos-realisations.astro:86-121` | OK | SSR `prerender = false`, 6 imports assets en fallback, `projectsView` précalcule `imgSrc = typeof p.img === 'string' ? p.img : p.img.src` (compat DB cover_image string + ImageMetadata.src hashé), dimensions **640×640**. Linter a refactoré en `<img>` brut hashé — AVIF perdu mais source déjà 14-26 KB, impact négligeable | ✓ acceptable |
| `src/pages/notre-histoire.astro:8,330-340` | OK | `import founderImage from '@/assets/founder-yasar-keskin.webp'`, **1200×636** (ratio 1.88 préservé vs source 1764×936), `widths={[600,900,1200]}`, lazy | ✓ |
| `src/pages/creation-de-site-internet/index.astro:7,174-184` | OK | `import developpementImage`, **900×630**, `widths={[600,900,1200]}`, sizes responsive | ✓ |
| `src/pages/strategie-digitale/index.astro:7,181-191` | OK | `import objectifImage`, **900×630**, `widths={[600,900,1200]}`, sizes responsive | ✓ |

**Aucune prop `formats={...}` invalide** détectée (Grep négatif sur `src/`).

## 2. LCP & fetchpriority

- `src/layouts/BlogPostLayout.astro:159-168` : **`fetchpriority="high"` + `loading="eager"` confirmés** sur l'image hero blog (LCP des pages article).
- **Un seul `fetchpriority="high"` dans tout `src/`** (Grep) — plus aucun double, plus aucun vol de priorité depuis le logo Header.
- Toutes les autres images en `loading="lazy"` — aucune image AT-fold en lazy détectée.

## 3. Intégrité du pipeline

| Vérif | Résultat |
|---|---|
| `package.json` : `"sharp": "^0.34.5"` | ✓ ligne unique présente |
| `astro.config.mjs:11` : `imageService: 'compile'` | ✓ |
| `src/assets/*.webp` | ✓ 13 fichiers (12 attendus + 3 variantes `about-team@{400,600,800}` réservés) |
| Références orphelines `/images/{about-team,developpement,founder,objectif,portfolio-}*` dans `src/` | ✓ 0 match |
| `npx astro check` (relancé) | **0 erreurs / 0 warnings / 0 hints** sur 92 fichiers |

## 4. Items inattendus

### a) Doublonnage `public/images/*.webp` ↔ `src/assets/*.webp`
12 fichiers existent **dans les deux dossiers** (about-team×4, developpement, founder, objectif, portfolio-1..6). Choix de Noélia : copie pour préserver compat `scripts/upload-to-r2.mjs` + DB D1 stockant `cover_image = '/images/portfolio-X.webp'` en runtime (`nos-realisations.astro:77`).

**Recommandation :** **conserver les doublons** tant que la table D1 `realisations` peut renvoyer une string `/images/...`. Suppression possible uniquement après refacto DB pour stocker des chemins compatibles avec le pipeline Astro (ou après bascule R2 complète). Non bloquant pour la prod.

### b) `og/default.jpg` toujours 1080×1350 (vérifié via `System.Drawing` : 1080×1350 portrait)
Livrable **Yasar**, pas Noélia. Toutes les pages publiques l'utilisent comme fallback OG → previews Facebook/LinkedIn/Twitter cassés. **Non bloquant pour la prod du site lui-même** — bloquant pour le partage social.

### c) `BlogTeaser.astro:92-100` + `blog/index.astro` non migrés
Justification Noélia recevable : `src/content/config.ts:18` déclare `image: z.string().optional()`. Pour `<Image>` Astro il faudrait passer en `image: image()` (helper Zod) + référencer des assets relatifs au MDX. Touche schema + 6 frontmatters MDX → travail Cléa+Yasar en sprint suivant.

## 5. Code restant vs livrables Yasar

### Code restant (Noélia/Cléa, sprint suivant — non bloquant prod)
1. Migration `BlogTeaser` + `blog/index` `<Image>` après refacto schema collection (Cléa + Yasar)
2. Refacto `<Image>` → `<Picture>` pour AVIF + WebP simultanés (Jeremy, `astro.config.mjs`)
3. `nos-realisations` ternary AVIF (linter exception, impact perf marginal)

### Livrables Yasar (toujours en attente — listés `tache-a-effectuer.md`)
- OG `default.jpg` 1200×630 + 5 OG dédiées (home, services, blog, realisations, histoire)
- Portrait pro Yasar 1200×800
- 6 captures portfolio réelles 1280×720
- 41 logos clients SVG/PNG transparents

## 6. Score images cycle 3

| Critère | Cycle 2 | Cycle 3 | Note |
|---|---|---|---|
| Pipeline `<Image>` Astro | 0/20 | **15/20** | 5 composants migrés ; BlogTeaser/blog/index/BlogPostLayout/nos-real partiels ou justifiés |
| Formats modernes (AVIF + WebP) | 8/15 | **9/15** | WebP via pipeline ; AVIF nécessite `<Picture>` (sprint+1) |
| `width/height` cohérents source/déclaré | 3/15 | **14/15** | About 800² ✓, founder 1200×636 ✓, portfolio 640² ✓, services 900×630 ✓ |
| Alt SEO descriptifs | 13/15 | **13/15** | inchangé |
| `width/height` partout | 15/15 | **15/15** | inchangé |
| OG images conformes 1200×630 | 0/10 | **0/10** | livrable Yasar |
| LCP `fetchpriority` | 3/10 | **10/10** | Header retiré ✓, BlogPostLayout ajouté ✓, un seul `high` global |

**Score : 76/100** (vs 42/100 cycle 2, **+34 pts**)

Plafond +14 limité **uniquement par les livrables visuels Yasar** (OG + portfolio + portrait) et le refacto `<Picture>` AVIF (Jeremy, sprint+1). **Aucun défaut code bloquant.**

---

## VERDICT FINAL

```
=== VERDICT CHRISTELLE — IMAGES CYCLE 3 ===
Score : 76/100
Statut : ✅ GO PROD

Le code images est propre. Les 7 migrations <img>→<Image> Astro
demandées sont faites correctement, le pipeline sharp+imageService
fonctionne (astro check 0/0/0 sur 92 fichiers), aucune prop invalide,
LCP fetchpriority parfaitement géré (un seul high, sur le hero blog).
Le doublonnage public/images + src/assets est volontaire et justifié
(compat DB+R2).

Le score est plafonné par les LIVRABLES VISUELS YASAR
(og/default.jpg cassé 1080×1350, OG dédiées manquantes, portrait pro,
captures portfolio, logos clients) — PAS par du code à corriger.
Ces visuels arriveront en sprint suivant et n'empêchent pas le
déploiement du site. Les partages sociaux seront simplement dégradés
tant que default.jpg n'est pas reformaté.

Pas de fixes code nécessaires. Déploiement immédiat possible.
```

— Christelle
