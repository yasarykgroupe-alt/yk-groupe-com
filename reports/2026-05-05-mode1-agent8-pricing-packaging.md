# Audit Pricing & Packaging YK Groupe — 2026-05-05
## Agent : pricing-packaging-strategist · Mode 1 Full Audit

---

## Synthèse exécutive
Deux problèmes structurels coexistent : (1) le tier N3 Maintenance est absent de `/tarifs/` — première brique MRR de la Value Ladder introuvable en ligne (Agent 4 confirmé). (2) Le 590€ "Essentiel" positionné en bas de la page crée une auto-élimination des prospects PME avant le premier contact. Dépendance bloquante : ARPU réel Phase 0 manquant (Agent 7 confirmé) — aucun palier n'est définitif sans cette donnée.

**Alerte dépendance** : les paliers chiffrés ci-dessous sont des hypothèses de travail. Calibration définitive après instrumentation D1 `client_contracts` (Agent 3 R2 + Agent 7 R1).

---

## Audit grille tarifaire actuelle — Cohérence Price-Value

### Grille one-shot (création site)

| Plan | Prix actuel | Zone Van Westendorp TPE | Zone Van Westendorp PME | Verdict |
|---|---|---|---|---|
| Site vitrine Essentiel | 590€ (one-shot) | Bas "Affaire" (juste au-dessus "Trop Pas Cher" ~400€) | ⚠️ "Trop Pas Cher" PME | 🟡 Risque auto-élim. PME |
| Site vitrine Pro | 1 300€ | "Commence à être cher" TPE | "Affaire" PME | 🟢 Correct |
| E-commerce Boutique | 1 900€ | "Trop Cher" TPE | "Affaire" PME | 🟢 Correct segment PME |
| E-commerce Pro | 2 900€ | Hors zone TPE | "Commence à être cher" PME | 🟢 Correct |

### Grille récurrente

| Plan | Prix actuel | Zone Van Westendorp TPE | Verdict |
|---|---|---|---|
| SEO Essentiel | 190€/mois | "Affaire" basse | 🟡 Signal qualité faible |
| SEO Pro | 390€/mois | Limite "Affaire"/"Commence à être cher" | 🟢 Correct |
| SEO Autorité | 690€/mois | "Trop Cher" TPE | 🟢 Segment PME uniquement |
| Ads Starter | 290€/mois | "Affaire" | 🟢 Correct |
| Ads Business | 490€/mois | Limite haute "Affaire" | 🟢 Correct |

### Maintenance N3 (Value Ladder)

| Plan | Prix actuel | Zone Van Westendorp TPE | Verdict |
|---|---|---|---|
| **Maintenance Essentiel** | **ABSENT /tarifs/** | 100-150€ = "Affaire" | 🔴 **Invisible en ligne** |
| **Maintenance Pro** | **ABSENT /tarifs/** | 200-300€ = "Affaire" | 🔴 **Invisible en ligne** |

---

## Findings critiques

### Finding 1 — Tier Maintenance (N3) absent de /tarifs/ 🔴

**Impact** : la première brique MRR (100-200€/mois), la moins chère à vendre (client existant + confiance établie), est introuvable sur le site. Un client qui a fini son site N1 et qui cherche à passer en N3 ne trouve aucun tarif en ligne → doit appeler → friction = perte de 30% des prospects qui abandonnent avant l'appel (benchmark SaaS self-serve).

Coordonné avec Agent 4 Fuite 2 et Agent 7 Finding 1.

### Finding 2 — Paradoxe 590€ : auto-élimination PME 🟡

**Analyse Van Westendorp site vitrine Essentiel** :
- "Trop Pas Cher" TPE artisan estimé : < 400€
- "Affaire" TPE : 500-1 200€ → 590€ est dans la zone MAIS en position basse
- "Trop Pas Cher" PME (10-50 salariés) : < 600€ → **590€ déclenche le doute qualité pour une PME**

Un prospect PME qui lit "dès 590€" associe le tarif à une prestation de faible qualité ou à un freelance débutant (benchmark Forrester B2B Pricing 2023). Résultat : auto-élimination avant tout appel, sans feedback visible pour YK Groupe.

**Contre-argument** : le segment artisan auvergnat (cible principale) est effectivement price-sensitive — 590€ est perçu comme accessible. Le paradoxe est réel mais le 590€ n'est PAS le problème pour ce segment.

**Résolution recommandée (à valider Yasar)** : ajouter un "Volet 2 PME" explicite sur /tarifs/ avec un gateway "Budget > 1 500€ ?" → séparation visuelle des deux marchés sans changer les prix.

### Finding 3 — Ordre d'affichage anchoring inversé 🟡

**État actuel** (FALLBACK_PLANS code) : Essentiel (le moins cher) apparaît en premier à gauche. L'ancrage fait référence au PREMIER prix vu — le prospect construit son plafond mental à partir de 590€.

**Cible** : afficher Pro au centre (highlighted = ✅ correct), mais afficher le tier le plus cher (Pro ou Sur mesure pour site vitrine, Autorité pour SEO) EN PREMIER à gauche. Impact : le prospect arrive sur "Pro" perçu comme "raisonnable" vs le tier supérieur.

Chirurgical sur `PricingSection.astro` : inverser l'ordre des plans dans `FALLBACK_PLANS['site-vitrine']` et `FALLBACK_PLANS['referencement-seo']`. Effort < 30min. → `frontend-best-practices`

### Finding 4 — Option C Hybrid Volet 2 absente du site 🟡

Aucune section sur /tarifs/ ne mentionne un "sur-mesure PME" avec un seuil d'entrée explicite ≥ 1 500€. La PME qui arrive sur /tarifs/ ne voit pas de signal qui lui dit "vous n'êtes pas dans la même catégorie que l'artisan". Résultat : soit auto-élimination (590€ = pas pour moi), soit contact qualifié "contaminé" (attente de tarif artisan sur un besoin PME).

### Finding 5 — SEO Essentiel à 190€ : signal qualité ambigu 🟡

190€/mois pour du SEO positionne YK sous la barre psychologique "expertise" (benchmark agences SEO locales CLF : 250-400€/mois entry level). Un prospect SEO-averti compare 190€ à des outils SaaS (Semrush 129€/mois) et se demande quelle valeur ajoutée humaine est livrée pour 60€ de plus.

Recommandation : si la grille SEO est revue, démarrer à 249€/mois (charme conditionnel : 247€) plutôt que 190€ — reste dans "Affaire" TPE et envoie un signal qualité supérieur. **Dépendance ARPU réel Phase 0 — ne pas trancher sans cette donnée**.

---

## Recommandations

- **R1** [Cat.2] : Décision stratégique 590€ — choisir entre : (A) Maintenir 590€ + ajouter section "Volet 2 PME - Budget 1 500€+" visible sur /tarifs/ ; (B) Remonter Essentiel à 790€ + créer un "Starter 390€" pour les landing pages ultra-simples. Les deux options nécessitent la validation Yasar. **Condition préalable : ARPU réel Phase 0**.
- **R2** [Cat.2] : Ajouter tiers Maintenance (N3 Value Ladder) à /tarifs/ — Essentiel 100-150€/mois (correctif + support J+48) et Pro 200-250€/mois (préventif + J+24 + rapport mensuel). Décision Yasar sur les paliers → implémentation `frontend-best-practices` + `backend-best-practices` (admin pricing CRUD). **Condition préalable : ARPU réel Phase 0**.
- **R3** [Cat.1] : Corriger l'ordre anchoring `FALLBACK_PLANS` sur `PricingSection.astro` — inverser Essentiel/Pro/Sur-mesure → Sur-mesure/Pro/Essentiel (gauche→droite). Le plan `highlight: true` reste sur Pro = bonne position centrale. Chirurgical, effort 20min, aucun risque SEO. → `frontend-best-practices`

---

## Escalade Master Orchestrator

R1 (décision 590€) touche simultanément la page /tarifs/ (Agent 5 SEO), le copy hero (Agent 6 brand), et l'estimateur (Agent 4 CRO). Mode 2 coordination obligatoire avant implémentation si Yasar valide option B.
