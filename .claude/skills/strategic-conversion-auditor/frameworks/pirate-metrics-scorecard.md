# Pirate Metrics Scorecard — YK Groupe

> Source : Dave McClure, 500 Startups (2007, "Startup Metrics for Pirates — AARRR")
> Usage : compléter ce scorecard à chaque session d'audit conversion. Identifier l'étape avec le plus grand delta négatif (KPI actuel vs. seuil cible) — c'est la fuite à traiter en P0.

---

## Mode de lecture

Pour chaque étape, comparer la valeur mesurée à la valeur cible.
- **Vert** (≥ seuil) : étape saine, surveiller mais ne pas prioriser
- **Jaune** (80-99% du seuil) : étape en tension, surveiller activement
- **Rouge** (< 80% du seuil) : fuite avérée, traiter en P0

Manque à gagner estimé = (seuil cible - valeur actuelle) × valeur business unitaire de l'étape.

---

## A — Acquisition

**Question business** : "Est-ce que les bons prospects trouvent YK Groupe au bon moment ?"

| KPI | Source de donnée | Seuil cible | Valeur actuelle | Statut |
|---|---|---|---|---|
| CTR organique "agence web Clermont-Ferrand" | Google Search Console | > 8% | ___ | ⬜ |
| CTR moyen pages géo (37 pages) | Google Search Console | > 5% | ___ | ⬜ |
| Sessions organiques mensuelles | Cloudflare Analytics | > 500/mois | ___ | ⬜ |
| Impressions SERP sur requêtes géo cibles | Google Search Console | > 10 000/mois | ___ | ⬜ |

**Diagnostic d'escalade** : si CTR < 5% avec impressions > 5000 → problème de Title/Meta, pas de ranking. Déléguer `local-seo-strategist`.

---

## A — Activation

**Question business** : "Est-ce que les visiteurs qui arrivent font quelque chose de significatif ?"

| KPI | Source de donnée | Seuil cible | Valeur actuelle | Statut |
|---|---|---|---|---|
| Taux de complétion estimateur | D1 table `estimator_leads` vs. sessions page | > 35% | ___ | ⬜ |
| Taux de clic sur CTA primaire (page service) | Cloudflare Analytics (event) | > 8% des sessions | ___ | ⬜ |
| Taux de soumission formulaire contact/RDV | D1 ou Cloudflare | > 3% des sessions totales | ___ | ⬜ |
| Profondeur de scroll > 70% (pages services) | Cloudflare Analytics | > 40% des sessions | ___ | ⬜ |

**Diagnostic d'escalade** : si complétion estimateur < 20% → analyser par étape (quelle question provoque l'abandon). Si formulaire contact < 1% → friction technique possible → `frontend-best-practices`.

---

## R — Rétention

**Question business** : "Est-ce que les prospects qui hésitent reviennent ?"

| KPI | Source de donnée | Seuil cible | Valeur actuelle | Statut |
|---|---|---|---|---|
| Taux de retour dans les 14 jours | Cloudflare Analytics | > 15% des sessions | ___ | ⬜ |
| Taux de consultation ≥ 3 pages par session | Cloudflare Analytics | > 25% des sessions | ___ | ⬜ |
| Taux d'ouverture email de suivi estimateur | Resend dashboard | > 45% | ___ | ⬜ |

**Note** : un cycle de décision TPE/PME auvergnat est typiquement de 7-21 jours. Un retour < 14 jours signale un prospect encore en phase d'évaluation active — à identifier et relancer.

---

## R — Référence

**Question business** : "Est-ce que les 150 clients actifs génèrent des leads entrants ?"

| KPI | Source de donnée | Seuil cible | Valeur actuelle | Statut |
|---|---|---|---|---|
| Leads entrants via "Réalisé par YK Groupe" | D1 colonne `source` | ≥ 2/mois | ___ | ⬜ |
| Leads issus bouche-à-oreille déclaré | Formulaire contact (champ source) | ≥ 3/mois | ___ | ⬜ |
| Avis Google collectés dans les 30 derniers jours | Profil GBP | ≥ 2/mois | ___ | ⬜ |

**Diagnostic d'escalade** : si référence < 1 lead/mois avec 150 clients actifs → problème de lifecycle, pas de conversion. Escalader `upsell-lifecycle-strategist` (système NPS et trigger review).

---

## R — Revenu

**Question business** : "Est-ce que les leads qui entrent se transforment en projets signés ?"

| KPI | Source de donnée | Seuil cible | Valeur actuelle | Statut |
|---|---|---|---|---|
| Taux lead-to-devis | D1 (leads vs. devis envoyés) | > 60% | ___ | ⬜ |
| Taux devis-to-signé | Suivi manuel / D1 | > 40% | ___ | ⬜ |
| Valeur moyenne projet signé (ACV) | D1 ou comptabilité | > €2000 | ___ | ⬜ |
| Délai moyen lead → signature | Suivi manuel | < 21 jours | ___ | ⬜ |

**Diagnostic d'escalade** : si devis-to-signé < 25% → problème prix/promesse ou concurrence sur le devis. Escalader `pricing-packaging-strategist`. Si lead-to-devis < 40% → problème de qualification entrante, revoir le formulaire.

---

## Arbre de décision — Quelle fuite traiter en P0 ?

```
1. Acquisition Rouge ?
   → Oui : manque de trafic ou de visibilité. Escalader local-seo-strategist.
   → Non : continuer ↓

2. Activation Rouge ?
   → Oui : les visiteurs arrivent mais n'agissent pas. Auditer l'estimateur et les CTA.
   → Non : continuer ↓

3. Revenu Rouge (devis-to-signé < 25%) ?
   → Oui : problème prix/promesse ou concurrence. Escalader pricing-packaging-strategist.
   → Non : continuer ↓

4. Référence Rouge (< 1 lead/mois via réseau) ?
   → Oui : 150 clients actifs non activés comme source. Escalader upsell-lifecycle-strategist.
   → Non : continuer ↓

5. Rétention Rouge ?
   → Oui : prospects n'hésitent pas — ils abandonnent. Auditer la séquence email de suivi estimateur.
```

---

## Calcul du manque à gagner par étape

Formule : `Delta KPI × Valeur unitaire × Volume mensuel = €/mois perdus`

Exemple : complétion estimateur à 20% (seuil 35%) = 15 points de delta × 50 sessions estimateur/mois × taux lead-to-signé 30% × ACV €2500 = **€562/mois de manque à gagner sur cette seule fuite**.

Appliquer ce calcul à chaque KPI rouge pour classer les fuites par magnitude avant priorisation.
