# Brief SEO Local YK Groupe — {Zone cible} — {YYYY-MM-DD}

> Auto-suffisant pour conduire et documenter un audit complet sans rouvrir le SKILL.md.
> Sources : Google Search Console · GBP Insights · Google Rich Results Test · `web_search` manuel.
> Frameworks de référence : `geo-mesh-architecture.md` (profondeur topique) · `gbp-optimization-protocol.md` (GBP) · `schema-competitive-moat.md` (Schema.org)

---

## 0. En-tête de mission

| Champ | Valeur |
|---|---|
| Date | {YYYY-MM-DD} |
| Déclencheur | {audit GSC mensuel · page ville sous-performante · Pack Local absent · revue trimestrielle} |
| Zone auditée | {Zone 1 Clermont métropole / Zone 2 Riom / Zone 3 Issoire / Zone 4 Thiers / Zone 5 Ambert / Toutes} |
| Sources disponibles | {GSC · GBP Insights · Rich Results Test · Cloudflare Analytics} |
| Période GSC | {préciser les dates — 30j ou 90j} |

---

## 1. Score composite de maturité SEO local : ___/100

**Formule** :
```
Score = (Profondeur topique piliers × 30%)
      + (Pack Local positions × 25%)
      + (GBP complétude × 25%)
      + (Schema.org niveau × 20%)
```

| Composante | Méthode de calcul | Valeur actuelle | Score partiel |
|---|---|---|---|
| Profondeur topique piliers (×30%) | Moyenne score /4 des piliers audités ÷ 4 × 100 | ___/4 moy. | ___× 0.30 = ___ |
| Pack Local positions (×25%) | Requêtes ville en pos. 1-3 ÷ requêtes ville auditées × 100 | ___% | ___× 0.25 = ___ |
| GBP complétude (×25%) | Score Whitespark 9 catégories — voir `gbp-optimization-protocol.md` | ___% | ___× 0.25 = ___ |
| Schema.org niveau (×20%) | Niveau 1 = 33 · Niveau 2 = 67 · Niveau 3 = 100 | Niv. ___ → ___ pts | ___× 0.20 = ___ |
| **Score global** | | | **___/100** |

Interprétation : < 40 = fondationnel · 41-60 = consolidation · 61-80 = croissance · > 80 = leadership local

---

## 2. Profondeur topique — Piliers prioritaires

> Source : `geo-mesh-architecture.md` — Tableau de Maturité. Remplir après lecture de chaque page pilier.
> Critère : 3/4 minimum pour qu'un pilier soit "mature". Consolider les piliers < 3/4 avant toute nouvelle page.

| Ville pilier | (a) Contexte 200m | (b) FAQ ×6 | (c) 2 cas clients | (d) 3 liens | Score | Statut |
|---|---|---|---|---|---|---|
| Clermont-Ferrand | ⬜ | ⬜ | ⬜ | ⬜ | /4 | À auditer |
| Gerzat | ⬜ | ⬜ | ⬜ | ⬜ | /4 | À auditer |
| Aubière | ⬜ | ⬜ | ⬜ | ⬜ | /4 | À auditer |
| Chamalières | ⬜ | ⬜ | ⬜ | ⬜ | /4 | À auditer |
| Cournon-d'Auvergne | ⬜ | ⬜ | ⬜ | ⬜ | /4 | À auditer |
| Riom | ⬜ | ⬜ | ⬜ | ⬜ | /4 | À auditer |
| Issoire | ⬜ | ⬜ | ⬜ | ⬜ | /4 | À auditer |

> Étendre aux 22 piliers pour un audit complet — `geo-mesh-architecture.md` · Prioriser : plus d'impressions GSC + score le plus bas = P0.

**Ville à traiter en P0 ce mois** : {nom — justification : X impressions GSC, score Y/4}

---

## 3. Pack Local — Positions sur 5 requêtes cibles

> Source : `web_search` manuel ("agence web [ville]" × 5 zones) ou GSC profil de position filtré.

| Requête cible | Position Pack Local | Impressions GSC/mois | Statut | Concurrent pos. 1 |
|---|---|---|---|---|
| "agence web Clermont-Ferrand" | ___ | ___ | ⬜ | ___ |
| "agence web Gerzat" | ___ | ___ | ⬜ | ___ |
| "création site internet Riom" | ___ | ___ | ⬜ | ___ |
| "agence web Issoire" | ___ | ___ | ⬜ | ___ |
| "agence SEO Clermont-Ferrand" | ___ | ___ | ⬜ | ___ |

Statut : ✅ pos. 1-3 · ⚠️ pos. 4-7 · 🔴 absent du Pack ou pos. > 7

---

## 4. GBP — North Star et alertes

> Source : rapport GBP mensuel de `gbp-optimization-protocol.md` — ne pas recalculer ici, reprendre le livrable.

| Métrique | Valeur actuelle | Seuil | Statut |
|---|---|---|---|
| Taux conversion recherches → actions | ___% | 8-12% | ⬜ |
| Avis collectés ce mois | ___ | ≥ 2 | ⬜ |
| Publications ce mois | ___ | ≥ 2 | ⬜ |
| Dernière photo < 90j | Oui/Non | Oui | ⬜ |

---

## 5. Schema.org — Niveau actuel et next step

> Source : `schema-competitive-moat.md` — graphe de dépendances (Sprint 1 / Sprint 2 / Sprint 3).

| Niveau | Schemas déployés | Rich snippets GSC | Statut |
|---|---|---|---|
| Niveau 1 | LocalBusiness · Service · FAQPage · BreadcrumbList | N/A | ✅ Actif |
| Niveau 2 | Offer · AggregateRating · Review | {apparu / non apparu} | ⬜ |
| Niveau 3 | GeoShape · SpeakableSpecification · HowTo | {apparu / non apparu} | ⬜ |

**Prochain schema à déployer** : {schema cible selon graphe dépendances + prérequis remplis ?} → spécification complète dans `schema-competitive-moat.md` → déléguer `frontend-best-practices`

---

## 6. Top 3 opportunités SEO local

### Opportunité 1 — {Titre bref}
**Ville pilier** : ___ · **Score profondeur** : /4 · **Position** : ___ sur "{requête}" · **Impressions GSC** : ___/mois
**Manque à gagner** : {calcul} = **€___/an**
**Action P0** : {action concrète + délégation skill}

> **Exemple pré-rempli** : Gerzat pilier à 1/4 (contexte ZAE présent, FAQ absente, 0 cas client, maillage incomplet) · position 9 sur "agence web Gerzat" · 180 impressions GSC/mois. Delta CTR position 9→3 estimé +6% (2% → 8%) : 180 × 6% = 10,8 clics/mois × 12 = 129 clics/an × 4% conversion = 5 leads/an × 35% closing × ACV €3 200 = **€5 600/an**. Action P0 : ajouter section économie locale ZAE des Entrepreneurs 200 mots + 6 FAQ Gerzat-spécifiques + 3 liens vers Clermont-Ferrand/Aubière/Cébazat → déléguer `karpathy-guidelines` (villes.ts) + `frontend-best-practices`.

---

### Opportunité 2 — {Titre bref}
**Ville pilier** : ___ · **Score profondeur** : /4 · **Position** : ___ sur "{requête}" · **Impressions GSC** : ___/mois
**Manque à gagner** : **€___/an**
**Action** : {action + délégation}

> **Exemple pré-rempli** : Riom pilier à 2/4 (contexte local + FAQ présente, 0 cas client nommé + maillage incomplet) · position 6 sur "agence web Riom" · 290 impressions GSC/mois. Delta CTR position 6→3 estimé +5% (3% → 8%) × 290 × 12 = 174 clics/an × 4% = 7 leads/an × 35% closing × ACV €3 200 = **€7 840/an**. Action P1 : ajouter 2 témoignages clients Riom (prénom + secteur artisanal + résultat) + 3 liens contextuels vers Mozac/Châtel-Guyon/Ménétrol → déléguer `frontend-best-practices`.

---

### Opportunité 3 — {Titre bref}
**Ville pilier** : ___ · **Score profondeur** : /4 · **Position** : ___ sur "{requête}" · **Impressions GSC** : ___/mois
**Manque à gagner** : **€___/an**
**Action** : {action + délégation}

> **Exemple pré-rempli** : Issoire absent du Pack Local (pos. 12+) · 210 impressions GSC/mois organic · GBP : 3 avis uniquement (AggregateRating non éligible) + dernière photo 110j. Atteindre Pack Local top 3 → visibilité estimée ×2,5 sur requêtes locales Issoire (Whitespark : Pack Local capte 44% du trafic local). Delta : 210 × 2,5 = 525 impressions additionnelles × CTR Pack 8% = 42 clics/mois × 12 = 504/an × 4% = 5 leads supplémentaires/an × 35% × ACV €3 200 = **€5 600/an**. Action P0 : +2 photos GBP Issoire ce mois + protocole collecte 5 avis (`gbp-optimization-protocol.md`) → débloque AggregateRating Sprint 2 (`schema-competitive-moat.md`). Action P1 : passer Issoire de 2/4 à 3/4 profondeur topique (critère manquant : cas client nommé).

---

## 7. Recommandations P0/P1/P2

| Priorité | Action | KPI de succès | Impact estimé | Délégation |
|---|---|---|---|---|
| P0 | {action urgente, < 1 semaine, réversible} | {KPI + seuil} | +€___/an | {skill global} |
| P0 | | | | |
| P1 | {action ce mois, dépendances résolues} | | +€___/an | |
| P2 | {action ce trimestre, planification} | | +€___/an | |

---

## 8. Handoff aux skills globaux

| Recommandation | Skill global | Spécification QUOI | Critère Go/No-Go |
|---|---|---|---|
| {Contenu profondeur topique pilier X} | `frontend-best-practices` + `karpathy-guidelines` | {section exacte à ajouter, mots cibles, acteurs locaux à nommer, ancres des 3 liens internes} | Score pilier passe de Y/4 à ≥ 3/4 sur 30j glissants |
| {Schema.org niveau 2 — prochain schema} | `frontend-best-practices` + `clean-code-ts` | {propriétés exactes — voir `schema-competitive-moat.md` section sprint correspondant} | Rich snippet apparu GSC dans les 8 semaines post-déploiement |
| {Recommandation 3} | | | |
