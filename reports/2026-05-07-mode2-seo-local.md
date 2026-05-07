# Targeted Brief Mode 2 — SEO Local — 2026-05-07

*Master Orchestrator · Agents invoqués : `local-seo-strategist` (principal) + `competitor-intelligence-strategist` (contexte)*
*Question business : où en est YK sur le moat géo-local et quels leviers activer en priorité (cycle 30j) ?*

---

## Synthèse exécutive (3 lignes)

**Le moat géo-local est à 50% construit** : Schema.org Level 1+2 livrés (commit `8545c13` ce matin → AggregateRating + Review[]), maillage inter-villes posé (commit `1ddb450`), page Gerzat enrichie (commit `45bccc0`). **Reste 2 leviers Cat.1 critiques** non livrés depuis le J6 : (1) FAQ pilier-spécifiques sur les 7 pages PILIERS et (2) recalibrage page CLF stratégique. **3 quickwins Cat.1 sous 30 jours débloquent le passage de 64/100 → 80/100** sur le score de maturité SEO local.

---

## Delta J6 → J7 — ce qui a été livré

| Finding J6 | Statut J7 | Source |
|---|---|---|
| F3 — AggregateRating absent sur 3 pages service | ✅ **LIVRÉ** | Commit `8545c13` : `aggregateRatingSchema` + `reviewSchemas` injectés sur home + contact + 9 pages services + 22 pages villes via `JsonLd.astro` |
| F4 partiel — Schema Level 2 prioritaire | ✅ **LIVRÉ** | Review[] = Level 2. Reste OfferCatalog enrichi (déjà présent sur `/tarifs/`, à étendre aux pages services) |
| Correction 4 — Offer schema sur `/tarifs/` | ✅ **DÉJÀ ACTIF** | Vérifié dans `JsonLd.astro` lignes 62-122 (4 offers avec price + priceSpecification) |
| Maillage inter-villes | ✅ **LIVRÉ** | Commit `1ddb450` |
| Page Gerzat enrichie | ✅ **LIVRÉ** | Commit `45bccc0` |

**5/10 actions du Mode 1 J5/J6 sont closes** depuis 48h grâce aux commits récents.

---

## Findings résiduels — ce qui reste ouvert au J7

### Finding 1 — F1 J6 résiduel : FAQ pilier-spécifiques manquantes sur 7 pages PILIERS
*[Cat.1 — autonomie]*

**Diagnostic** : `villes.ts` contient bien des `faq:` sur les 22 villes, mais ces FAQ sont **génériques (templates dupliqués)** plutôt que pilier-spécifiques. Le rapport J6 a noté ce critère échoué sur 100% des pages villes.

**Impact estimé** : profondeur topique passe de 50/100 → 75/100 sur les 7 piliers (CLF, Gerzat, Riom, Issoire, Cournon, Aubière, Chamalières). Google FAQPage rich snippet activable → CTR SERP **+15-25%** sur les requêtes "[ville] agence web".

**Effort** : ~3h (rédaction de 2 FAQ pilier-spécifiques par ville × 7 = 14 FAQ). Pas de modif de code, juste enrichissement `villes.ts`.

**KPI succès** : à J+30, FAQ rich snippet visible dans Google sur ≥ 4 des 7 piliers.

---

### Finding 2 — F5 J6 résiduel : page CLF stratégique sous le seuil pilier
*[Cat.1 — autonomie]*

**Diagnostic** : `agence-web-clermont-ferrand.astro` (336 lignes, page custom hors template `[ville]`) reste hors top 30 sur "agence web Clermont-Ferrand" (Finding 1 du Mode 1 J5). La page existe mais sa profondeur topique est insuffisante pour battre Goodigital + COQPIT installés.

**Impact estimé** : -200 à -400 visiteurs qualifiés/mois sur LE mot-clé local le plus stratégique. Conversion estimateur ~3% → **6-12 leads/mois × 1 000€ ACV = 6-12 K€/mois pipeline non capturé**.

**Effort** : 1-2h pour ajouter 3 sections (contexte économique CLF, comparatif quartiers, FAQ CLF-spécifique 4 questions) + augmenter densité KW principale à 1.5-2%.

**KPI succès** : à J+45, position SERP "agence web Clermont-Ferrand" passe de hors top 30 → top 20 minimum.

---

### Finding 3 — F4 résiduel : Schema.org Level 3 (le moat incopiable)
*[Cat.1 — autonomie]*

**Diagnostic** : Level 1 (Org + WebSite) ✅ + Level 2 (AggregateRating + Review[] + OfferCatalog) ✅ partiel. Manque **Level 3** : `Service.hasOfferCatalog` enrichi sur les 9 pages services individuelles + `serviceArea` GeoShape (cercle 30 km autour Gerzat) + `hoursAvailable` granulaire par service.

**Impact estimé** : différenciation structurelle vs Goodigital/COQPIT/Webandcrea/Dezyneo (qui restent à Level 0-1). Avantage **incopiable à court terme** car nécessite cohérence sémantique forte. CTR SERP +5-10% additionnel sur les longues traînes.

**Effort** : 2h pour étendre `schema.ts` + `JsonLd.astro` pour les pages services.

**KPI succès** : Google Rich Results Test détecte Service.hasOfferCatalog complet sur les 9 pages services.

---

### Finding 4 — F2 J6 résiduel : Preuve sociale locale = 0 sur pages villes
*[Cat.2 — validation requise]*

**Diagnostic** : les pages villes affichent les 6 témoignages génériques de `REVIEWS` (commit `8545c13` ce matin), pas de témoignage spécifiquement attribué au client de la ville. Ex : page Riom devrait afficher en priorité l'avis "Thomas R., Peinture Décor Riom".

**Impact estimé** : conversion +5-10% sur pages villes (étude Local Consumer Review 2024 — preuve sociale locale a 2× plus de poids que témoignages génériques).

**Effort** : 2h — enrichir `villes.ts` avec un champ `featuredReviewName` (référence vers REVIEWS) + adapter `agence-web-[ville].astro` pour afficher en priorité l'avis local.

**Pourquoi Cat.2** : décision impacte la voix narrative locale + cohérence des chiffres affichés. Validation Yasar requise sur l'attribution ville-client (par ex. "Marc D. Garage des Volcans Clermont-Ferrand" est-il bien rattaché à CLF ou à un quartier ?).

**KPI succès** : à J+30, conversion contact form sur pages villes +8%.

---

### Finding 5 — Nouveau J7 : Tracking GSC pages villes inexistant
*[Cat.2 — action Yasar Cloudflare/GSC]*

**Diagnostic** : aucune mesure d'impact réelle sur les 22 pages villes (impressions, CTR, position moyenne). Le Finding 5 du Mode 1 J5 n'a pas évolué : GSC n'est pas vérifiée pour `yk-groupe.com`.

**Impact estimé** : impossible de prioriser objectivement les 22 pages villes sans données. Le brief J6 du `competitor-intelligence-strategist` recommande pour J15 de "mesurer l'impact réel de la page Gerzat dans GSC" — mais sans propriété GSC vérifiée, impossible.

**Effort** : 15 min pour Yasar (vérifier propriété GSC via DNS TXT déjà ajouté, soumettre sitemap).

**KPI succès** : à J+15, données GSC disponibles pour piloter le SEO local au lieu de naviguer à l'aveugle.

---

## Conflits résolus
*Aucun conflit nouveau dans ce Mode 2 ciblé.* Les recommandations local-seo et competitor-intel s'alignent sur la même priorité : **dépasser Webandcrea/Dezyneo via profondeur topique**, pas via volume de pages.

---

## Quick Wins Cat.1 (≤ 30 jours)

| # | Action | Agent / Skill | KPI succès | Effort |
|---|---|---|---|---|
| QW-SL1 | **FAQ pilier-spécifiques** : 2 FAQ ville-spécifiques par pilier × 7 piliers (CLF, Gerzat, Riom, Issoire, Cournon, Aubière, Chamalières) dans `villes.ts` | local-seo / `frontend-best-practices` | FAQ rich snippet visible Google sur ≥ 4/7 piliers à J+30 | 3h |
| QW-SL2 | **Recalibrage page CLF** : ajouter contexte économique CLF + comparatif quartiers + 4 FAQ CLF-spécifiques + densité KW à 1.5-2% | local-seo / `frontend-best-practices` | Position SERP "agence web Clermont-Ferrand" passe de hors top 30 → top 20 à J+45 | 1.5h |
| QW-SL3 | **Schema Level 3** : étendre `Service.hasOfferCatalog` + `serviceArea: GeoShape` (cercle 30km Gerzat) + `hoursAvailable` granulaire | local-seo / `frontend-best-practices` + `clean-code-ts` | Google Rich Results Test détecte Service.hasOfferCatalog complet sur 9/9 pages services | 2h |

**Total Cat.1** : ~6.5h pour passer de 64/100 → 80/100 sur le score de maturité SEO local. Impact composite estimé : **+30-50% pipeline qualifié** (CTR SERP × volume requêtes locales).

---

## Mid-Term Cat.2 (3-6 mois — validation Yasar)

| # | Action | Pourquoi Cat.2 | KPI |
|---|---|---|---|
| MT-SL1 | **Preuve sociale locale par ville** : champ `featuredReviewName` dans `villes.ts` + attribution ville-client validée | Voix narrative locale + cohérence chiffres affichés | Conversion contact pages villes +8% à J+30 |
| MT-SL2 | **GSC vérifié** : valider propriété + soumettre sitemap (action Yasar Cloudflare/GSC) | Action infra hors code | Données impressions/CTR/position dispos à J+15 |
| MT-SL3 | **Citations NAP** : audit + correction des citations YK dans Pages Jaunes, Yelp FR, Foursquare, Yandex Maps (cohérence Name/Address/Phone) | Action externe (création comptes + soumissions) | Cohérence NAP 100% à J+60 |

---

## Long-Term (6-18 mois)

| Action | Prérequis | KPI North Star |
|---|---|---|
| **Hub topique "Auvergne digitale"** : page de niveau pilier qui agrège les 22 villes + autorité topique régionale | QW-SL1+2+3 livrés | Top 3 sur "agence web Auvergne" à J+180 |
| **Voice search optimization** : `SpeakableSpecification` schema sur les 22 pages villes pour Google Assistant / Alexa | Schema Level 3 livré (QW-SL3) | Featured snippet voice sur 3+ requêtes locales à J+180 |
| **Article blog "Guide SEO local TPE Auvergne"** : pilier de contenu qui pointe vers les 22 pages villes | Maillage existant + GSC | DR (Domain Rating) +5 points à J+360 |

---

## Roadmap d'exécution P0 / P1 / P2

### P0 — Cette semaine (≤ 72h, autonomie Cat.1)
1. **QW-SL1 — FAQ pilier-spécifiques** (3h) → débloque profondeur topique sur 7 piliers
2. **QW-SL2 — Recalibrage page CLF** (1.5h) → débloque la requête la plus stratégique

### P1 — Ce mois (J15 → J30)
3. **QW-SL3 — Schema Level 3** (2h) → différenciation structurelle vs concurrents
4. **MT-SL2 — GSC vérifié** (15 min Yasar) → mesure d'impact possible

### P2 — Ce trimestre
5. **MT-SL1 — Preuve sociale locale par ville** (Cat.2, validation requise)
6. **MT-SL3 — Citations NAP cross-platform** (Cat.2, action externe)

---

## Handoff aux skills globaux

| Recommandation | Skill global | Spécification | Critère Go/No-Go |
|---|---|---|---|
| QW-SL1 (FAQ) | `frontend-best-practices` | Enrichir `src/data/villes.ts` : ajouter 2 entrées FAQ ville-spécifiques par pilier (objectifs : économie locale citée, exemples concrets de clients TPE de la ville, références urbanistiques). Pas de modif de template `agence-web-[ville].astro` (consomme déjà `faq:`). | **GO** : `astro check` 0 erreur, schema FAQPage validé Rich Results Test, 0 ranking pages adjacentes dégradé. **NO-GO** : Lighthouse SEO < 95, schema rejeté |
| QW-SL2 (page CLF) | `frontend-best-practices` + `karpathy-guidelines` | `src/pages/agence-web-clermont-ferrand.astro` : ajouter 3 sections (contexte économique CLF + comparatif quartiers + FAQ 4 questions). Conserver le H1 actuel (mot-clé exact "agence web Clermont-Ferrand"). Densité KW visée : 1.5-2%. | **GO** : Lighthouse SEO 100/100 maintenu, FAQ rich snippet validé, position SERP non dégradée à J+7. **NO-GO** : Lighthouse < 95 ou position SERP dégradée à J+7 |
| QW-SL3 (Level 3) | `frontend-best-practices` + `clean-code-ts` | `src/lib/schema.ts` : ajouter `buildServiceLevel3Schema(options)` qui retourne `Service` enrichi avec `hasOfferCatalog`, `serviceArea: GeoShape` (cercle 30km centré 45.8259,3.1198), `hoursAvailable`. `JsonLd.astro` : invoquer pour les 9 pages services. | **GO** : Rich Results Test détecte Service complet sans erreur, `astro check` clean, 0 régression. **NO-GO** : Schema rejeté par Google |

---

## Métriques à monitorer post-implémentation (cycle 30j)

| KPI | Valeur baseline | Cible J+30 | Cible J+60 | Source |
|---|---|---|---|---|
| Score maturité SEO local | 64/100 | 80/100 | 85/100 | Self-assessment + GSC |
| FAQ rich snippet pages villes | 0/7 piliers | 4/7 | 6/7 | Google Rich Results Test |
| Position SERP "agence web Clermont-Ferrand" | hors top 30 | top 20 | top 10 | GSC (à activer) |
| Position SERP "agence web Gerzat" | inconnue | top 10 | top 5 | GSC |
| CTR SERP moyen pages villes | non mesuré | 2.5%+ | 4%+ | GSC |
| Pages villes avec impressions ≥ 100/mois | inconnu (0 mesure) | 5/22 | 12/22 | GSC |

---

## Critères d'escalade Mode 2 → Mode 1

Re-déclencher un Mode 1 partiel (local-seo + competitor + analytics) si à J+30 :
- Position "agence web Clermont-Ferrand" reste hors top 30 malgré QW-SL2 livré → escalade Mode 2 SEO ciblé (densité KW + content gap)
- Webandcrea publie 2+ nouvelles pages géo dans le 63 (Chamalières / Cournon / Issoire) → escalade Mode 2 expansion défensive
- Dezyneo bascule en 🟠 Orange (publie tarifs ou estimateur) → escalade Mode 2 pricing concurrentiel
- 2+ quickwins Cat.1 retournent NO-GO (régression Lighthouse ou ranking) → re-diagnostic technique avant relance

---

## Décision attendue de Yasar avant fin de session

1. **Validation autonomie Cat.1 pour QW-SL1+2+3** (réponse "go") → exécution dans la prochaine session ~6.5h cumulé
2. **Action GSC** : valider propriété Search Console + soumettre sitemap (15 min côté Yasar, débloque mesure)
3. **Présélection MT-SL1** : pour chaque pilier, quel témoignage existant rattacher en featured ? (Marc D. = CLF ? Sophie L. = Aubière ? Thomas R. = Riom ? Antoine B. = ? Claire F. = ? Julie M. = CLF ?)

---

*Targeted Brief produit en autonomie totale par master-orchestrator (Engagement Manager McKinsey Digital). Mode 2 ciblé, 2 agents synthétisés (local-seo + competitor-intel). Durée : ~10 minutes. Baselines référencées : `2026-05-05-mode1-agent5-local-seo.md`, `2026-05-06-mode1-agent5-local-seo-audit.md`, `2026-05-07-mode3-competitive-brief.md`.*
