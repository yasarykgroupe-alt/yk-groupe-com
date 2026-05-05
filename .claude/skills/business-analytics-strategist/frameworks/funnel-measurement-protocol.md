# Funnel Measurement Protocol — YK Groupe

> Usage : définir COMMENT tracker les métriques NSM dans le temps — cadences, sources, protocoles de revue. Troisième pôle du triangle : `north-star-canvas.md` (QUOI mesurer) · `attribution-model-selector.md` (POURQUOI un lead arrive) · ce fichier (COMMENT et QUAND mesurer).

---

## 1. Tableau de bord — Cadences et sources par métrique

| Métrique | Cadence | Source | Statut |
|---|---|---|---|
| MRR mensuel | J1/mois | D1 `contracts` actifs | À instrumenter P0 |
| Active Customers Maintained | J1/mois | D1 `contracts` actifs | À instrumenter P0 |
| ARPU récurrent | J1/mois | MRR ÷ Active Customers | Calculé auto |
| Entretiens upsell/mois | Hebdo · bilan J1 | Journal personnel | Manuel P0 |
| Taux conversion upsell | J1/mois | Journal (signés ÷ entretiens) | Manuel P0 |
| Canal first-touch leads | J1/mois | D1 `lead_source` | À instrumenter P1 |

---

## 2. Protocole revue mensuelle — J1 du mois (28 min)

**28 minutes. Si dépasse 40 min → le protocole n'est pas opérationnel — simplifier les sources avant d'ajouter des étapes.**

**ÉTAPE 1 (5 min)** — Calculer MRR
- Source : D1 `contracts` actifs · sinon : Σ (panier mensuel × clients récurrents actifs) manuel
- Verdict : MRR vs 12,5k€ cible → gap en € · signal simulation Section 3 `north-star-canvas`

**ÉTAPE 2 (3 min)** — Compter Active Customers Maintained
- Source : D1 `contracts` actifs · sinon : liste manuelle des récurrents actifs
- Verdict : nombre vs baseline 30 · cible 60 · **si < 25 → escalade Section 4 de ce fichier**

**ÉTAPE 3 (5 min)** — Signal de concentration
- Calcul : top 5 clients récurrents × panier ÷ MRR total
- Verdict : si top 5 > 60% du MRR → P0 concentration → upsell prioritaire sur les 120 one-shot

**ÉTAPE 4 (10 min)** — Audit entretiens et conversion upsell
- Source : journal personnel (entretiens du mois, signés, relances, no-show)
- Verdict : entretiens vs 5-7/mois · conversion vs 50% · position scénario P/R/O

**ÉTAPE 5 (5 min)** — Canal d'acquisition dominant
- Source : `lead_source` D1 (après P1) · avant P1 : origine des leads du mois (GBP / SEO / referral)
- Verdict : canal first-touch dominant → ajuster attention commerciale si dérive > 2 mois

---

## 3. Protocole revue hebdomadaire — Lundi matin (10 min)

**ÉTAPE A (3 min)** — Entretiens de la semaine
- Source : journal personnel
- Verdict : < 1/semaine → planifier 2 appels dans les 72h

**ÉTAPE B (3 min)** — Signal churn
- Source : emails reçus + clients récurrents silencieux depuis > 30j
- Verdict : churn confirmé → P0 avant tout autre sujet · relance immédiate

**ÉTAPE C (4 min)** — Trajectoire scénario P/R/O
- Calcul : entretiens cumulés depuis J1 du mois × taux conversion estimé → clients nets projetés M+12
- Verdict : scénario réaliste (6/mois × 50%) ou pessimiste → cadence à corriger si < réaliste

**Règle des 10 minutes** : si dépasse ce budget → simplifier la source de données avant d'ajouter des étapes.

---

## 4. Escalade si KPI dérive

| Signal détecté | Action |
|---|---|
| MRR↑ + Active Customers↓ simultanément | P0 → `upsell-lifecycle-strategist` + `master-orchestrator` Mode 2 |
| Active Customers < 25 | P0 → `upsell-lifecycle-strategist` Mode 1 |
| ≥ 2 drivers orange/rouge (Section 4 `north-star-canvas`) | Révision stratégie → `master-orchestrator` Mode 2 |
| Taux conversion upsell < 35% pendant 2 mois | `upsell-lifecycle-strategist` + révision cadence entretiens |

---

## Notes d'actualisation

**Protocole établi** : 2026-05-05 · **Réviser si** : D1 instrumentée P0 (remplacer sources manuelles) · D1 P1 complète (activer `lead_source`) · revue hebdo régulièrement > 10 min (simplifier avant d'ajouter des métriques).
