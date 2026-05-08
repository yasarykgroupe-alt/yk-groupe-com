# Rapport Projections SEO — Gain par Phase · W+1 / W+4 / M+3
**Mode** : 1 (Audit) · **Agent** : 6 (local-seo-strategist)  
**Baseline GSC** : Semaine 1 (30-04 → 05-06-2026) : 48 clics / 683 imp / CTR 7.02% / pos 9.77  
**Généré le** : 2026-05-08 · **Mesure cible** : 2026-05-15 (W+1), 2026-06-05 (W+4), 2026-08-08 (M+3)

---

## Résumé des phases de correction

| Phase | Commits | Type | Pages touchées |
|---|---|---|---|
| **Phase A** — Schema GSC erreurs | 5c2273b + 2f6e760 + 2655841 | Fix critique | / + /agence-web-clermont-ferrand/ + /reseaux-sociaux/ |
| **Phase B** — Meta opportunités GSC | a0033f7 | CTR | /tarifs/ + /reseaux-sociaux/ + /google-ads/ |
| **Phase C** — 3 landing pages niche | a0033f7 | Création | /site-restaurant/ + /site-artisan/ + /site-professionnel-sante/ |
| **Phase D** — Pages villes P0 | 5c2273b | Profondeur | /cournon-dauvergne/ + /royat/ + /billom/ |
| **Phase E** — P1 backlog | 66b1b50 | SEO local | /aulnat/ + /pont-du-chateau/ + /referencement-seo/ + /nos-realisations/ + /hebergement-web/ |

---

## Phase A — Corrections Schema.org (fix GSC extraits d'avis)

### Contexte
- **Erreur 1** : `@type: 'Service'` avec `aggregateRating` → type invalide pour Review Snippets → 11 pages service touchées
- **Erreur 2** : `itemReviewed` imbriqué sur Review → 18 éléments (6 avis × 3 pages)
- Correction déployée 2026-05-08, Google a déjà crawlé la page /reseaux-sociaux/ le 07/05

### Projections
| Métrique | Baseline | W+1 (15/05) | W+4 (05/06) | M+3 (08/08) |
|---|---|---|---|---|
| GSC "Extraits d'avis" erreurs | 2 critiques + 18 non-crit. | 0 erreur (post-validation) | 0 erreur | 0 erreur |
| Pages avec rich snippet étoiles | 0 | 0–1 (délai recrawl) | 2–4 pages | 5–8 pages |
| CTR moyen pages service | ~4% | +0.5% estimé | +1.5% | +2.5% |
| Clics supplémentaires/semaine | — | +1–2 | +5–8 | +10–15 |

**Critère de mesure W+1** : dans GSC → Améliorations → Extraits d'avis → 0 erreur critique après re-crawl.

---

## Phase B — Corrections méta CTR opportunités GSC

### Pages corrigées
| Page | Requête | Pos S1 | CTR S1 | Title avant | Title après |
|---|---|---|---|---|---|
| /tarifs/ | `tarif seo clermont` | 3.5 | 0% | "Tarifs agence web Clermont-Ferrand" | "Tarif SEO Clermont-Ferrand · Sites web & Google Ads" |
| /reseaux-sociaux/ | `gestion réseaux sociaux auvergne` | 6.27 | 0% | "Agence réseaux sociaux Clermont-Ferrand" | "Gestion réseaux sociaux Auvergne — Clermont-Ferrand" |
| /google-ads/ | `agence sea clermont ferrand` | 32 | 0% | "Agence Google Ads Clermont-Ferrand : Campagnes SEA" | "Agence SEA Clermont-Ferrand — Google Ads & Search" |

### Projections
| Page | Pos visée | CTR visé W+1 | CTR visé W+4 | Clics/sem W+4 |
|---|---|---|---|---|
| /tarifs/ | 3.5 → 3 | 10–15% (pos 3 = CTR médian ~13%) | 15–20% | +1–2 |
| /reseaux-sociaux/ | 6–8 | 5% | 7% | +1 |
| /google-ads/ | 30 → 25 | — | 3% si pos < 20 | +1 si pos < 10 |

**Attention** : le title `/google-ads/` est à pos 32 → le gain CTR n'est visible que si la position passe sous 10.

---

## Phase C — 3 landing pages niche (nouvelles pages)

### Pages créées
| Page | Requête cible | Vol. estimé/mois | Concurrence |
|---|---|---|---|
| /site-restaurant/ | `création site internet restaurant clermont ferrand` | 20–40 req/mois | Faible (1 concurrent local indexé) |
| /site-artisan/ | `création site internet artisan clermont ferrand` | 30–60 req/mois | Faible |
| /site-professionnel-sante/ | `création site internet médecin clermont ferrand` | 15–30 req/mois | Faible |

### Projections
| Page | W+1 | W+4 | M+3 |
|---|---|---|---|
| /site-restaurant/ | Indexée, pos 30–50 | pos 15–25 | pos 8–15, 1–3 clics/sem |
| /site-artisan/ | Indexée, pos 30–50 | pos 15–25 | pos 8–15, 1–3 clics/sem |
| /site-professionnel-sante/ | Indexée, pos 30–60 | pos 20–35 | pos 10–20, 1–2 clics/sem |

**Base de la projection** : signal GSC existant `création site internet restaurant clermont ferrand` à pos 19.5 AVANT création de la page dédiée → page dédiée attendue en top 10 à M+2/M+3.

---

## Phase D — Pages villes P0 (enrichissement contenu)

### Pages corrigées
| Page | Pos S1 | Problème | Correction |
|---|---|---|---|
| /cournon-dauvergne/ | 32.51 (crise) | Contenu trop court, sans contexte local | 8 FAQ, ZI Artière, maillage voisines |
| /royat/ | 3.10 (0 clic) | Title non-attractif, FAQ insuffisant | Title avec "thermes", 6 FAQ thermales |
| /billom/ | 5.9 (0 clic) | Pas de PILIER, terroir sous-exploité | Contexte terroir Limagne, 8 FAQ |

### Projections
| Page | Pos S1 | Pos W+1 | Pos W+4 | Clics/sem W+4 | M+3 |
|---|---|---|---|---|---|
| /cournon-dauvergne/ | 32.51 | 25–30 | 15–20 | 0–1 | pos 10–15, 2–4 cl/sem |
| /royat/ | 3.10 | 3 (stable) | 2–3 | 2–4 (CTR amélioré) | top 2, 4–6 cl/sem |
| /billom/ | 5.9 | 5–6 | 4–6 | 1–2 | pos 3–5, 3–5 cl/sem |

---

## Phase E — P1 backlog (2026-05-08)

### Pages traitées (commit 66b1b50)
| Page | Pos S1 | Correction |
|---|---|---|
| /aulnat/ | 2.29 (7 imp, 0 clic) | Title "Aulnat 63510 — zone aéroportuaire", 4→6 FAQ, voisines Gerzat/Lempdes/Cournon/CLF |
| /pont-du-chateau/ | 11.82 (11 imp, 0 clic) | 4→6 FAQ (ZA Plaine, est clermontois), voisines Lempdes/Aulnat/Gerzat/CLF |
| /referencement-seo/ | 21.84 (25 imp, 0 clic) | hasOfferCatalog 3 plans (190/390/690€/mois) → rich snippet Offer |
| /nos-realisations/ | 7.51 (37 imp, 1 clic) | Description CTR-optimisée "150+ sites, résultats Google prouvés" |
| /hebergement-web/ | 12.91 (11 imp, 0 clic) | Service description + areaServed 8→12 villes |

### Projections
| Page | Pos W+1 | CTR W+1 | Pos W+4 | Clics/sem W+4 | M+3 |
|---|---|---|---|---|---|
| /aulnat/ | 2 (stable) | 5–10% | 1–2 | 1–3 cl/sem | top 1, 3–5 cl/sem |
| /pont-du-chateau/ | 10–12 | 2–3% | 8–12 | 1–2 cl/sem | pos 5–8, 2–4 cl/sem |
| /referencement-seo/ | 20–22 | — | 15–20 | 0–1 | pos 10–15, 2–4 cl/sem |
| /nos-realisations/ | 7 (stable) | 5–7% | 6–8 | 2–3 cl/sem | pos 5–7, 3–5 cl/sem |
| /hebergement-web/ | 12 (stable) | 1–2% | 10–12 | 0–1 | pos 8–10, 1–2 cl/sem |

**Note Aulnat** : anomalie CTR critique — pos 2.29 avec 0 clic sur 7 impressions. Cause probable : title "Agence web à Aulnat (63)" trop générique, snippet non-différenciant. Nouveau title "Agence web Aulnat (63510) — Création site, SEO & Ads" résout l'absence de signal d'intent clair.

---

## Synthèse globale — Gain cumulé toutes phases

| Période | Clics/sem baseline | Clics/sem estimés | Delta | CTR moyen |
|---|---|---|---|---|
| **Baseline S1** | 48 (7j) = 6.9/j | — | — | 7.02% |
| **W+1 (15/05)** | 7/j | 8–10/j | +15–45% | 7.5–8% |
| **W+4 (05/06)** | 7/j | 12–16/j | +75–130% | 8–10% |
| **M+3 (08/08)** | 7/j | 20–30/j | +190–330% | 9–12% |

**Drivers M+3 principaux** :
1. Rich snippets étoiles actifs (Phase A) → CTR +2.5% moyen sur pages service
2. Niche pages top 10 (Phase C) → +5–8 clics/sem nouveaux
3. Pages villes consolidées (D+E) → +8–12 clics/sem
4. Position /site-vitrine/ < 10 (Phase P0) → +3–5 clics/sem

---

## Tableau de bord mesure W+1 (à vérifier le 2026-05-15)

| KPI | Baseline | Cible W+1 | Source |
|---|---|---|---|
| Clics totaux 7j | 48 | 55–65 | GSC → Performance |
| CTR moyen | 7.02% | 7.5–8% | GSC → Performance |
| Position moyenne | 9.77 | 9.5–10 | GSC → Performance |
| /tarifs/ CTR | 0% (pos 3.5) | > 8% | GSC → Page /tarifs/ |
| /royat/ CTR | 0% (pos 3.1) | > 5% | GSC → Page /royat/ |
| /aulnat/ CTR | 0% (pos 2.3) | > 5% | GSC → Page /aulnat/ |
| GSC erreurs extraits d'avis | 2 critiques | 0 | GSC → Améliorations |
| Niche pages indexées | 0 | 2–3 | GSC → Couverture |

---

*Rapport généré 2026-05-08 · Prochaine mesure 2026-05-15*  
*Commits couverts : 5c2273b → 66b1b50 (6 commits, ~12 fichiers modifiés)*
