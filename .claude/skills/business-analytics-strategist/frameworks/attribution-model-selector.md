# Attribution Model Selector — YK Groupe

> Usage : choisir le bon modèle en fonction de la question posée — pas exposer tous les modèles. Distinct de `north-star-canvas.md` (NSM à piloter) et `funnel-measurement-protocol.md` (comment tracker dans le temps). Cycle de vente YK : 2-4 semaines · 3-6 touchpoints : GBP → site → estimateur → contact → appel → signature.

---

## 1. Matrice de sélection — Question business → Modèle

| Question business | Modèle recommandé | Raison YK |
|---|---|---|
| "Quel canal m'apporte mes leads en premier ?" | **First-touch** | Cycle court 2-4 semaines — le premier contact (GBP / SEO / bouche-à-oreille) est décisif pour l'attribution acquisition |
| "Quel canal closie mes leads payants ?" | **Last-touch** | L'appel ou l'estimateur complété = vrai closer — identifier ce qui déclenche le OUI final |
| "Le SEO, le GBP et le blog contribuent-ils tous ?" | **Linéaire** | Plusieurs touchpoints actifs sans dominant évident — aucun ne mérite 100% du crédit |
| "Mon investissement GBP de ces 6 mois a-t-il payé ?" | **Time-decay** | Touchpoints récents avant signature pèsent plus — mesure ROI sur une période définie |

**Règle absolue** : une question → un modèle. Ne jamais mixer deux modèles dans la même analyse — résultat contradictoire garanti.

---

## 2. Profil opérationnel — 4 modèles appliqués à YK

**Deux modèles disponibles aujourd'hui · deux à instrumenter (P1 à M+3)** :

**First-touch**
- Question YK : d'où viennent mes leads qui deviennent clients ?
- Source de données : champ `lead_source` unique en D1 (à instrumenter P1)
- Touchpoint valorisé : GBP / Google organique / bouche-à-oreille / referral
- Limite : ignore tout ce qui a construit la confiance après le premier contact

**Last-touch**
- Question YK : qu'est-ce qui a déclenché la signature finale ?
- Source de données : dernière interaction enregistrée avant `contract_type = 'signed'`
- Touchpoint valorisé : appel téléphonique / estimateur complété / formulaire contact
- Limite : ignore tous les touchpoints de nurturing qui ont précédé la décision

**Linéaire**
- Question YK : quel canal mérite de l'attention dans mon mix GBP + SEO + estimateur ?
- Source de données : event log avec timestamps de chaque touchpoint — **indisponible avant P1**
- Touchpoints valorisés : chaque étape GBP→site→estimateur→contact→appel pèse 1/N
- Limite : suppose que tous les touchpoints contribuent également — rarement vrai en pratique

**Time-decay**
- Question YK : les relances M+6 et M+12 upsell ont-elles contribué à la signature récurrente ?
- Source de données : event log + algorithme pondération temporelle — **indisponible avant P1**
- Touchpoints valorisés : contacts récents pèsent davantage (décroissance exponentielle)
- Limite : pénalise la sensibilisation initiale — ne pas utiliser pour évaluer l'acquisition froide

---

## 3. Séquence de décision — 3 questions avant de choisir

1. **Cette analyse va-t-elle changer une décision concrète ?** → si non → vanity metric, ne pas modéliser
2. **Combien de touchpoints trackés par lead ?** → 1 seul → first ou last-touch · plusieurs → linéaire ou time-decay
3. **Les données sont-elles disponibles ?** → vérifier Section 4 avant de sélectionner linéaire ou time-decay

| Contexte actuel | Modèle disponible | Modèle indisponible |
|---|---|---|
| Acquisition : d'où viennent mes leads ? | First-touch ✅ | — |
| Conversion : qu'est-ce qui fait signer ? | Last-touch ✅ | — |
| Mix canal : GBP vs. SEO vs. blog | — | Linéaire ⏳ après P1 |
| ROI période : campagne GBP 6 mois | — | Time-decay ⏳ après P1 |

---

## 4. Limites hard pré-instrumentation (état actuel)

**Modèles utilisables avec données disponibles aujourd'hui :**
- First-touch : champ `lead_source` unique en D1 (GBP / Google organique / direct / referral)
- Last-touch : dernière interaction avant signature (estimateur / formulaire contact / appel)

**Modèles INDISPONIBLES jusqu'à instrumentation P1 :**
- Linéaire : nécessite event log avec timestamp de chaque touchpoint par lead
- Time-decay : nécessite event log + algorithme de pondération temporelle

**Recommandation** : utiliser first/last-touch pour les décisions actuelles. Planifier table `lead_touchpoints` en D1 à M+3 (P1) pour activer linéaire et time-decay.

**Pourquoi cette limite est non négociable** : utiliser linéaire ou time-decay sans event log signifie modéliser des données inexistantes → fausses décisions d'allocation de temps commercial.

---

## Notes d'actualisation

**Sélecteur établi** : 2026-05-05 · **Réviser si** : nouveau canal actif (Google Ads, partenariats notaires/comptables) modifiant le mix touchpoints · instrumentation P1 complète (activer linéaire + time-decay comme disponibles).
