# Value Ladder Mapping — YK Groupe

> Source : Russell Brunson ("DotCom Secrets", 2015)
> Usage : mapper chaque offre YK Groupe sur la séquence de valeur croissante, identifier les transitions non instrumentées (trous de séquence où un prospect ou client peut "tomber" sans filet de transition), et prioriser les correctifs par impact MRR.

---

## Principe Brunson appliqué à YK Groupe

Le Value Ladder n'est pas une grille tarifaire — c'est une séquence de **transactions** (argent ou données) où chaque échange prédispose à l'échange suivant. Chaque échelon a une fonction propre distincte : qualifier le prospect, démontrer la valeur promise, ou étendre la relation dans la durée. Un trou de séquence apparaît quand un prospect ou client franchit un échelon sans que le suivant lui soit naturellement proposé — il quitte le tunnel sans qu'aucun mécanisme ne le retienne.

---

## Cartographie des 7 niveaux

### N0 — Audit SEO Gratuit (Lead Magnet)
**Ticket** : gratuit — échange email + données contre rapport personnalisé
**Fonction** : qualifier. Convertir un visiteur anonyme en prospect identifié avec un problème concret chiffré ("vos 3 concurrents apparaissent en Pack Local — pas vous"). Crée la tension cognitive nécessaire à la décision d'achat.
**Canal** : CTA homepage + pages géo (37 pages)
**Bridge vers N1** : l'estimateur de prix (`/estimer-mon-projet`) joue ici un rôle complémentaire — il permet à un prospect N0 de se qualifier lui-même sur son budget avant le contact commercial, réduisant la friction du premier entretien.
**Déclencheur vers N1** : audit + séquence de suivi J+1/J+3/J+7 → entretien découverte → devis

---

### N1 — Site Vitrine Essentiel (Première transaction)
**Ticket** : €800-2500 (transaction unique)
**Fonction** : démontrer la valeur. Première transaction économique — teste la relation, élimine l'anxiété "est-ce que ça va vraiment fonctionner ?". Ticket faible = friction d'entrée minimale, taux de conversion maximum sur ce segment.
**Segment principal** : artisans, commerçants débutants en numérique, premier site
**Déclencheur vers N2** : scope client plus complexe dès le devis (e-commerce, prise de réservation, catalogue) → repositionnement direct sur N2 lors de l'entretien, pas après livraison
**Déclencheur vers N3** : livraison du site = pic d'enthousiasme → moment optimal et unique de proposition maintenance

---

### N2 — Site Pro / E-commerce (Offre cœur)
**Ticket** : €2500-6000 (transaction unique)
**Fonction** : démontrer la valeur différentielle. Démontre l'expertise avancée YK Groupe (Schema.org, 100/100 Lighthouse, e-commerce, prise de réservation). Principal générateur de CA projet.
**Segment principal** : commerçants avec besoin e-commerce, professionnels de service premium, cabinets
**Déclencheur vers N3** : idem N1 — livraison = moment de proposition maintenance
**Déclencheur vers N4** : trafic stagnant à M+3 post-lancement → rapport mensuel N3 révèle le plafond → SEO récurrent proposé avec projection ROI

---

### N3 — Maintenance + Hébergement (Premier récurrent)
**Ticket** : €150-400/mois
**Fonction** : ancrer la relation dans le temps. Transforme une transaction isolée en relation continue. Maintient le point de contact mensuel — base indispensable pour détecter les signaux d'upsell vers N4/N5. Premier MRR réel.
**Déclencheur vers N4** : rapport mensuel incluant 1 KPI business (sessions organiques vs. mois précédent + benchmark 2 concurrents locaux) → si stagnation visible : proposition SEO récurrent avec ROI estimé

---

### N4 — SEO Récurrent (Expansion croissance)
**Ticket** : €300-800/mois
**Fonction** : étendre. Génère des résultats mesurables dans le temps et crée une dépendance positive : arrêter le SEO = perdre les positions acquises. Principal levier de LTV longue durée.
**Déclencheur vers N5** : positions en croissance + client qui mentionne des concurrents visibles en Ads → Google Ads comme accélérateur de la dynamique SEO déjà en place
**Milestone critique** : M+1 (rapport positions de départ) + M+3 (premiers gains mesurables) → sans ces jalons, résiliation prématurée fréquente par impatience

---

### N5 — Google Ads Géré (Expansion ROI direct)
**Ticket** : €500-1500/mois
**Fonction** : étendre par ROI immédiat. Seul échelon avec attribution directe lead → client → revenue, mesurable en 30 jours. Complémentaire au SEO : court terme vs. long terme. Ticket mensuel le plus élevé des récurrents.
**Déclencheur vers N6** : client N5 satisfait depuis > 6 mois, croissance de son activité → son site N1/N2 ne reflète plus son niveau actuel → proposition refonte + stratégie

---

### N6 — Refonte Stratégique / Sur Mesure (Client champion)
**Ticket** : > €8000 (transaction unique haute valeur)
**Fonction** : expansion maximale. Nécessite toute la confiance accumulée sur N1-N5. Ce client devient référence active : témoignage nommé, case study, "Réalisé par YK Groupe" visible sur un actif premium. Génère des prospects N1/N2 entrants.
**Déclencheur** : croissance de l'activité du client sur 12-24 mois → son site d'entrée ne correspond plus à son positionnement actuel
**Risque** : absence de proposition proactive à M+18/M+24 → le client refait appel à une autre agence quand son site vieillit

---

## Diagnostic des trous de séquence

### Trou 1 — N0 → N1 : l'audit sans suite ⚠️ CRITIQUE
**Problème** : l'audit SEO gratuit est livré comme livrable isolé. Aucune séquence email structurée ne guide le prospect dans les 72h suivantes. Le prospect reçoit le rapport, identifie son problème, mais YK Groupe n'est pas positionné comme guide actif au moment de tension maximale.
**Manque à gagner estimé** : si 10 audits/mois, taux audit→devis actuel probablement < 20%. Seuil cible > 40% avec séquence nurturing → delta = 2 leads/mois supplémentaires × ACV €1500 × taux closing 40% = **+€1200/mois**.
**Correctif** : séquence Resend 3 temps (J+1 commentaire personnalisé · J+3 cas client similaire · J+7 invitation entretien) → `backend-best-practices` (Resend) + `upsell-lifecycle-strategist` (contenu séquence)

---

### Trou 2 — N1/N2 → N3 : la livraison sans transition ⚠️ CRITIQUE
**Problème** : la livraison du site est le pic d'enthousiasme client — seul moment où la proposition maintenance est acceptée sans résistance. Si non proposée dans les 7 jours, la probabilité d'upsell chute structurellement (refroidissement émotionnel, "je verrai plus tard").
**Manque à gagner estimé** : 1 contrat maintenance non signé par projet = €250/mois perdus × durée moyenne 12 mois = **€3000 de LTV perdue par projet non signé**.
**Correctif** : checklist de livraison avec proposition maintenance intégrée + email J+7 "rapport santé du site" incluant 3 alertes concrètes → `upsell-lifecycle-strategist`

---

### Trou 3 — N3 → N4 : la maintenance muette ⚠️ ÉLEVÉ
**Problème** : le rapport mensuel de maintenance est technique (mises à jour, sauvegardes OK) sans métrique business. Le client N3 ne voit pas la stagnation de son trafic organique → il ne ressent pas le besoin du SEO récurrent → la proposition ne vient jamais naturellement.
**Correctif** : ajouter 1 KPI business au rapport mensuel (sessions organiques M vs. M-1 + benchmark 2 concurrents directs). Si stagnation 2 mois consécutifs : déclenchement automatique proposition SEO avec ROI estimé sur 6 mois.

---

### Trou 4 — N4 → N5 : l'Ads sans protocole de proposition ⬜ MODÉRÉ
**Problème** : aucun trigger formel pour proposer Google Ads après 6 mois de SEO performant. La proposition dépend de l'initiative du client, pas d'un protocole YK Groupe systématique.
**Correctif** : à M+6 SEO si positions en croissance ET concurrents visibles en Ads sur les mêmes requêtes → proposition Ads systématique avec projection ROI et simulation budget minimal. Déléguer le modèle attribution → `business-analytics-strategist`

---

## Value Ladder inversé — "Réalisé par YK Groupe"

Les prospects arrivant via la signature sur un site livré entrent dans le Value Ladder **par N1 ou N2** — ils voient déjà le résultat d'une transaction avancée avant d'avoir eu contact avec YK Groupe. Ils sont les plus qualifiés du tunnel (preuve sociale avant la découverte), mais leur parcours naturel est direct : "j'ai vu un beau site → je veux pareil → je contacte".

**Problème spécifique** : si le formulaire de contact est la seule issue, beaucoup ne convertissent pas (friction trop haute pour un inconnu qui n'a pas encore eu de touchpoint). Ces prospects ne passeront pas par N0 volontairement.

**Correctif Value Ladder inversé** :
- **Option A** : Sur `/nos-realisations`, CTA "Obtenez un audit gratuit de votre visibilité locale" → ramène le prospect dans le flux N0→N1 avec sa qualification déjà faite par l'observation d'un actif existant
- **Option B** : CTA "Demander un projet similaire" → bypass N0, entrée directe en qualification N1 via estimateur

La signature "Réalisé par YK Groupe" est un canal de référence entrant à instrumenter comme un funnel distinct — pas une présence passive.
→ Déléguer tracking source `référence_site_livré` dans D1 → `backend-best-practices`

---

## Recommandations de transitions — classées par impact MRR

| Priorité | Trou | Action | Impact estimé | Délégation |
|---|---|---|---|---|
| P0 | N1/N2 → N3 | Checklist livraison + proposition maintenance J+7 | +€3000 LTV / projet non perdu | `upsell-lifecycle-strategist` |
| P0 | N0 → N1 | Séquence Resend 3 temps post-audit | +€1200/mois (2 leads supplémentaires) | `backend-best-practices` |
| P1 | N3 → N4 | Rapport mensuel + 1 KPI business + trigger SEO | +1 contrat SEO / trimestre (~+€500/mois) | `upsell-lifecycle-strategist` |
| P1 | "Réalisé par YK" | CTA audit gratuit sur `/nos-realisations` | Instrumenter canal référence entrant | `frontend-best-practices` |
| P2 | N4 → N5 | Protocole proposition Ads à M+6 SEO systématique | +1 contrat Ads / semestre (~+€750/mois) | `upsell-lifecycle-strategist` |
