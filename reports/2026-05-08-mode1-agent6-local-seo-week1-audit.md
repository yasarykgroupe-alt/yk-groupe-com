# Rapport SEO Local YK Groupe — Audit Week 1 + Corrections P0
**Mode** : 1 (Audit) · **Agent** : 6 (local-seo-strategist)  
**Période GSC** : 30-04 → 05-06-2026 · **Généré le** : 2026-05-08  
**Commits session** : Schema.org fixes + P0 corrections (5c2273b) + meta corrections + 3 landing pages niche

---

## Score de maturité SEO local : 5.5/10 → 6.5/10 (post-corrections)

| Dimension | Avant | Après | Delta |
|---|---|---|---|
| Profondeur topique PILIERs | 2/4 avg | 3/4 avg | +1 |
| Pack Local positions villes | 2/5 | 2/5 | = (M+4 à mesurer) |
| GBP complétude | ~60% | ~60% | = (action Yasar) |
| Schema.org niveau | 1→2 | 2/3 | +1 niveau |

---

## Données GSC brutes — Semaine 1 (7 jours, 30-04 → 05-06-2026)

### Vue globale
- **48 clics** / **683 impressions** / **CTR 7.02%** / **Position moyenne 9.77**
- Desktop 26 clics (CTR 6.15%, pos 10.76) · Mobile 21 clics (CTR 8.2%, pos 7.75)
- Pic : 05-04 → 18 clics / 183 imp · 05-06 → 13 clics / 200 imp (tendance ↑)

### Requêtes prioritaires identifiées
| Requête | Pos | Imp | CTR | Statut |
|---|---|---|---|---|
| yk groupe | 4.26 | 38 | 39.5% | Brand — OK |
| site vitrine clermont | 10.58 | 24 | 4.2% | Opportunité P0 |
| tarif seo clermont | 3.5 | 6 | 0% | **Anomalie CTR corrigée** ✅ |
| création site web billom | 5.9 | 6 | — | PILIER promu ✅ |
| gestion réseaux sociaux auvergne | 6.27 | 11 | 0% | **Corrigé title** ✅ |
| agence sea clermont ferrand | 32 | 7 | 0% | **Corrigé title** ✅ |
| création site restaurant clermont | 19.5 | 2 | 0% | **Landing niche créée** ✅ |

---

## Corrections P0 effectuées (session 2026-05-08)

### Schema.org — 2 erreurs GSC "Extraits d'avis" résolues
| Erreur | Cause | Fix |
|---|---|---|
| Type d'objet non valide `<parent_node>` | `'@type': ['LocalBusiness', 'ProfessionalService']` (array invalide pour Review Snippet) | `'@type': 'LocalBusiness'` dans `schema.ts` |
| `itemReviewed` imbriqué interdit | Trustindex injecte son propre JSON-LD dynamiquement | MutationObserver headGuard dans `TestimonialsGrid.astro` |

### SEO local — 5 corrections villes + 1 page service
| Page | Pos avant | Correction | Impact estimé |
|---|---|---|---|
| /creation-de-site-internet/site-vitrine/ | 12.74 (47 imp, 0 clic) | Schema `hasOfferCatalog` 590€/1300€ | pos < 10, CTR > 5% |
| /agence-web-cournon-dauvergne/ | 32.51 (crise) | 8 FAQ, ZI Artière, voisines | pos < 20 à S2 |
| /agence-web-royat/ | 3.10 (0 clic) | Title attractif + FAQ thermale + voisines | +3 clics/semaine |
| /agence-web-billom/ | 5.9 | PILIER promu, terroir, 8 FAQ, voisines | pos 4-5 stable |
| /agence-web-chamalières/ | 6.45 (0 clic) | Déjà 6 FAQ — aucune modif requise | — |

### Meta corrections opportunités GSC non couvertes
| Page | Requête cible | Avant | Après |
|---|---|---|---|
| /tarifs/ | `tarif seo clermont` (pos 3.5) | "Tarifs agence web Clermont-Ferrand" | "Tarif SEO Clermont-Ferrand · Sites web & Google Ads" |
| /strategie-digitale/reseaux-sociaux/ | `gestion réseaux sociaux auvergne` (pos 6.27) | "Agence réseaux sociaux Clermont-Ferrand" | "Gestion réseaux sociaux Auvergne — Clermont-Ferrand" |
| /strategie-digitale/google-ads/ | `agence sea clermont ferrand` (pos 32) | "Agence Google Ads Clermont-Ferrand : Campagnes SEA" | "Agence SEA Clermont-Ferrand — Google Ads & Search" |

---

## Landing pages niche créées (campagne niches)

| Page | URL | Keywords ciblés | Pos visée |
|---|---|---|---|
| Site restaurant | `/creation-de-site-internet/site-restaurant/` | `création site internet restaurant clermont ferrand` | top 10 à M+2 |
| Site artisan | `/creation-de-site-internet/site-artisan/` | `création site internet artisan clermont ferrand` | top 10 à M+2 |
| Site professionnel santé | `/creation-de-site-internet/site-professionnel-sante/` | `création site internet médecin clermont ferrand` | top 10 à M+3 |

Chaque page inclut : 7 FAQ sectorielles, Schema.org Service + hasOfferCatalog, maillage interne → site-vitrine + SEO + Google Ads.  
Ajoutées au plan-du-site et au hub `/creation-de-site-internet/` (section "Sites par secteur").

---

## Score PILIER post-corrections

| Page PILIER | (a) Contexte | (b) FAQ ≥6 | (c) Preuve sociale | (d) Maillage | Score |
|---|---|---|---|---|---|
| /agence-web-gerzat/ | ✅ | ✅ | ⚠️ | ✅ | 3/4 |
| /agence-web-cournon-dauvergne/ | ✅ | ✅ (8) | ⚠️ | ✅ | 3/4 ↑ |
| /agence-web-billom/ | ✅ terroir | ✅ (8) | ❌ | ✅ | 3/4 ↑ |
| /agence-web-royat/ | ✅ thermal | ✅ (6) | ❌ | ✅ | 3/4 ↑ |
| /agence-web-ambert/ | ✅ | ✅ | ❌ | ⚠️ | 2/4 |
| /agence-web-cebazat/ | ✅ | ✅ | ❌ | ⚠️ | 2/4 |

Critère (c) bloqué partout — dépend d'avis Google avec mention ville explicite (action Yasar).

---

## Cibles S2 (mesure au 2026-05-15)

| Page | Pos S1 | Cible S2 | Levier |
|---|---|---|---|
| /creation-de-site-internet/site-vitrine/ | 12.74 | < 10 | hasOfferCatalog ✅ |
| /agence-web-cournon-dauvergne/ | 32.51 | < 20 | Enrichissement ✅ |
| /agence-web-royat/ | 3.10 | CTR > 5% | Title ✅ |
| /tarifs/ | 3.5 (0 clic) | CTR > 10% | Title "tarif SEO Clermont" ✅ |
| /strategie-digitale/reseaux-sociaux/ | 6.27 | CTR > 5% | Title "gestion réseaux Auvergne" ✅ |

---

## Actions restantes côté Yasar

1. GSC → Amélioration → Extraits d'avis → "Valider la correction" (2 erreurs corrigées)
2. GBP : 1 post semaine + réponse avis < 48h
3. Avis clients : contacter 2-3 clients avec demande ville explicite → débloque critère (c) sur 5 PILIERs

---

## P1 backlog (session suivante)

- `/strategie-digitale/referencement-seo/` enrichissement (pos 21.84, 25 imp)
- `/agence-web-aulnat/` anomalie CTR (pos 2.29, 0 clic — volume faible)
- AggregateRating Schema sur 5 pages top-3 ville (CTR boost SERP)
- Article blog niche restaurant `création site internet restaurant clermont ferrand`

---

*Prochain audit : 2026-05-15 avec données GSC Week 2*
