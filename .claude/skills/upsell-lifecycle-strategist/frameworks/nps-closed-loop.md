# NPS Closed Loop — Framework Opérationnel YK Groupe

> Usage : protocole complet de collecte et traitement NPS après chaque projet livré. Appliquer dans l'ordre : Section 1 (choisir le groupe A/B) → Section 2/3/4 selon le score reçu → Section 5 (mettre à jour le suivi mensuel). Complémentaire à `customer-success-lifecycle.md` § Étape Value Realization.

---

## 1. Test A/B — Choisir le trigger de collecte

Alterner les groupes projet par projet jusqu'à 20 projets livrés.

| Groupe | Trigger | Message d'amorce | Risque |
|---|---|---|---|
| A | J+14 | "Vos premiers résultats sont là — comment vous sentez-vous ?" | Note "par politesse" avant résultats réels |
| B | J+30 | "Un premier mois s'est écoulé — votre expérience en quelques mots ?" | Refroidissement émotionnel |

**Critère de décision après 20 projets** : calculer le taux de conversion en Google review public pour chaque groupe.
- Si Groupe A ≥ Groupe B → adopter J+14 définitivement
- Si parité → adopter J+14 (l'enthousiasme du lancement compense le risque de note polie)

**Tracking** : noter dans le journal upsell (`revenue-expansion-matrix.md` Section 3) : groupe assigné · score NPS reçu · Google review obtenu (Oui/Non).

---

## 2. Protocole Promoteur (score 9-10)

**Étape 1 — Réponse dans les 24h (message personnalisé)**

Structure du message — voix YK Caregiver/Magician :
- Ouverture : citer 1 élément spécifique du projet ("votre site vitrine avec la section réalisations")
- Corps : vocabulaire YK → accompagner, partenaire, confiance, durée · interdit → prestataire, artisan, révolutionnaire
- Clôture : lien Google review direct (GBP) sans friction

_Exemple de structure_ : "Merci [Prénom] pour votre [score]/10 et pour votre confiance. C'est un plaisir de vous accompagner dans la durée. Si vous souhaitez partager votre expérience, voici le lien direct : [GBP]. Un mot de votre part aide d'autres entrepreneurs à trouver un partenaire de confiance."

**Étape 2 — Parrainage (message séparé, J+3 minimum)**

Ne pas combiner avec la demande de review. Message distinct :
"Connaissez-vous un commerçant ou un chef d'entreprise qui cherche à développer sa présence en ligne ? Je serais ravi de l'accompagner avec le même sérieux."

---

## 3. Protocole Passif (score 7-8)

Ne pas demander de Google review maintenant — le score signale une satisfaction réelle mais sans enthousiasme suffisant pour un avis public convaincant.

**Réponse J+1 — accusé de réception sans sollicitation** :
"Merci [Prénom] pour votre retour. On continue à travailler pour vous accompagner au mieux. Je reviens vers vous dans quelques semaines pour faire le bilan."

**Suivi M+3 — vérification progression** :
- Si NPS estimé progressé (retours positifs intermédiaires) → basculer vers protocole Promoteur
- Si stagnation → appel 15 min pour identifier le frein non exprimé

---

## 4. Protocole Détracteur (score 0-6)

**Règle absolue : appel téléphonique dans les 48h, pas d'email.** Un email signale de la distance ; un appel signale du sérieux.

**Agenda appel (20-30 min) :**
1. (5 min) Écoute sans défense : "Qu'est-ce qui s'est passé ?" — ne pas interrompre
2. (10 min) Identification du problème précis : "Si vous deviez nommer une chose à améliorer, ce serait laquelle ?"
3. (5 min) Plan correctif si résoluble : action concrète dans les 72h + date de suivi J+14
4. (5 min) Clôture honnête si non résoluble : "Je comprends. Voici ce qu'on peut faire pour terminer proprement cette collaboration."

**Escalade** : si problème non résoluble → documenter la catégorie churn dans `churn-signal-taxonomy.md` + signal `master-orchestrator` Mode 5 si ≥ 2 cas Détracteur dans le mois.

---

## 5. Suivi mensuel NPS (J1 · 5 min)

| Indicateur | Ce mois | Cumulé M+12 |
|---|---|---|
| Promoteurs (9-10) | ___ | ___ |
| → Google reviews obtenus | ___ | ___ |
| → Parrainages transmis | ___ | ___ |
| Passifs (7-8) | ___ | ___ |
| → Passifs convertis en Promoteur M+3 | ___ | ___ |
| Détracteurs (0-6) | ___ | ___ |
| → Appels réalisés dans les 48h | ___ | ___ |
| → Résolus / Non résolus | ___ / ___ | ___ / ___ |

**Signal d'alerte** : taux Détracteur > 20% du mois → escalade `master-orchestrator` Mode 5 sans attendre.

---

## Notes d'actualisation

**Framework établi** : 2026-05-05 · **Réviser si** : test A/B tranché après 20 projets (adopter le trigger gagnant définitivement et archiver l'autre) · score Promoteur > 15 reviews Google cumulés (ajuster la stratégie parrainage) · vocabulaire YK mis à jour par `brand-storytelling-strategist` (synchroniser les templates Section 2-3).
