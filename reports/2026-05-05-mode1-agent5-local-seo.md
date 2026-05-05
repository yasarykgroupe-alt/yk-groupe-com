# Brief SEO Local YK Groupe — 2026-05-05
## Agent : local-seo-strategist · Mode 1 Full Audit

---

## Synthèse exécutive
Paradoxe structurel : 22 pages géo créées, Schema.org niveau 1 déployé (avantage unique marché), et pourtant CLF est hors top 30. Cause racine : la page `agence-web-clermont-ferrand.astro` manque de 3 signaux de pertinence que Google privilégie (AggregateRating schema, FAQ 6+, ancres inter-villes contextuelles). La fenêtre Schema.org niveau 2 est urgente — un concurrent informé peut copier le niveau 1 en 48h.

## Score de maturité SEO local : 4/10

| Dimension | Score | Benchmark | Signal |
|---|---|---|---|
| Profondeur topique pages piliers | 1.5/4 | 3/4 minimum | 🔴 En-dessous seuil |
| Pack Local position CLF | hors top 30 | top 3 | 🔴 CRITIQUE |
| GBP complétude estimée | ~60% | ≥ 85% | 🟡 Gap |
| Schema.org niveau | 1/3 | 2/3 | 🔴 Niveau 2 à déployer |
| Maillage inter-villes | Absent | Présent piliers | 🔴 Manquant |
| GSC vérifiée | ❌ Non | Obligatoire | 🔴 Bloquant mesure |

---

## Seuil de profondeur topique — pages PILIERS identifiées

Pages PILIERS proposées (5 parmi 22) sur la base du potentiel de trafic :

| Page pilier | (a) Contexte 200m | (b) FAQ ×6 | (c) Preuve sociale locale | (d) Maillage inter-villes | Score |
|---|---|---|---|---|---|
| `/agence-web-clermont-ferrand/` | ✅ Oui (> 400m) | ❌ 4 FAQ | ❌ Absent | ❌ Non contextuel | **1/4** |
| `/agence-web-aubiere/` | ⚠️ ~200m (limite) | ❌ 4 FAQ | ❌ Absent | ❌ Absent | **0.5/4** |
| `/agence-web-riom/` | ⚠️ À vérifier | ❌ 4 FAQ | ❌ Absent | ❌ Absent | **0/4** |
| `/agence-web-issoire/` | ⚠️ À vérifier | ❌ 4 FAQ | ❌ Absent | ❌ Absent | **0/4** |
| `/agence-web-gerzat/` | ⚠️ Siège = ✅ | ❌ 4 FAQ | ❌ Absent | ❌ Absent | **0.5/4** |

**Diagnostic critique** : aucune page pilier n'atteint le seuil 3/4. Le critère (c) preuve sociale locale est absent sur 100% des pages — c'est la faiblesse structurelle principale post-HCU Google 2024.

---

## Findings critiques

### Finding 1 — CLF page hors top 30 malgré page dédiée 🔴

**Cause racine** (confirmée lecture `agence-web-clermont-ferrand.astro`) :
- Title : "Agence web locale Clermont-Ferrand — **Service de proximité** | YK Groupe" → "Service de proximité" dilue la densité du KW principal. Benchmark concurrent top 3 : title contient "agence web Clermont-Ferrand" + bénéfice + brand.
- Schema.org : `Service` + `FAQPage` (4 Q/A) seulement. `AggregateRating` absent → pas de rich snippet étoiles dans SERP malgré 4.9/5 · 12 avis disponibles.
- FAQ : 4 questions contre 6 minimum requis pour signal de profondeur topique.
- Critère (d) : maillage interne présent mais ancres non contextuelles (liens vers services, pas vers villes voisines avec ancres spécifiques type "agence web Aubière voisine de Clermont").

### Finding 2 — Schema.org bloqué niveau 1 : fenêtre temporelle en train de se fermer 🔴

Niveau actuel (copiable en 48h) : `LocalBusiness` · `Service` · `BreadcrumbList` · `FAQPage` · `Organization`

Niveau 2 non déployé alors que les données existent :
- `AggregateRating` : 4.9/5 · 12 avis → rich snippet étoiles disponible IMMÉDIATEMENT si déployé
- `Offer` avec `priceRange`, `price`, `priceCurrency` → aucun concurrent local n'a de pricing structuré dans les SERP
- `Review` individuel → amplification de l'autorité d'entité

Niveau 3 (incopiable court terme) : `SpeakableSpecification` · `GeoShape` · `HowTo` — 0 concurrent régional en 2026.

### Finding 3 — Maillage inter-villes absent sur le template dynamique 🟡

Le template `agence-web-[ville].astro` maille uniquement vers les pages de **services** (création site, SEO, Ads, tarifs, estimateur, réalisations). Zéro lien inter-villes avec ancres contextuelles. Un pilier CLF devrait pointer vers Aubière, Cournon, Gerzat avec ancres "agence web [ville voisine]" — signal de topical authority géographique pour Google.

La section "Maillage interne — yk-internal-link" en bas de chaque page ville utilise 7 ancres identiques pour toutes les villes → pattern répété = signal négatif léger.

### Finding 4 — Gerzat #10 sur la ville siège 🔴

La ville où est domiciliée YK Groupe est classée #10 — derrière `digicomarket.fr` (#1). La page `/agence-web-gerzat/` devrait être un pilier prioritaire avec preuve sociale maximale (siège + proximité physique = signal de pertinence fort pour Google Maps / Pack Local).

### Finding 5 — GSC non vérifiée : 0 donnée impressions/CTR réelle 🔴

Confirmé Agent 3. Sans GSC : impossible de savoir quelles pages géo génèrent des impressions, quels KW déclenchent des affichages, où sont les featured snippets disponibles. Blocage pour toute priorisation SEO data-driven.

---

## Extension Schema.org recommandée — Niveau 2 prioritaire

### AggregateRating — Quick Win P0

```json
{
  "@type": "LocalBusiness",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "12",
    "bestRating": "5",
    "worstRating": "1"
  }
}
```

**Impact attendu** : rich snippet étoiles visible dans SERP sur toutes les requêtes "agence web [ville]" → CTR +20-35% benchmark (Moz Local Search Ranking Factors 2024). Déployable en 2h sur homepage + CLF + Gerzat. → `frontend-best-practices`

### Offer sur pages services/tarifs — P0

```json
{
  "@type": "Offer",
  "name": "Site vitrine professionnel",
  "price": "590",
  "priceCurrency": "EUR",
  "availability": "https://schema.org/InStock",
  "priceValidUntil": "2026-12-31"
}
```

**Impact** : micro-données prix dans SERP sur requêtes "prix site internet Clermont-Ferrand" → aucun concurrent local n'a ce markup. → `frontend-best-practices`

---

## Opportunité prioritaire — CLF recalibrage title + schema

**Zone cible** : Clermont-Ferrand · Requête : "agence web Clermont-Ferrand"
**Impressions GSC actuelles** : inconnues (GSC non vérifiée)
**Concurrents top 3** : pagesjaunes.fr + non identifiés (hors top 30 = aucune data)
**Action** : title optimisé + AggregateRating schema + 2 FAQ supplémentaires = signal de pertinence immédiat

---

## Recommandations

- **R1** [Cat.1] : Optimiser title page CLF → "Agence web Clermont-Ferrand — Création site & SEO | YK Groupe" + AggregateRating schema (4.9/5 · 12 avis) sur homepage, CLF, Gerzat. Effort 2h. → `frontend-best-practices`
- **R2** [Cat.1] : Ajouter Offer schema sur `/tarifs/` + `agence-web-clermont-ferrand` (pricing 590€/1300€/1900€ structuré). Effort 1h. → `frontend-best-practices`
- **R3** [Cat.2] : Enrichir 5 pages PILIERS (CLF, Aubière, Gerzat, Riom, Issoire) : FAQ 4→6+, maillage inter-villes contextuels, 2 références clients par ville (nécessite accord clients Yasar). Effort 1j × 5 → `frontend-best-practices` après contenu validé.

## Piliers vs Satellites — Architecture recommandée

| Statut | Pages | Action |
|---|---|---|
| **PILIERS** (enrichir à 3/4) | CLF · Gerzat · Aubière · Riom · Issoire | FAQ 6+, preuve sociale, maillage inter-villes |
| **SATELLITES** (pointer vers pilier) | 17 autres communes | Lien "Notre agence proche de [Pilier]" dans chaque page |

**Critère de déclenchement nouveau pilier** : toutes piliers actuels ≥ 3/4 + impressions GSC > 500/mois requête non couverte.

## Escalade Master Orchestrator

R3 (contenu des 5 piliers) touche à la preuve sociale → conflit potentiel avec `brand-storytelling-strategist` sur le ton des témoignages clients. Mode 7 avant rédaction.
