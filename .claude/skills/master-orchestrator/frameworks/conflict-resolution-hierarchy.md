# Conflict Resolution Hierarchy — Master Orchestrator

## Principe fondamental

Un conflit entre agents n'est pas un problème — c'est une information. Il indique qu'une ressource (page, budget, attention, composant) est disputée entre deux priorités légitimes. L'arbitrage n'est pas un jugement sur la qualité des agents, mais un alignement sur les priorités business du moment.

**Règle d'or** : toujours documenter le rationale. Un conflit résolu sans trace écrite se répète.

---

## Decision Matrix (rappel depuis SKILL.md)

```
N1. Impact Business > N2. Cohérence Stratégique > N3. Faisabilité Solo > N4. Esthétique
Tiebreaker ultime : Réversible > Irréversible
```

---

## Conflits connus et règles d'arbitrage par type

### Type A — Volume vs. Qualité de Contenu

**Exemple** : `local-seo-strategist` recommande d'ajouter 5 nouvelles pages géo · `brand-storytelling-strategist` dit que la marque se dilue avec trop de pages génériques.

**Règle d'arbitrage** :
1. Vérifier si les 7 pages géo existantes ont atteint leur score d'autorité topique cible (défini dans `local-seo-strategist/frameworks/geo-mesh-architecture.md`)
2. Si NON : brand-storytelling-strategist gagne — profondeur d'abord, expansion ensuite (aligné avec l'ajustement HCU post-2024)
3. Si OUI : local-seo-strategist gagne avec la contrainte que chaque nouvelle page passe le test de différenciation minimum
4. Décision : **jamais de nouvelles pages avant que les existantes soient topiquement profondes**

**Critère d'application N2** : La profondeur thématique protège le positionnement premium YK (expertise démontrée > présence territoriale large).

---

### Type B — Agressivité Tarifaire vs. Positionnement Premium

**Exemple** : `pricing-packaging-strategist` recommande de baisser l'entrée de gamme à €799 pour capturer plus de leads · `brand-storytelling-strategist` dit que ce prix envoie un signal de qualité contradictoire avec le positionnement premium.

**Règle d'arbitrage** :
1. Quantifier l'impact estimé : combien de leads supplémentaires à €799 vs. perte de marge par lead vs. risque de déqualification de prospects premium
2. Si la valeur LTV des prospects €799 < LTV des prospects au prix actuel → brand-storytelling-strategist gagne
3. Si €799 ouvre un segment nouveau non-cannibalisant (ex. : micro-entreprises < 3 ans) → évaluer la création d'une marque ou offre distincte (ne pas diluer YK Groupe principal)
4. Décision : **ne jamais baisser le prix pour "générer du volume" sur la marque principale**

**Exception documentée** : un produit d'entrée (checklist SEO, audit express) peut être proposé à bas prix s'il est clairement séparé de l'offre principale et n'est pas présenté comme le premier tier de YK Groupe.

---

### Type C — Expansion Géographique vs. Profondeur Locale

**Exemple** : `local-seo-strategist` veut créer des pages pour Riom et Issoire · `business-analytics-strategist` dit que les pages existantes n'ont pas assez de trafic pour justifier l'expansion.

**Règle d'arbitrage** :
1. Appliquer le critère de déclenchement geo-mesh (défini dans `geo-mesh-architecture.md`) : volume de recherche minimum, score de compétition du SERP local
2. Vérifier le trafic organique actuel des 7 pages existantes : si < X sessions/mois/page (seuil à définir dans analytics), l'expansion est prématurée
3. Si les pages existantes performent ET que les nouvelles villes passent le filtre critère → expansion validée
4. Décision : **l'expansion géographique est conditionnée à la performance des pages existantes**

---

### Type D — Optimisation Conversion vs. Intégrité de Marque

**Exemple** : `strategic-conversion-auditor` veut simplifier le formulaire de contact (moins de champs = plus de soumissions) · `brand-storytelling-strategist` dit que le formulaire détaillé filtre les prospects qualifiés et renforce la perception d'expertise.

**Règle d'arbitrage** :
1. Analyser la qualité actuelle des leads (ratio devis signés / demandes reçues)
2. Si ratio > 60% : le filtrage fonctionne — brand-storytelling-strategist gagne, le formulaire est un asset, pas un obstacle
3. Si ratio < 30% : le formulaire ne filtre pas des prospects non-qualifiés, il filtre des prospects qualifiés frileux — conversion-auditor gagne, simplifier
4. Entre 30-60% : A/B test recommandé (version simplifiée vs. actuelle) sur 30 jours avant décision

---

### Type E — Investissement SEO vs. Investissement Conversion

**Exemple** : `local-seo-strategist` recommande de créer 3 articles de blog optimisés SEO pour capturer du trafic informationnel · `strategic-conversion-auditor` dit que le même effort investi à améliorer les pages de services (déjà classées) génèrerait plus de revenus à court terme.

**Règle d'arbitrage** :
1. Appliquer la matrice Horizon McKinsey :
   - H1 (protéger existant) : optimiser les pages déjà classées = **priorité systématique**
   - H2 (croître) : nouveaux articles SEO = **priorité secondaire**
2. Si les pages de services actuelles ont un taux de conversion < benchmark (< 3% de demandes de devis par visiteur), H1 d'abord
3. Si les pages sont déjà optimisées, H2 via contenu blog est légitime
4. Décision : **ne jamais sacrifier H1 pour H2 quand les ressources sont limitées (solo)**

---

### Type F — Upsell Immédiat vs. Fidélisation Long Terme

**Exemple** : `upsell-lifecycle-strategist` veut relancer 50 anciens clients avec une offre maintenance · `business-analytics-strategist` dit que contacter des clients sans avoir mesuré leur NPS risque de relancer des Détracteurs et générer du bad buzz.

**Règle d'arbitrage** :
1. Segmenter les 50 clients par dernier signal d'interaction (date de dernier contact, avis Google existant, participation à une mise à jour)
2. Ne relancer QUE les clients avec signal positif ou neutre dans les 12 derniers mois
3. Déployer d'abord le système de mesure NPS (14-30 jours) avant toute campagne de masse
4. Décision : **mesurer avant de relancer, segmenter par signal de satisfaction**

---

### Type G — Charm Pricing vs. Cohérence Premium

**Exemple** : `pricing-packaging-strategist` propose €297/mois pour la maintenance · `brand-storytelling-strategist` dit que les prix en ".97" sont perçus comme du low-cost et contredisent le positionnement premium.

**Règle d'arbitrage** (intégrant l'ajustement validé) :
1. **Règle fixe** : le charm pricing (€297, €497) est interdit sur les prix de site web et projets digitaux
2. **Exception conditionnelle** : applicable uniquement sur les produits récurrents de très bas ticket (< €100/mois) où le marché local utilise cette pratique et où l'acheteur compare ligne à ligne
3. Test : "Est-ce que Theodo ou Webflow utiliseraient ce prix ?" Si non, YK Groupe ne l'utilise pas
4. Décision : **arrondir au dizaine supérieure sauf exception documentée**

---

### Type H — Rapidité d'Exécution vs. Qualité Stratégique

**Exemple** : Un signal concurrentiel Rouge détecté par `competitor-intelligence-strategist` pousse à agir vite · `karpathy-guidelines` (Think Before Coding) dit de ne pas réagir avant d'avoir un plan solide.

**Règle d'arbitrage** :
1. Distinguer les actions réversibles des irréversibles
2. Actions réversibles (publication article, modification copy) : agir vite, ajuster après si nécessaire
3. Actions irréversibles (changement de prix publié, refonte d'offre, abandon de canal) : prendre 48h minimum pour réfléchir, même face à un signal Rouge
4. Décision : **la vitesse d'exécution est un avantage uniquement sur les actions réversibles**

---

## Protocole de documentation des arbitrages

Pour chaque conflit résolu, rédiger un Conflict Resolution Memo :

```markdown
## Conflict Resolution Memo — {Date}

### Conflit
Agent A : `{nom-agent}` recommandait `{action X}`
Agent B : `{nom-agent}` recommandait `{action Y}`
Ressource disputée : `{page / budget / composant / canal}`

### Analyse
Impact estimé de X : {KPI} {direction} {magnitude} sur {horizon}
Impact estimé de Y : {KPI} {direction} {magnitude} sur {horizon}

### Critère d'arbitrage appliqué
Niveau Decision Matrix : N{1/2/3/4}
Rationale : {2 phrases expliquant pourquoi ce critère s'applique ici}

### Décision
Action retenue : {X ou Y ou compromise}
Conditions : {si applicable — conditions de révision}

### Capitalisation
Type de conflit : {A/B/C/D/E/F/G/H}
Nouvelle règle générale ? {oui/non — si oui, ajouter à ce fichier}
```

---

## Conflits hors matrice

Si un conflit ne correspond à aucun des types A-H :
1. Appliquer mécaniquement la Decision Matrix N1→N4
2. Documenter le conflit comme nouveau type (Type I, J, etc.)
3. Formuler une règle générale pour les cas futurs similaires
4. Ajouter à ce fichier pour enrichissement continu

Le Master Orchestrator est un système vivant : chaque arbitrage réel enrichit les règles pour les arbitrages futurs.
