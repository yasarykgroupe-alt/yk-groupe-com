# Audit images & performance visuelle — YK Groupe

**Auditrice :** Christelle (audit images cycle 1)
**Date :** 2026-04-27
**Périmètre :** `src/**` + `public/images/` + `public/og/` + `src/content/blog/`
**Méthode :** lecture exhaustive de chaque balise `<img>` / `<Image>` / `<picture>`, vérification dimensions sources vs. déclarées (`file` + dimensions WebP/JPG), audit OG, alt text, LCP/CLS.

---

## 1. Inventaire global

| Type | Quantité |
|------|----------|
| Balises `<img>` dans le rendu site public | **10** |
| Balises `<img>` dans l'admin (`/v9ex67b/`) | 3 (hors périmètre vitrine) |
| Balises `<img>` dans email transactionnel (`booking-email.ts`) | 1 |
| Balises `<Image>` Astro (composant officiel) | **0** |
| Balises `<picture>` | **0** |
| `background-image` CSS sur asset bitmap | 0 (uniquement gradients + SVG inline) |
| Fichiers `public/images/*` | 22 (logos × 6, portfolio × 6, about-team × 4, founder, dev, objectif, cta-bg, services-bg × 2) |
| Fichiers `public/og/*` | 1 (`default.jpg` uniquement) |

**Constat majeur n°1 :** **zéro utilisation du composant `<Image>` natif Astro.** Toutes les images du rendu public sont des `<img>` bruts depuis `/public/images/`. Aucun pipeline AVIF/WebP responsive automatique n'est actif → on perd 30-50 % de poids transmis et le `srcset` AVIF.

**Constat majeur n°2 :** **`public/og/default.jpg` mesure 1080×1350 (portrait Instagram), pas 1200×630.** Toutes les pages déclarent dans `<Seo>` `og:image:width=1200` / `og:image:height=630`, donc **chaque preview social ment sur ses dimensions** → Facebook/LinkedIn/Twitter recadreront/refuseront. Aucune page n'a d'OG dédiée.

---

## 2. Tableau exhaustif — toutes balises images du site public

| Page / Composant | file:line | Balise | alt | width × height déclarés | Source réelle | loading | fetchpriority | decoding | Problème | Responsable | Correction |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Header (toutes pages) | `src/components/layout/Header.astro:49` | `<img>` | « YK Groupe — Impactez, Connectez » | 200×64 | SVG (vectoriel) | `eager` | `high` | `async` | OK — logo SVG, pas de pipeline image nécessaire ; mais `fetchpriority="high"` sur logo d'en-tête vole de la priorité au LCP réel | Noélia | Retirer `fetchpriority="high"` du logo header, le réserver à l'image LCP |
| Footer (toutes pages) | `src/components/layout/Footer.astro:45` | `<img>` | « YK Groupe — Impactez, Connectez » | 160×50 | SVG | `lazy` | — | `async` | OK | — | — |
| About (homepage) | `src/components/sections/About.astro:34` | `<img>` + `srcset` | « Équipe YK Groupe — agence digitale à Gerzat, Clermont-Ferrand » | 800×800 | 400/600/800 px WebP carrés | `lazy` | — | `async` | `srcset` manuel correct, mais pas d'AVIF, pas de `<picture>` ; alt SEO bon | Noélia | Convertir en `<Image>` Astro pour AVIF auto + responsive widths |
| PortfolioTeaser (homepage) | `src/components/sections/PortfolioTeaser.astro:55` | `<img>` | « Réalisation YK Groupe — {title} » | 640×**320** | **1079×1079** (carré) | `lazy` | — | `async` | **CLS / ratio incohérent** : source 1:1 forcée en 2:1 via `object-cover`, perte cadrage ; pas d'AVIF | Noélia (code) + Yasar (visuels) | Soit recréer 6 visuels en 1280×640, soit ajuster width/height à 640×640 + adapter la grille |
| BlogTeaser (homepage) | `src/components/sections/BlogTeaser.astro:91` | `<img>` | `imageAlt` du frontmatter (`title` en fallback) | 480×270 | dépend du frontmatter (actuellement `default.jpg` 1080×1350 → ratio 4:5 forcé en 16:9) | `lazy` | — | `async` | Image source = `default.jpg` portrait pour l'unique article publié → **CLS et cadrage cassé** | Yasar | Fournir 6 covers blog en 1200×675 (16:9) |
| BlogPostLayout hero | `src/layouts/BlogPostLayout.astro:148` | `<img>` | `imageAlt ?? title` | 864×486 | dépend du frontmatter | `eager` | **manquant** | `async` | LCP de la page article — manque `fetchpriority="high"` ; image elle-même = `default.jpg` portrait | Noélia (ajouter `fetchpriority`) + Yasar (covers blog) | Ajouter `fetchpriority="high"` ; fournir vraies images 1600×900 |
| Blog index — cards | `src/pages/blog/index.astro:118` | `<img>` | `imageAlt ?? title` | 640×360 | `default.jpg` 1080×1350 | `lazy` | — | `async` | Mêmes covers blog manquantes | Yasar | Idem |
| nos-realisations — grille | `src/pages/nos-realisations.astro:100` | `<img>` | « {client} — réalisation YK Groupe » | 640×**208** | portfolio-X.webp **1079×1079** | `lazy` | — | `async` | Ratio source 1:1 forcé en ~3:1, cadrage perdu ; pas d'AVIF | Yasar (visuels) | Fournir captures écran/mockups réels en 1280×720 |
| notre-histoire — fondateur | `src/pages/notre-histoire.astro:328` | `<img>` | « Yasar KESKIN — fondateur de YK Groupe… » | 600×**400** | founder-yasar-keskin.webp **1764×936** | `lazy` | — | `async` | Ratio 1.5 vs 1.88 → cadrage `object-cover` — alt SEO excellent ; aucun `srcset` malgré écran retina | Noélia | Convertir en `<Image>` Astro avec `widths={[400, 600, 1200]}` |
| creation-de-site-internet/index — visuel | `src/pages/creation-de-site-internet/index.astro:173` | `<img>` | « Développement web professionnel — YK Groupe… » | 900×630 | developpement.webp 899×629 | `lazy` | — | `async` | OK dimensions ; manque AVIF + responsive ; alt OK | Noélia | Convertir en `<Image>` |
| strategie-digitale/index — visuel | `src/pages/strategie-digitale/index.astro:180` | `<img>` | « Stratégie digitale sur mesure — YK Groupe… » | 900×630 | objectif.webp 899×629 | `lazy` | — | `async` | OK dimensions ; manque AVIF + responsive | Noélia | Convertir en `<Image>` |

### Hors périmètre vitrine (signalés pour info)
- `src/pages/v9ex67b/index.astro:224` & `:522`, `src/pages/v9ex67b/login.astro:76`, `src/lib/booking-email.ts:45` → admin/email, hors index public, peuvent rester en `<img>` brut.

---

## 3. LCP image par page (above-the-fold)

| Page | Élément LCP probable | LCP image ? | `fetchpriority="high"` ? | Verdict |
|---|---|---|---|---|
| `/` (Hero) | `<h1>` gradient texte sur fond noir + orbes radial-gradient | **non, texte** | n/a | ✓ LCP texte = chargement instant |
| `/notre-histoire/` | Hero `<h1>` puis timeline (pas d'image AT-fold) | non, texte | n/a | ✓ |
| `/nos-realisations/` | Hero texte puis 1ʳᵉ card portfolio (pas immédiatement visible) | non, texte | n/a | ✓ |
| `/creation-de-site-internet/` | Hero texte ; 1ʳᵉ image = `developpement.webp` ~3 sections plus bas | non | — | ✓ |
| `/strategie-digitale/` | Idem | non | — | ✓ |
| `/blog/` | Hero texte ; 1ʳᵉ card image en dessous du fold | non | — | ✓ |
| `/blog/[slug]` | **Image hero article** = LCP probable | **oui** | **manquant** (`loading="eager"` seul) | ✗ Ajouter `fetchpriority="high"` |
| Pages locales `/agence-web-*`, `/contact/`, `/faq/`, légales, 404 | aucune image AT-fold | n/a | — | ✓ |

**Action LCP :** ajouter `fetchpriority="high"` sur l'image hero du `BlogPostLayout` (ligne 148-156).

---

## 4. OG images — état du parc

**Toutes les pages pointent vers `/og/default.jpg`.** Le fichier existe mais a les **mauvaises dimensions** (1080×1350 portrait au lieu de 1200×630).

| Page | OG déclarée | Dédiée ? | Dimensions correctes ? |
|---|---|---|---|
| `/` (homepage) | `/og/default.jpg` | ✗ | ✗ 1080×1350 |
| `/notre-histoire/` | `/og/default.jpg` | ✗ | ✗ |
| `/creation-de-site-internet/` (+ 3 sous-pages) | `/og/default.jpg` | ✗ | ✗ |
| `/strategie-digitale/` (+ 3 sous-pages) | `/og/default.jpg` | ✗ | ✗ |
| `/nos-realisations/` | `/og/default.jpg` | ✗ | ✗ |
| `/blog/` | `/og/default.jpg` | ✗ | ✗ |
| `/blog/agence-web-clermont-ferrand-guide/` | `/og/default.jpg` (dans frontmatter MD) | ✗ | ✗ |
| `/contact/`, `/faq/`, `/404`, `/mentions-legales/`, `/politique-de-cookies/` | `/og/default.jpg` | ✗ | ✗ |
| Pages locales `/agence-web-aubiere/` etc. (5 villes) | `/og/default.jpg` | ✗ | ✗ |

**Total : 0/19 pages publiques ont une OG dédiée et conforme.**

---

## 5. Score santé images

**Score global : 42 / 100**

Détail :
- Pipeline images Astro `<Image>` utilisé : **0/20** (rien n'est utilisé, seulement `<img>` bruts)
- Formats modernes (AVIF + WebP) : **8/15** (WebP partout, mais pas d'AVIF, pas de fallback automatique)
- Attributs `width/height` présents partout : **15/15** ✓
- Alt SEO descriptifs (pas génériques) : **13/15** (excellents partout sauf placeholders portfolio génériques)
- Dimensions cohérentes source/déclarées : **3/15** (portfolio 1:1 forcé en 2:1 ou 3:1, founder ratio incohérent)
- OG images conformes 1200×630 : **0/10** (`default.jpg` mauvais format)
- LCP optimisé (`fetchpriority="high"` quand pertinent) : **3/10** (manque sur hero blog)

---

## 6. Corrections à appliquer par Noélia (code uniquement)

1. **Migrer toutes les `<img>` vers `<Image>` d'`astro:assets`** dans : `About.astro`, `PortfolioTeaser.astro`, `BlogTeaser.astro`, `BlogPostLayout.astro`, `blog/index.astro`, `nos-realisations.astro`, `notre-histoire.astro`, `creation-de-site-internet/index.astro`, `strategie-digitale/index.astro`. Bénéfice : AVIF auto + WebP fallback + `srcset` responsive auto + lazy natif. Déplacer ces fichiers de `public/images/` vers `src/assets/` pour activer le pipeline.
2. **`BlogPostLayout.astro:148`** : ajouter `fetchpriority="high"` à l'image hero (LCP de la page article).
3. **`Header.astro:49`** : retirer `fetchpriority="high"` du logo SVG (vole la priorité au LCP réel sur les pages avec hero image).
4. **`PortfolioTeaser.astro:58-59`** : aligner `width/height` sur le ratio source réel (640×640 si on garde les portfolio-X.webp) OU revoir le grid pour cards 2:1.
5. **`nos-realisations.astro:103-104`** : idem (`height="208"` incohérent avec source 1079×1079).
6. **`notre-histoire.astro:328-337`** : ajouter `srcset` ou passer en `<Image>` Astro (image fondateur LCP retina).
7. **`BlogTeaser.astro:101-122`** : le placeholder SVG est OK ; pas d'action.
8. **`src/lib/seo.ts:75` + `BlogPostLayout.astro:37`** : laisser `default.jpg` par défaut **mais** lever une `console.warn` au build si une page utilise le fallback (incite à fournir une OG dédiée).

## 7. Corrections à fournir par Yasar (livrables visuels humains)

1. **OG images dédiées 1200×630** (JPEG ≤ 200 KB, ou WebP ≤ 100 KB) :
   - `og/home.jpg` — homepage
   - `og/notre-histoire.jpg`
   - `og/creation-site-internet.jpg` (+ `og/site-vitrine.jpg`, `og/site-e-commerce.jpg`, `og/hebergement-web.jpg`)
   - `og/strategie-digitale.jpg` (+ `og/seo.jpg`, `og/google-ads.jpg`, `og/reseaux-sociaux.jpg`)
   - `og/realisations.jpg`
   - `og/blog.jpg` + une OG par article publié
   - `og/contact.jpg`, `og/faq.jpg`
   - `og/aubiere.jpg`, `og/issoire.jpg`, `og/riom.jpg`, `og/thiers.jpg`, `og/vichy.jpg` (5 pages locales)
   - **Recréer `og/default.jpg` au format 1200×630** (le fichier actuel 1080×1350 est inutilisable).
2. **Visuels portfolio** — 6 captures d'écran ou mockups réels des sites clients en **1280×720 ou 1600×900** (16:9), pour remplacer les `portfolio-1..6.webp` actuels qui sont au mauvais ratio (1:1 imposé). Alt à confirmer (nom client + secteur).
3. **Photo équipe** — `about-team.webp` actuel est 988×988 ; si on garde une grille carrée OK, sinon fournir version paysage 1600×900 ou 1200×800.
4. **Photo fondateur** — `founder-yasar-keskin.webp` actuel 1764×936 (ratio ~1.88) déclaré en 600×400 (ratio 1.5) ; fournir crop officiel 1200×800 (ratio 1.5) pour cohérence.
5. **Covers blog** — pour chaque article de `src/content/blog/*.mdx` (6 articles), fournir une image éditoriale **1600×900** + un alt descriptif (à mettre dans `image:` et `imageAlt:` du frontmatter).
6. **Logos clients** — actuellement remplacés par emojis dans `ClientLogos.astro` ; si possible fournir 12-16 logos clients SVG ou PNG transparents, hauteur 60 px, à déposer dans `public/images/logos/`.
7. **Réviser les très gros fichiers existants** : `services-bg-2.jpg` = **680 KB** (1080×1350) actuellement non utilisé dans le code — confirmer suppression ou compresser. `services-bg-1.jpg` = 263 KB idem (non référencé).

---

## 8. Synthèse exécutive

Le site a un alt text propre, des `width/height` partout (zéro CLS structurel), des WebP légers et des images servies depuis `/public/`. **Mais** trois carences majeures pèsent sur les Core Web Vitals et le partage social :

1. **Aucune utilisation de `<Image>` Astro** → on rate AVIF + responsive auto (gain typique : -40 % poids images).
2. **OG `default.jpg` au mauvais ratio** → tous les partages sociaux sont cassés, et aucune page n'a d'OG dédiée.
3. **Ratios source/affichage incohérents** sur portfolio (1:1 → 2:1 ou 3:1) qui forcent un crop agressif sans contrôle artistique.

À traiter en priorité — par ordre d'impact : OG default.jpg (humain, 30 min) → migration `<Image>` (Noélia, 2 h) → covers portfolio + blog (humain, livrable design) → `fetchpriority` hero blog (Noélia, 1 ligne).

— Christelle
