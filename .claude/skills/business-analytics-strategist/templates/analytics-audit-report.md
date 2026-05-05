# Analytics Audit YK Groupe — {YYYY-MM}

> Usage : remplir lors de chaque revue mensuelle J1. Auto-suffisant pour le pilotage — seuils d'alerte intégrés. Archiver sous `analytics-audit-YYYY-MM.md`. Référence si besoin : `north-star-canvas.md` (seuils) · `funnel-measurement-protocol.md` (sources) · `attribution-model-selector.md` (modèles).

---

## Synthèse exécutive — {YYYY-MM} (3 lignes max)

NSM MRR : {X}k€ / 12,5k€ cible — {écart%}. Active Customers : {N}/60 cible. Concentration : top 5 = {X}% du MRR. Signal critique : {1 phrase · action P0 à engager cette semaine}.

> **Exemple pré-rempli** (supprimer après le premier audit réel) :
> NSM MRR : 6,2k€/12,5k€ cible — 50% du chemin parcouru en 18 mois. Active Customers : 38/60 (+8 vs baseline 30). Concentration : top 5 = 42% du MRR. Signal critique : 3 entretiens upsell réalisés au lieu de 5-7 cibles → P0 caler 4 entretiens en {mois suivant}.

---

## NSM Dashboard

| Métrique | Valeur actuelle | Cible M+12 | Tendance | Signal |
|---|---|---|---|---|
| MRR | ___€ | 12 500€ | ↑/→/↓ | 🟢/🟡/🔴 |
| Active Customers | ___ | 60 | ↑/→/↓ | 🟢/🟡/🔴 |
| ARPU récurrent | ___€ | 208€ | ↑/→/↓ | 🟢/🟡/🔴 |
| Entretiens upsell/mois | ___ | 5-7 | ↑/→/↓ | 🟢/🟡/🔴 |
| Taux conversion upsell | ___% | 50% | ↑/→/↓ | 🟢/🟡/🔴 |

---

## Drivers monitoring — Seuils vert / orange / rouge

| Driver | Valeur actuelle | Seuil vert | Seuil orange | Seuil rouge |
|---|---|---|---|---|
| Entretiens upsell/mois | ___ | ≥ 6 | 4-5 | < 4 |
| Taux conversion upsell | ___% | ≥ 50% | 35-49% | < 35% |
| Active Customers | ___ | ≥ 35 | 28-34 | < 25 |
| Churn mensuel | ___% | < 2% | 2-4% | > 4% |
| ARPU récurrent | ___€ | ≥ 208€ | 180-207€ | < 180€ |

Score drivers : ___/5 verts · **P0 si ≥ 2 drivers simultanément en rouge** → Section Escalades.

---

## Vanity vs. Actionable — État du mois

**Métriques VANITY à ne pas reporter :**
- Visiteurs uniques/mois — trafic sans conversion = décoratif
- Taux de rebond global — trop agrégé pour déclencher une action

**Métriques ACTIONABLES instrumentées ce mois :**
- MRR : {valeur — source D1 ou calcul manuel Σ(panier × clients actifs)}
- Active Customers Maintained : {valeur — D1 ou liste manuelle récurrents}
- Entretiens upsell/mois : {valeur — journal personnel}

**Métriques ACTIONABLES à instrumenter (backlog) :**
- P0 : `lead_source` D1 (first-touch attribution) — non instrumenté
- P1 : event log touchpoints multi-étapes (linéaire/time-decay) — non instrumenté

---

## Attribution — Touchpoints dominants ce mois

| Dimension | Modèle utilisé | Canal dominant | Confiance |
|---|---|---|---|
| Acquisition (d'où viennent les leads ?) | First-touch | ___ | Haute / Basse (P1 non instrumenté) |
| Conversion (qu'est-ce qui a fait signer ?) | Last-touch | ___ | Haute / Basse |

---

## Recommandations P0/P1/P2

| Priorité | Action | KPI de succès | Délégation |
|---|---|---|---|
| **P0** | {action immédiate — cette semaine} | {KPI mesurable} | {agent ou skill} |
| **P1** | {action dans le mois} | {KPI mesurable} | {agent ou skill} |
| **P2** | {action dans le trimestre} | {KPI mesurable} | {agent ou skill} |

---

## Escalades identifiées

| Trigger détecté | Agent | Mode | Action |
|---|---|---|---|
| MRR↑ + Active Customers↓ simultanément | `upsell-lifecycle-strategist` | Mode 2 Orchestrator | Audit churn immédiat |
| ≥ 2 drivers rouge simultanément | `master-orchestrator` | Mode 2 | Révision stratégie upsell |

Escalades actives ce mois : {Oui/Non — nommer les triggers actifs si Oui}

---

## Notes d'utilisation

**Template établi** : 2026-05-05 · **Cadence** : J1 de chaque mois · **Archivage** : `analytics-audit-YYYY-MM.md` · Supprimer l'exemple pré-rempli Section 1 dès le premier audit réel complété.
