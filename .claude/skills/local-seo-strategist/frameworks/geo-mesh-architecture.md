# Geo Page Mesh Architecture — YK Groupe · Post-HCU Google 2024

> Complète `local-seo-strategist/SKILL.md` — usage : boussole de toute décision d'expansion ou consolidation géographique. Arrêt décisionnel < 2 minutes.
> **Mise à jour** : villes.ts contient 22 pages au 2026-05-05 (le SKILL.md documentait 7 à sa rédaction — architecture ajustée en conséquence).

---

## Principe fondateur

Ce framework construit des pages géo authentiquement utiles à des prospects auvergnats spécifiques — pas des pages optimisées pour passer un filtre Google. Les signaux comportementaux (scroll depth, temps de visite, retours, micro-conversions) que génère un contenu utile sont précisément ce que HCU récompense.

**Question test avant toute nouvelle page** : "Avons-nous quelque chose de différent et utile à dire à un prospect de [commune X] vs. un prospect de [commune Y voisine déjà couverte] ?" Si non → pas de page.

---

## Architecture à 2 niveaux

### Niveau 1 — Pages PILIERS

Page géo à couverture complète (score 3/4 sur Tableau de Maturité ci-dessous), maillage vers 3+ communes voisines, Schema.org niveau 2-3 déployé.

**3 sources d'autorité topique vérifiables obligatoires** :
- **Source A — Expérience terrain YK** : projets livrés sur cette commune ou ce bassin (secteurs nommés, volume minimum 1 projet référençable)
- **Source B — Ancrage institutionnel** : CCI locale, Chambre des métiers, cluster économique, réseau professionnel actif sur la commune (nommé dans le corps de la page)
- **Source C — Signal externe** : mention presse régionale (La Montagne, L'Éveil de la Haute-Loire, La Fourme), partenaire local nommé, ou événement local documenté (salon, forum économique, inauguration ZAE)

Ces 3 sources se documentent dans le corps de la page — pas uniquement revendiquées en frontmatter ou meta.

### Niveau 2 — Pages SATELLITES (futures)

Page légère (400-600 mots) pointant vers sa ville pilier de référence. N'ambitionne pas l'autorité topique complète — amplifie et redirige.

**Condition d'existence non négociable** : chaque satellite doit avoir **une raison d'exister au-delà du SEO** :
- Cas client documenté sur cette commune (prénom + secteur + résultat chiffré)
- Contexte économique unique à cette commune (zone artisanale, pôle de santé, implantation récente d'entreprise, marché spécialisé)
- Donnée INSEE contextualisant la spécificité du tissu économique local

Pas de page satellite avec contenu générique localisé — c'est exactement le pattern que HCU pénalise sous "scaled content abuse".

---

## Cartographie des 5 zones économiques auvergnates

### Zone 1 — Clermont métropole (~290k hab, tertiaire dominant, concurrence agences max)
**Acteurs clés** : CCI Clermont Auvergne · Clermont Auvergne Métropole · ZAE des Entrepreneurs (Gerzat) · Biopôle · La Montagne (presse régionale)
**Piliers actifs** : Clermont-Ferrand · Gerzat (siège YK) · Aubière · Chamalières · Cournon-d'Auvergne · Beaumont · Ceyrat · Royat · Pont-du-Château · Lempdes · Aulnat · Cébazat
**Satellites attribuables** : Pérignat-lès-Sarliève · Romagnat · Le Cendre · Durtol · Orcines · Nohanent

### Zone 2 — Riom / Bassin nord (~25k hab, mixte industriel/résidentiel, pôle judiciaire régional)
**Acteurs clés** : CCI Riom · Zone artisanale des Varennes · Chambre des métiers 63 · Châtel-Guyon (thermal, TPE bien-être denses)
**Piliers actifs** : Riom · Mozac
**Satellites attribuables** : Ménétrol · Enval · Châtel-Guyon

### Zone 3 — Issoire / Bassin sud (industrie aéronautique, artisanat rural, PME manufacturières)
**Acteurs clés** : CCI Issoire · Zone Nord-Est Issoire (ZONA) · tissu sous-traitance Safran/Aubert & Duval · L'Éveil de la Haute-Loire (presse)
**Piliers actifs** : Issoire · Brioude (Haute-Loire 43 — hors Puy-de-Dôme, maintenir seulement si ≥ 3 projets locaux documentés)
**Satellites attribuables** : Le Broc · Parentignat · Sauxillanges · Nonette

### Zone 4 — Thiers / Bassin est (artisanat coutellerie, e-commerce artisanal en croissance)
**Acteurs clés** : Chambre des métiers coutellerie · Musée de la Coutellerie (ancrage territorial fort) · Zone Artisanale de Thiers · CCI Thiers
**Piliers actifs** : Thiers · Billom
**Satellites attribuables** : Courpière · Peschadoires · Arlanc

### Zone 5 — Ambert / Livradois-Forez rural (faible maturité numérique → opportunité différenciatrice forte, peu de concurrents agences)
**Acteurs clés** : Parc naturel régional Livradois-Forez · Syndicat des fromagers Fourme d'Ambert IGP · La Fourme (journal local)
**Piliers actifs** : Ambert
**Satellites attribuables** : La Chaise-Dieu · Cunlhat · Olliergues · Viverols

**Villes hors-zones Puy-de-Dôme** — décision stratégique requise avant maintien ou retrait :
- **Vichy** (Allier, 03) — maintenir si ≥ 3 projets livrés avec cas clients nommés, sinon risque dilution autorité géographique
- **La Bourboule** — pertinente si projets secteur hôtellerie / thermal / bien-être documentés (vérifier villes.ts data)
- **Saint-Flour** (Cantal, 15, > 90 km de Gerzat) — escalader Master Orchestrator Mode 2 avant toute décision

---

## Protocole d'attribution satellite → pilier

**Score d'attribution /100 — seuil minimum : 60/100**

| Critère | Poids | Mesure opérationnelle |
|---|---|---|
| Distance routière < 25 km du pilier | 30% | Google Maps — distance route, pas à vol d'oiseau |
| Bassin économique commun | 30% | Même CCI de proximité OU même zone d'emploi INSEE OU même intercommunalité EPCI |
| Flux pendulaire > 15% population active | 20% | Données INSEE Mobilités professionnelles (millésime 2019+, commune par commune) |
| Volume "[service] + [commune]" > 10 req/mois | 20% | GSC impressions ÷ 30j, ou Google Keyword Planner — cadence trimestrielle |

Score ≥ 60 nécessaire mais non suffisant : la condition d'existence satellite (cas client ou contexte local ou donnée INSEE) doit être remplie simultanément.

---

## Tableau de maturité topique — Piliers actuels

**Seuil de maturité : 3/4 — à remplir lors du premier audit GSC**

| Ville pilier | (a) Contexte 200m | (b) FAQ ×6 | (c) 2 cas clients | (d) 3 liens | Score |
|---|---|---|---|---|---|
| Clermont-Ferrand | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Gerzat | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Aubière | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Chamalières | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Cournon-d'Auvergne | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Zone 1 périphérie (Beaumont, Ceyrat, Royat, Pont, Lempdes, Aulnat, Cébazat) | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Riom | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Mozac | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Issoire | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Brioude | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Thiers | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Billom | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Ambert | ⬜ | ⬜ | ⬜ | ⬜ | /4 |
| Hors-zones (Vichy, La Bourboule, Saint-Flour) | ⬜ | ⬜ | ⬜ | ⬜ | /4 |

> **Ordre de consolidation** : prioriser les villes avec le plus d'impressions GSC ET le score le plus bas — delta ROI maximal. Si toutes à 0 : Clermont-Ferrand → Gerzat en absolu (volume + siège).
> Zone 1 périphérie : audit individuel par page, regroupement ici uniquement pour lisibilité du tableau.

---

## Critère de déclenchement d'une nouvelle page pilier

**Règle non négociable** : **toutes les pages piliers existantes à 3/4 minimum avant toute nouvelle page pilier.**

Condition complémentaire : impressions GSC > 500/mois sur une requête "[service] + [commune cible]" non encore couverte par une page active.

---

## Fenêtre temporelle du moat — Impact de l'architecture pilier/satellite

| Scénario | Coût de copie concurrent estimé | Solidité |
|---|---|---|
| 22 piliers à profondeur insuffisante | 2-3 semaines | Fragile — copiable avant M+3 |
| 22 piliers à 3/4 maturité topique | 6-8 semaines | Solide — décourageant économiquement |
| 22 piliers + 15 satellites ancrés localement | 3-4 mois | Durable — cas clients non reproductibles |
| 22 piliers + 15 satellites + Schema niveaux 2-3 | 6+ mois | Structurel — barrière économique réelle |

Ce que le concurrent ne peut pas copier en 2-3 jours : les cas clients réels, les acteurs locaux nommés, les données INSEE intégrées, les signaux comportementaux accumulés (ancienneté de page, CTR historique, temps de visite moyen). Chaque couche de profondeur topique authentique multiplie le coût d'imitation.
