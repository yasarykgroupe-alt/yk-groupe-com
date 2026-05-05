# North Star Canvas — MRR · YK Groupe

> Usage : décomposer l'objectif MRR 12,5k€ (M+12) en actions hebdomadaires actionnables. Auto-suffisant sans ouvrir SKILL.md. Distinct de `attribution-model-selector.md` (pourquoi un lead arrive) et `funnel-measurement-protocol.md` (comment tracker dans le temps).

## 1. Équation NSM — MRR décomposé

**MRR = N clients récurrents actifs × P€ panier moyen récurrent**

**Calibration YK Groupe (baseline 2026-05-05)** :
- Baseline N : 30 clients récurrents actifs
- Baseline P : à calculer en D1 = MRR actuel ÷ 30 (instrumentation P0 requise)
- Cible M+12 : 60 clients × P€ = 12,5k€ → P cible = **208€/mois/client**
- Cible M+24 : 25k€ = 60 clients × 416€ OU 120 clients × 208€

**Tableau de sensibilité — panier moyen × clients nécessaires pour 12,5k€ MRR** :

| Panier moyen | Clients nécessaires | Gap vs baseline (30) | Commentaire |
|---|---|---|---|
| 150€/mois | 84 clients | +54 nets à générer | Panier trop faible — revoir pricing |
| 200€/mois | 63 clients | +33 nets | Cible ≈ scénario réaliste |
| **208€/mois (cible)** | **60 clients** | **+30 nets** | **Hypothèse de travail** |
| 250€/mois | 50 clients | +20 nets | Upsell tier supplémentaire actif |
| 300€/mois | 42 clients | +12 nets | Pricing premium atteint |

**Impact churn** : à 2% de churn mensuel, ~7 résiliations/an sur base 30. Pour atteindre 60 nets à M+12, il faut générer **43 nouveaux récurrents** (36 net + 7 compensations churn). Levier pricing → `pricing-packaging-strategist`.

---

## 2. Arbre de décomposition — 3 niveaux

**Niveau 1 — Équation NSM** :
12,5k€ MRR = 60 clients actifs × 208€ panier moyen

**Niveau 2 — Sources des 60 clients** :
60 clients = X clients existants upsellés + Y nouveaux clients en récurrent dès signature
- X (levier principal) : 120 one-shot historiques à activer. Taux d'activation estimé 30% → 36 cibles sur 12 mois. Segments prioritaires : artisans → maintenance · commerçants → SEO récurrent · PME → Google Ads géré
- Y (levier secondaire) : nouveaux projets avec maintenance intégrée dès la proposition. Dépend du volume de nouveaux projets signés

**Niveau 3 — Driver metrics** :

| Driver | Formule | Baseline | Cible M+12 | Source |
|---|---|---|---|---|
| Entretiens upsell/mois | COUNT(entretiens) | 2-3 | 5-7 | Journal personnel |
| Taux conversion upsell | Signés ÷ entretiens | ? — à mesurer | 50% | Journal personnel |
| Taux récurrent sur nouveaux projets | Récurrents signés ÷ projets totaux | ? — à mesurer | 40% | D1 (à instrumenter) |
| Churn mensuel | Résiliations ÷ base active | ? — à mesurer | < 2% | D1 (à instrumenter) |

**Lever ARPU** : si ARPU passe de 208€ à 260€ via tier supplémentaire, objectif 12,5k€ atteint avec 48 clients au lieu de 60. Levier à activer via `pricing-packaging-strategist` avant d'intensifier les entretiens upsell.

---

## 3. Simulation — Path to 12,5k€ (3 scénarios M+12)

**Hypothèses communes** : baseline 30 récurrents · panier moyen 208€ · churn 2%/mois (~7 résiliations/an intégrées)

| Variable | Pessimiste | Réaliste | Optimiste |
|---|---|---|---|
| Entretiens upsell/mois | 5 | 6 | 7 |
| Taux conversion | 40% | 50% | 60% |
| Nouveaux récurrents/mois | 2,0 | 3,0 | 4,2 |
| Nouveaux récurrents sur 12 mois | 24 | 36 | 50 |
| Total clients nets M+12 (−7 churns) | 47 | 59 | 73 |
| MRR projeté M+12 | 9,8k€ | 12,3k€ | 15,2k€ |
| Verdict | Cible non atteinte | Cible quasiment atteinte | Objectif M+24 en avance |

**Signal de calibration à M+3** :
- Entretiens ≥ 5/mois → scénario réaliste en track
- Entretiens < 4/mois → scénario pessimiste → réviser stratégie (`upsell-lifecycle-strategist`) ou élargir l'acquisition

**Saturation levier upsell** : les 120 one-shot représentent ~36 activables (30% estimé). Saturation vers M+18 → besoin d'acquisition nouvelle pour M+24. À documenter dans `ROADMAP_EVOLUTION.md`.

---

## 4. Driver metrics opérationnels — Seuils d'alerte

Trois niveaux de vigilance, vérifiés en J1/mois (MRR, Active Customers, ARPU) et hebdomadaire (entretiens) :

| Driver | Cadence | Seuil vert | Seuil orange | Seuil rouge P0 |
|---|---|---|---|---|
| Entretiens upsell/mois | Hebdo | ≥ 6 | 4-5 | < 4 |
| Taux conversion upsell | Mensuel | ≥ 50% | 35-49% | < 35% |
| Active Customers Maintained | J1/mois | ≥ 35 | 28-34 | < 25 |
| Churn mensuel | J1/mois | < 2% | 2-4% | > 4% |
| ARPU récurrent | J1/mois | ≥ 208€ | 180-207€ | < 180€ |

**Action P0 si ≥ 2 drivers simultanément en rouge** : escalade `upsell-lifecycle-strategist` + révision stratégie en Mode 2 `master-orchestrator`.

**Lien causal avec la simulation** : Entretiens orange (4-5/mois) × Conversion orange (35-49%) = scénario pessimiste automatique → 9,8k€ MRR vs 12,5k€ cible. Toute combinaison orange/rouge = révision de trajectoire Section 3.

---

## 5. Test "lundi matin NSM" — 5 minutes chrono

En 5 minutes, avant toute autre activité, à partir du journal personnel + D1 :

| # | Question | Donnée requise | Action si rouge |
|---|---|---|---|
| 1 | Combien d'entretiens upsell la semaine passée ? | Journal personnel | Planifier 2 entretiens dans la semaine |
| 2 | Active Customers ≥ 30 (seuil plancher) ? | D1 (après instrumentation) | Alerte concentration → `upsell-lifecycle-strategist` |
| 3 | MRR du mois en cours ↑ vs mois précédent ? | D1 (après instrumentation) | Identifier résiliations et relancer |
| 4 | Sur quel scénario suis-je en track (P/R/O) ? | Comparatif simulation Section 3 | Ajuster cadence entretiens si < réaliste |
| 5 | ≥ 2 drivers en orange ou rouge simultanément ? | Tableau Section 4 | P0 → escalade `upsell-lifecycle-strategist` |

**Score NSM** : 5/5 vert = track réaliste ou optimiste · 3-4/5 = vigilance, accélérer entretiens · < 3/5 = révision stratégie upsell urgente + Mode 2 Orchestrator.

---

## Notes d'actualisation

**Canvas établi** : 2026-05-05 · **Réviser si** : MRR cible révisé · panier moyen mesuré en D1 (remplacer projections par données réelles) · base one-shot épuisée (> 90 activés sur 120) · `pricing-packaging-strategist` recommande un changement de tier impactant l'ARPU.
