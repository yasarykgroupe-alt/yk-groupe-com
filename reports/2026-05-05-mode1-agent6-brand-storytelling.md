# Audit Narratif YK Groupe — 2026-05-05
## Agent : brand-storytelling-strategist · Mode 1 Full Audit

---

## Synthèse exécutive
Le site ouvre sur le WHAT ("agence web") et non le WHY ("accompagnement durable + transformation mesurable") — structure commodité qui nuit à la distinctivité face aux concurrents CLF. L'archétype Caregiver est présent dans le body ("accompagne") mais absent du above-the-fold. 3 corrections chirurgicales suffisent pour aligner la homepage avec l'identité Caregiver/Magician validée.

---

## WHY Statement actuel vs. cible

**H1 actuel** : "Agence web Clermont-Ferrand qui génère **des résultats concrets**"
**Accroche actuelle** : "YK Groupe, votre agence digitale à Gerzat, accompagne les TPE/PME d'Auvergne : création de site internet sur mesure, référencement SEO local et campagnes Google Ads qui convertissent vraiment."

**WHY Statement défini (arbitrage Yasar 2026-05-05)** :
> "Nous accompagnons les entreprises auvergnates dans leur développement digital — en transformant leur site internet en leur meilleur commercial, avec une présence durable à leurs côtés."

**Delta** : le WHY Statement n'apparaît nulle part above-the-fold. L'accroche mentionne "accompagne" (signal Caregiver) puis liste immédiatement 3 services (WHAT) — l'ordre narratif est WHAT → HOW → WHY au lieu de WHY → HOW → WHAT.

---

## Arc narratif homepage — 5 étapes (Story Arc B2B)

| Étape | Présente | Localisation | Gap |
|---|---|---|---|
| 1 — Monde ordinaire (artisan/PME invisible) | ❌ Absente | — | Prospect ne se reconnaît pas immédiatement |
| 2 — Appel à l'aventure (urgence concurrentielle) | ❌ Absente | — | Aucun trigger "vos concurrents captent vos leads" |
| 3 — Rencontre avec le Guide (150 clients) | ✅ Présente | Stats hero (150+, 4 ans, 100%) | ✅ Fort — chiffres visibles |
| 4 — Plan de transformation (estimateur + appel) | ✅ Présente | CTAs "Devis sous 24h" | ✅ Opérationnel |
| 5 — Victoire promise (résultats durables) | ⚠️ Partielle | "résultats concrets" H1 | Trop vague — pas de résultat client chiffré |

**Score arc** : 2.5/5 — les étapes 1 et 2 manquantes = le prospect non averti ne comprend pas que le site lui parle AVANT qu'on lui propose les services.

---

## Scoring générique vs. distinctif par page

| Page | Score (1-5) | Archétype détecté | Priorité |
|---|---|---|---|
| Homepage hero | **3/5** | Caregiver latent + Magician vague | P1 — révision accroche |
| `/agence-web-clermont-ferrand/` | **2/5** | WHAT pur — liste services | P0 — restructurer |
| Template `/agence-web-[ville]/` | **2.5/5** | Caregiver local (arguments_) + WHAT (services) | P1 — enrichir WHY |
| `/tarifs/` | **3/5** | Magician (transparence prix) + Caregiver absent | P1 — ajouter présence |
| `/contact/` | **3/5** | Caregiver (sans engagement) + Magician (24h) | P2 — acceptable |

---

## Vocabulaire — Audit par page

| Page | Mots bannis / à risque | Ratio Caregiver/Magician | Action |
|---|---|---|---|
| Homepage hero | "résultats concrets" (générique) · "vraiment" (sans preuve) | 40% / 60% (Magician dominant) | Rééquilibrer 60/40 Caregiver dominant |
| CLF page | "entreprises du Puy-de-Dôme" répété 5× (mécanique) | 20% / 80% | Ajouter accompagnement + durée relation |
| Template villes | Absent des services.description | 70% / 30% (Caregiver mais sans preuve) | Ajouter 1 résultat chiffré par page |
| Tous | "100% satisfaction" (non sourcée) | — | Remplacer par "4.9/5 · 12 avis clients" |

**Note sur "100% satisfaction"** : chiffre perçu comme marketing puro. L'archétype Caregiver exige des preuves sociales authentiques — "4.9/5 sur 12 avis Google" est plus Caregiver que "100% satisfaction" sans source.

---

## Analyse des CTAs — Archétype

| CTA | Archétype | Verdict |
|---|---|---|
| "Demander un devis gratuit →" (primary) | Magician (action directe) | ✅ Correct |
| "Voir nos réalisations" (outline, poids égal) | Magician (preuve résultats) | 🟡 Poids égal = dilution (confirmé Agent 4 Fuite 3) |
| "Devis sous 24h" (chip trust strip) | Caregiver (sécurité, rapidité) | ✅ Fort |
| "Sans engagement" (chip) | Caregiver (zéro risque) | ✅ Fort |

**Gap narratif CTA** : le CTA secondaire "Voir nos réalisations" devrait être un text link (Agent 2 R1 + Agent 4 Fuite 3). En réduisant son poids visuel, on renforce le CTA Caregiver/Magician principal et on crée une hiérarchie narrative : Caregiver rassure (chips) → Magician démontre (devis).

---

## Couche 3 — Scoring générique CLF page (P0)

La page `/agence-web-clermont-ferrand/` ouvre sur : "Des services digitaux complets pour les entreprises du Puy-de-Dôme". 

Test d'interchangeabilité : cette phrase pourrait être signée par Coqpit, Goodigital ou n'importe quelle agence CLF → score **2/5**.

Correctif WHY-first :
> "Votre partenaire digital ancré à Clermont-Ferrand depuis 2022 — 150 entreprises locales accompagnées, présentes à vos côtés aussi longtemps que votre croissance le demande."

---

## Recommandations narratives P0/P1

| Priorité | Page | Recommandation | KPI de succès | Délégation |
|---|---|---|---|---|
| **P0** [Cat.1] | Homepage accroche | Inverser WHAT→WHY : placer le WHY Statement avant la liste de services dans le paragraphe sous H1. Ligne 80-85 `Hero.astro`. Effort 30min. | Score générique 3→4/5 | `frontend-best-practices` |
| **P0** [Cat.1] | Trust strip hero | "4.9/5 Google" → "4.9/5 · 12 avis clients →" avec lien GBP (coordonné Agent 2 R2). Renforcement Caregiver. Effort 15min. | Taux clic trust strip | `frontend-best-practices` |
| **P1** [Cat.2] | CLF page body | Remplacer l'intro WHAT "Des services digitaux complets" par WHY Caregiver/Magician. Nécessite validation Yasar sur le copy. | Score générique 2→4/5 | `frontend-best-practices` après validation |

> **Escalade Mode 7** : la correction P0 Hero accroche modifie la zone above-the-fold — vérifier que "Clermont-Ferrand" reste présent dans les 200 premiers mots pour préserver la densité KW (coordination `local-seo-strategist`).
