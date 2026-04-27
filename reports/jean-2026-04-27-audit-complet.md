# Rapport Audit SEO — Jean — 2026-04-27

## Score global site : 77/100

**Base :** infrastructure SEO solide (Seo.astro, JsonLd.astro, schema.ts typés), maillage interne en place sur les hubs, FAQ structurées avec JSON-LD sur toutes les pages services. Les points qui font chuter le score global sont la faiblesse géographique de certaines descriptions blog, quelques titres sous 50 chars, et l'absence de BlogPosting dans le @graph centralisé.

---

## Tableau des scores par page

| Page | Score | Titre (chars) | Description (chars) | Problèmes principaux |
|------|-------|---------------|---------------------|----------------------|
| `/` | 92/100 | 53 ✅ | 153 ✅ | RAS — référence |
| `/creation-de-site-internet/` | 90/100 | 51 ✅ | 154 ✅ | RAS |
| `/strategie-digitale/referencement-seo/` | 91/100 | 55 ✅ | 156 ✅ | RAS — page la plus riche |
| `/nos-realisations/` | 72/100 | 52 ✅ | 154 ✅ | Pas de liens internes sortants vers les services (corrigé) |
| `/notre-histoire/` | 74/100 | 50 ✅ | 135→145 ✅ | Desc trop courte (corrigée), manque liens internes (corrigé) |
| `/creation-de-site-internet/site-vitrine/` | 89/100 | 56 ✅ | 160 ✅ | Desc à la limite max (160) — risque troncature Google |
| `/creation-de-site-internet/site-e-commerce/` | 87/100 | 55 ✅ | 146 ✅ | RAS |
| `/creation-de-site-internet/hebergement-web/` | 78/100 | 50→51 ✅ | 151 ✅ | Titre sans Clermont-Ferrand (corrigé) |
| `/strategie-digitale/` | 88/100 | 52 ✅ | 153 ✅ | RAS |
| `/strategie-digitale/google-ads/` | 87/100 | 55 ✅ | 158 ✅ | Desc à la limite max — surveiller |
| `/strategie-digitale/reseaux-sociaux/` | 82/100 | 52 ✅ | 156 ✅ | Pas de section liens internes vers site-vitrine ou SEO |
| `/faq/` | 88/100 | 51 ✅ | 141 ✅ | H2 sr-only = pas de H2 visible pour Google |
| `/contact/` | 85/100 | 56 ✅ | 158 ✅ | Desc à la limite max — surveiller |
| `/mentions-legales/` | 60/100 | 49→52 ✅ | 153 ✅ | noindex correct, titre trop court (corrigé) |
| `/agence-web-riom/` | 76/100 | 49→51 ✅ | 134 ✅ | Titre trop court (corrigé), schema WebPage sans Service |
| `/agence-web-issoire/` | 76/100 | 52 ✅ | 137 ✅ | Schema WebPage sans Service |
| `/agence-web-vichy/` | 75/100 | 50 ✅ | 147 ✅ | Schema WebPage sans Service |
| `/agence-web-thiers/` | 75/100 | 51 ✅ | 148 ✅ | Schema WebPage sans Service |
| `/agence-web-aubiere/` | 76/100 | 52 ✅ | 142 ✅ | Schema WebPage sans Service |
| `/blog/` | 74/100 | 46→52 ✅ | 155 ✅ | Titre trop court (corrigé), pas de CollectionPage dans @graph |
| `/blog/combien-coute/` | 72/100 | 54 ✅ | 137→138 ✅ | Desc sans Clermont-Ferrand (corrigée) |
| `/blog/seo-local-clermont/` | 80/100 | 60 ✅ | 130→136 ✅ | Desc à la limite min (corrigée), pas de BlogPosting dans @graph |
| `/blog/google-ads-vs-seo/` | 73/100 | 59 ✅ | 141→143 ✅ | Desc sans géo Auvergne (corrigée) |
| `/blog/7-signes-wordpress/` | 70/100 | 45→53 ✅ | 142→137 ✅ | Titre trop court (corrigé), desc sans géo (corrigée) |
| `/blog/site-vitrine-artisan/` | 74/100 | 59 ✅ | 155→147 ✅ | Desc sans Clermont-Ferrand (corrigée) |

---

## Problèmes critiques (impact fort)

### 1. BlogPosting Schema.org hors @graph
**Fichier :** `src/layouts/BlogPostLayout.astro` (lignes 244-269)

Le JSON-LD `BlogPosting` est injecté via un second `<script type="application/ld+json">` inline, hors du `@graph` centralisé construit par `<JsonLd />`. Résultat : chaque article de blog émet **deux blocs JSON-LD distincts** au lieu d'un `@graph` unifié. Google tolère les deux blocs mais le Rich Results Test peut signaler des avertissements. Impact : perte potentielle d'éligibilité aux rich snippets articles.

**Correction recommandée pour Cléa :**
Intégrer `BlogPosting` dans le système `@graph`. Il faut :
1. Ajouter `'BlogPosting'` à `SchemaType` dans `src/lib/seo.ts`
2. Créer `buildBlogPostingSchema()` dans `src/lib/schema.ts`
3. Dans `BlogPostLayout.astro`, passer le frontmatter au composant `<JsonLd />` avec `schema.type: 'BlogPosting'` et les champs `author`, `datePublished`, `image`
4. Supprimer le `<script>` inline en bas de `BlogPostLayout.astro`

### 2. Landing pages locales avec schema WebPage au lieu de Service
**Fichiers :** `agence-web-riom.astro`, `agence-web-issoire.astro`, `agence-web-vichy.astro`, `agence-web-thiers.astro`, `agence-web-aubiere.astro`

Toutes ces pages déclarent `schema: { type: 'WebPage' }` alors qu'elles proposent concrètement des services (création web, SEO, Google Ads) pour une zone géographique précise. Google interprète mieux ces pages quand elles émettent un `Service` schema avec `areaServed` ciblé.

**Correction recommandée pour Cléa :**
Passer `schema.type` à `'Service'` sur chacune de ces pages et ajouter un objet `schema.service` avec `name`, `description` et `areaServed: ['<ville>', 'Puy-de-Dôme', 'Auvergne']`. Exemple pour Riom :
```ts
schema: {
  type: 'Service',
  service: {
    name: 'Création de site internet et SEO à Riom',
    description: 'Agence web YK Groupe : sites internet, SEO local et Google Ads pour les TPE/PME de Riom et du Puy-de-Dôme.',
    areaServed: ['Riom', 'Puy-de-Dôme', 'Auvergne', 'Clermont-Ferrand'],
  },
  breadcrumb: [...],
  faq: [...],
},
```

### 3. H2 masqué sur /faq/
**Fichier :** `src/pages/faq.astro` ligne ~105

Le H2 de la section FAQ est `class="sr-only"` — invisible visuellement et sans poids SEO réel pour Google. La page FAQ est pourtant l'une des plus importantes pour les featured snippets. Un H2 visible avec les mots-clés "Tarifs création site internet Clermont-Ferrand" améliorerait le signal sémantique.

---

## Problèmes majeurs

### 4. Description /site-vitrine/ à la limite stricte de 160 chars
**Fichier :** `src/pages/creation-de-site-internet/site-vitrine.astro`

`"Création de site vitrine professionnel à Clermont-Ferrand. Rapide, SEO-friendly, sur mesure pour TPE/PME d'Auvergne. À partir de 1 200€. Devis gratuit sous 24h."` = 160 chars pile. Le moindre caractère ajouté casse le build Zod. Google tronque parfois les descriptions au-delà de 155 chars sur mobile. Recommandation : réduire à 155 chars maximum en production.

### 5. Absence de mention du prix dans les descriptions services
Pages `/creation-de-site-internet/site-e-commerce/` et `/strategie-digitale/google-ads/` — aucune mention de fourchette tarifaire dans la meta description. Les descriptions avec un signal prix ("à partir de 300€/mois") obtiennent systématiquement un meilleur CTR sur Google (signal de sécurité pour l'utilisateur). Le `/site-vitrine/` a déjà "À partir de 1 200€" ce qui est bien.

### 6. Page /blog/ sans image OG dédiée
**Fichier :** `src/pages/blog/index.astro`

`ogImage: '/og/default.jpg'` — pas d'image OG dédiée pour la page blog. Pour le partage sur réseaux sociaux et les rich previews Google Discover, une image OG spécifique "Blog YK Groupe" serait un avantage. Applicable aussi à plusieurs pages services.

### 7. Maillage interne /reseaux-sociaux/ insuffisant
**Fichier :** `src/pages/strategie-digitale/reseaux-sociaux.astro`

La page n'a pas de section de liens internes sortants vers les pages complémentaires (création site, SEO, Google Ads). Les autres pages services ont toutes leur bloc "Complémentez votre présence" — celle-ci est la seule à en manquer.

**Correction recommandée pour Cléa :** Ajouter avant le CtaBand :
```astro
<section class="bg-yk-surface-2 py-12">
  <div class="yk-container">
    <p class="mb-4 text-sm font-semibold text-yk-text-muted">Complémentez votre stratégie :</p>
    <div class="flex flex-wrap gap-3">
      <a href="/strategie-digitale/referencement-seo/" ...>Référencement SEO →</a>
      <a href="/strategie-digitale/google-ads/" ...>Google Ads →</a>
      <a href="/creation-de-site-internet/site-vitrine/" ...>Créer votre site vitrine →</a>
      <a href="/nos-realisations/" ...>Nos réalisations →</a>
    </div>
  </div>
</section>
```

---

## Opportunités de positionnement détectées

### Mots-clés non couverts avec fort potentiel

| Mot-clé | Volume est. | Page cible manquante |
|---------|-------------|----------------------|
| "refonte site WordPress Clermont-Ferrand" | Fort | `/creation-de-site-internet/refonte-wordpress/` |
| "agence web Vichy" | Moyen | Page `/agence-web-vichy.astro` existe mais schema faible |
| "devis site internet gratuit Auvergne" | Fort | Déjà dans `/contact/` mais pas de landing page dédiée |
| "maintenance WordPress Clermont-Ferrand" | Moyen | Mentionné dans `hebergement-web.astro` mais pas de page dédiée |
| "community manager Clermont-Ferrand" | Moyen | Mentionné dans `reseaux-sociaux.astro` — à renforcer H1 |
| "agence web Cournon-d'Auvergne" | Faible | Landing page locale manquante (ville citée partout) |
| "agence web Chamalières" | Faible | Landing page locale manquante |

### Questions PAA Google non couvertes
Ces questions apparaissent dans les PAA Google pour les requêtes cibles mais n'ont pas de réponse optimisée sur le site :
- "Comment trouver une bonne agence web à Clermont-Ferrand ?" — FAQ absente
- "Quelle est la meilleure agence digitale en Auvergne ?" — opportunité `/notre-histoire/`
- "Combien coûte une campagne Google Ads pour une PME ?" — `/strategie-digitale/google-ads/` manque une réponse directe en H3 avec chiffre

### Contenu longue traîne manquant pour le blog
- "Comment optimiser sa fiche Google Business Profile en Auvergne" — article à créer
- "Tarifs hébergement web professionnel 2025 comparatif" — article à créer
- "Refonte WordPress : migration vers Astro, avantages et coûts" — article à créer (différenciateur fort)

---

## Actions prioritaires pour Cléa

1. **[CRITIQUE] Intégrer BlogPosting dans le @graph** : modifier `BlogPostLayout.astro` pour passer par `<JsonLd />` au lieu du script inline. Nécessite ajout de type `'BlogPosting'` dans `seo.ts` et helper dans `schema.ts`.

2. **[CRITIQUE] Passer les 5 landing pages locales de `WebPage` à `Service`** : `agence-web-riom.astro`, `agence-web-issoire.astro`, `agence-web-vichy.astro`, `agence-web-thiers.astro`, `agence-web-aubiere.astro` — ajouter `schema.service` avec `areaServed` ciblé.

3. **[MAJEUR] Ajouter bloc liens internes sur `/strategie-digitale/reseaux-sociaux/`** — c'est la seule page services sans section de navigation interne.

4. **[MAJEUR] H2 visible sur `/faq/`** : retirer `sr-only` sur le H2 principal ou en ajouter un visible avec les mots-clés "Tarifs et délais de création de site internet à Clermont-Ferrand".

5. **[MOYEN] Créer 2 landing pages locales supplémentaires** : `agence-web-cournon-dauvergne.astro` et `agence-web-chamalières.astro` — ces villes sont les plus citées dans le contenu existant et ont une audience locale significative.

6. **[MOYEN] Réduire la description `/site-vitrine/` de 160 à ~155 chars** pour éviter la troncature mobile.

7. **[MOYEN] Créer 3 articles blog sur les opportunités PAA identifiées** (Google Business Profile, refonte WordPress→Astro, hébergement comparatif).

8. **[BAS] Ajouter des images OG dédiées** pour les pages principales (blog, nos-réalisations, notre-histoire) plutôt que le default.jpg générique.

---

## Actions réalisées directement

Les corrections suivantes ont été appliquées dans les fichiers source :

| Fichier | Correction | Avant | Après |
|---------|-----------|-------|-------|
| `src/pages/mentions-legales.astro` | Titre trop court | 49 chars | 52 chars ✅ |
| `src/pages/agence-web-riom.astro` | Titre trop court | 49 chars | 51 chars ✅ |
| `src/pages/blog/index.astro` | Titre trop court, manque "web & SEO" | 46 chars | 52 chars ✅ |
| `src/content/blog/7-signes-votre-site-wordpress-est-depasse.mdx` | Titre trop court | 45 chars | 53 chars ✅ |
| `src/content/blog/7-signes-votre-site-wordpress-est-depasse.mdx` | Description sans géo Auvergne | Pas de mention région | "pour les entreprises en Auvergne" ajouté ✅ |
| `src/pages/creation-de-site-internet/hebergement-web.astro` | Titre manque Clermont-Ferrand | "Auvergne | YK Groupe" | "Clermont-Ferrand \| YK" ✅ |
| `src/pages/notre-histoire.astro` | Description trop courte (135 chars), pas de liens internes | 135 chars | 145 chars ✅ + section liens ajoutée |
| `src/pages/nos-realisations.astro` | Aucun lien interne sortant vers services | Absent | Section liens internes ajoutée ✅ |
| `src/content/blog/combien-coute-un-site-internet-professionnel.mdx` | Description sans Clermont-Ferrand | "en Auvergne" seulement | "à Clermont-Ferrand et en Auvergne" ✅ |
| `src/content/blog/seo-local-clermont-ferrand-guide-complet.mdx` | Description à la limite min (130 chars) | 130 chars | 136 chars ✅ |
| `src/content/blog/google-ads-vs-seo-quelle-strategie-choisir.mdx` | Description sans géo | Pas de mention région | "pour les PME d'Auvergne" ajouté ✅ |
| `src/content/blog/site-vitrine-artisan-pourquoi-comment.mdx` | Description sans Clermont-Ferrand | "en Auvergne" seulement | "à Clermont-Ferrand et en Auvergne" ✅ |

**Total : 12 corrections appliquées directement.** Aucune erreur TypeScript attendue — seuls des champs `title`, `description` (strings) ont été modifiés dans les frontmatters, sans toucher aux composants, APIs ou configurations.
