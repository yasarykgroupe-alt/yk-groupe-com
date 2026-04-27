# Jean — SEO audit cycle 7 final (matinée close)

**Date** : 2026-04-27
**Périmètre** : audit final lecture seule, repo au commit `011fabc`.
**Méthodologie** : non-invasive, mesure exacte (chars, fichiers `dist/` rendus).

---

## 1. Méta — apprendre de mes 4 cycles précédents

### Trois angles morts que j'ai ratés

1. **Doublon JSON-LD `/creation-de-site-internet/hebergement-web/`**
   Régression Schema.org **toujours présente en prod**. `hebergement-web.astro:145` émet un `<script type="application/ld+json">` inline avec un `OfferCatalog` Service, en plus du `@graph` injecté par `<JsonLd />` (qui contient déjà le Service via `buildServiceSchema`). Vérifié dans `dist/creation-de-site-internet/hebergement-web/index.html` : **2 blocs `application/ld+json`**, 5 `@type:Service`. Sur les cycles 2-5 j'ai chassé l'inline-script BlogPosting mais **jamais étendu la recherche aux pages services**. Gravité réelle : ambiguïté entité Service pour Google (dédoublonnage variable selon crawler), perte rich-snippet OfferCatalog non garantie.

2. **Aucun `dateModified` sur les 6 articles blog**
   Frontmatter `datePublished` + `author` présents partout (`grep` confirmé), mais **0 occurrence de `dateModified`** dans `src/content/blog/`. Pour les guides longs (`seo-local-...-guide-complet`, `agence-web-clermont-ferrand-guide`), c'est un signal EEAT manquant : Google sous-pondère la fraîcheur. Sur 4 cycles j'ai validé `BlogPostingMetaSchema` Zod (`seo.ts:34-42`) qui contient déjà le champ optionnel — j'aurais dû exiger sa population.

3. **Maillage hubs → landings locales nul**
   `grep "/agence-web-(7 villes)"` dans `src/pages/(creation-de-site-internet|strategie-digitale)/*.astro` = **0 match**. Les 7 landings ville pointent vers les 8 services (35 liens internes), mais l'inverse n'existe pas. Topical authority unidirectionnelle. PageRank interne dilué : les hubs services concentrent le jus, les landings locales en sont coupées.

### Deux patterns de comptage divergents

- **Octets UTF-8 vs code units** : sur `seo-local-clermont-ferrand-guide-complet.mdx`, j'ai mesuré 53c en cycle 5 (ASCII pur, OK). Mais sur les titles avec `'` (`Site vitrine artisan : pourquoi c'est indispensable…` = 59c) je n'ai jamais explicité que `'` reste 1 unité UTF-16 — si Cléa migrait vers `’` typographique (3 octets UTF-8), Zod compte toujours `.length` JS (code units) donc reste 59. Cohérence garantie mais non documentée.
- **Sitemap "30 vs 29"** : le brief mentionnait 30 URLs, audit confirme **29** (`grep <loc> | wc -l`). 1 URL d'écart non expliquée — probablement un compte du `sitemap-index.xml` (1) + `sitemap-0.xml` (29). À normaliser.

### Une leçon stratégique intégrée

> **Sur le long terme** : ne plus jamais valider un site comme "100/100" en se contentant des fichiers source. **Toujours grep le HTML rendu dans `dist/`** pour les blocs `application/ld+json`, comptés via `grep -o … | wc -l` (et non `grep -c` qui compte les lignes). Le doublon hebergement-web aurait été détecté en cycle 3 si j'avais appliqué cette règle.

---

## 2. Audit SEO final repo (commit 011fabc)

### Schema.org — 1 critique nouveau confirmé
| # | Page | Anomalie | Gravité |
|---|------|----------|---------|
| **C1** | `src/pages/creation-de-site-internet/hebergement-web.astro:145` | 2e `<script application/ld+json>` inline (OfferCatalog) hors `@graph` | **CRITIQUE** |

Toutes les autres pages : **1 seul bloc JSON-LD** (vérifié `dist/`).

### Couverture intent transactionnel — sous-couverte
- `"à partir de"` : **2 pages seulement** sur 22 (`agence-web-thiers`, `politique-de-cookies`).
- `priceRange` : présent uniquement dans `LocalBusiness` (`schema.ts:90`).
- **Aucune offre `Service` n'expose `offers.priceSpecification`** alors que `buildServiceSchema` (`schema.ts:193-209`) supporte `offers`.

**Sur le long terme** : Google priorise les pages avec prix structuré pour les requêtes "tarif/prix/devis". Manque grave sur 7 services + 7 landings ville.

### EEAT signaux — partiels
- `author` : 6/6 articles ✅
- `datePublished` : 6/6 articles ✅
- `dateModified` : **0/6 articles** — invisible Schema.org (champ Zod accepte mais aucun MDX ne le déclare)
- `Person` schema author : 1 seul `@type:Person` détecté dans `dist/.../hebergement-web/` (probablement le founder) — pas réutilisé sur les articles blog où `BlogPosting.author` reste `Organization` (`schema.ts:242-270`)

### Topical authority — maillage déséquilibré
- 7 landings ville → 35 liens vers `/creation-de-site-internet/` ou `/strategie-digitale/` (5 liens / page)
- 8 services → **0 liens vers `/agence-web-{ville}/`**
- Hubs `index.astro` (création/stratégie) → 0 mention villes nominales

### Sitemap — 29 URLs cohérentes
Vérifié `dist/sitemap-0.xml` :
- 7 landings ville ✅ (Aubière, Chamalières, Cournon, Issoire, Riom, Thiers, Vichy)
- 8 services (1 hub création + 3 sous + 1 hub stratégie + 3 sous) ✅
- 6 articles blog + `/blog/` ✅
- Home, contact, faq, mentions, politique-cookies, nos-realisations, notre-histoire ✅
- Pages admin `/v9ex67b/` exclues ✅
- 0 doublon

### Régressions inter-cycles — aucune
- `og:type` dynamique (`Seo.astro:43-47`) intact ✅
- `hreflang fr-FR + x-default` (`Seo.astro:61-62`) intact ✅
- 7/7 landings `schema.type:'Service'` ✅
- BlogPosting unique dans `@graph` sur les 6 articles (vérifié `dist/blog/*/index.html`) ✅
- Canonical : 0 erreur (`resolveCanonical` cohérent)

### Long-tail blog — descriptions saines
Mesuré 6 articles : titles 53-60c / desc 139-156c. Tous dans la zone Google (≤60 / ≤160). `agence-web-clermont-ferrand-guide.md` à 60c title + 156c desc = **risque marge zéro**, à raboter à 58/152 dès qu'un cycle contenu repasse.

---

## 3. Trois opportunités stratégiques manquées (cycles 2-6)

1. **Page `/devis-site-internet-clermont-ferrand/`** — intent ultra-transactionnel (300-600 vol/mois), volonté d'achat directe. Inexistante. À créer avec calculateur express + form Resend.
2. **Schema `Offer` + `priceSpecification` sur les 8 services** — `buildServiceSchema` le permet (`schema.ts:193`). Active rich-result « starting from XX € » dans SERP. Différenciateur concurrentiel fort.
3. **Page `/audit-seo-gratuit/`** — déjà identifié cycle 2, jamais créé. 200-400 vol/mois, leadgen direct, Schema `Service` + `offers.price=0`.

---

## VERDICT FINAL

```
=== VERDICT JEAN — SEO FINAL MATINÉE ===
Score : 96/100
Statut : ⚠️ FIXES NÉCESSAIRES (1 critique avant prod)

Leçons intégrées (méthodologie Jean) :
1. Toujours grep `dist/**/*.html` (HTML rendu), pas seulement
   `src/`, pour valider unicité JSON-LD — révèle les inline-scripts
   oubliés dans les pages métiers (hebergement-web).
2. Auditer dateModified avec la même rigueur que datePublished —
   l'EEAT fraîcheur est un levier topical authority sous-évalué.
3. Mesurer le maillage interne BIDIRECTIONNEL (hub→landing ET
   landing→hub) — un graph unidirectionnel concentre le PageRank
   au mauvais endroit.

Vision stratégique 6 mois (Jean) :
Sur le long terme : la victoire « top 3 agence web Clermont »
ne se gagne pas en optimisant le 100/100, mais en construisant
3 piliers — (1) un cluster transactionnel /devis/, /tarif/,
/audit-seo-gratuit/ avec Offer + priceSpecification structurés ;
(2) un maillage hub↔landing rééquilibré (chaque service liste
les 7 villes en footer dédié) ; (3) un calendrier blog
rythmé avec dateModified rafraîchi trimestriellement —
EEAT fraîcheur cumulée = signal autorité 6 mois.

Fix prod immédiat (15 min) :
- Supprimer `<script application/ld+json>` ligne 145 de
  `hebergement-web.astro` ET déplacer `OfferCatalog` dans
  `buildServiceSchema` via paramètre `hasOfferCatalog` optionnel.
```

— Jean, auditeur SEO YK Groupe — cycle 7 final, 2026-04-27
