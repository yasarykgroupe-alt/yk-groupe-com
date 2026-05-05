# Rapport CRO YK Groupe — {YYYY-MM-DD}

> À utiliser en parallèle de : `pirate-metrics-scorecard.md` (détail 18 KPIs AARRR) et `jtbd-canvas.md` (mapping segment complet).
> Ce template est auto-suffisant pour conduire et documenter un audit complet — le SKILL.md n'est pas nécessaire en session.

---

## 0. En-tête de mission

| Champ | Valeur |
|---|---|
| Date | {YYYY-MM-DD} |
| Déclencheur | {ex. complétion estimateur en baisse · leads non qualifiés · devis non signés · revue mensuelle} |
| Segment audité | {Artisan / Commerçant / Professionnel de service / Tous} |
| Sources disponibles | {D1 estimator_leads / Cloudflare Analytics / GSC / Resend dashboard / Manuel} |
| Période analysée | {30 jours / 90 jours — préciser les dates} |

---

## 1. Synthèse exécutive

> 3 lignes max. Format : Manque à gagner total estimé · Fuite principale · Action immédiate cette semaine.

**Exemple** : "Manque à gagner : €2 002/mois sur 2 fuites critiques. Fuite principale : absence de nurturing post-audit SEO (delta €1 440/mois). Action P0 cette semaine : séquence Resend 3 temps J+1/J+3/J+7 — effort < 1 jour — délégué backend-best-practices."

{Synthèse à rédiger ici — 3 lignes max}

---

## 2. Score de maturité conversion : ___/100

**Méthode** : Score partiel KPI = `min((valeur actuelle / seuil cible) × 100 , 100)`. Score global = somme des scores partiels pondérés.

| KPI | Seuil cible | Valeur actuelle | Score partiel | Poids | Score pondéré |
|---|---|---|---|---|---|
| CTR organique "agence web CLF" (GSC) | 8% | ___% | ___ | 25% | ___ |
| Complétion estimateur (D1 estimator_leads) | 35% | ___% | ___ | 25% | ___ |
| Devis-to-signé (suivi manuel) | 40% | ___% | ___ | 20% | ___ |
| Leads réseau "Réalisé par YK" (D1 source) | 2/mois | ___ | ___ | 15% | ___ |
| Retour prospects 14j (Cloudflare Analytics) | 15% | ___% | ___ | 15% | ___ |
| **Score global** | | | | **100%** | **___/100** |

Interprétation : < 40 = fondationnel · 41-60 = consolidation · 61-80 = croissance · > 80 = leadership local

---

## 3. Top 3 fuites de revenus

### Fuite 1 — {Titre bref}
**Étape AARRR** : {Acquisition / Activation / Rétention / Référence / Revenu}
**Magnitude** : {N} × {taux closing}% × ACV €{X} = **€{Y}/mois**
**Hypothèse** : {mécanisme exact — pourquoi le prospect ou client sort du tunnel à cette étape}
**Signal de validation** : {KPI mesurable + seuil d'alerte + source de donnée + horizon de mesure}
**Action** : {action concrète — délégation skill si technique}

> **Exemple** : Absence de nurturing post-audit SEO gratuit (N0→N1) — 10 audits/mois × delta conversion audit→devis 20pp × taux closing 40% × ACV €1800 = **€1440/mois** — Hypothèse : le prospect reçoit le rapport au pic de tension cognitive mais n'est pas relancé dans les 72h, l'intention refroidit avant le contact — Signal : taux contact dans les 7j post-audit < 20%, mesuré en suivi manuel ou D1 si tracking Resend implémenté — Action : séquence Resend 3 temps (J+1 commentaire audit personnalisé · J+3 cas client segment similaire · J+7 invitation entretien 30 min) → `backend-best-practices`

---

### Fuite 2 — {Titre bref}
**Étape AARRR** : ___
**Magnitude** : ___ × ___% × ACV €___ = **€___/mois**
**Hypothèse** : ___
**Signal de validation** : ___
**Action** : ___

> **Exemple** : Abandon estimateur à l'étape 3 (saisie budget) — 50 sessions estimateur/mois × delta complétion 15pp × taux closing 30% × ACV €2500 = **€562/mois** — Hypothèse : l'absence de fourchette indicative à l'étape budget crée une anxiété de surengagement — le prospect abandonne plutôt que de se dévoiler sur son budget avant d'avoir établi une relation — Signal : taux complétion étape 3 < 40% sur D1 `estimator_leads` sur 30 jours glissants — Action : ajouter texte "sites de ce profil : entre €1200 et €2800" comme ancre contextuelle à l'étape 3 → `frontend-best-practices` + `karpathy-guidelines`

---

### Fuite 3 — {Titre bref}
**Étape AARRR** : ___
**Magnitude** : ___ × ___% × €___ = **€___/mois**
**Hypothèse** : ___
**Signal de validation** : ___
**Action** : ___

> **Exemple** : Livraison site sans proposition maintenance (N1/N2→N3) — 5 sites livrés/mois × 40% non convertis = 2 contrats manqués × €250/mois × 12 mois durée moyenne = **€3000 LTV par contrat — impact MRR immédiat : €500/mois** — Hypothèse : le pic d'enthousiasme post-livraison (seul moment de consentement naturel) n'est pas instrumenté — à J+8 le client est en mode "exploitation", la résistance au coût supplémentaire reprend — Signal : ratio clients N1/N2 avec maintenance / total livraisons M-3 < 60% (suivi D1 ou manuel) — Action : checklist livraison avec proposition maintenance intégrée + email automatique J+7 "rapport santé du site" (3 alertes concrètes) → `upsell-lifecycle-strategist`

---

## 4. AARRR — Diagnostic des 5 étapes

> Détail des 18 KPIs secondaires et arbre de décision complet : `pirate-metrics-scorecard.md`

| Étape | KPI principal | Seuil | Actuel | Statut | Escalade si rouge |
|---|---|---|---|---|---|
| Acquisition | CTR organique "agence web CLF" | > 8% | ___% | ⬜ | CTR < 5% avec impressions > 5000 → `local-seo-strategist` (problème Title/Meta) |
| Activation | Complétion estimateur | > 35% | ___% | ⬜ | < 20% → analyser par étape dans D1 `estimator_leads` |
| Rétention | Retour prospects 14 jours | > 15% | ___% | ⬜ | < 10% → audit séquence email Resend post-estimateur |
| Référence | Leads via "Réalisé par YK" (D1 source) | ≥ 2/mois | ___ | ⬜ | < 1/mois → `upsell-lifecycle-strategist` (lifecycle 150 clients) |
| Revenu | Devis-to-signé | > 40% | ___% | ⬜ | < 25% → `pricing-packaging-strategist` (prix/promesse) |

Statut : ✅ ≥ seuil · ⚠️ 80-99% du seuil · 🔴 < 80% du seuil (fuite avérée, traiter en P0)

---

## 5. JTBD — Segment audité

> Mapping complet et protocole entretien 5 questions : `jtbd-canvas.md`

**Segment** : {Artisan / Commerçant / Professionnel de service}
**Job principal recruté** : {copier depuis jtbd-canvas.md — ou reformuler si trigger nouveau}
**Anxiété bloquante principale observée** : {l'anxiété la plus présente dans les interactions récentes avec ce segment}
**Trigger de décision identifié** : {ce qui a amené ces prospects à contacter YK maintenant — concurrence, Google Maps, bouche-à-oreille saturé}
**Cohérence copy / JTBD sur la page principale auditée** :
- H1 répond au job fonctionnel ? {Oui / Partiellement / Non}
- FAQ adresse les anxiétés bloquantes ? {Oui / Partiellement / Non}
- Observation principale : {1-2 lignes}

---

## 6. Recommandations P0/P1/P2

| Priorité | Action | KPI de succès | Impact MRR estimé | Effort solo | Délégation |
|---|---|---|---|---|---|
| P0 | {action — cette semaine, réversible} | {KPI mesurable + seuil} | +€___/mois | < 1j | {skill global} |
| P0 | | | +€___/mois | < 1j | |
| P1 | {action — ce mois, dépendances résolues} | | +€___/mois | 1-3j | |
| P2 | {action — ce trimestre, planification} | | +€___/mois | > 3j | |

---

## 7. Handoff aux skills globaux

| Recommandation | Skill global | Spécification QUOI | Critère Go/No-Go |
|---|---|---|---|
| {ex. Fourchette indicative étape 3 estimateur} | `frontend-best-practices` + `karpathy-guidelines` | {description précise du changement — composant, texte, comportement attendu} | Taux complétion étape 3 ≥ 40% sur 30j glissants D1 |
| {ex. Séquence Resend post-audit 3 temps} | `backend-best-practices` | {endpoints à créer, triggers (audit_completed event), contenu des 3 emails} | Taux ouverture J+1 ≥ 45% sur Resend dashboard |
| {Recommandation 3} | | | |
