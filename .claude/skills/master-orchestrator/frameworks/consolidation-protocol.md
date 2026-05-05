# Consolidation Protocol — Master Orchestrator

## Objectif

Transformer N livrables d'agents spécialistes en un brief décisionnel unique, sans perte d'information critique, sans duplication, et sans ambiguïté sur les actions à mener.

---

## Les 6 étapes de consolidation

### Étape 1 — Brief standardisé aux agents

Avant d'invoquer chaque agent, le Master Orchestrator émet un brief standardisé qui cadre l'output attendu.

**Template de brief agent** :

```
## Mandat — {Nom de l'agent}

**Contexte** : {Question business qui motive l'audit · Mode d'invocation · Ce que les agents précédents ont produit}

**Périmètre de ton analyse** : {Ce que tu dois couvrir · Ce que tu NE dois PAS couvrir (déjà traité par un autre agent)}

**Format d'output attendu** :
- Maximum 5 findings classés par impact business décroissant
- Maximum 3 recommandations avec KPI de succès pour chacune
- Score de maturité stratégique : X/100 avec méthode de calcul
- Durée d'analyse recommandée : {30 min / 1h / 2h}

**Contraintes** :
- Ne pas couvrir les dimensions déléguées aux skills globaux (liste dans ton SKILL.md § Délégation)
- Formuler chaque recommandation avec : action · KPI · magnitude estimée · horizon · effort solo
- Signaler si une recommandation crée un risque de conflit avec un autre agent (indiquer lequel)
```

---

### Étape 2 — Collecte et structuration des outputs

Une fois tous les agents invoqués, collecter leurs outputs et les structurer dans une grille commune :

| Agent | Score maturité | Top Finding | Top Recommandation | Risques de conflit signalés |
|---|---|---|---|---|
| strategic-conversion-auditor | X/100 | | | |
| local-seo-strategist | X/100 | | | |
| premium-benchmark-strategist | X/100 | | | |
| brand-storytelling-strategist | X/100 | | | |
| business-analytics-strategist | X/100 | | | |
| competitor-intelligence-strategist | X/100 | | | |
| upsell-lifecycle-strategist | X/100 | | | |
| pricing-packaging-strategist | X/100 | | | |

**Score composite** = (SCA × 0.30) + (LSS × 0.20) + (BSS × 0.15) + (BAS × 0.15) + (PPS × 0.10) + (ULS × 0.10) + (PBS × 0.00 — benchmark sans pondération directe) + (CIS × 0.00 — veille sans pondération directe)

*Note* : PBS et CIS contribuent au score de façon qualitative (ils alimentent le contexte des autres agents) mais ne sont pas pondérés directement dans le score composite car leur output est contextuel.

---

### Étape 3 — Détection des conflits

Parcourir tous les outputs à la recherche de conflits :

**Définition d'un conflit** : Agent A recommande Action X ET Agent B recommande Action non-X sur la même ressource (page, budget d'attention, composant, canal, message).

**Checklist de détection** :
- [ ] Recommandations contradictoires sur la même page (ex. : simplifier vs. enrichir)
- [ ] Recommandations contradictoires sur le même canal (ex. : investir plus dans SEO local vs. réorienter vers Ads)
- [ ] Recommandations contradictoires sur l'estimateur (actif partagé SCA/PPS/ULS)
- [ ] Recommandations contradictoires sur le pricing (baisser vs. augmenter)
- [ ] Recommandations contradictoires sur le contenu (quantité vs. profondeur)
- [ ] Recommandations contradictoires sur la priorité d'audience (nouveaux clients vs. clients existants)

**Classer les conflits par magnitude** :
- **Critique** : si le conflit n'est pas résolu, les deux actions ne peuvent pas coexister
- **Significatif** : les deux actions peuvent coexister mais créent de la friction
- **Mineur** : les deux actions sont compatibles avec des ajustements mineurs

---

### Étape 4 — Résolution des conflits

Pour chaque conflit détecté, appliquer le protocole du `conflict-resolution-hierarchy.md` :

1. Identifier le type de conflit (A à H)
2. Appliquer la règle d'arbitrage correspondante
3. Quantifier l'impact des deux options si possible
4. Appliquer la Decision Matrix si la règle de type ne suffit pas
5. Documenter dans un Conflict Resolution Memo

**Critère de qualité** : un conflit est considéré comme résolu uniquement si la décision est :
- Documentée avec rationale
- Associée à un KPI qui permettra de vérifier si la décision était bonne
- Révisable si les données évoluent (horizon de réévaluation défini)

---

### Étape 5 — Synthèse priorisée

Fusionner les recommandations non-conflictuelles en une liste unique priorisée :

**Critères de priorisation** :
1. Impact business estimé (revenu, leads, LTV, NPS)
2. Effort d'implémentation solo (< 1 jour / 1-3 jours / > 3 jours)
3. Dépendances (bloquantes ou non)
4. Réversibilité (irréversible = traiter avec plus de prudence)

**Matrice Effort × Impact** :
```
         Faible Impact    Fort Impact
Faible   Ignorer          Quick Wins (P0)
effort   (backlog bas)    (traiter en premier)

Fort     Reconsidérer     Mid-term (P1/P2)
effort   (vraiment utile  (planifier avec
         ?)               jalons clairs)
```

---

### Étape 6 — Handoff aux skills globaux

Convertir les Top 5 recommandations d'implémentation en spécifications actionnables pour les skills globaux :

**Template de spécification handoff** :

```markdown
## Handoff — {Recommandation}

**Agent source** : {nom-agent}
**Priorité** : P0 / P1 / P2
**Skill global destinataire** : karpathy-guidelines / backend-best-practices / frontend-best-practices / clean-code-ts

**QUOI** (spécification stratégique) :
{Description précise de ce qui doit être changé, ajouté, ou supprimé, en termes business}

**POURQUOI** (justification business) :
{KPI impacté · Direction · Magnitude estimée · Horizon}

**Critère Go/No-Go** (karpathy-guidelines : Goal-Driven Execution) :
- Go : {condition mesurable qui indique que l'implémentation est un succès}
- No-Go : {condition qui indique qu'il faut arrêter et réévaluer}

**Contraintes** :
- Ne pas toucher : {composants / pages / données hors périmètre}
- Compatible avec : {décisions architecturales existantes à respecter}

**Horizon d'implémentation** : {Aujourd'hui / Cette semaine / Ce mois}
```

---

## Contrôles qualité du rapport consolidé

Avant de livrer le Strategic Synthesis Report, vérifier :

- [ ] Chaque finding est associé à un KPI business (pas juste un observation technique)
- [ ] Chaque recommandation a un responsable implicite (quel agent ou skill la mettra en œuvre)
- [ ] Les conflits sont tous résolus (aucune contradiction dans les recommandations finales)
- [ ] Les recommandations P0 sont vraiment exécutables en solo cette semaine
- [ ] Le rapport ne contient pas de jargon technique non traduit en impact business
- [ ] Les métriques à surveiller post-implémentation sont précises (pas "améliorer le SEO" mais "augmenter le ranking sur 'agence web Clermont-Ferrand' de position X à position Y en 90 jours")

---

## Archivage

Format d'archivage : `reports/{YYYY-MM-DD}-mode{1-7}-synthesis.md`

Chaque rapport archivé permet :
- La comparaison longitudinale (est-ce que les mêmes problèmes reviennent ?)
- L'évaluation de la qualité des prédictions (les KPI estimés se sont-ils réalisés ?)
- L'enrichissement des règles de conflict resolution (quels arbitrages étaient bons ?)

Révision mensuelle : identifier les recommandations faites il y a 90 jours et vérifier si les KPI ont évolué dans la direction prévue. Si non, ajuster les frameworks des agents concernés.
