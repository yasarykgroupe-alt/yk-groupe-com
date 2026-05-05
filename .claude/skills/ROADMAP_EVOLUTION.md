# ROADMAP_EVOLUTION — YK Groupe · Constellation Agents Stratégiques

> Feuille de route évolutive en 4 phases, consolidant les 12 décisions actées sur les 8 agents + corrections chirurgicales en attente. Format : trigger d'exécution précis + output attendu + agent délégué. Pas de wishlist — uniquement des actions déclenchables.

---

## Phase 0 — Semaines 1-2 · Missions de démarrage

**P0.1 — Calcul ARPU réel (30 récurrents)** · Trigger : avant premier audit Phase 0, semaine 1
Output : ARPU chiffré → remplace 208€ estimé dans north-star-canvas.md · Délégation : `business-analytics-strategist` · `revenue-expansion-matrix.md` Section 4

**P0.2 — 5 entretiens Van Westendorp × 10 min** · Trigger : après définition des 3 tiers publiés
Output : médianes Van W. confirmées → calibration paliers Pro / Premium · Délégation : `pricing-packaging-strategist` · SKILL.md Framework 1

**P0.3 — Watchlist concurrents vierge (~80 min)** · Trigger : semaine 1, avant première veille bi-mensuelle
Output : panel Tier 1/2/3 pré-rempli (noms réels, URL, tarifs observés) · Délégation : `competitor-intelligence-strategist` · `monitoring/competitor-watchlist.md`

**P0.4 — Protocole pertes de deals** · Trigger : après 2e deal perdu sans analyse structurée
Output : grille qualification pertes (prix / valeur / concurrent / timing) · Délégation : `competitor-intelligence-strategist` + `strategic-conversion-auditor`

**P0.5 — Méthode 2 seule si D1 non instrumenté** · Trigger : Phase 0 si tracking délais/rapports absent
Output : score verbatim stack par client (éléments cités spontanément) avant entretiens Phase 1 · Délégation : `pricing-packaging-strategist` · `price-value-coherence-matrix.md` Section 4

## Phase 1 — M+0 → M+3 · Variante D Phase 1

**P1.1 — Entretiens upsell vertical (10 cibles P0)** · Trigger : ARPU réel validé + Phase 0 ≥ 4 semaines
Output : 10 upsells signés (Essentiel→Pro ou Pro→Premium + additionnel) · Délégation : `upsell-lifecycle-strategist` · `revenue-expansion-matrix.md` Section 1

**P1.2 — Réévaluation audit PME 45 min** · Trigger : 1er audit Volet 2 réel complété
Output : format `tier-design-protocol.md` Section 3 ajusté si créneaux insuffisants · Délégation : `pricing-packaging-strategist`

**P1.3 — NPS A/B test J+14 vs J+30** · Trigger : 20 réponses NPS collectées (alternance J+14/J+30)
Output : trigger unique confirmé selon taux conversion Google review · Délégation : `upsell-lifecycle-strategist` · `nps-closed-loop.md`

## Phase 2 — M+3 → M+6 · Segmentation + Instrumentation

**P2.1 — Déclencheur Phase 2 Variante D** · Trigger : 10 upsells signés OU MRR delta ≥ 40% vs baseline Phase 0
Output : segmentation 150 clients par ancienneté + ARPU individuel + plan contacts M+3 · Délégation : `upsell-lifecycle-strategist` + `business-analytics-strategist`

**P2.2 — Calibration velocity score SWOT concurrents** · Trigger : 12 briefs bi-mensuels complétés (6 mois)
Output : vélocité confirmée par concurrent Tier 1 → ajustement SWOT Velocity · Délégation : `competitor-intelligence-strategist` · `monitoring/signal-taxonomy.md`

**P2.3 — Deal loss data M+6** · Trigger : 6 mois de protocole P0.4 actif
Output : hypothèse principale confirmée (prix / valeur / concurrent) + ajustement stratégique · Délégation : `competitor-intelligence-strategist` + `strategic-conversion-auditor`

**P2.4 — Partnership-strategist** · Trigger : constellation 6 mois fonctionnelle + MRR > 8k€/mois
Output : identification partenaires prioritaires (notaires, comptables, architectes) + protocole referral · Nouveau agent à créer

**P2.5 — Réactivation Méthode 1 price-value-coherence** · Trigger : D1 instrumenté (tracking délais support + ouvertures rapports)
Output : Méthode 1 observation comportementale activée, audit Price-Value complet · Délégation : `backend-best-practices` + `pricing-packaging-strategist`

## Phase 3+ — M+6 et au-delà

**M+6** : `partnership-strategist` — partenariats notaires / comptables / architectes / agences complémentaires (CAC quasi-nul, prérequis : constellation opérationnelle 6 mois)
**M+12** : `content-calendar-strategist` · `google-ads-strategist` · `client-reporting-strategist`
**M+24** : `revenue-forecasting-agent` · `market-expansion-strategist` (expansion hors marché auvergnat)

## Corrections chirurgicales en attente

_Non datées — à traiter lors d'une session dédiée. Non urgentes en Phase 0._

**C1 — Procédure valeur marginale Decoy** · Fichier : `pricing-packaging-strategist/frameworks/psychological-pricing-toolkit.md` Section 3 · Priorité : faible
Manque : protocole de calcul de la valeur marginale perçue Pro→Premium pour calibrer le ratio ≤ 50% de l'écart prix. Sans ce protocole, le Decoy est recalibré par intuition.

**C2 — Plan B tableur Phase 2** · Fichier : `upsell-lifecycle-strategist/frameworks/revenue-expansion-matrix.md` Phase 2 · Priorité : faible
Manque : fallback tableur/Airtable si D1 non instrumenté à M+3. Alternative au CRM D1 pour la segmentation 150 clients de la Variante D Phase 2.

## Note d'exécution — Règle d'autonomie graduée (2026-05-05)

Opérationnelle immédiatement, cascade sur les 9 agents. Cat.1 (pleine autonomie) : audits, optimisations techniques, refactoring TypeScript, ajustements copy, bugs bornés. Cat.2 (validation Yasar requise avant exécution) : tarifs, communications clients, décisions irréversibles, voix narrative globale, modifications estimateur. Définie dans `master-orchestrator/SKILL.md` § Règle d'autonomie graduée + résumé dans `INTEGRATION_GLOBAL_SKILLS.md`.

---

_Roadmap établie : 2026-05-05 · Réviser si : Phase 1 complète (recalibrer déclencheurs P2.1) · ARPU Phase 0 confirmé (remplacer 208€ estimé partout) · signal business non couvert détecté en session (ajouter action + phase) · correction chirurgicale résolue (retirer de la section C)._
