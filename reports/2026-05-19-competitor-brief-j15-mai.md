# Brief Compétitif YK Groupe — 2026-05-19 (J15 mai)
*Veille bimensuelle · agent : competitor-intelligence-strategist · cycle J15 mai 2026*
*Référence brief précédent : `reports/2026-05-06-mode3-competitor-brief-delta.md`*

---

## Résumé exécutif

Cycle calme sur le panel principal : 4/5 concurrents stables (Vert). Un signal Jaune confirmé sur Webandcrea (expansion 63 avec Chamalières désormais mentionnée). **Signal P0 critique** : la page `/agence-web-gerzat/` n'est pas indexée par Google 13 jours après son déploiement, alors que 5 concurrents (dont des acteurs non identifiés à J6) occupent le SERP Gerzat.

---

## Signaux du cycle

| Concurrent | Signal observé | Classification | Action recommandée |
|---|---|---|---|
| **Digicomarket** | H1 ×6, 0 Schema.org, 0 meta — AUCUNE optimisation depuis J6 | 🟢 Vert | Aucune — statu quo confirmé |
| **Webandcrea** | Chamalières désormais mentionnée dans périmètre géo (nouveau vs J6) | 🟡 Jaune | Surveiller — si page /creation-site-internet-a-chamalieres/ apparaît → escalade `local-seo-strategist` |
| **Dezyneo** | 0 changement vs J6 — 0 Schema.org, 0 tarifs, 0 estimateur. CLF + Thiers + Cournon + Riom + Chamalières + Issoire | 🟡 Jaune | Aucune action — pas de menace immédiate. Qualifié panel #5. |
| **Goodigital** | "Facturation Électronique" dans menu Digitalisation (confirmé). Anti-tarif maintenu. 99 avis certifiés blockchain. | 🟢 Vert | Amplifier transparence YK — avantage narratif intact |
| **COQPIT** | Stable. Pas de tarifs, pas d'estimateur. Incohérence avis : 231 vs 180 affichés. | 🟢 Vert | Aucune |
| **LeDupplex** | Stable. CLF uniquement. Pas d'expansion géo ni de nouveaux services. | 🟢 Vert | Aucune |

---

## 🔴 Signal hors-panel CRITIQUE — SERP Gerzat (nouveaux entrants)

Requête "agence web Gerzat 63360" — résultats Google 2026-05-19 :

| Position | Acteur | URL | Statut panel |
|---|---|---|---|
| ~1 | **VWEB** | v-web.fr/creation-site-internet-agence-web-a-gerzat-63 | ❌ **Non identifié à J6** |
| ~2 | **Digicomarket** | digicomarket.fr/agence-communication-gerzat-63360/ | 🟢 Panel — vulnérable (H1×6, 0 Schema) |
| ~3 | **WeCraftApps** | wecraftapps.com/votre-agence-web-locale/gerzat | ❌ **Non identifié à J6** |
| ~4 | **NR Partners** | nr-partners.fr/agence-web/puy-de-dome-63/gerzat/ | ❌ **Non identifié à J6** |
| ~5 | **InfoRéso** | inforeso.fr/.../creation-de-site-e-commerce-gerzat... | ❌ **Non identifié à J6** |
| **Absent** | **YK Groupe** | yk-groupe.com/agence-web-gerzat/ | ⚠️ **Non indexée** |

**Diagnostic `/agence-web-gerzat/`** :
- Page existante dans `src/data/villes.ts` (slug 'gerzat', contenu enrichi, titre et FAQ complets)
- `site:yk-groupe.com/agence-web-gerzat` → **0 résultat Google**
- Déployée via route dynamique `agence-web-[ville].astro` — présente dans le build
- Cause probable : Google n'a pas encore crawlé cette URL malgré les 13 jours écoulés depuis le commit 45bccc0
- **Action immédiate** : demander un crawl forcé via Google Search Console ("Inspection d'URL" → "Demander l'indexation")

---

## SWOT Velocity — Changements nets J6 → J15

| Dimension | J6 | J15 | Delta | Signal |
|---|---|---|---|---|
| Webandcrea expansion 63 | Aubière + Riom | + Chamalières mentionnée | ⬆️ s'intensifie | 🟡 Surveiller page Chamalières |
| SERP Gerzat — YK absent | Page P0 non créée | Page créée mais non indexée | → Risque persistant | 🔴 GSC crawl forcé |
| SERP Gerzat — nouveaux acteurs | Digicomarket seul identifié | +4 acteurs non-panel | ⬆️ Nouveau signal | 🟡 Qualifier VWEB |
| Dezyneo menace | Entrant à qualifier | Confirmé 🟡 Jaune, pas d'évolution | → Stable | Aucune |
| Goodigital anti-tarif | Avantage narratif YK | Confirmé — position maintenue | → Stable | 🟢 Amplifier copy |
| Estimateur YK (unique) | 0 concurrent | 0 concurrent confirmé | → Stable | 🟢 Avantage intact |
| Schema.org 100% YK | 0 concurrent | 0 concurrent confirmé | → Stable | 🟢 Avantage intact |

**Synthèse Velocity** : le panel historique est stable. La menace réelle est l'expansion SERP Gerzat par des acteurs de geo-pages (VWEB, NR Partners, WeCraftApps) que le panel J6 n'avait pas identifiés. Ces acteurs utilisent une stratégie de page-farming locale similaire à Digicomarket — vulnérables techniquement (0 Schema.org probable), mais présents. L'urgence P0 reste l'indexation de `/agence-web-gerzat/`.

---

## Qualification à lancer — VWEB.fr

Signal détecté : VWEB semble classé ~#1 "agence web Gerzat 63360". Critères de qualification rapide (20 min) :
- URL exacte : `v-web.fr/creation-site-internet-agence-web-a-gerzat-63`
- Vérifier : H1 unique ? Schema.org ? Meta description ? Tarifs ? Localisation réelle (Gerzat ou page-farming) ?
- Classification probable : 🟡 Jaune (page-farming) ou 🔴 Rouge (agence locale réelle avec ancrage Gerzat)
- Recommandation : **qualifier lors de la prochaine session avant J1 juin**

---

## Pertes de deals — Registre J15 mai 2026

| Catégorie | Cas ce mois | Cumulé | Signal expansion ? |
|---|---|---|---|
| Prix | — | 0 | Non |
| Concurrent local | — | 0 | Non |
| Délai | — | 0 | Non |
| Freelance | — | 0 | Non |
| Plateforme | — | 0 | Non |
| Pas mûr | — | 0 | Non |

*Registre toujours vide — activer documentation active dès le prochain deal non signé.*

---

## Recommandations actionnables

### P0 — Immédiat (≤ 24h)
| Action | Responsable | KPI |
|---|---|---|
| **GSC : "Inspection d'URL" sur `/agence-web-gerzat/`** → "Demander l'indexation" | Yasar (action manuelle GSC) | Page indexée sous 48-72h |

### P1 — Avant J1 juin (≤ 30j)
| Action | Responsable | KPI |
|---|---|---|
| **Qualifier VWEB.fr sur Gerzat** : page-farming ou ancrage local réel ? Schema.org ? | Competitor agent (session suivante) | Classification Rouge/Jaune documentée |
| **Surveiller Webandcrea** : créent-ils une page /chamalieres/ ? | Veille passive J1 juin | Signal si page apparaît |
| **Amplifier copy transparence tarifs** sur pages services (réponse narrative à Goodigital) | Claude (Cat.1) | CTR pages tarifs |

### P2 — J1 juin
| Action | KPI |
|---|---|
| Vérifier si YK `/agence-web-gerzat/` est apparue dans le SERP | Top 5 "agence web Gerzat" en < 45j depuis déploiement |
| Confirmer Dezyneo : pas d'estimateur ni de tarifs lancés | Statu quo Jaune confirmé |
| Activer registre de pertes de deals si ≥ 1 deal non signé ce mois | Catégorie documentée |

---

## Recommandations cross-agents

| Signal | Agent recommandé | Contexte |
|---|---|---|
| SERP Gerzat occupé par 5 acteurs de geo-pages | `local-seo-strategist` | Qualifier VWEB + stratégie top 1 Gerzat si page non indexée dans 7 jours |
| Goodigital anti-tarif = avantage narratif YK toujours intact | `brand-storytelling-strategist` | Formaliser "transparence = valeur" dans le WHY statement — Goodigital maintient explicitement la posture anti-tarif |
| Webandcrea cible Chamalières (signal nouveau) | `local-seo-strategist` | Priorité de création page Chamalières à rehausser si Webandcrea publie avant YK |

---

## Panel concurrentiel — version J15 mai 2026

| # | Concurrent | Localisation | Dangerosité | Changement J6→J15 |
|---|---|---|---|---|
| 1 | **COQPIT** | Clermont-Ferrand | 🔴 HAUTE | Stable |
| 2 | **Goodigital** | Clermont-Ferrand | 🔴 HAUTE | Stable — Facturation Élec. confirmée |
| 3 | **Webandcrea** | Vichy (03) | 🟡 MONTANTE | Chamalières mentionnée — expansion +1 |
| 4 | **LeDupplex** | Clermont-Ferrand | 🟡 MOYENNE | Stable |
| 5 | **Dezyneo** | Clermont-Ferrand | 🟡 JAUNE | Stable — qualifié confirmé |
| 🆕 | **VWEB** | ? (à qualifier) | ❓ À qualifier | Détecté SERP Gerzat ~#1 |
| — | Digicomarket | Ennevelin (59) | 🟢 FAIBLE | Stable — 0 optimisation |
| — | AgenceWebDP | Clermont-Ferrand | 🟡 SECONDAIRE | Trimestriel |

---

*Rapport archivé : `reports/2026-05-19-competitor-brief-j15-mai.md`*
*Prochaine veille officielle : **2026-06-01 (J1 juin)** · Brief complet 40 min*
*Auteur : competitor-intelligence-strategist*
