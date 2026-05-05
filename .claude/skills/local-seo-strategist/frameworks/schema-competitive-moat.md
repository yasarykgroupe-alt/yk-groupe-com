# Schema.org Competitive Moat Strategy — YK Groupe

> Complète `local-seo-strategist/SKILL.md` — usage : roadmap de déploiement Schema.org et protocole de monitoring concurrentiel.
> Implémentation JSON-LD → `frontend-best-practices` · Types TypeScript `src/lib/schema.ts` → `clean-code-ts` · Séquençage → `karpathy-guidelines`

---

## Principe directeur — Copiabilité croissante par niveau

Le moat n'est pas dans le JSON-LD — il est dans les actifs sous-jacents que le JSON-LD référence. Un concurrent copie le markup en 2 jours ; il ne peut pas copier les avis réels, les zones géographiques définies, les guides process propriétaires en 2 jours.

| Niveau | Schemas | Actif requis | Copiabilité | Délai copie concurrent |
|---|---|---|---|---|
| 1 — Actuel | LocalBusiness · Service · BreadcrumbList · FAQPage · Organization · WebSite | Template générique | Élevée | 2-3 jours |
| 2 — Déploiement immédiat | Offer · AggregateRating · Review · FAQPage étendu | Avis clients réels · pricing réel · FAQ ville-propriétaires | Moyenne | 1-2 semaines |
| 3 — Moat avancé | SpeakableSpecification · GeoShape · HowTo · VideoObject · Event | Contenu audio-indexable · zones géo · guides process · vidéos · événements | Faible | 3-6 semaines |

---

## Niveau 2 — Déploiement immédiat

### AggregateRating — JSON-LD complet (critère : signal étoiles en SERP, le plus visible immédiatement)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "YK Groupe",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "27",
    "bestRating": "5",
    "worstRating": "1"
  }
}
```

**Prérequis** : ≥ 5 avis Google collectés via `gbp-optimization-protocol.md` — `ratingValue` synchronisé avec la moyenne GBP réelle, `reviewCount` = nombre d'avis publics GBP.
**Intégration** : fusionner dans le bloc `LocalBusiness` existant dans `src/lib/schema.ts` — déléguer à `frontend-best-practices`.

### Offer — Spécification compacte

Propriétés cibles : `@type: Offer` · `name` (nom du service) · `priceRange: "€800-€6000"` · `availability: InStock` · `areaServed: { @type: GeoCircle, geoMidpoint: { latitude: 45.8, longitude: 3.08 }, geoRadius: "50000" }`.
**Impact** : aucun concurrent local n'a de pricing structuré — rich snippet distinctif sur les pages services.

### Review individuel — Spécification compacte

Propriétés : `@type: Review` · `reviewBody` · `author: { @type: Person, name: "Prénom Initiale." }` · `datePublished` · `reviewRating: { @type: Rating, ratingValue: 5 }` · `itemReviewed: { @type: LocalBusiness, name: "YK Groupe" }`.
**Règle** : maximum 5 `Review` individuels dans le DOM — sélectionner les plus récents avec mention de service explicite.

### FAQPage étendu — Spécification compacte

Extension du `FAQPage` existant avec les questions ville-spécifiques définies dans `geo-mesh-architecture.md` (critère ≥ 6 questions non copiables d'une ville à l'autre). Déléguer la sélection des questions aux rédacteurs pages piliers.

---

## Niveau 3 — Moat avancé

### SpeakableSpecification — JSON-LD complet (critère : voice search local, le plus différenciant post-2024)

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Agence web Clermont-Ferrand — YK Groupe",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-intro", ".faq-answer"]
  }
}
```

**Prérequis** : classes CSS `.speakable-intro` et `.faq-answer` dans le DOM des pages piliers (déléguer à `frontend-best-practices`).
**Déploiement prioritaire** : pages Zone 1 (Clermont-Ferrand + Gerzat) — 0 concurrent régional ne déploie ce markup en 2026.
**Impact** : indexation voice search sur requêtes "[service] [ville 63]" — requêtes conversationnelles croissantes sur mobile.

### GeoShape — JSON-LD complet (critère : zone de chalandise YK, le plus spécifique géographiquement)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "YK Groupe",
  "areaServed": {
    "@type": "GeoShape",
    "name": "Zone de chalandise YK Groupe — Auvergne",
    "polygon": "46.1 2.5 45.5 2.5 45.5 3.8 46.1 3.8 46.1 2.5"
  }
}
```

**Prérequis** : aucun — polygon définissable immédiatement (ajuster si Vichy A/B test actif → étendre aux coordonnées Allier 03).
**Impact** : inscrit la zone de chalandise dans le graphe sémantique Google — signal fort pour le Knowledge Panel YK Groupe.
**Déléguer** : intégration dans bloc `LocalBusiness` homepage → `frontend-best-practices`.

### HowTo — Spécification compacte

`name: "Comment choisir une agence web à Clermont-Ferrand"` · 4-6 `HowToStep` avec `name` + `text` + `image` (optionnel) · déléguer contenu des étapes à `brand-storytelling-strategist`.
**Featured snippet cible** : requête "comment choisir agence web Clermont-Ferrand" — aucun acteur local n'a de snippet structuré.

### VideoObject — Spécification compacte

**Prérequis non disponibles** (≥ 3 vidéos de qualité) — production à déléguer à `brand-storytelling-strategist`. Propriétés cibles : `name` · `description` · `thumbnailUrl` · `uploadDate` · `duration` (ISO 8601) · `contentUrl`.

### Event — Spécification compacte

**Prérequis** : ≥ 2 événements/an (webinars, ateliers TPE, participation forum économique auvergnat). Propriétés : `name` · `startDate` · `endDate` · `location: { @type: Place, name: "...", address: "..." }` · `organizer: { @type: Organization, name: "YK Groupe" }`. Décision de planification → `master-orchestrator Mode 4`.

---

## Graphe de dépendances — Ordre de déploiement

```
Actifs disponibles maintenant
|
+-- GeoShape ──────────────────────────────────────-> SPRINT 1
|   (0 prerequis)
|
+-- SpeakableSpecification ────────────────────────-> SPRINT 1
|   (classes CSS a ajouter - frontend-best-practices)
|
+-- HowTo ──────────────────────────────────────────-> SPRINT 1
    (contenu redige - brand-storytelling-strategist)

Actifs a constituer (protocole GBP en cours)
|
+-- AggregateRating ─── prerequis : 5+ avis GBP ──-> SPRINT 2
|   |
|   +-- Review individuel ──────────────────────────-> SPRINT 2
|
+-- Offer ──────────────────────────────────────────-> SPRINT 2
    (pricing stabilise - pricing-packaging-strategist)

Actifs a produire (long terme)
|
+-- VideoObject ────── prerequis : 3+ videos ───────-> SPRINT 3
|
+-- Event ─────────── prerequis : 2 evenements/an ──-> SPRINT 3
```

**Règle** : ne pas déployer un schema sans son actif prérequis — un `AggregateRating` avec `reviewCount: 0` est un signal contradictoire.

---

## Distribution Piliers / Satellites

| Type de page | Niveau 1 | Niveau 2 | Niveau 3 |
|---|---|---|---|
| Ville PILIER | Obligatoire complet | Selon graphe dépendances (AggregateRating si ≥ 5 avis, Offer, FAQPage étendu) | Prioritaire — GeoShape + SpeakableSpecification + HowTo selon actifs disponibles |
| Commune SATELLITE | Obligatoire complet | Offer simple uniquement (pas de FAQPage étendu) | Non déployé — profondeur contenu insuffisante pour schemas actifs |

**Logique post-HCU** : la profondeur Schema doit refléter la profondeur du contenu. Un `SpeakableSpecification` sur une page satellite sans FAQ ville-propriétaire = incohérence Schema/contenu détectable.

---

## Protocole de monitoring concurrentiel — Trimestriel

**Méthode** : Google Rich Results Test sur homepage + 1 page service de chaque concurrent. Durée : 30 min/trimestre.

**Panel de surveillance** (noms à compléter avec `competitor-intelligence-strategist` quand généré) :

| Concurrent | Périmètre | Niveau Schema estimé | Dernier audit |
|---|---|---|---|
| [Agence web CLF 1] | Local Auvergne | Level 1 estimé | {date} |
| [Agence web CLF 2] | Local Auvergne | Level 1 estimé | {date} |
| [Agence web CLF 3] | Local Auvergne | 0 Schema détecté | {date} |
| [Agence nationale mid-market 1] | National | Level 2 estimé | {date} |
| [Agence nationale mid-market 2] | National | Level 2 estimé | {date} |

**Critères d'alerte** :
- Signal **Jaune** : concurrent déploie un schema niveau 2 → anticiper Sprint 3
- Signal **Rouge** : concurrent déploie SpeakableSpecification ou GeoShape → escalader `competitor-intelligence-strategist` + `master-orchestrator Mode 2`

**Réponse moat** : si un concurrent copie le niveau 2, accélérer le déploiement niveau 3 ET produire les actifs sous-jacents (vidéos, événements, HowTo) non reproductibles en moins de 6 semaines. Le moat se construit par profondeur d'actifs, pas par exclusivité de schema.

---

## KPI GSC — Mesure d'impact Schema.org

> **Règle baseline** : documenter toutes les métriques ci-dessous AVANT tout déploiement. Sans baseline, aucun gain ne peut être attribué au Schema.org plutôt qu'au SEO on-page.

| KPI | Baseline | Cible J+90 | Source | Fréquence |
|---|---|---|---|---|
| Impressions requêtes transactionnelles locales | GSC actuel | +30% | GSC > Performances > Requêtes "[service] [ville 63]" | Mensuelle |
| Position moyenne sur requêtes cibles | GSC actuel | -1,5 position | GSC > Performances | Mensuelle |
| CTR moyen requêtes locales | GSC actuel | +1,5 point absolu | GSC > Performances | Mensuelle |
| Rich snippets étoiles (AggregateRating) | 0 | 1 binaire | Google Rich Results Test + SERP manuel | Hebdo × 4 sem. post-déploiement → mensuelle |
| Featured snippet (HowTo) | 0 | 1 sur top 3 requêtes cibles | SERP manuel "comment choisir agence web Clermont-Ferrand" | Mensuelle |
