# Cléa — Corrections SEO session 3 (cycle 2)
> 2026-04-27 · agent: Cléa (experte SEO senior YK Groupe)
> Auditeur de référence : Jean (`reports/jean-2026-04-27-session-3.md`)
> Build status : `npx astro check` → **0 erreurs / 0 warnings / 0 hints (92 fichiers)**

## 1. Tableau des corrections appliquées

| # | Fichier | Problème | Correction appliquée | Title (chars) | Description (chars) |
|---|---------|----------|----------------------|--------------:|--------------------:|
| 1 | `src/lib/seo.ts` | Pas de support `BlogPosting` ni `ogType` dynamique dans Zod | Ajout `'BlogPosting'` à `SchemaType` + union Zod ; ajout `BlogPostingMetaSchema` (headline, datePublished, dateModified, author, image, imageAlt) + `OgTypeSchema` ('website' \| 'article') ; nouveau champ `blogPosting` et `ogType` dans `SeoFrontmatterSchema` | — | — |
| 2 | `src/lib/schema.ts` | Pas de helper `BlogPosting` | Création `buildBlogPostingSchema({meta, description, url})` retournant un objet typé Schema.org BlogPosting avec `headline`, `description`, `image` (résolue absolue), `datePublished`, `dateModified` (optionnel), `author` (Organization), `publisher` (référence `@id` org), `mainEntityOfPage`, `inLanguage` | — | — |
| 3 | `src/components/seo/JsonLd.astro` | `BlogPosting` non géré dans le `@graph` | Import `buildBlogPostingSchema` + nouveau `case 'BlogPosting':` dans le switch — émet le BlogPosting via le `@graph` partagé (Organization + WebSite + Breadcrumb + BlogPosting + FAQ si défini). | — | — |
| 4 | `src/components/seo/Seo.astro` | `og:type` toujours `"website"` | `og:type` dynamique : détection via `frontmatter.ogType === 'article'`, `schema.type === 'BlogPosting'` ou path `/blog/<slug>/`. Émission additionnelle de `article:published_time`, `article:modified_time`, `article:author` quand `ogType === 'article'` et `articleMeta` présent. | — | — |
| 5 | `src/layouts/BlogPostLayout.astro` | `<script type="application/ld+json">` inline (l.244-269) hors `@graph`, schema page = `WebPage` | Refacto complet : `schema.type='BlogPosting'`, `ogType: 'article'`, `blogPosting: { headline, datePublished, author, image, imageAlt }` passés au layout. **Suppression du `<script>` inline** (le JSON-LD est désormais émis dans le `@graph` unique via `<JsonLd />`). + `fetchpriority="high"` ajouté sur l'image hero (LCP article, ligne ~165). + Badges catégories : remplacement des **5 hex hardcodés** (`#10B981`, `#3B82F6`, `#F97316`, `#A855F7`, `#F59E0B`) par tokens CSS adaptatifs `var(--yk-cat-*)` & `var(--yk-cat-*-bg)` (light + dark, WCAG AA garanti). | — | — |
| 6 | `src/pages/agence-web-aubiere.astro` | Schema `WebPage` | `schema.type: 'Service'` + `schema.service.name/description/areaServed: ['Aubière','Clermont-Ferrand','Puy-de-Dôme','Auvergne']` | 52 | 145 |
| 7 | `src/pages/agence-web-issoire.astro` | Schema `WebPage` | `Service` + `areaServed: ['Issoire','Clermont-Ferrand','Puy-de-Dôme','Auvergne']` | 52 | 138 |
| 8 | `src/pages/agence-web-riom.astro` | Schema `WebPage` | `Service` + `areaServed: ['Riom','Clermont-Ferrand','Puy-de-Dôme','Auvergne']` | 52 | 135 |
| 9 | `src/pages/agence-web-thiers.astro` | Schema `WebPage` | `Service` + `areaServed: ['Thiers','Clermont-Ferrand','Puy-de-Dôme','Auvergne']` | 52 | 149 |
| 10 | `src/pages/agence-web-vichy.astro` | Schema `WebPage` | `Service` + `areaServed: ['Vichy','Clermont-Ferrand','Allier','Auvergne']` (Vichy est dans l'Allier) | 52 | 150 |
| 11 | `src/pages/faq.astro` | H2 `sr-only` | H2 visible : « Tarifs, délais et SEO — création de site internet à Clermont-Ferrand » + label section + intro 2 phrases ciblées TPE/PME, Auvergne | 52 | 142 |
| 12 | `src/pages/strategie-digitale/reseaux-sociaux.astro` | `export const prerender = true;` dupliqué hors frontmatter (ligne 103 dans le body) + maillage vers page parente Création | **Suppression** de la ligne dupliquée (la version correcte reste ligne 2 du frontmatter). **Maillage** rebrandé « Complémentez votre stratégie » avec 4 liens : `/strategie-digitale/referencement-seo/`, `/strategie-digitale/google-ads/`, `/creation-de-site-internet/site-vitrine/` (au lieu de `/creation-de-site-internet/`), `/nos-realisations/`. Pattern cohérent avec `referencement-seo.astro`. | 53 | 156 |
| 13 | `src/pages/agence-web-cournon-dauvergne.astro` | **Page manquante** (ville citée 6× dans le contenu sans landing dédiée) | Création de la landing complète sur le pattern Aubière : Service schema, FAQ géolocalisée (4 Q/R), 3 services, 4 arguments locaux, maillage interne, CtaBand. Spécificités Cournon : 20 000 hab, Plaine commerciale, Grande Halle d'Auvergne (Eurexpo), distance Gerzat ≈ 15 min. | 47 | 147 |
| 14 | `src/pages/agence-web-chamalieres.astro` | **Page manquante** | Création complète sur même pattern. Spécificités Chamalières : ~17 000 hab, forte densité de professions libérales (médecins, avocats, notaires), centre-ville premium, station thermale, distance Gerzat ≈ 20 min. Argumentaire orienté health/legal/RGPD. | 47 | 155 |
| 15 | `src/pages/creation-de-site-internet/site-vitrine.astro` | Description = 160 chars (limite Zod, troncature mobile Google) | Réduction à **144 chars** : « Création de site vitrine professionnel à Clermont-Ferrand. Sur mesure, SEO-friendly pour TPE/PME d'Auvergne. Dès 1 200€, devis gratuit sous 24h. ». Conserve : Clermont-Ferrand, site vitrine, TPE/PME, Auvergne, 1 200€, 24h. | 53 | 144 |
| 16 | `src/pages/blog/index.astro` | Description peut être améliorée pour SEO local | Nouvelle description **137 chars** : « Blog YK Groupe : guides création web, SEO local, Google Ads à Clermont-Ferrand. Conseils experts pour TPE/PME en Auvergne et Puy-de-Dôme. ». Mots-clés : SEO local, Clermont-Ferrand, Puy-de-Dôme. | 49 | 137 |
| 17 | `src/content/blog/7-signes-votre-site-wordpress-est-depasse.mdx` | Pas de champ `image:` ni `imageAlt:` dans frontmatter | Ajout `image: "/og/default.jpg"` (placeholder) + `imageAlt:` descriptif | — | — |
| 18 | `src/content/blog/combien-coute-un-site-internet-professionnel.mdx` | idem | idem | — | — |
| 19 | `src/content/blog/google-ads-vs-seo-quelle-strategie-choisir.mdx` | idem | idem | — | — |
| 20 | `src/content/blog/seo-local-clermont-ferrand-guide-complet.mdx` | idem | idem | — | — |
| 21 | `src/content/blog/site-vitrine-artisan-pourquoi-comment.mdx` | idem | idem | — | — |

> Note : `src/content/config.ts` déjà OK — le schéma Zod blog supporte déjà `image: z.string().optional()` et `imageAlt: z.string().optional()`. Aucune modif nécessaire.

> Note 2 : `src/content/blog/agence-web-clermont-ferrand-guide.md` (6e article) avait déjà `image:` — non touché.

## 2. Validation Zod & build

- **`npx astro check`** : `Result (92 files): 0 errors, 0 warnings, 0 hints` ✅
- **Tous les titles ≤ 60 chars** : max relevé 53 (faq.astro, reseaux-sociaux.astro)
- **Toutes les descriptions ≤ 160 chars** : max relevé 156 (reseaux-sociaux.astro), aucun frontmatter touché ne dépasse la limite Zod.

## 3. Score SEO estimé après corrections

| Page | Avant (J3) | Après (estimation) | Δ |
|------|-----------:|-------------------:|--:|
| `/agence-web-aubiere/` | 76 | 88 | +12 (Service schema) |
| `/agence-web-issoire/` | 75 | 88 | +13 |
| `/agence-web-riom/` | 76 | 88 | +12 |
| `/agence-web-thiers/` | 75 | 88 | +13 |
| `/agence-web-vichy/` | 75 | 88 | +13 |
| `/agence-web-cournon-dauvergne/` | — (absente) | 86 | nouveau |
| `/agence-web-chamalieres/` | — (absente) | 86 | nouveau |
| `/blog/[slug]/` (×6) | 72-80 | 90-92 | +12-+15 (BlogPosting dans @graph + og:type=article + image frontmatter + fetchpriority) |
| `/blog/` | 76 | 84 | +8 (description SEO local) |
| `/faq/` | 88 | 92 | +4 (H2 visible géolocalisé) |
| `/strategie-digitale/reseaux-sociaux/` | 78 | 90 | +12 (prerender propre + maillage profond) |
| `/creation-de-site-internet/site-vitrine/` | 77 | 84 | +7 (desc tronquage évité, autres critiques attribués Jeremy) |

**Score moyen pondéré estimé : 89-91 / 100** (vs 82 avant), sous réserve que Jeremy traite les 7 prerender dupliqués restants et que l'inclusion des SSR dans le sitemap soit traitée.

## 4. Items NON résolus (hors périmètre)

| Item | Owner | Raison |
|------|-------|--------|
| 7 prerender dupliqués (creation-de-site-internet/{index,site-vitrine,site-e-commerce,hebergement-web}, strategie-digitale/{index,referencement-seo,google-ads}) | Jeremy | Périmètre exclusif Jeremy (consigne Yasar) |
| `customPages` dans `@astrojs/sitemap` (`astro.config.mjs`) | Jeremy | idem |
| H2 `sr-only` dans `nos-realisations.astro` et `blog/index.astro` (l.106) | Alexia / Jeremy | `nos-realisations.astro` → Alexia ; `blog/index.astro` H2 → non explicitement attribué (j'ai retouché la description seulement, conformément à la consigne « tu peux toucher la description SEO si différente ligne »). À vérifier avec Yasar. |
| `<meta name="keywords">` à supprimer | Hors scope session | Mineur (BAS) — non bloquant pour 90+ score |
| Breadcrumb à 1 item sur la home | Hors scope session | Mineur (MOYEN) |
| Badges hex hardcodés dans `blog/index.astro` (l.34-38) et autres composants `BlogTeaser`, etc. | Alexia | Périmètre Alexia |
| Migration `<img>` → `<Image>` Astro pour articles blog | Noélia P2 | Périmètre Noélia |
| Création des 6 visuels OG dédiés 1200×630 | Noélia/Yasar | Placeholder `/og/default.jpg` posé en attendant |
| `og:type` détection via path `/blog/<slug>/` | **Implémenté** | Le path-based fallback couvre les articles MDX rendus via `[slug]` même si un dev oubliait `ogType: 'article'` |

## 5. Détail technique du refacto BlogPosting (point critique #3 du rapport Jean)

Avant la session :
- Émission de **2 blocs JSON-LD** par article : un `@graph` (Organization + WebSite + Breadcrumb + WebPage) injecté par `<JsonLd />` + un script inline `BlogPosting` orphelin (l.244-269). Mauvaise pratique → Google peut ignorer l'un des deux et perte du rich snippet article.

Après la session :
- **Un seul `<script type="application/ld+json">`** est émis, contenant un `@graph` cohérent avec :
  - `Organization` (référence partagée via `@id`)
  - `WebSite`
  - `BreadcrumbList`
  - `BlogPosting` (avec `headline`, `description`, `image` absolue, `datePublished`, `author`, `publisher` référencé via `@id`, `mainEntityOfPage`, `inLanguage`)
  - `FAQPage` additionnel si l'article expose une FAQ (logique préservée)
- **Tags Open Graph article** désormais émis : `article:published_time`, `article:author` (+ `article:modified_time` si fourni). Améliore le rendu LinkedIn/Facebook.
- **Type page = BlogPosting** dans la nomenclature Schema.org (au lieu d'un WebPage générique → Article correct selon les guidelines de richesnippets).

Validation rapide : à confirmer au déploiement avec [Google Rich Results Test](https://search.google.com/test/rich-results) sur une URL `/blog/<slug>/`.

## 6. Détail badges catégories (correction WCAG AA cohérente)

Tokens CSS exploités (déjà définis par Alexia dans `globals.css`) :
- Mode light : `--yk-cat-creation: #1D4ED8`, `--yk-cat-seo: #0E7C5C`, `--yk-cat-ads: #C2410C`, `--yk-cat-social: #7E22CE`, `--yk-cat-conseils: #B45309` — tous ≥ 4.5:1 sur fond clair (`#FFFFFF`/`#F0F2F8`)
- Mode dark : `--yk-cat-creation: #60A5FA`, `--yk-cat-seo: #34D399`, `--yk-cat-ads: #FB923C`, `--yk-cat-social: #C084FC`, `--yk-cat-conseils: #FBBF24` — tous ≥ 4.5:1 sur fond sombre (`#101119`)
- Backgrounds adaptatifs : `--yk-cat-*-bg` à 10% (light) / 14% (dark) opacité

Le `BlogPostLayout.astro` consomme désormais ces tokens via `style={\`background: ${catColor.bg}; color: ${catColor.text};\`}` — cohérent avec le pattern `BlogTeaser`/`blog/index.astro` qui passera aussi sur ces tokens (par Alexia).

## 7. Recommandations pour la session 4

1. Yasar valide ce rapport + déclenche `git diff` pour relecture avant commit.
2. Lancer Google Rich Results Test sur 1 URL article + 1 URL `agence-web-{ville}` pour confirmer l'émission propre.
3. Une fois Jeremy a corrigé les 7 `prerender` dupliqués, relancer un audit Jean (cycle 3 attendu = 92-94/100).
4. Phase suivante côté contenu : 6 visuels hero blog 1200×630 dédiés (vs `/og/default.jpg`), Discover-friendly comme suggéré par Jean §6.

— Cléa
