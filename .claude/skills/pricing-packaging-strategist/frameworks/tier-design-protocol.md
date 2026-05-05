# Tier Design Protocol — Option C Hybride · YK Groupe

> Usage : référence pour définir et réviser le périmètre des tiers Option C Hybride. Complémentaire à `SKILL.md` § Architecture Option C (paliers hypothèses) et `psychological-pricing-toolkit.md` (techniques psychologiques).

---

## 1. Périmètre des tiers Volet 1

_Le périmètre de chaque tier est ancré sur sa garantie de réactivité (délai support) — c'est la dimension que le client ressent quotidiennement, pas le nombre de services._

| Tier | Maintenance | Support | Évolutions/mois | Services additionnels |
|---|---|---|---|---|
| Essentiel | Corrective (bugs + sécurité) | J+48 | — | — |
| Pro | Préventive (proactive) | J+24 | 4h | 1 au choix (SEO récurrent OU Google Ads géré) |
| Premium | Urgence (blocage) | J+8 | 8h | SEO actif + Google Ads géré |

**Règle d'assignation :** un service entre dans un tier si (1) il délivre une valeur mesurable à cette fréquence et (2) son retrait du tier inférieur crée une frustration perceptible. Exemple : le rapport mensuel est en Essentiel car son absence rend le service invisible — les 4h d'évolutions sont en Pro car l'Essentiel n'en a pas besoin assez souvent pour les payer mensuellement.

---

## 2. Calibration post-ARPU Phase 0

Ajuster les paliers hypothèses après calcul ARPU réel des 30 récurrents (`revenue-expansion-matrix.md` Section 4) :

**ARPU réel < 150€** → clients actuels en Essentiel de fait · Pro sous-calibré.
- Action : remonter borne basse Pro à ≥ 220€ + enrichir périmètre (évolutions 4h → 5h ou rapport bi-mensuel ajouté)

**ARPU réel 180-210€** → paliers hypothèses alignés · Phase 1 peut démarrer sans modification.

**ARPU réel > 210€** → room to increase · recalibrer paliers vers le haut (+10-15%).
- Action : vérifier que les nouveaux paliers restent dans le corridor Van Westendorp TPE (`SKILL.md` Framework 1) avant de publier

**Recalibration Decoy obligatoire :** toute modification de palier entraîne une vérification du ratio Pro/Premium (`psychological-pricing-toolkit.md` Section 3).

---

## 3. Audit besoins Volet 2 — Format 45 min

_Déclencher pour tout prospect budget ≥ 600€ OU besoin multi-services — l'audit qualifie si le prospect relève effectivement du Volet 2 (≥ 800€ finalement) ou du Pro/Premium Volet 1 (zone grise 600-800€). Output : proposition chiffrée envoyée dans les 48h post-appel._

- **0-10 min — Contexte :** secteur · effectif · situation digitale actuelle (site, SEO, Ads existants ou non)
- **10-25 min — Besoins :** services prioritaires · volume estimé (KW SEO, budget Ads mensuel) · urgence business (lancement, saisonnalité)
- **25-35 min — Situation actuelle :** prestataires existants · budget mensuel envisagé · contraintes contractuelles en cours
- **35-45 min — Draft proposition :** énoncer les modules retenus + fourchette mensuelle estimée + prochaine étape (contrat annuel ou pilote 3 mois)

**Critères de qualification PME (≥ 3 sur 5 pour proposer) :**
1. Effectif ≥ 10 personnes
2. Budget déclaré ≥ 600€/mois OU CA estimé > 1M€
3. Besoin de 3 services ou plus simultanément
4. Horizon de collaboration ≥ 12 mois confirmé
5. Interlocuteur est décideur (gérant · directeur marketing · DAF)

---

## 4. Règle de révision des tiers dans le temps

**RÈGLE 1 — Modification mineure (ajout de service)**
Autorisée sans préavis client. Risque churn : nul — gain perçu pour le client. Exemple : ajout SSL gratuit ou rapport bi-mensuel à l'Essentiel.

**RÈGLE 2 — Modification majeure (retrait de service)**
Interdite sur contrats actifs · applicable aux nouveaux contrats uniquement à partir de la date de modification. Documenter dans changelog visible sur /tarifs. Risque churn : critique si appliqué rétroactivement.

**RÈGLE 3 — Augmentation tarifaire à périmètre constant**
- < 10% : préavis 60 jours · email factuel · autorisé sur renouvellement annuel
- 10-20% : préavis 90 jours · email justificatif obligatoire (inflation services, nouveaux outils)
- > 20% : refonte d'offre obligatoire · proposition individuelle client par client · ne jamais augmenter sans valeur additionnelle visible

**RÈGLE 4 — Création d'un nouveau tier intermédiaire**
Autorisée sans impact sur contrats existants. Déclencheur : test Van Westendorp terrain révèle un palier manquant entre deux tiers (ex. "Pro Plus" à 320€). Risque churn : nul.

---

## Notes d'actualisation

**Protocol établi** : 2026-05-05 · **Réviser si** : ARPU réel Phase 0 confirmé (appliquer calibration Section 2) · test Van Westendorp terrain réalisé (ajuster critères qualification PME Section 3) · décision hausse > 20% → notifier `upsell-lifecycle-strategist` pour préparer les conversations de rétention.
