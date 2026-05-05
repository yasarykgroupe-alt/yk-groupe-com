# Analytics Audit YK Groupe — 2026-05-05
## Agent : business-analytics-strategist · Mode 1 Full Audit

---

## Synthèse exécutive
MRR actuel : non mesuré — instrumentation D1 absente. Signal critique : l'estimateur est le seul actif générant des données business exploitables, sans lead_source ni funnel tracking. Action P0 : vérifier activation Cloudflare Analytics en prod + ajouter lead_source aux 2 endpoints de capture.

## NSM Dashboard — État réel J+8

| Métrique | Valeur actuelle | Cible M+12 | Statut |
|---|---|---|---|
| **MRR** (NSM principale) | **Non mesuré** | 12 500€ | 🔴 Instrument P0 |
| **Active Customers** | **Non mesuré** | 60 | 🔴 Instrument P0 |
| **Entretiens upsell/mois** | **Non mesuré** | 5-7 | 🔴 Journal à créer |
| Leads estimateur | Quelques (prod J+8) | 15-20/mois | 🟡 Données partielles |
| Leads contact | Inconnu | 8-10/mois | 🔴 Non trackés |
| Note GBP | 4.9/5 · 12 avis | ≥ 4.8/5 · 30+ avis | 🟡 Volume faible |

## État des sources de données

| Source | État | Ce qu'elle capte | Ce qui manque |
|---|---|---|---|
| Cloudflare Web Analytics | ⚠️ Intégré code — actif si token défini | Pageviews, TTFB, CWV | Événements conversion, funnel |
| D1 — estimator_leads | ✅ Opérationnel | Service, pricing, contact | lead_source, UTM, abandon step |
| D1 — bookings | ✅ Opérationnel | RDV, horaires, contact | Source lead, issue RDV |
| D1 — realisations | ✅ 6 publiés / 41 carte | Portfolio | Chiffre contrat, type, récurrence |
| MRR / ARR | ❌ Inexistant | — | NSM non calculable |
| Google Search Console | ❌ Non vérifiée | — | Tout : impressions, CTR, positions |

## Findings critiques

1. **🔴 0€ MRR mesuré** : table D1 `realisations` sans champ financier. NSM incalculable.
2. **🟡 Estimateur = seul actif analytics exploitable** : service, budget, contact capturés. Manque : lead_source, abandon step.
3. **🔴 lead_source absent** : attribution first/last-touch impossible sur tous les leads entrants.
4. **⚠️ Cloudflare Analytics** : intégré dans le code (conditionnel), actif seulement si PUBLIC_CF_ANALYTICS_TOKEN défini sur Cloudflare Pages dashboard. À vérifier.
5. **🔴 GSC non vérifiée** : impossible de connaître impressions/CTR réels, erreurs indexation, statut des 29 pages sitemap.

## Vanity vs. Actionable

| Métrique | Verdict |
|---|---|
| Visiteurs uniques/mois | ❌ Vanity |
| Taux de rebond global | ❌ Vanity |
| Pages vues | ❌ Vanity |
| **Leads estimateur/mois** | ✅ Actionable |
| **Taux completion estimateur** | ✅ Actionable (après instrumentation) |
| **Leads GBP clics appel/mois** | ✅ Actionable |
| **MRR mensuel** | ✅ Actionable (après P0) |
| **Active Customers** | ✅ Actionable (après P0, seuil < 25 = alerte) |

## Recommandations

- **R1** [Cat.1] : Ajouter `lead_source` + `utm_campaign` + `referrer_url` aux tables `estimator_leads` et `bookings`. Lire header Referer dans les 2 endpoints. Effort < 4h. → `backend-best-practices`
- **R2** [Cat.1] : Créer table D1 `client_contracts` (client_id, contract_type, amount_monthly, status, start_date). Alimenter manuellement pour les ~30 récurrents connus. Effort 1j. → `backend-best-practices`
- **R3** [Cat.2] : Vérifier propriété yk-groupe.com dans Google Search Console (DNS TXT Cloudflare, 2 min) + soumettre sitemap. Action Yasar requise.

## Arbre de décomposition NSM

| Niveau | Métrique | Source actuelle |
|---|---|---|
| NSM | MRR mensuel | D1 — à instrumenter P0 |
| Supporting | Active Customers Maintained | D1 — à instrumenter P0 |
| Driver 1 | Entretiens upsell/mois | Journal personnel — à créer |
| Driver 2 | Taux conversion upsell | Journal |
| Lever | ARPU récurrent | Calculé : MRR ÷ Active Customers |

**Règle d'alerte** : MRR↑ ET Active Customers↓ simultanément → P0 concentration dangereuse → escalade `upsell-lifecycle-strategist`.
