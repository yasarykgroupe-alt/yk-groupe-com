# Rapport SERP Tracker — 2026-05-12

**Agent** : serp-tracker-agent (mesure manuelle Yasar — Chrome incognito + `&gl=fr&hl=fr&pws=0`)
**Domaine** : yk-groupe.com · **Source** : Google.fr top 30 organique
**Méthode** : extraction Chrome stealth bloquée par Google, fallback validation humaine en mode incognito
**KW mesurés** : 21 / 47 · **KW à mesurer cycle suivant** : 26

> Le tracker headless Playwright a été bloqué par Google (faux résultats hors top 20 sur des KW où nous sommes #1). Cycle 2026-05-12 : passage en mesure manuelle. Évolution M+1 documentée : fallback DuckDuckGo automatique + intégration GSC API à étudier (cf. agent `serp-tracker-agent` § Évolution continue).

---

## Auto-évaluation (KW mesurés)

| Métrique | Valeur | Cible | Statut |
|---|---|---|---|
| Coverage (KW yk-groupe.com indexé top 30) | **100%** (21/21) | ≥ 95% | ✅ |
| Position #1 | **11 KW** (52%) | maximiser | ✅ |
| Top 3 | **17 KW** (81%) | maximiser | ✅ |
| Top 10 | **20 KW** (95%) | ≥ 80% | ✅ |
| Hors top 10 | 1 KW (Issoire) | minimiser | 🟡 |
| Hors top 30 | 0 KW | 0 | ✅ |

---

## Distribution positions

```
Position #1     : ███████████                    11
Position #2-3   : ██████                          6
Position #4-10  : ███                             3
Position #11-30 : █                               1
Hors top 30     :                                 0
```

---

## Top performers — Position #1 (11 KW)

| KW | URL ciblée | Position |
|---|---|---|
| agence web ambert | `/agence-web-ambert/` | **#1** 🥇 |
| agence web aulnat | `/agence-web-aulnat/` | **#1** 🥇 |
| agence web billom | `/agence-web-billom/` | **#1** 🥇 |
| agence web cébazat | `/agence-web-cebazat/` | **#1** 🥇 |
| agence web ceyrat | `/agence-web-ceyrat/` | **#1** 🥇 |
| agence web la bourboule | `/agence-web-la-bourboule/` | **#1** 🥇 |
| agence web lempdes | `/agence-web-lempdes/` | **#1** 🥇 |
| agence web royat | `/agence-web-royat/` | **#1** 🥇 |
| audit seo gratuit clermont-ferrand | `/audit-seo-gratuit/` | **#1** 🥇 |
| faq agence web clermont-ferrand | `/faq/` | **#1** 🥇 |
| seo artisans btp puy-de-dôme | `/strategie-digitale/seo-artisans-batiment-puy-de-dome/` | **#1** 🥇 |

## Top 3 (positions 2-3) — 6 KW

| KW | URL ciblée | Position |
|---|---|---|
| agence web mozac | `/agence-web-mozac/` | #2 |
| agence instagram ads clermont-ferrand | `/strategie-digitale/instagram-ads-clermont-ferrand/` | #2 |
| gestion réseaux sociaux auvergne | `/strategie-digitale/reseaux-sociaux/` | #2 |
| tarifs seo tpe pme auvergne | `/strategie-digitale/seo-tarifs-tpe-pme-auvergne/` | #2 |
| agence web saint-flour | `/agence-web-saint-flour/` | #3 |
| blog agence web clermont-ferrand | `/blog/` | #3 |

## Top 10 (positions 4-10) — 3 KW

| KW | URL ciblée | Position |
|---|---|---|
| agence web aubière | `/agence-web-aubiere/` | #4 |
| tarif seo clermont-ferrand | `/tarifs/` | #7 |
| agence web gerzat | `/contact/` ⚠️ | #8 |

## Hors top 10 — 1 KW

| KW | URL ciblée | Position |
|---|---|---|
| agence web issoire | `/agence-web-issoire/` | 2ème page (~#11-20) |

---

## ⚠️ Cas particulier — Gerzat

| Asset | Position | Note |
|---|---|---|
| Google Business Profile (GMB) | **#1** 🥇 | siège physique optimisé |
| `/agence-web-gerzat/` (page dédiée) | non visible top 10 | la page contact `/contact/` est référencée à #8 à sa place |

**Diagnostic** : Google priorise la **page contact** (qui contient l'adresse Gerzat structurée + Schema.org LocalBusiness) plutôt que la landing dédiée `/agence-web-gerzat/`. La landing dédiée n'apparaît pas dans le top 10 alors que c'est notre commune principale (siège).

**Hypothèses** :
1. Cannibalisation : `/contact/` et `/agence-web-gerzat/` rivalisent sur le même KW, Google choisit la plus crédible (contact = plus de signaux d'adresse exacte)
2. Profondeur topique insuffisante sur `/agence-web-gerzat/` vs les villes alentour (Aulnat, Billom, Cébazat où nous sommes #1)
3. Manque de backlinks ou citations NAP côté `/agence-web-gerzat/`

---

## KW à mesurer cycle suivant (26 KW)

| # | KW | Page ciblée | Priorité |
|---|---|---|---|
| 1 | agence web clermont-ferrand | `/` | P0 (KW pilier) |
| 2 | agence web beaumont | `/agence-web-beaumont/` | P1 |
| 3 | agence web brioude | `/agence-web-brioude/` | P2 |
| 4 | agence web chamalières | `/agence-web-chamalieres/` | P1 |
| 5 | agence web clermont-ferrand | `/agence-web-clermont-ferrand/` | P0 (landing dédiée) |
| 6 | agence web cournon-d'auvergne | `/agence-web-cournon-dauvergne/` | P1 |
| 7 | agence web pont-du-château | `/agence-web-pont-du-chateau/` | P2 |
| 8 | agence web riom | `/agence-web-riom/` | P1 |
| 9 | agence web thiers | `/agence-web-thiers/` | P2 |
| 10 | agence web vichy | `/agence-web-vichy/` | P2 |
| 11 | devis gratuit site internet clermont-ferrand | `/contact/` | P1 |
| 12 | création site internet clermont-ferrand | `/creation-de-site-internet/` | P0 (hub service) |
| 13 | hébergement web clermont-ferrand | `/creation-de-site-internet/hebergement-web/` | P2 |
| 14 | création site internet artisan clermont-ferrand | `/creation-de-site-internet/site-artisan/` | P1 |
| 15 | création site e-commerce clermont-ferrand | `/creation-de-site-internet/site-e-commerce/` | P1 |
| 16 | création site médecin clermont-ferrand | `/creation-de-site-internet/site-professionnel-sante/` | P2 |
| 17 | création site internet restaurant clermont-ferrand | `/creation-de-site-internet/site-restaurant/` | P2 |
| 18 | création site vitrine clermont-ferrand | `/creation-de-site-internet/site-vitrine/` | P1 |
| 19 | estimer prix site internet | `/estimer-mon-projet/` | P1 |
| 20 | réalisations agence web auvergne | `/nos-realisations/` | P2 |
| 21 | agence digitale auvergne | `/notre-histoire/` | P1 |
| 22 | stratégie digitale clermont-ferrand | `/strategie-digitale/` | P1 |
| 23 | agence facebook ads clermont-ferrand | `/strategie-digitale/facebook-ads-clermont-ferrand/` | P1 |
| 24 | agence google ads clermont-ferrand | `/strategie-digitale/google-ads/` | P1 |
| 25 | agence seo clermont-ferrand | `/strategie-digitale/referencement-seo/` | P0 |
| 26 | (skip /plan-du-site/, redondant) | — | — |

---

## Plan d'exécution (actions recommandées)

### P0 — Cette semaine

1. **Mesurer manuellement les 4 KW P0** : `agence web clermont-ferrand` (×2 — home et landing dédiée), `création site internet clermont-ferrand`, `agence seo clermont-ferrand`. Ce sont les piliers business — savoir où on est = condition obligatoire avant tout fix SEO.
2. **Issoire — débloquer la 2ème page** : ajouter Schema.org LocalBusiness avec `areaServed` Issoire enrichi, +2 FAQ spécifiques niche Issoire, +2 backlinks (annuaires locaux Auvergne).
3. **Gerzat — résoudre cannibalisation** : décider si `/agence-web-gerzat/` doit pointer canonical vers `/contact/` ou renforcer son autorité topique propre (recommandé : enrichir la landing dédiée car siège physique).

### P1 — Ce mois

4. **Étendre la mesure aux 16 KW P1 non mesurés** (cf. tableau ci-dessus).
5. **Pages 4-7 → 1-3** : optimiser `agence web aubière` (#4 → top 3) et `tarif seo clermont-ferrand` (#7 → top 3) qui sont au bord du basculement.
6. **Tracker DOM fix** : étudier intégration Search Console API (données officielles fraîches sans bloquage) ou fallback DDG documenté dans l'agent `serp-tracker-agent`.

### P2 — Ce trimestre

7. **Mesurer les KW restants** (P2 villes secondaires + services niche).
8. **Cycle bi-mensuel** : J+15 (2026-05-27) mesure de delta sur le panel mesuré aujourd'hui pour détecter régressions/progressions.

---

## Synthèse stratégique

**Ce qui marche** :
- 95% du panel mesuré en top 10 → l'effort SEO local par ville porte ses fruits
- 11 positions #1 dont 8 villes Puy-de-Dôme + 3 KW services premium (audit gratuit, FAQ, SEO BTP)
- Couverture SEO villes alentour quasi parfaite (Aulnat, Billom, Cébazat, Ceyrat, La Bourboule, Lempdes, Royat tous #1)

**Ce qui ne marche pas** :
- **Issoire** : seule ville hors top 10 → action P0
- **Gerzat** : page dédiée non visible alors que c'est le siège → cannibalisation `/contact/`
- **Tracker auto bloqué par Google** : le tracking mensuel ne peut pas se faire de façon automatique sans API officielle (GSC ou SerpAPI)

**Non mesuré donc inconnu** :
- Les **piliers business** (CLF, SEO CLF, création site CLF) ne sont pas dans le panel mesuré aujourd'hui → priorité absolue pour cycle suivant
- Sans ces données, impossible de savoir si notre stratégie pilier est efficace ou si seul le SEO local "villes secondaires" performe

---

## Évolution agent `serp-tracker-agent`

Le tracker Playwright headless reste bloqué par Google malgré le stealth fingerprint et les délais aléatoires. À documenter dans `.claude/skills/serp-tracker-agent/SKILL.md` :

- **M+1** : passer à une intégration **Google Search Console API** (données officielles fraîches, pas de scraping, mais ne mesure que les pages indexées dans GSC — pas la position absolue vs concurrents)
- **M+2** : fallback DDG automatique si > 30% des KW reviennent en "hors top 30" sur 2 cycles consécutifs (signal de blocage Google)
- **M+3** : intégration **SerpAPI** ou **DataForSEO** (payant ~50€/mois) pour mesure fiable cross-source

Pour le cycle Mode 3 J+15 : **mesure manuelle Yasar** restera la méthode de référence tant que la stack tracker auto n'est pas fiabilisée.

---

*Rapport produit par serp-tracker-agent en mode dégradé (mesure manuelle Yasar). Cycle Mode 3 bi-mensuel. Prochain cycle : 2026-05-27.*
