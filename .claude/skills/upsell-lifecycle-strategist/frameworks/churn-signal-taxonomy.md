# Churn Signal Taxonomy — 20 Signaux Agence Web YK Groupe

> Usage : référence de classification à chaque revue mensuelle J1 et à chaque interaction client inhabituelle. Chaque signal est observable sans analytics avancé — ce qu'on voit dans les emails, les comportements, les échanges. Aucun signal "decreased engagement" générique. Protocole de scoring en fin de document.

---

## Catégorie C — Comportements client (C01-C05)

**C01 — Ne transmet plus ses visuels / contenus pour mise à jour** 🟡
_Observable : 0 réponse à la demande de contenu sur 3 semaines consécutives._ → _Action : appel 10 min "avez-vous des contraintes en ce moment ?"_

**C02 — Refuse les mises à jour techniques proposées** 🟢
_Observable : 2+ refus de security patch ou upgrade CMS sur 3 mois._ → _Action : expliquer l'impact sécurité + documenter le refus par email_

**C03 — Aucune réponse au rapport mensuel depuis 60 jours** 🟡
_Observable : 0 accusé de réception sur les 2 derniers rapports envoyés._ → _Action : appel pour vérifier canal email + reformater le rapport si nécessaire_

**C04 — Demande l'export de ses données ou accès au code source** 🔴
_Observable : message explicite "je voudrais récupérer mes fichiers / mon accès"._ → _Action : appel diagnostic dans les 24h pour comprendre l'intention avant tout transfert_

**C05 — Mentionne avoir reçu une offre ou comparé avec d'autres prestataires** 🟡
_Observable : "j'ai reçu un devis", "j'ai comparé avec une autre agence", "un freelance m'a contacté"._ → _Action : appel 20 min évaluation satisfaction + reformulation de la valeur YK_

---

## Catégorie B — Signaux business client (B01-B05)

**B01 — Ne renouvelle pas son nom de domaine via YK** 🟡
_Observable : alerte renouvellement ignorée + domaine expiré ou transféré sans contact préalable._ → _Action : appel d'urgence + proposition de reprise en main_

**B02 — Lance une présence digitale sans consulter YK** 🟡
_Observable : nouvelle page Facebook/Instagram business créée sans brief YK ni mention._ → _Action : féliciter + proposer d'aligner la stratégie avec le site existant_

**B03 — A publié un nouveau site en parallèle (Wix/Squarespace/autre)** 🔴
_Observable : nouveau domaine ou sous-domaine découvert avec une technologie tierce._ → _Action : appel 24h pour identifier le besoin non adressé par YK_

**B04 — Activité business du client en baisse visible** 🟡
_Observable : baisse avis Google + fermeture partielle mentionnée + réduction publications sociales._ → _Action : appel de soutien + adapter l'offre à la situation (réduction scope si nécessaire)_

**B05 — Recrutement d'un profil digital interne** 🟡
_Observable : offre emploi "community manager" / "chargé de communication digitale" sur LinkedIn ou Indeed._ → _Action : appel pour définir la complémentarité YK + profil interne_

---

## Catégorie F — Signaux financiers (F01-F05)

**F01 — Retard de paiement récurrent > 15 jours** 🟡
_Observable : 2 factures sur 3 payées après J+15 sur les 3 derniers mois._ → _Action : appel courtois + proposition prélèvement automatique_

**F02 — Demande de réduction tarifaire au renouvellement** 🟡
_Observable : "c'est trop cher pour ce que j'en tire" ou contre-proposition < tarif actuel._ → _Action : audit valeur délivrée (KPIs 12 mois) + reformulation argumentaire avant toute négociation_

**F03 — Refus d'un upgrade tier sans explication** 🟡
_Observable : proposition Pro/Premium rejetée sans retour explicite dans les 7 jours._ → _Action : email de suivi "qu'est-ce qui ferait sens pour vous ?" + écoute avant relance_

**F04 — Demande de pause ou suspension du contrat** 🔴
_Observable : "on va peut-être mettre en pause quelques mois", "on réévalue notre budget"._ → _Action : appel 24h + présenter alternatives (réduction scope vs pause vs arrêt propre)_

**F05 — Renégociation des conditions générales de prestation** 🟢
_Observable : demande de modification des délais, périmètre ou clauses contractuelles._ → _Action : écouter + documenter + ne rien signer dans les 48h sans analyse des implications_

---

## Catégorie R — Signaux relationnels (R01-R05)

**R01 — Délai de réponse passé de < 24h à > 7 jours** 🟢
_Observable : moyenne de réponse calculée sur les 3 derniers échanges email > 7 jours._ → _Action : relance légère + vérifier si problème de réception ou de canal_

**R02 — Ton des échanges devenu transactionnel** 🟢
_Observable : emails réduits à des réponses sèches sans formule, absence de chaleur habituelle._ → _Action : appel informel "comment ça va ?" sans agenda commercial_

**R03 — Annulations répétées de RDV** 🔴
_Observable : 3 RDV annulés ou déplacés en 2 mois sans replanification dans les 72h._ → _Action : appel court "je voulais prendre des nouvelles" sans mentionner les annulations_

**R04 — Interlocuteur principal remplacé sans préavis** 🟡
_Observable : email reçu d'un nouveau contact (RH, successeur) sans briefing de transition._ → _Action : appel de bienvenue + reset proactif de la relation avec le nouveau contact_

**R05 — Demande de références de prestataires alternatifs** 🔴
_Observable : "vous connaissez un freelance qui fait X ?" ou "qui d'autre pourrait nous aider avec Y ?"._ → _Action : appel 24h pour identifier le besoin non couvert + réponse avant qu'un concurrent soit contacté_

---

## Protocole de scoring churn

Compter les signaux actifs ce mois parmi les 20 ci-dessus :

| Seuil | Signal | Action |
|---|---|---|
| ≥ 2 Rouges simultanés | P0 — Départ imminent | Appel fondateur dans les 24h · ne pas déléguer |
| 1 Rouge OU ≥ 3 Jaunes simultanés | P1 — Risque actif | Contact dans la semaine · préparer argumentaire rétention |
| 1-2 Jaunes isolés | Surveiller | Point au prochain rapport mensuel |
| Verts uniquement | Lifecycle normal | Aucune action urgente |

_Cumul inter-catégories : un F01 + R03 simultanés = 1 Jaune + 1 Rouge → P1. Un C04 + F04 simultanés = 2 Rouges → P0._

---

## Notes d'actualisation

**Taxonomy établie** : 2026-05-05 · **Réviser si** : nouveau service YK lancé (nouveaux signaux spécifiques à ce service) · expansion au-delà du panel TPE/PME (signaux ETI différents) · signal récurrent non capturé par C01-R05 → ajouter S21 avec même format.
