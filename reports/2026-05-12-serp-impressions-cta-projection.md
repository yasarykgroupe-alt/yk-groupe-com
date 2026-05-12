# Projection Impressions & CTA — Cycle M+1 → M+12 — 2026-05-12

**Source données** : `reports/2026-05-12-serp-tracker.md` (21 KW mesurés manuellement par Yasar)
**Méthode** : positions SERP × volume recherche estimé × CTR par position × taux conversion site
**Auteur** : serp-tracker-agent + master-orchestrator (projection business)

---

## Hypothèses du modèle (transparence)

### 1. CTR par position (Google.fr 2025-2026, intent local commercial)
Source : moyennes Sistrix + Advanced Web Ranking, ajustées pour requêtes locales (CTR plus élevé vs requêtes informationnelles).

| Position | CTR appliqué |
|---|---|
| #1 | **30%** |
| #2 | 16% |
| #3 | 11% |
| #4 | 7% |
| #5 | 5% |
| #6-10 | 3% (moyenne) |
| #11-20 | 1.5% |
| #21-30 | 0.5% |
| Hors top 30 | 0% |

### 2. Volumes mensuels estimés (Google Keyword Planner type, France)
Calibrage : population × intent commercial × richesse économique. Auvergne = marché plus petit que Paris/Lyon mais moins compétitif → volumes modestes mais CTR élevé.

### 3. Conversion clic → CTA (formulaire devis / audit / contact)
**Taux retenu : 3%** — moyenne agence web TPE/PME (range observé 1.5%-5%). Hypothèse conservative pour un site avec estimateur + audit gratuit + Trustindex.

### 4. Conversion CTA → client signé
**Taux retenu : 25%** — un devis sur 4 se transforme en mission. Le reste : prospects pas mûrs, comparaisons, pas de suite.

### 5. Panier moyen projet
**Retenu : 2 500 €** — médiane entre site vitrine (890-2 500 €) et e-commerce / SEO récurrent (5-10 k €). Yasar pourra ajuster selon son réel.

> ⚠️ **Les chiffres ci-dessous sont des estimations**, pas des prédictions garanties. Ils servent à **dimensionner l'investissement SEO** et à **identifier les leviers les plus rentables**, pas à prédire un CA exact.

---

## M+0 — État actuel (cycle 2026-05-12)

### Sur les 21 KW mesurés

| KW | Position | Volume est. /mois | CTR | Clics /mois |
|---|---|---|---|---|
| audit seo gratuit clermont-ferrand | #1 | 30 | 30% | 9.0 |
| seo artisans btp puy-de-dôme | #1 | 30 | 30% | 9.0 |
| agence web ambert | #1 | 30 | 30% | 9.0 |
| agence web royat | #1 | 20 | 30% | 6.0 |
| agence web ceyrat | #1 | 20 | 30% | 6.0 |
| agence web lempdes | #1 | 25 | 30% | 7.5 |
| agence web aulnat | #1 | 15 | 30% | 4.5 |
| agence web billom | #1 | 15 | 30% | 4.5 |
| agence web cébazat | #1 | 15 | 30% | 4.5 |
| agence web la bourboule | #1 | 15 | 30% | 4.5 |
| faq agence web clermont-ferrand | #1 | 5 | 30% | 1.5 |
| gestion réseaux sociaux auvergne | #2 | 60 | 16% | 9.6 |
| agence instagram ads clermont-ferrand | #2 | 40 | 16% | 6.4 |
| tarifs seo tpe pme auvergne | #2 | 15 | 16% | 2.4 |
| agence web mozac | #2 | 10 | 16% | 1.6 |
| agence web saint-flour | #3 | 30 | 11% | 3.3 |
| blog agence web clermont-ferrand | #3 | 10 | 11% | 1.1 |
| agence web aubière | #4 | 50 | 7% | 3.5 |
| tarif seo clermont-ferrand | #7 | 60 | 3% | 1.8 |
| agence web gerzat | #8 | 40 | 3% | 1.2 |
| agence web issoire | ~#15 | 50 | 1.5% | 0.75 |
| **TOTAL panel mesuré (21 KW)** | — | **585** | — | **~97** |

### Sur les 26 KW non mesurés — estimation prudente
Hypothèse : 70% de couverture top 30 (le reste hors top 30 = 0 clic), position moyenne #15.

| Cluster | Volume cumulé est. | Clics est. /mois |
|---|---|---|
| 10 villes non mesurées (Beaumont, Brioude, Chamalières, Cournon, Pont-du-Château, Riom, Thiers, Vichy, Clermont-Ferrand landing×2) | 600 | 9 |
| 8 pages services création-site-* | 200 | 3 |
| 4 services stratégie (FB/Google ads, hub, SEO, estimateur, histoire, réalisations) | 300 | 5 |
| 3 pages utilitaires (contact, hébergement, audit-seo redondant) | 100 | 2 |
| **TOTAL panel non mesuré (26 KW)** | **1 200** | **~19** |

### Synthèse M+0

| Métrique | Panel mesuré | Panel non mesuré | **Total M+0** |
|---|---|---|---|
| Impressions /mois | 585 | 1 200 | **1 785** |
| Clics /mois | 97 | 19 | **~116** |
| CTA /mois (3% conv.) | 2.9 | 0.6 | **~3.5** |
| Clients signés /mois (25%) | 0.7 | 0.15 | **~0.9** |
| Revenus est. /mois (2 500 €) | 1 800 € | 375 € | **~2 175 €** |

> **Lecture M+0** : sur la base purement organique mesurée, le site génère ~3-4 devis/mois aujourd'hui dont ~1 conversion réelle. C'est la **baseline avant levée des 3 freins P0** identifiés (Issoire + Gerzat + pillars CLF).

---

## M+1 (juin 2026) — Levée des 3 freins P0

### Hypothèses M+1

1. **Issoire** débloqué : #15 → #5 (enrichissement areaServed + FAQ + 2 backlinks annuaires) — gain CTR +3.5%
2. **Gerzat cannibalisation** résolue : `/agence-web-gerzat/` → #3 (au lieu de `/contact/` à #8) — gain CTR +8%
3. **Pillars CLF mesurés** : ajoute aux stats les KW manquants `agence web clermont-ferrand`, `agence seo clermont-ferrand` (probablement déjà top 20)
4. Autres positions stables (#1 reste #1, top 3 reste top 3)

### Delta M+1

| KW | M+0 | M+1 | Delta clics /mois |
|---|---|---|---|
| Issoire | #15 (0.75) | #5 (2.5) | +1.75 |
| Gerzat | #8 (1.2) | #3 (4.4) | +3.2 |
| Pillars CLF mesurés | non mesurés | top 20 estimé | +5 (mesure révèle baseline) |

**Total M+1** :
- Impressions : **1 850** (+65)
- Clics : **~125** (+9)
- CTA : **~3.75/mois**
- Revenus est. : **~2 350 €/mois** (+175 €)

---

## M+3 (août 2026) — Consolidation top 3 + audit ciblé services

### Hypothèses M+3

1. **Aubière #4 → #2** (page enrichie, +backlinks)
2. **Saint-Flour #3 → #1** (FAQ + Schema enrichi)
3. **Tarif SEO CLF #7 → #3** (page tarifs renforcée, déjà excellente structure)
4. **3 nouveaux KW top 10** parmi les 26 actuellement non mesurés (services création-site-*)
5. **Pillars CLF** : `agence seo clermont-ferrand` → top 10 (effet topique audit gratuit + landing Riom)

### Delta M+3 (vs M+0)

| Levier | Impact |
|---|---|
| 3 KW basculent #4→#2 ou #7→#3 | +12 clics/mois |
| 3 nouveaux top 10 dévoilés | +15 clics/mois |
| Pillars CLF top 10 (1-2 KW à 1 500 vol cumul) | +20 clics/mois |
| **Total gain** | **+47 clics/mois vs M+0** |

**Total M+3** :
- Impressions : **2 100** (+18% vs M+0)
- Clics : **~163** (+40% vs M+0)
- CTA : **~5/mois** (+43%)
- Revenus est. : **~3 050 €/mois** (+40%)

---

## M+6 (novembre 2026) — Domination Auvergne + pillars top 5

### Hypothèses M+6

1. **Pillars CLF top 5** : `agence web clermont-ferrand` #15→#5, `agence seo clermont-ferrand` top 5, `création site internet clermont-ferrand` top 10
2. **8 nouveaux KW top 3** sur les services niche (sites métiers, hub stratégie)
3. **Issoire #1** (consolidation 6 mois de signal local)
4. **Domination villes alentour** : 18 villes sur 20 en top 3 (vs 14 aujourd'hui)
5. **Trafic informationnel** : blog passe de 3 à 8-10 articles indexés (long tail captée)

### Delta M+6 (vs M+0)

| Levier | Impact |
|---|---|
| Pillars CLF top 5 (vol cumulé 1 500-2 000) | +120 clics/mois |
| 8 nouveaux top 3 services | +45 clics/mois |
| Issoire #1 + 4 nouvelles villes #1 | +30 clics/mois |
| Long tail blog (8 articles top 20) | +25 clics/mois |
| **Total gain** | **+220 clics/mois vs M+0** |

**Total M+6** :
- Impressions : **3 500** (+96% vs M+0)
- Clics : **~336** (+190% vs M+0)
- CTA : **~10/mois** (+186%)
- Revenus est. : **~6 250 €/mois** (+187%)

---

## M+12 (mai 2027) — Référent SEO Auvergne établi

### Hypothèses M+12

1. **Pillars CLF en top 3** : tous les KW piliers locaux dans le top 3 (concurrence Goodigital / Coqpit / Webandcrea battue)
2. **20 villes Puy-de-Dôme #1** (couverture totale alentours CLF)
3. **15-20 articles blog** longue traîne indexés top 20
4. **Premium signals** : 50+ avis Trustindex visibles, autorité topique reconnue par Google
5. **Brand search** : "YK Groupe" généré spontanément (~30-50 recherches/mois)

### Delta M+12 (vs M+0)

| Levier | Impact |
|---|---|
| Pillars CLF top 3 (vol 2 000+) | +200 clics/mois |
| 20 villes #1 (vs 11 aujourd'hui) | +60 clics/mois |
| Blog long tail mature (15-20 articles) | +80 clics/mois |
| Brand search (~50/mois @ 60% CTR) | +30 clics/mois |
| **Total gain** | **+370 clics/mois vs M+0** |

**Total M+12** :
- Impressions : **5 200** (+191% vs M+0)
- Clics : **~486** (+319% vs M+0)
- CTA : **~14.5/mois** (+314%)
- Revenus est. : **~9 100 €/mois** (+319%)

---

## Récap visuel — Projection 12 mois

```
                  Impressions    Clics    CTA/mois   Revenus est./mois
                  ────────────  ──────   ────────  ──────────────────
M+0 (now)         █▌  1 785      116      3.5      2 175 €
M+1               █▌  1 850      125      3.75     2 350 €    (+8%)
M+3               ██  2 100      163      5.0      3 050 €    (+40%)
M+6               ███▌ 3 500     336     10.0      6 250 €    (+187%)
M+12              █████▌ 5 200   486     14.5      9 100 €    (+319%)
```

---

## Insights clés pour décision business

### 🎯 Le levier #1 c'est le pillar CLF
Sur M+12, **50% du gain CTA vient des 3-4 KW pillars CLF** (agence web / SEO / création site Clermont-Ferrand). C'est là que l'effort SEO concentré paie le plus.

**Implication** : la stratégie actuelle "1 page par ville" est excellente pour la couverture (11 #1 villes mesurés !), mais **insuffisante seule** pour atteindre 9 k€/mois SEO. Il faut absolument investir sur les pillars CLF.

### 🎯 Issoire = quick win le moins rentable
+2 clics/mois pour Issoire = 0.05 CTA/mois. C'est utile pour la complétude mais ce n'est PAS le levier qui change le modèle. **À faire en P1 plutôt qu'en P0** — la priorité réelle = pillars CLF + Gerzat.

### 🎯 Gerzat = quick win avec ROI moyen
+3 clics/mois pour résoudre la cannibalisation. Utile (c'est ton siège, c'est symbolique) mais petit volume. **À faire en P1**.

### 🎯 Le blog est sous-exploité
À M+0, 1.1 clic/mois sur le blog. À M+12, projection 80 clics/mois. **Levier long tail puissant** si Yasar publie 1-2 articles/mois de qualité. **À programmer dès M+1**.

### 🎯 CTA / mois ≠ clients signés / mois
3.5 CTA/mois aujourd'hui = ~1 client signé/mois SEO seul. Pour saturer un calendrier solo (3-4 projets/mois), il faut soit :
- Atteindre M+6 (10 CTA/mois → 2.5 clients SEO)
- Compléter avec **acquisition payante** (Google Ads / Meta Ads) pour combler le delta M+0 à M+6

---

## Sensibilité du modèle

Le scénario ci-dessus est **médian**. Variation selon hypothèses :

| Variable | -30% | Médian | +30% |
|---|---|---|---|
| Volume recherche réel | M+12 = 3 600 clics | 5 200 clics | 6 800 clics |
| CTR (selon SERP features Google) | M+12 = 350 clics | 486 clics | 630 clics |
| Conv. clic → CTA (UX site) | M+12 = 10 CTA | 14.5 CTA | 19 CTA |
| Conv. CTA → client (commercial) | M+12 = 2.5 clients | 3.6 clients | 4.7 clients |

**Scénario pessimiste M+12** : 350 clics, 7 CTA/mois, 1.75 client/mois → ~4 400 €/mois
**Scénario optimiste M+12** : 630 clics, 19 CTA/mois, 4.7 clients/mois → ~11 800 €/mois

---

## Roadmap d'investissement SEO pour atteindre M+12 médian

### M+1 (juin) — Coût ~0€ + 8h de travail
- ✅ Levée Issoire (P1, 2h)
- ✅ Levée Gerzat cannibalisation (P1, 3h)
- ✅ Mesure manuelle des 26 KW restants (P0, 1h)
- ✅ Setup GSC API pour tracker auto fiable (P1, 2h)

### M+2 à M+3 — Coût ~0€ + 12h/mois
- 1 article blog long tail /semaine (4 articles total cycle)
- Enrichissement pillars CLF (Schema.org, profondeur topique, maillage)
- Optimisations Aubière #4→#2, Tarif SEO #7→#3

### M+4 à M+6 — Coût ~0€ + 10h/mois
- 2 articles blog /mois
- Acquisition 5-10 backlinks Auvergne (annuaires, chambres de commerce, presse locale)
- Lancement campagne témoignages (passe à 50+ avis Trustindex)

### M+7 à M+12 — Coût ~0€ + 8h/mois
- Maintien éditorial blog (1-2 articles/mois)
- Monitoring delta SERP (cycle Mode 3 bi-mensuel)
- Optimisations ciblées sur KW qui régressent

**Total effort SEO sur 12 mois : ~90 heures Yasar étalées sur l'année** (~7.5h/mois moyenne)
**Coût externe : 0 €** (zéro outil payant requis si GSC API + DDG fallback OK)

---

## Critères d'escalade

- **Régression -3 positions sur ≥ 5 KW entre 2 cycles** → audit Mode 2 SEO
- **CTA réel < 50% du forecast** sur 2 mois consécutifs → audit conversion (UX, formulaire, CTA design)
- **Pillars CLF non mesurés au M+1** → réordonner P0 immédiatement (priorité absolue)

---

*Projection produite par master-orchestrator à partir des données SERP fraîches du 2026-05-12. Hypothèses transparentes. À recalibrer au cycle Mode 3 J+15 (2026-05-27) avec les 26 KW non mesurés intégrés.*
