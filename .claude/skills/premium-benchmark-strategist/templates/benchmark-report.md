# Benchmark Premium YK Groupe — {YYYY-MM-DD}

> Compléter en 3 étapes : (1) observer yk-groupe.com directement → scorer dim 1-8 avec `premium-tier-scoring.md` · (2) calculer deltas vs panel ci-dessous · (3) classer les patterns T1 en P0/P1/P2 selon la Gap Matrix.
> Références consultées : `saas-reference-panel.md` · `agency-reference-panel.md` · `premium-tier-scoring.md` — moyennes et maxima panel pré-remplis ci-dessous.
> Délégation post-livrable : patterns P0 → `frontend-best-practices` · patterns P1 → `karpathy-guidelines` (Simplicity First) avant implémentation.

---

## 1. Score composite YK Groupe : ___/10

| Référentiel | Panel moyen | Panel max | Seuil tier premium |
|---|---|---|---|
| SaaS B2B (7 réfs) | 7.9 | 8.6 — Webflow | 7.5+ |
| Agences FR (8 réfs) | 7.0 | 7.5 — Theodo | 7.0+ |
| **Panel combiné (15 réfs)** | 7.5 | **8.6 — Webflow** | **7.5 = objectif YK** |

> Interprétation : < 6.5 = fonctionnel · 6.5–7.4 = agence régionale compétente · 7.5–8.4 = premium · 8.5+ = excellence

---

## 2. Scoring par dimension

> Delta = Score YK − Panel max (négatif = gap à combler · positif = avantage compétitif → reporter en section 5).
> Priorité : delta < −2 → P0 · delta entre −2 et −1 → P1 · delta > −1 → P2 ou non-prioritaire.

| Dimension | Score YK | SaaS moy. | Agence moy. | Panel max | Delta | Priorité |
|---|---|---|---|---|---|---|
| 1. Narrative clarity | — | 7.9 | 7.5 | 9 — Linear | — | — |
| 2. Visual sophistication | — | 8.1 | 7.5 | 10 — Webflow | — | — |
| 3. Conversion architecture | — | 7.9 | 6.8 | 9 — SEMrush | — | — |
| 4. Social proof depth | — | 8.0 | 7.4 | 9 — Ahrefs/Theodo | — | — |
| 5. Pricing transparency | — | 7.1 | 4.1 | 8 — SEMrush/Linear | — | — |
| 6. Content authority | — | 8.3 | 7.4 | 10 — Octo | — | — |
| 7. Micro-interaction quality | — | 7.7 | 7.1 | 10 — Linear/Webflow | — | — |
| 8. Brand distinctivité | — | 7.9 | 8.1 | 9 — Clearscope/Native/Linear | — | — |
| **Score composite** | **—** | **7.9** | **7.0** | **8.6** | **—** | — |

> Terrain libre identifié : dim 5 Pricing transparency (panel agences 4.1/10) · dim 4 Social proof depth (métriques before/after absentes chez la majorité du panel agences).

---

## 3. Top 5 patterns transférables — Competitive Gap Matrix

> Règle de classement : Quick Win P0 = effort < 2j + delta ≥ 1.0 · Strategic Bet P1 = effort 2–7j + delta ≥ 1.0 · Nice to Have P2 = delta < 1.0 · Ignorer = effort > 7j + delta < 1.0.

| # | Pattern | Source | Filtre 5/5 | Effort | Delta estimé | Priorité |
|---|---|---|---|---|---|---|
| 1 | {pattern} | {référence} | ✅ 5/5 | < 2j | +___ dim ___ | **P0** |
| 2 | {pattern} | {référence} | ✅ 5/5 | < 2j | +___ dim ___ | **P0** |
| 3 | {pattern} | {référence} | ✅ 5/5 | 2–7j | +___ dim ___ | **P1** |
| 4 | {pattern} | {référence} | ✅ 5/5 | 2–7j | +___ dim ___ | **P1** |
| 5 | {pattern} | {référence} | ✅ 5/5 | < 2j | +___ dim ___ | **P2** |

> Filtre 5/5 = (1) équipe solo maintenable · (2) budget ≤ actuel × 2 · (3) positionnement régional · (4) faisabilité ≤ 7j · (5) authenticité locale préservée.

---

## 4. Patterns inspirants non transférables

**Pattern — [Source]** : {description du pattern observé}
Critère de blocage : {filtre bloquant parmi les 5 — ex. "filtre faisabilité : > 7j solo"}
Adaptation minimale : {version allégée qui deviendrait transférable à terme}

**Pattern — [Source]** : {description}
Critère de blocage : {critère bloquant}
Adaptation minimale : {adaptation minimale}

**Pattern — [Source]** : {description}
Critère de blocage : {critère bloquant}
Adaptation minimale : {adaptation minimale}

---

## 5. Avantages compétitifs détectés

| Dimension | Score YK | Score panel max | Delta positif | Action |
|---|---|---|---|---|
| {dim si Score YK > panel max} | — | — | +___ | Capitaliser copy · protéger moat · surveiller |

> Si aucun avantage détecté : noter "aucun avantage ce cycle" — l'absence est une information stratégique à part entière.
> Si score YK > panel max : (a) mentionner explicitement dans le copy · (b) renforcer l'actif sous-jacent · (c) ajouter alerte trimestrielle si une référence rattrape.

---

## 6. Recommandations P0/P1/P2 + délégation skill

| Priorité | Recommandation | KPI de succès | Délégation |
|---|---|---|---|
| **P0** | {pattern P0 — < 2j, réversible} | {KPI + seuil mesurable} | `frontend-best-practices` |
| **P0** | {pattern P0 bis} | {KPI} | `frontend-best-practices` |
| **P1** | {pattern P1 — 2–7j} | {KPI} | `karpathy-guidelines` + `frontend-best-practices` |
| **P2** | {pattern P2 — si bande passante disponible} | {KPI} | — |

> **Escalade Mode 7** : si pattern P0 modifie aussi le copy commercial → conflit potentiel avec `brand-storytelling-strategist` → soumettre au master-orchestrator.
> **Escalade Mode 2** : si refonte majeure d'une référence remet en cause la Gap Matrix → re-score avec `competitor-intelligence-strategist`.

---
## Notes d'actualisation

**Date benchmark** : {YYYY-MM-DD} · **Cycle suivant** : {YYYY-MM-DD} (trimestriel) · **Trigger ad-hoc** : refonte annoncée LinkedIn/Product Hunt/blog → rescore immédiat de la référence concernée.
