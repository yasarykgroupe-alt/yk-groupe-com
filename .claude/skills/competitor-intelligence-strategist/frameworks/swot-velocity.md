# SWOT Velocity — Framework Opérationnel YK Groupe

> Usage : compléter la Section 2 SWOT Velocity du `competitive-brief` à chaque J1. Appliquer après le scan GBP+site des 5 concurrents. Source de vérité pour la classification Rouge/Jaune/Vert par concurrent et la règle d'escalade panel.

---

## 1. Principe

Le SWOT statique répond à "où en est le concurrent ?". Le SWOT Velocity répond à "dans quelle direction, à quelle vitesse ?". Une faiblesse concurrente qui s'améliore vite est plus dangereuse qu'une force qui stagne — le framework rend ce vecteur mesurable et reproductible entre chaque brief bimensuel.

---

## 2. Les 7 Dimensions SWOT canoniques

Dimensions calibrées pour une agence web locale — cohérentes avec `signal-taxonomy.md`.

| # | Dimension | Observable concret | Signal |
|---|---|---|---|
| D1 | GBP activité | Nouveaux avis ou photos depuis T-1 | Jaune |
| D2 | Outil devis/estimateur | Formulaire devis instantané ou calculateur en ligne | Rouge |
| D3 | Pricing récurrent | Maintenance/SEO géré affiché sous seuil YK | Rouge |
| D4 | Témoignages segment YK | Nouveau cas client artisan/commerçant/TPE publié | Jaune |
| D5 | Pages géographiques | Nouvelle page ville ciblant communes YK indexée | Jaune |
| D6 | Recrutement commercial | Offre emploi commercial ou chef de projet publiée | Rouge |
| D7 | Positionnement narratif | Changement slogan/H1/promesse ou archétype de marque | Jaune |

---

## 3. Grille de scoring vélocité — 0 / 1 / 2

| Score | Définition | Critère observable |
|---|---|---|
| 0 | Stable | Aucun changement détectable vs brief T-1 |
| 1 | Changement observé | 1 signal nouveau apparu en < 30 jours |
| 2 | Changement rapide | ≥ 2 signaux en < 30 jours, OU signal Rouge confirmé |

Score maximum par concurrent : **14** (7 dimensions × 2).

---

## 4. Seuils — Velocity Score → Signal

| Score / concurrent | Signal | Action |
|---|---|---|
| 0–3 | 🟢 Vert | Revue trimestrielle uniquement |
| 4–7 | 🟡 Jaune | Action planifiée dans le cycle suivant (< 30j) |
| 8–14 | 🔴 Rouge | Réponse stratégique < 72h |

**Règle panel :** ≥ 2 concurrents simultanément en Rouge → escalade `master-orchestrator` Mode 3 (veille hebdo).

---

## 5. Protocole J1 — Remplir SWOT Velocity en 10 min

_Pré-requis : ouvrir `competitive-brief-YYYY-MM-DD.md` du cycle T-1. Si premier cycle : scorer 0 partout — la baseline est établie ce cycle._

**ÉTAPE 1 (3 min) — Comparer chaque concurrent au brief T-1**
- Lire la section SWOT Velocity du brief précédent.
- Pour chaque concurrent : noter mentalement "changement détecté" ou "stable".

**ÉTAPE 2 (4 min) — Scorer la vélocité par dimension**
- Pour chaque D1–D7 × concurrent : appliquer la grille 0/1/2.
- 0 = stable · 1 = changement observé · 2 = changement rapide (≥ 2 signaux)

**ÉTAPE 3 (2 min) — Calculer le velocity score total**
- Sommer les scores par concurrent (max 14).
- Appliquer la table Section 4 : score ≥ 8 → Rouge · 4–7 → Jaune · ≤ 3 → Vert.

**ÉTAPE 4 (1 min) — Documenter dans le brief**
- Remplir la Section 2 SWOT Velocity du `competitive-brief` en cours.
- Si ≥ 2 concurrents Rouge → escalade `master-orchestrator` Mode 3, noter Section 4 Recommandations.

_Si le protocole excède 10 min : réduire aux 5 dimensions core (D1, D2, D3, D4, D6). D5 et D7 passent en revue trimestrielle._

---

## Notes d'actualisation

**Framework établi** : 2026-05-05 · **Réviser si** : nouveau service YK lancé (nouvelle dimension à ajouter) · expansion panel à M+6 (adapter score max si > 5 concurrents) · signal D1–D7 récurrent non capturé (→ ajouter D8, mise à jour score max).
