# Revenue Expansion Matrix — Framework Opérationnel YK Groupe

> Usage : outils de pilotage Phase 0 et Phase 1 de la Variante D. Appliquer séquentiellement : Section 1 (prioriser les 30 récurrents) → Section 2 (valider la maturité tier) → Section 3 (conduire et tracer l'entretien) → Section 4 (calculer l'ARPU réel). Complémentaire au SKILL.md § Framework 1.

---

## 1. Matrice de priorisation des 30 récurrents (Phase 0)

Objectif : identifier les 10-15 clients prioritaires avant les premiers entretiens upsell. Score ≥ 5 = P0.

| Critère | 0 point | 1 point | 2 points |
|---|---|---|---|
| Ancienneté | < 12 mois | 12–24 mois | ≥ 24 mois |
| Satisfaction perçue | Faible (plainte ou silence) | Moyenne (satisfait, pas de signal fort) | Élevée (recommande, revient spontanément) |
| Activité business | Stable ou déclin | Croissance modérée | Forte croissance (recrutement, nouveau local) |

**Score total sur 6 :**
- **5–6 → P0 Prioritaire** : inclure dans les 10–15 récurrents Phase 0
- **3–4 → P1 Secondaire** : upseller en Phase 1 si capacité disponible après P0
- **0–2 → Non-priorité** : exclure de Phase 1, réévaluer en Phase 2 selon segmentation

_Consigner le score dans le journal (Section 3) à chaque entretien pour traçabilité._

---

## 2. Scoring progression tiers (Phase 1)

Critères observables pour décider qu'un client est prêt à monter en tier. Pas de feeling — observables uniquement.

| Observable | Essentiel → Pro | Pro → Premium |
|---|---|---|
| Durée contrat actuel | ≥ 6 mois sans interruption | ≥ 12 mois sans interruption |
| Demandes hors périmètre | ≥ 2 demandes refusées faute de quota | ≥ 3 demandes refusées faute de quota |
| KPI positif confirmé | Trafic ou leads en hausse visible | Croissance prouvée (GA4 ou rapport mensuel) |
| Signal commercial | A mentionné YK à un tiers | A envoyé un parrainage actif |

**Règle de validation** : ≥ 2 observables sur 4 → conversation de tier justifiée. Moins de 2 → attendre M+1 et réévaluer.

---

## 3. Journal d'entretien upsell Phase 1 (tracking manuel)

Template à remplir pour chaque entretien. Source de vérité pour le compteur Phase 1.

**AVANT l'entretien (5 min)**
- Client : {nom} · Score priorisation : {N}/6 · Tier actuel : {Essentiel/Pro}
- Observables retenus pour justifier la conversation : {observable 1} · {observable 2}
- Objectif de l'appel : {montée tier / réactivation / diagnostic}

**PENDANT l'entretien (≤ 30 min)**
- Signal d'ouverture détecté : {Oui/Non} — si Non : frein principal = {prix / timing / valeur non perçue}
- Argument ayant retenu l'attention du client : {lequel}
- Objection principale : {prix / timing / pas convaincu de la valeur}

**APRÈS l'entretien (5 min)**
- Résultat : {Upsell signé / En réflexion / Refus / Report à {date}}
- Si signé : nouveau tier {Pro/Premium} · nouveau MRR client : {X}€
- Prochaine action : {date + action concrète}

**Compteur Phase 1 : ___ / 10 upsells signés** → trigger Phase 2 quand atteint 10.

_Compte uniquement : accord explicite (email ou bon de commande) + premier paiement reçu ou planifié. Les "en réflexion" ne comptent pas tant que non convertis._

---

## 4. Règles de calcul ARPU réel manuel (Phase 0)

ARPU réel = Σ(montants mensuels récurrents actifs) ÷ nombre de clients actifs

**Cas edge à traiter :**
- Client avec plusieurs services : additionner les deux montants (maintenance 150€ + SEO 300€ = 450€ pour 1 client)
- Contrat annuel payé en une fois : diviser par 12 pour l'équivalent mensuel
- Client en attente de renouvellement : exclure du calcul jusqu'à renouvellement signé

**Seuil de diagnostic Phase 0 :**
- ARPU réel < 150€ → priorité absolue à la montée en tier avant toute réactivation one-shot
- ARPU réel ≥ 180€ → Phase 1 peut démarrer en parallèle de la réactivation 120 one-shot

---

## Notes d'actualisation

**Framework établi** : 2026-05-05 · **Réviser si** : tiers redéfinis par `pricing-packaging-strategist` (mettre à jour Section 2) · ARPU cible révisé dans `north-star-canvas.md` (mettre à jour seuil Section 4) · D1 instrumenté → remplacer calcul manuel Section 4 par query D1.
