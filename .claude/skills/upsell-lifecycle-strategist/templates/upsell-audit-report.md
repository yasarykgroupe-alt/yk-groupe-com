# Upsell Audit Report — Template Phase 0 · YK Groupe

> Usage : audit ponctuel de la base clients (Phase 0 + révision M+6/M+12). Distinct du brief mensuel (`SKILL.md` § Format livrable) et du journal individuel (`revenue-expansion-matrix.md` Section 3). Durée ≤ 45 min.

---

## 1. Snapshot MRR/ARPU

_Source : `revenue-expansion-matrix.md` Section 4. Calculer avant tout entretien upsell._

**Date audit :** {YYYY-MM-DD} · **Révision suivante :** {M+6 / M+12}

| Indicateur | Valeur | Cible | Écart |
|---|---|---|---|
| MRR baseline (€/mois) | ___ | 6 500-7 000€ | ___ |
| ARPU réel (€/client/mois) | ___ | 208€ | ___ |
| Active Customers | ___ / 30 | 60 (M+12) | ___ |
| Verdict Phase 0 | ___ | Variante D prête | ___ |

_Exemple (supprimer après le premier audit réel) :_
- MRR baseline : 6 200€/mois (cible 6 500-7 000€ · écart –4,6%)
- ARPU réel : 207€/client/mois (cible 208€ · écart < 1%)
- Active Customers : 30/30 récurrents (baseline atteinte)
- Verdict : Phase 0 ✓ — Variante D activée · 12 clients P0 ciblés Phase 1.

---

## 2. Priorisation des 30 récurrents

_Critères : `revenue-expansion-matrix.md` Section 1. Seuil P0 : ≥ 5/6._

| Client | Ancienneté | Satisfaction | Activité | Score | Tier | Priorité |
|---|---|---|---|---|---|---|
| {Nom} | _/2 | _/2 | _/2 | _/6 | Essentiel / Pro | P0 / P1 / — |

**Résumé :** ___ P0 (≥ 5) · ___ P1 (3-4) · ___ non-priorité (0-2)

---

## 3. Radar signaux churn actifs

_Classification : `churn-signal-taxonomy.md` — Protocole scoring P0/P1._

| Client | Signal | Catégorie | Couleur | Action |
|---|---|---|---|---|
| {Nom} | C04 — demande export accès code | Comportement | 🔴 | Appel 24h |
| {Nom} | F01 — retard paiement > 15j | Financier | 🟡 | Relance courtoise |

**Compteur :** ___ 🔴 · ___ 🟡 · ___ 🟢 → Score : {P0 / P1 / Surveiller / Normal}

---

## 4. Pipeline entretiens M+0→M+3

_Journal individuel par entretien : `revenue-expansion-matrix.md` Section 3. Cible : 5-7 entretiens/mois._

| Client | Tier | Observables retenus | Date | Objectif |
|---|---|---|---|---|
| {Nom} | Essentiel | M+12 + croissance trafic | {YYYY-MM-DD} | Montée Pro |
| {Nom} | Pro | 3 demandes hors quota + parrainage | {YYYY-MM-DD} | Montée Premium |

**Compteur Phase 1 :** ___ / 10 upsells signés → trigger Phase 2

---

## 5. Recommandations cross-agents

_3 recommandations maximum. Format : Signal → Agent → Contexte 1 phrase._

| Signal détecté | Agent recommandé | Contexte |
|---|---|---|
| ARPU < 150€ sur ≥ 5 clients | `pricing-packaging-strategist` | Vérifier cohérence tiers Essentiel avant Phase 1. |
| ≥ 2 Détracteurs NPS ce mois | `business-analytics-strategist` | Identifier signal commun dans data clients. |
| Emails post-projet < 30% ouverture | `brand-storytelling-strategist` | Audit copy séquence fin de projet. |

---

## Notes d'actualisation

**Template établi** : 2026-05-05 · **Réviser si** : tiers redéfinis (mettre à jour Section 4 observables) · ARPU cible révisée dans `north-star-canvas.md` (Section 1 colonne Cible) · Phase 2 déclenchée (remplacer exemple Section 1 par données réelles Phase 1).
