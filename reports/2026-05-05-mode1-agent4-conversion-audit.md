# Rapport CRO YK Groupe — 2026-05-05
## Agent : strategic-conversion-auditor · Mode 1 Full Audit

---

## Synthèse exécutive
Manque à gagner estimé : 3 000–6 000€/mois par 3 fuites structurelles. Fuite principale : estimateur pattern "gated result" (email requis AVANT affichage du prix) — frein majeur sur le levier de conversion le plus différenciant du marché. Action immédiate : inverser l'ordre estimateur + activer upsell N1→N3 automatique post-livraison.

## Score maturité conversion : 42/100

| Dimension | Poids | Score | Pondéré |
|---|---|---|---|
| Acquisition (trafic qualifié) | 20% | 4/10 | 0.8 |
| Activation (completion estimateur) | 25% | 4/10 | 1.0 |
| Rétention (mécanismes retour) | 15% | 3/10 | 0.45 |
| Référence (réseau 150 clients) | 15% | 3/10 | 0.45 |
| Revenu (Value Ladder + pricing) | 25% | 6/10 | 1.5 |
| **TOTAL** | 100% | — | **42/100** |

## Top 3 fuites — €/mois perdus

### Fuite 1 — Estimateur "Gated Result" 🔴
**Manque à gagner estimé : 1 500–3 000€/mois**

Flow actuel (confirmé lecture code `PriceEstimator.astro` lignes 893→969) :
```
service → questions → FORMULAIRE EMAIL → résultat
```
Email requis AVANT de voir le prix estimé. Benchmark Typeform 2023 : gated = ~20% completion vs result-first = ~40%.

Fix : afficher fourchette prix côté client après les questions → email pour recevoir le détail.

### Fuite 2 — Value Ladder trou N1→N3 🔴
**Manque à gagner estimé : 1 500–2 500€/mois**

0 email automatique post-livraison. La transition N1 (site 590€) → N3 (maintenance 100–200€/mois) est laissée au hasard. Sur 150 clients, 10% de conversion en récurrents à 150€/mois = 2 250€ MRR potentiel.

Fix : template Resend déclenché J+30 après livraison proposant maintenance N3, J+90 proposant SEO N4.

### Fuite 3 — 2 CTAs hero poids égal 🟡
**Manque à gagner estimé : 500–1 000€/mois**

"Demander un devis gratuit" (filled) + "Voir nos réalisations" (outline) = compétition d'attention.
Fix : CTA secondaire → text link (coordonné avec Agent 2 recommandation R1).

## Value Ladder — État actuel

| Niveau | Offre | Mécanisme transition | Statut |
|---|---|---|---|
| N0 | Audit SEO gratuit (homepage) | Email NON capturé | ❌ Fuite |
| N0 | Estimateur gratuit | Email capturé (gated) | ⚠️ Friction |
| N1 | Site vitrine 590–1300€ | Aucun email post-livraison | ❌ Trou |
| N2 | E-commerce 1900–2900€ | Aucun email post-livraison | ❌ Trou |
| N3 | Maintenance 100–200€/mois | Client doit revenir seul | ❌ Friction max |
| N4 | SEO 190–390€/mois | Client doit revenir seul | ❌ Friction max |
| N5 | Google Ads 290€+/mois | Client doit revenir seul | ❌ Friction max |

## Cartographie JTBD — 3 segments

| Segment | Job fonctionnel | Trigger | Alignement YK |
|---|---|---|---|
| Artisan (plombier, électricien) | Être trouvé avant concurrent local | Concurrent référencé sur Google | ✅ Pages géo alignées |
| Commerçant (resto, boutique) | Vendre en ligne sans agence parisienne | Perdre vente à cause site amateur | ⚠️ Peu social proof e-commerce |
| Pro de service (cabinet, thérapeute) | Crédibiliser expertise avant RDV | Perdre prospect à cause site amateur | ⚠️ Onglet RDV peu mis en valeur |

## Recommandations

- **R1** [Cat.1] : Inverser ordre estimateur — afficher fourchette prix AVANT formulaire email. Chirurgical sur `PriceEstimator.astro`. Effort 4h. → `frontend-best-practices` + `karpathy-guidelines`
- **R2** [Cat.1] : Template Resend post-livraison J+30 → proposition maintenance N3. Trigger D1 champ `delivered_at` + Cloudflare Worker cron. Effort 1j. → `backend-best-practices`
- **R3** [Cat.1] : Capturer email dans SeoAuditTool homepage (champ optionnel avant lancement audit). 0 lead capturé actuellement sur cet outil visible. Effort 3h. → `frontend-best-practices`

## Escalade Master Orchestrator
R1 (modification estimateur) touche un actif partagé entre `pricing-packaging-strategist` et `upsell-lifecycle-strategist` — briefer ces 2 agents avant implémentation.
