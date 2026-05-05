# Matrice d'invocation des agents — Master Orchestrator

## Légende
- **M** = Obligatoire (Mandatory) — toujours invoquer pour ce scénario
- **C** = Conditionnel — invoquer si signal présent (condition précisée)
- **O** = Optionnel — invoquer pour profondeur supplémentaire
- **—** = Non pertinent pour ce scénario

## Agents disponibles

**Agents stratégiques spécialistes** :
1. `SCA` — strategic-conversion-auditor
2. `LSS` — local-seo-strategist
3. `PBS` — premium-benchmark-strategist
4. `BSS` — brand-storytelling-strategist
5. `BAS` — business-analytics-strategist
6. `CIS` — competitor-intelligence-strategist
7. `ULS` — upsell-lifecycle-strategist
8. `PPS` — pricing-packaging-strategist

**Skills globaux** :
9. `KAR` — karpathy-guidelines
10. `BAC` — backend-best-practices
11. `FRO` — frontend-best-practices
12. `CTS` — clean-code-ts

## Matrice 15 scénarios × 12 agents

| # | Scénario Business | SCA | LSS | PBS | BSS | BAS | CIS | ULS | PPS | KAR | BAC | FRO | CTS | Agent Lead | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Taux de conversion en baisse depuis 3 mois | M | — | O | M | M | — | — | C | C | — | C | — | SCA | Targeted Brief |
| 2 | Attaquer le marché de Riom agressivement | — | M | — | C | — | M | — | — | C | — | C | C | LSS | Local SEO Brief |
| 3 | Augmenter les prix sans perdre de clients | M | — | C | M | — | M | M | M | — | — | C | — | PPS | Pricing Grid Reco |
| 4 | Relancer 150 anciens clients pour récurrents | — | — | — | M | M | — | M | C | C | M | C | M | ULS | Upsell Pipeline P90 |
| 5 | Site absent du local pack Google | — | M | — | — | — | M | — | — | — | — | M | — | LSS | Local SEO Brief |
| 6 | Comparer qualité site vs. Theodo ou Niji | M | — | M | M | — | — | — | — | — | — | C | — | PBS | Benchmark Report |
| 7 | Créer une nouvelle offre maintenance | — | — | C | M | — | M | M | M | — | C | C | — | PPS | Pricing + Lifecycle Plan |
| 8 | Concurrent lance campagne Ads agressive | M | C | — | — | — | M | — | M | — | — | C | — | CIS | Competitive Brief + Réponse |
| 9 | Lancer page /hebergement-web | M | C | O | M | — | C | — | M | M | — | M | — | Orchestrateur Mode 4 | Launch Checklist |
| 10 | Marque pas assez distinctive | — | — | M | M | — | M | — | — | — | — | C | — | BSS | Brand Voice Audit |
| 11 | Construire tableau de bord KPIs | M | — | — | — | M | — | M | — | C | M | C | M | BAS | Analytics Audit |
| 12 | Valider cohérence grille tarifaire | M | — | C | — | — | M | — | M | — | — | — | — | PPS | Pricing Grid Audit |
| 13 | Pas assez d'avis Google | — | — | — | M | M | — | M | — | — | C | C | — | ULS | NPS System Design |
| 14 | Revue stratégique mensuelle complète | M | M | M | M | M | M | M | M | M | C | C | C | Orchestrateur Mode 1 | Full Synthesis Report |
| 15 | Objectif 300k€ ARR — par où commencer | M | — | — | — | M | — | M | M | M | — | — | — | Orchestrateur Mode 2 | Growth Roadmap |

## Conditions pour les invocations conditionnelles

### SCA (strategic-conversion-auditor)
- **C dans scénario 3** : si le taux de conversion actuel de l'estimateur est < 15%
- **C dans scénario 8** : si la campagne adverse cible les mêmes mots-clés que les pages de conversion YK
- **M dans scénario 9** : toujours — toute nouvelle page nécessite un audit tunnel avant lancement

### LSS (local-seo-strategist)
- **C dans scénario 2** : invoquer pour audit GBP et signaux locaux Riom spécifiquement
- **C dans scénario 8** : si le concurrent attaque via SEO local (nouveaux contenus géo-localisés détectés)
- **C dans scénario 9** : si la page hébergement-web cible une zone géographique spécifique (Clermont-Ferrand, Auvergne)

### PBS (premium-benchmark-strategist)
- **O dans scénario 1** : si la baisse de conversion semble liée à une perte de positionnement premium
- **C dans scénario 3** : si l'argumentation de justification de prix nécessite de se positionner vs. agences premium
- **C dans scénario 7** : pour benchmarker le prix de la maintenance vs. panel de référence

### BSS (brand-storytelling-strategist)
- **C dans scénario 2** : si la page Riom manque de différenciation narrative (vs. copie générique)
- **C dans scénario 9** : toujours recommandé — chaque page de service doit avoir un arc narratif cohérent

### BAS (business-analytics-strategist)
- **C dans scénario 9** : si des objectifs de performance mesurables doivent être définis avant lancement

### CIS (competitor-intelligence-strategist)
- **C dans scénario 9** : si des concurrents ont déjà une page hébergement-web avec du trafic significatif
- **C dans scénario 12** : toujours — les données pricing concurrents fraîches sont une entrée obligatoire de tout audit tarifaire

### PPS (pricing-packaging-strategist)
- **C dans scénario 1** : si des données suggèrent que le prix est perçu comme un frein dans le tunnel
- **C dans scénario 4** : pour définir le pricing des offres upsell dans la séquence de relance

### KAR (karpathy-guidelines)
- **C dans scénario 1** : si des implémentations CRO sont planifiées dans la foulée de l'audit
- **C dans scénario 3** : pour planifier les changements de page pricing sans perturber l'existant
- **M dans scénario 14** : toujours — audit complet génère une liste d'implémentations qui nécessitent Think Before Coding

### BAC (backend-best-practices)
- **C dans scénario 1** : si l'estimateur ou le formulaire de contact sont identifiés comme points de friction
- **C dans scénario 9** : si la page hébergement-web nécessite une API (calculateur, formulaire spécifique)

### FRO (frontend-best-practices)
- **C dans scénario 1** : pour l'audit des performances techniques des pages de conversion
- **C dans scénario 3** : pour la refonte de la page pricing (implémentation Astro)
- **M dans scénario 5** : Schema.org LocalBusiness, meta tags locaux — audit technique obligatoire
- **C dans scénario 9** : toujours — checklist de lancement frontend avant mise en ligne

### CTS (clean-code-ts)
- **C dans scénario 4** : si de nouvelles interfaces TypeScript sont nécessaires pour le système de lifecycle clients
- **C dans scénario 11** : pour les types du système de dashboard KPIs

## Règles de séquencement

### Dépendances en amont
Ces agents doivent être invoqués AVANT les agents qui en dépendent :
- `CIS` → `PBS` (le benchmark nécessite le contexte concurrentiel)
- `BAS` → `SCA` (l'audit conversion nécessite des données analytics fiables)
- `SCA` → `PPS` (le pricing doit connaître les fuites de conversion par segment de prix)
- `SCA` → `ULS` (le lifecycle doit connaître les barrières à la conversion initiale)

### Agents sans dépendances (invocables en premier)
- `CIS` — travaille sur données externes (web_search)
- `BAS` — travaille sur données internes existantes (D1, Cloudflare Analytics)
- `BSS` — travaille sur le corpus de contenu existant

### Agents qui partagent des actifs communs (coordination requise)
L'estimateur (`/estimer-mon-projet`) est un actif partagé entre `SCA`, `PPS`, et `ULS`.
**Protocole** : toute recommandation de modification de l'estimateur remonte au Master Orchestrator pour coordination avant implémentation. Ne jamais traiter ces recommandations de façon indépendante.

## Mise à jour de la matrice

Après chaque nouveau scénario business non couvert par ces 15 lignes :
1. Identifier l'agent lead et les agents support
2. Documenter les conditions des invocations C
3. Ajouter la ligne à la matrice
4. Mettre à jour `INVOCATION_PLAYBOOKS.md` avec le nouveau scénario
