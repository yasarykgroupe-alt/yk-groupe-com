# Brief Upsell & Lifecycle YK Groupe — 2026-05-05
## Agent : upsell-lifecycle-strategist · Mode 1 Full Audit

---

## Synthèse exécutive
Phase 0 Revenue Expansion Matrix = bloquée à la semaine 1. Trois prérequis manquants : ARPU réel inconnu (0 table `client_contracts` en D1), liste des 10-15 récurrents prioritaires non documentée, NPS Closed Loop non activé. La base de 150 clients (actif commercial le plus précieux) se refroidit sans contact post-livraison. Potentiel MRR non capté : 2 250€/mois (10% de 150 clients → récurrents à 150€ = estimation Agent 4).

---

## MRR Quality Snapshot — État J+8

| Métrique | Valeur actuelle | Cible M+12 | Delta |
|---|---|---|---|
| MRR total | **Non mesuré** | 12 500€ | 🔴 Instrument P0 |
| Active Customers Maintained | **Non mesuré** | 60 | 🔴 P0 |
| ARPU moyen | **Non calculable** | 208€/mois | 🔴 Instrument P0 |
| Concentration top 5 MRR | **Inconnue** | < 30% | 🔴 Risque concentration |
| Phase Revenue Expansion | **Phase 0 bloquée** | Phase 3 à M+12 | 🔴 |

---

## Findings critiques

### Finding 1 — Phase 0 bloquée : ARPU réel incalculable 🔴

**Confirmation code** : lecture `src/pages/api/admin/init-db.ts` — table `realisations` (portfolio) + table `bookings` (RDV) + table `estimator_leads` (leads). **Aucune table `client_contracts`** dans le schéma D1. Impossible de calculer :
- L'ARPU réel des 30 récurrents (montant × durée contrats)
- La concentration top 5 (risque MRR↑ + Active Customers↓)
- Le taux de churn mensuel

**Conséquence** : Phase 1 (5-7 entretiens upsell/mois) ne peut pas démarrer sur une baseline mesurée. Les entretiens se feraient sans cible de tier précise ni ARPU de référence.

**Action directe** : Agent 3 a déjà recommandé ce correctif (R2) — coordonner pour éviter duplication.

### Finding 2 — 0 touchpoint post-livraison : 120 one-shot en refroidissement 🔴

**Lecture Value Ladder** (Agent 4 confirmé) : Aucun email automatique post-livraison N1. Le parcours client s'arrête à la livraison du site — ensuite, silence. Résultats :
- Cycle "recrutement" d'un client one-shot : 1-3h prospection + devis + projet (2-4 semaines)
- Coût de réactivation 6 mois après = 40-60 min (appel + rattrapage contexte)
- Coût d'un touchpoint J+30 post-livraison = 5 min (email personnalisé)

**Fenêtre critique post-projet** : les J+14 à J+60 sont la période où le client est le plus enclin à continuer (enthousiasme livraison actif, résultats premiers visibles). Après M+3 sans contact, l'enthousiasme décroît de 60% (Customer Success benchmark SaaStr 2024).

Sur 150 clients historiques, 120 one-shot = 120 opportunités de conversion N1→N3 (maintenance 100-200€/mois). À 10% de conversion = 12 nouveaux récurrents à 150€ = **1 800€ MRR additionnel sans acquisition**.

### Finding 3 — NPS Closed Loop non activé : 12 avis figés 🟡

GBP : 4.9/5 · **12 avis**. Volume bloqué depuis plusieurs mois (estimation — sans GSC ni analytics, impossible de confirmer la date du dernier avis). Le protocole NPS A/B (J+14 vs J+30) n'est pas opérationnel. Chaque projet livré sans demande de NPS = opportunité perdue de convertir un Promoteur en avis Google.

Impact sur le scoring SEO local (Agent 5) : les avis GBP comptent pour ~16% du ranking Pack Local (Whitespark 2024). Sur la requête "agence web Clermont-Ferrand", 12 avis vs. 30+ avis concurrents = désavantage de position.

### Finding 4 — Lifecycle des récurrents = gestion en tête, 0 dashboard 🟡

Les 30 récurrents actifs sont trackés mentalement ou dans un outil non D1 (tableur probable). Signaux churn silencieux non détectables : un récurrent sans contact depuis M+2 ne déclenche aucune alerte automatique. Risque : churn surprise (client qui part sans signal préalable = aucune possibilité de rétention).

**Signal de concentration non mesurable** : si 5 récurrents représentent > 40% du MRR estimé, leur départ simultané = P0 churn critique — sans table D1 `client_contracts`, impossible de détecter ce risque.

### Finding 5 — Résultats clients existants non exploités comme triggers upsell 🟢

La seed data D1 contient des résultats clients exceptionnels (seed demo, non réels mais reflétant le type de résultats obtenus) :
- "+280% demandes de devis depuis la refonte"
- "Top 3 Google en 3 mois"  
- "×4 leads qualifiés en 6 mois"
- "Calendrier complet 2 mois après la mise en ligne"

Ces résultats sont le meilleur déclencheur d'upsell : "Vous êtes maintenant visible — l'étape suivante est de capturer ces leads avec un SEO récurrent". Aucun mécanisme actuel ne connecte un résultat mesuré client → proposition upsell automatique.

---

## Pipeline Phase 0 — Actions débloquantes

| Action | Trigger de sortie | Délégation | Effort |
|---|---|---|---|
| Créer table D1 `client_contracts` | Champ `amount_monthly` + `contract_type` + `status` opérationnel | `backend-best-practices` (Agent 3 R2) | 1j |
| Alimenter les ~30 récurrents manuellement | ARPU réel calculable | Yasar (données clients réelles) | 2h saisie |
| Identifier les 10-15 récurrents prioritaires | Liste documentée avec ancienneté + tier actuel | Yasar (connaissance clients) | 1h journal |
| Activer NPS Closed Loop J+14 sur prochain projet livré | Premier NPS envoyé | `backend-best-practices` + template Resend | 2h |

---

## Recommandations

- **R1** [Cat.1] : Créer table D1 `client_contracts` (client_id, contract_type ENUM récurrent/one-shot, amount_monthly, status, start_date, delivered_at). Alimenter manuellement les ~30 récurrents connus. ARPU réel calculable. Effort 1j. → `backend-best-practices` (coordonné Agent 3 R2 — même recommandation, ne pas dupliquer l'implémentation)
- **R2** [Cat.2] : Activer template Resend NPS J+14 sur les 3 prochains projets livrés. Message Caregiver : bilan résultats perçus + lien GBP pour avis + proposition appel 15 min. Nécessite validation Yasar sur le ton du message. Effort 2h template + 5min/projet. → `backend-best-practices` pour trigger `delivered_at` · copy → `brand-storytelling-strategist`
- **R3** [Cat.2] : Documenter les 10-15 récurrents prioritaires dans un journal Phase 1 (date début contrat, tier actuel, satisfaction perçue, dernier contact). Prérequis Phase 0 non négociable avant premiers entretiens upsell. Effort 1h — nécessite mémoire clients Yasar.

---

## Critères d'escalade Master Orchestrator

- Si Phase 0 bloquée à semaine 4 (table D1 non créée) → escalade `master-orchestrator` Mode 5 (audit upsell complet)
- ARPU stagnant après Phase 1 → `pricing-packaging-strategist` (vérifier cohérence tiers)
- MRR↑ + Active Customers↓ → alerte P0 `business-analytics-strategist` (règle d'alerte combinée Agent 3)
