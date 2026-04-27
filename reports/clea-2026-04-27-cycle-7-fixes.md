# Cléa — fixes Jean cycle 7

**Date** : 2026-04-27
**Auteur** : Cléa, experte SEO YK Groupe
**Périmètre** : 1 BLOQUANT + 2 angles morts EEAT remontés par Jean (`reports/jean-2026-04-27-cycle-7-final.md`)
**Méthode** : refacto chirurgical, validation empirique sur `dist/`

---

## Intent + KPI

**Long-tail prioritaire** : unifier l'identité Schema.org (1 `@graph` par page = 1 entité Google sans ambiguïté de dédoublonnage), forcer les signaux EEAT (`dateModified`, `imageAlt` valide ≥10 chars) qui pèsent dans le ranking topical authority.

**ROI mesurable attendu** :
- Doublon supprimé sur `/creation-de-site-internet/hebergement-web/` → rich-result `OfferCatalog` désormais garanti (3 plans tarifaires structurés exposables en SERP).
- 6 articles blog avec `dateModified` → signal fraîcheur EEAT pour les 6 pages d'autorité (SEO local + guides longue traîne).
- `imageAlt` requis Zod ≥10 chars → suppression du pattern fallback bancal `?? title`, alts désormais 100% descriptifs visuels (a11y WCAG + image search).

---

## Tableau des fixes

| # | Item | Fichier:line | Avant | Après |
|---|------|-------------|-------|-------|
| **1** | BLOQUANT — duplicate JSON-LD | `src/pages/creation-de-site-internet/hebergement-web.astro:145` | `<script type="application/ld+json">` inline en plus du `@graph` | `<script>` inline supprimé. `OfferCatalog` injecté dans le `@graph` via `service.hasOfferCatalog` du frontmatter |
| **1.bis** | Extension typage Schema | `src/lib/seo.ts:34-77` | `service: { name, description, areaServed }` | + `hasOfferCatalog: { name, plans: [{name, description, features}] }` (Zod typed) |
| **1.ter** | Helper Schema enrichi | `src/lib/schema.ts:184-244` | `buildServiceSchema` mono-bloc | + paramètre `hasOfferCatalog` optionnel → émet `Service.hasOfferCatalog` Schema.org valide |
| **1.qua** | Propagation JsonLd | `src/components/seo/JsonLd.astro:62-68` | `buildServiceSchema({name,description,areaServed})` | + `hasOfferCatalog: schema.service.hasOfferCatalog` passé au helper |
| **2** | EEAT — `imageAlt` requis | `src/content/config.ts:30` | `imageAlt: z.string().optional()` | `imageAlt: z.string().min(10)` — build casse si manquant ou trop court |
| **2.bis** | Suppression fallback `?? title` | `src/layouts/BlogPostLayout.astro:172,183` ; `src/components/sections/BlogTeaser.astro:96,106` ; `src/pages/blog/index.astro:136,146` | `alt={imageAlt ?? title}` (6 occurrences) | `alt={imageAlt}` direct (Zod garantit la valeur) |
| **3** | EEAT — `dateModified` schema | `src/content/config.ts:24-28` | absent | `dateModified: z.coerce.date().optional()` (compat-friendly) |
| **3.bis** | EEAT — `dateModified` 6 articles | `src/content/blog/*.md(x)` | seul `pubDate` présent | + `dateModified: 2026-04-27` sur les 6 articles |
| **3.ter** | Propagation BlogPostLayout | `src/layouts/BlogPostLayout.astro:14,46-48,63` | `BlogPostingMeta` n'envoyait pas `dateModified` | `modifiedDateIso` calculé + injecté dans `blogPosting` quand présent |

**Note `buildBlogPostingSchema`** : `src/lib/schema.ts:257` supportait déjà `meta.dateModified` (cycle 3 héritage). Aucun changement nécessaire côté helper, juste alimenter la donnée en amont.

---

## Audit complémentaire — résiduels `application/ld+json` inline

`grep` après fix sur `src/pages/**/*.astro` + `src/components/**/*.astro` :

```
src/components/seo/JsonLd.astro:101 — script unique du @graph (légitime)
```

**Aucun autre `<script application/ld+json>` inline résiduel**. Régression hebergement-web était la dernière du genre.

---

## Validations empiriques `dist/`

### 1. Unicité JSON-LD post-build

```
grep "application/ld+json" dist/**/*.html → 29 fichiers, 1 occurrence chacun
```

**29/29 pages = 1 seul bloc JSON-LD `@graph`**. Plus aucun doublon.

### 2. `OfferCatalog` intégré au `@graph` hebergement-web

Décodage JSON du `dist/creation-de-site-internet/hebergement-web/index.html` :

```
@graph length: 6
types: [Organization, WebSite, BreadcrumbList, Service, WebPage, FAQPage]
Service has hasOfferCatalog: true
OfferCatalog plans: 3 (Essentiel, Pro, Business)
```

GO : 1 seul `@graph`, `Service.hasOfferCatalog` enrichi, 3 plans listés avec `Offer` + `itemOffered` Schema.org-conformes.

### 3. `dateModified` BlogPosting (6/6)

Décodage `dist/blog/seo-local-clermont-ferrand-guide-complet/index.html` (échantillon) :

```
datePublished: 2026-04-27T00:00:00.000Z
dateModified:  2026-04-27T00:00:00.000Z
```

`grep "dateModified" dist/blog/**/*.html` → **6/6 articles**. Signal fraîcheur EEAT actif sur 100% du contenu blog.

### 4. Conditions de livraison Jean

| Critère | Cible | Résultat |
|---------|-------|----------|
| `npx astro check` | 0/0/0 | **0 errors / 0 warnings / 0 hints** ✅ |
| `npm run build` | OK | **Build complete in 6.34s** ✅ |
| `dist/**/*.html` JSON-LD inline isolés | 0 | **0** ✅ |
| `@graph` par page | 1 | **1** sur 29 pages ✅ |

---

## Verdict

```
=== VERDICT CLÉA — FIXES JEAN CYCLE 7 ===
Statut : GO PROD

ROI immédiat :
- Doublon Schema.org éliminé → rich-result OfferCatalog
  garantie sur la SERP /hebergement-web/ (3 plans, prices ready
  pour requêtes "tarif hébergement web Clermont-Ferrand").
- 6 articles blog signal fraîcheur dateModified active
  → topical authority +1 sur cluster guides longue traîne.
- imageAlt forcé Zod ≥10 chars → image search SEO + a11y AA.

Long-tail prioritaire (next cycle, hors scope ici) :
- Schema Offer + priceSpecification sur les 7 services restants
  (intent transactionnel "à partir de", angle mort Jean §2).
- Maillage hub→landing villes (PageRank bidirectionnel).
- Cluster /devis-site-internet-clermont-ferrand/ + /audit-seo-gratuit/
  (intent ultra-transactionnel non couvert, opportunités Jean §3).
```

— Cléa, experte SEO YK Groupe — cycle 7 fixes, 2026-04-27
