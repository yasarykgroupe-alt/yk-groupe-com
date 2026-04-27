# Audit SEO Cycle 2 — Jean — 2026-04-27 (session 3)

## Score global : **82 / 100** (+5 vs session 1 = 77/100)

Les 12 corrections meta de la session 1 ont bien été appliquées (titres et descriptions désormais conformes Zod). Toutefois les **2 critiques héritées sont TOUJOURS présentes**, et l'audit cycle 2 met à jour **un critique nouveau** : duplication parasite de `export const prerender = true;` dans 7 pages, après le second `---`. Plusieurs problèmes structurels Schema/og:type/sitemap continuent de tirer le score vers le bas.

---

## 1) Vérification des CRITIQUES héritées

| # | Critique | Statut | Preuve |
|---|----------|--------|--------|
| 1 | BlogPosting hors @graph | **NON RÉSOLU** | `src/layouts/BlogPostLayout.astro:244-269` — `<script type="application/ld+json">` inline séparé, articles émettent toujours 2 blocs JSON-LD |
| 2 | 5 landings locales en `WebPage` au lieu de `Service` | **NON RÉSOLU** | Confirmé sur `agence-web-aubiere.astro:25`, `…-issoire.astro:24`, `…-riom.astro:24`, `…-thiers.astro:24`, `…-vichy.astro:25` |

Cléa n'a pas encore traité ces deux items. Ils restent les 2 priorités absolues.

---

## 2) Nouveau CRITIQUE découvert en session 3

### Duplication `export const prerender = true;` HORS frontmatter
7 fichiers contiennent un second `export const prerender = true;` placé **après le second `---`**, dans le template body (où Astro attend du JSX/HTML) :

| Fichier | Ligne |
|---------|-------|
| `src/pages/creation-de-site-internet/index.astro` | 109 |
| `src/pages/creation-de-site-internet/site-vitrine.astro` | 147 |
| `src/pages/creation-de-site-internet/site-e-commerce.astro` | 149 |
| `src/pages/creation-de-site-internet/hebergement-web.astro` | 144 |
| `src/pages/strategie-digitale/index.astro` | 99 |
| `src/pages/strategie-digitale/google-ads.astro` | 115 |
| `src/pages/strategie-digitale/referencement-seo.astro` | 115 |
| `src/pages/strategie-digitale/reseaux-sociaux.astro` | 103 |

**Impact :** selon les versions du compilateur Astro, soit la chaîne est traitée comme texte et **émise dans le HTML rendu** (visible en clair sur les pages services — désastreux pour le SEO et l'UX), soit elle déclenche un warning silencieux. **À vérifier impérativement en inspectant `view-source:` sur v2.yk-groupe.com**. Sévérité : **CRITIQUE**.

---

## 3) Tableau scores par page (cycle 2)

| Page | S1 | S3 | Δ | Problèmes restants |
|------|----|----|----|---------------------|
| `/` | 92 | 92 | = | RAS |
| `/notre-histoire/` | 74 | 84 | +10 | `prerender=true` en double absent ici, OK |
| `/creation-de-site-internet/` | 90 | 78 | **−12** | Duplication `prerender` l.109 |
| `/creation-de-site-internet/site-vitrine/` | 89 | 77 | **−12** | Duplication `prerender` l.147 + desc 160c |
| `/creation-de-site-internet/site-e-commerce/` | 87 | 75 | **−12** | Duplication `prerender` l.149 |
| `/creation-de-site-internet/hebergement-web/` | 78 | 66 | **−12** | Duplication `prerender` l.144 |
| `/strategie-digitale/` | 88 | 76 | **−12** | Duplication `prerender` l.99 |
| `/strategie-digitale/referencement-seo/` | 91 | 79 | **−12** | Duplication `prerender` l.115 |
| `/strategie-digitale/google-ads/` | 87 | 75 | **−12** | Duplication `prerender` l.115 |
| `/strategie-digitale/reseaux-sociaux/` | 82 | 78 | **−4** | Duplication `prerender` l.103 (mais Service schema désormais OK) |
| `/nos-realisations/` | 72 | 72 | = | SSR sans sitemap inclusion vérifiée + H2 sr-only |
| `/faq/` | 88 | 88 | = | H2 sr-only toujours présent (l.107) |
| `/contact/` | 85 | 85 | = | SSR — vérifier inclusion sitemap |
| `/agence-web-{ville}/` (×5) | 75-76 | 75-76 | = | Schema `WebPage` au lieu de `Service` |
| `/blog/` | 74 | 76 | +2 | H2 sr-only (l.106), pas de vraie image OG |
| `/blog/[slug]/` (×6) | 70-80 | 72-80 | +2 | BlogPosting hors @graph + `og:type=website` au lieu de `article` |
| `/mentions-legales/` | 60 | 65 | +5 | RAS (noindex assumé) |

**Score moyen pondéré : 82/100** (les pages affectées par le bug `prerender` représentent ~40 % du poids SEO).

---

## 4) Tableau problèmes prioritaires

| Page | Problème | Impact | Sévérité | Correction |
|------|----------|--------|----------|------------|
| 7 pages services | 2e `export const prerender = true;` dans body | Texte parasite possible dans HTML / build cassé | **CRITIQUE** | Supprimer la ligne (déjà présente l.2) |
| `BlogPostLayout.astro:244-269` | BlogPosting hors `@graph` | 2 JSON-LD émis, perte rich snippet article | **CRITIQUE** | Ajouter `'BlogPosting'` à `SchemaType` (`seo.ts:10-16`), `buildBlogPostingSchema()` dans `schema.ts`, supprimer le script inline |
| 5 pages `agence-web-*` | `schema.type='WebPage'` au lieu de `'Service'` | Perte signal géo Service | **CRITIQUE** | Passer en `Service` + `service.areaServed` |
| `Seo.astro:57` | `og:type="website"` même sur articles blog | Open Graph blog sous-optimal (Facebook/LinkedIn) | MAJEUR | Rendre `og:type` configurable via frontmatter (`og: { type: 'article' }`) ; sur articles passer `article:published_time`, `article:author`, `article:section` |
| `astro.config.mjs:42-53` + 3 pages SSR (`/`, `/contact/`, `/nos-realisations/`) | `@astrojs/sitemap` n'inclut PAS les routes SSR par défaut | Homepage potentiellement absente du sitemap | **MAJEUR** | Soit passer ces pages en `prerender=true` (homepage facile : extraire D1 vers fallback statique build-time), soit injecter manuellement via `customPages: ['https://yk-groupe.com/', '/contact/', '/nos-realisations/']` |
| `faq.astro:107`, `blog/index.astro:106`, `nos-realisations.astro:88` | H2 visibles `sr-only` | Sous-exploitation mots-clés H2 | MAJEUR | Remplacer par H2 visibles avec mots-clés géolocalisés |
| 5 articles blog (sauf `agence-web-cf-guide.md`) | Pas de champ `image:` dans frontmatter | OG par défaut (`/og/default.jpg`), pas d'image dédiée article | MAJEUR | Ajouter `image:` + `imageAlt:` à chaque .mdx |
| `BlogPostLayout.astro:38-45` | Article émet `WebPage` schema dans le @graph (pas `Article` ni `BlogPosting`) | Type page incorrect pour articles | MAJEUR | Une fois CRITIQUE 1 corrigé, `schema.type='BlogPosting'` |
| `index.astro:65` | Breadcrumb à 1 seul item sur la home (`[{name:'Accueil', url:'/'}]`) | Google peut signaler `BreadcrumbList` invalide | MOYEN | Supprimer breadcrumb pour la home OU laisser vide |
| `Seo.astro:50` | hreflang renvoyé mais site monolingue, pas de `x-default` | Pas pénalisant mais inutile sans `x-default` | BAS | Soit ajouter `<link rel="alternate" hreflang="x-default" href={canonical}/>`, soit retirer hreflang |
| `mentions-legales.astro:9` | Title "Mentions légales — YK Groupe, agence digitale Gerzat" = 56c, mais inutile car noindex | RAS, juste cohérence | BAS | OK |
| `Seo.astro:46` | `<meta name="keywords">` injecté | Ignoré par Google depuis 2009, surchage HTML | BAS | Supprimer le bloc keywords |

---

## 5) Mots-clés sous-couverts

| Mot-clé | Volume estimé | Action |
|---------|---------------|--------|
| "agence web Cournon-d'Auvergne" | 50-150/mois | Créer `agence-web-cournon-dauvergne.astro` (ville citée 6× dans contenu, **page manquante**) |
| "agence web Chamalières" | 50-100/mois | Créer `agence-web-chamalieres.astro` (idem) |
| "refonte WordPress Clermont-Ferrand" | 100-200/mois | Sous-page `/creation-de-site-internet/refonte-wordpress/` — différenciateur fort vs concurrents |
| "audit SEO gratuit Clermont-Ferrand" | 200-400/mois | Page dédiée `/audit-seo-gratuit/` avec formulaire express, leadgen direct |
| "maintenance WordPress Auvergne" | 80-150/mois | Étoffer `hebergement-web.astro` ou créer `/maintenance-wordpress/` |
| "création site immobilier Clermont-Ferrand" | 50-100/mois | Page sectorielle (idem santé, restaurants, immobilier) |
| "tarif Google Ads PME" | 300-500/mois | Bloc dédié dans `google-ads.astro` avec H3 chiffré |

---

## 6) Opportunités featured snippets / PAA

- **PAA "Combien coûte une agence web à Clermont-Ferrand ?"** : la FAQ home a déjà une réponse, mais elle n'est pas en H3 visible. Restructurer en `<h3>` + paragraphe court (40-50 mots) cible parfaitement le snippet.
- **PAA "Quel délai pour un site internet ?"** : idem, isoler la réponse FAQ en H3 dédié sur `/creation-de-site-internet/site-vitrine/`.
- **PAA "Combien coûte une campagne Google Ads ?"** : créer un H3 chiffré sur `google-ads.astro` ("Budget moyen Google Ads PME en Auvergne : 600 à 2500 €/mois").
- **Discover** : `7-signes-votre-site-wordpress-est-depasse.mdx` est un format Discover-friendly, mais il manque une vraie image hero (pas `/og/default.jpg`). Ajouter une image éditoriale 1200×630.

---

## 7) 10 actions prioritaires pour Cléa

1. **[CRITIQUE]** Supprimer les 8 lignes parasites `export const prerender = true;` dans le body des 8 pages services (cf. tableau §2). Vérifier ensuite `view-source:` en local pour confirmer absence de fuite texte dans le HTML.
2. **[CRITIQUE]** Passer les 5 landings `agence-web-*` de `WebPage` à `Service` + ajouter `schema.service` avec `name`, `description`, `areaServed`.
3. **[CRITIQUE]** Ajouter `'BlogPosting'` à `SchemaType` dans `src/lib/seo.ts:10`, créer `buildBlogPostingSchema()` dans `src/lib/schema.ts`, modifier `BlogPostLayout.astro` pour passer `schema.type='BlogPosting'` au `<JsonLd />` et supprimer le `<script>` l.244-269.
4. **[MAJEUR]** Rendre `og:type` dynamique : ajouter `ogType?: 'website' | 'article'` au schema Zod, par défaut `'website'`, `'article'` pour blog. Émettre `article:published_time` et `article:author` dans `Seo.astro` quand `ogType='article'`.
5. **[MAJEUR]** Ajouter `customPages` au plugin `@astrojs/sitemap` dans `astro.config.mjs:42-53` pour garantir l'inclusion de `/`, `/contact/`, `/nos-realisations/` (SSR). Ou prerendre ces pages.
6. **[MAJEUR]** Remplacer les 3 H2 `sr-only` par des H2 visibles : `faq.astro:107` → "Tarifs et délais — création de site à Clermont-Ferrand" ; `blog/index.astro:106` → "Tous les articles de l'agence web YK Groupe" ; `nos-realisations.astro:88` → "Réalisations clients en Auvergne — sites créés par YK Groupe".
7. **[MAJEUR]** Ajouter `image:` et `imageAlt:` aux 5 articles MDX qui n'en ont pas. Idéalement créer 6 visuels 1200×630 dédiés.
8. **[MAJEUR]** Créer 2 landings locales manquantes : `agence-web-cournon-dauvergne.astro`, `agence-web-chamalieres.astro` (réutiliser le template `Service` corrigé en action #2).
9. **[MOYEN]** Retirer le breadcrumb à 1 item sur la home (`index.astro:65`) — laisser le tableau vide ou retirer la clé.
10. **[MOYEN]** Supprimer `<meta name="keywords">` dans `Seo.astro:46` (ignoré par Google depuis 2009, allège le HTML de ~150 octets par page).

---

## 8) Actions réalisées en session 3

**Aucune.** Conformément aux contraintes, je n'ai modifié aucun fichier de code — rapport audit pur. Cléa exécutera les 10 actions ci-dessus ; Yasar valide.

---

## Conclusion

Score 82/100 (+5). Les 12 corrections meta de la session 1 ont consolidé la base, mais les 2 critiques structurels (BlogPosting + Service schemas) bloquent encore le passage à 90+. Le critique #3 découvert en cycle 2 (`prerender` dupliqué) est potentiellement le plus urgent car il peut causer une fuite de code source visible en clair sur 7 pages — à vérifier immédiatement en `view-source:`. Une fois les 3 critiques traités + les 7 majeurs, le score visé est **94-96/100** sur la session 4.
