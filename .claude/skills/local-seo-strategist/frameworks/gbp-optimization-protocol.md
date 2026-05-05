# GBP Optimization Protocol — YK Groupe · Whitespark 2024

> Complète `local-seo-strategist/SKILL.md` — protocole mensuel d'audit Google Business Profile. Durée cible : 30 min en régime courant / 110 min en audit complet.
> Cohérence Schema.org ↔ GBP : déléguer à `frontend-best-practices` (nom/adresse/téléphone identiques entre JSON-LD `LocalBusiness` et profil GBP).

---

## North Star KPI — GBP

**Métrique principale** : Taux de conversion recherches → actions = (appels + itinéraires + clics site web) ÷ total recherches × 100
**Seuil cible** : 8-12% (Whitespark benchmarks agences locales B2B France)
**Source** : GBP > Insights > Actions sur le profil — granularité mensuelle

---

## Hiérarchisation des 9 catégories — ROI par heure (priorité solo)

| Catégorie | Poids | Temps mensuel | ROI/heure | Priorité YK |
|---|---|---|---|---|
| Complétude profil | 10% | 15 min | 40%/h | **P0** — impact structurel, audit rapide |
| Photos et médias | 8% | 20 min | 24%/h | **P0** — récence < 90j critique pour ranking |
| Avis clients | 16% | 30 min | 32%/h | **P0** — volume + récence non délégables |
| Publications GBP | 7% | 45 min | 9%/h | **P0** — cadence visible, impact engagement |
| Catégories GBP | 13% | 10 min | 78%/h | **P1** — stable une fois configuré correctement |
| Q&A proactif | — | 20 min | élevé | **P1** — contrôle narratif, contenu indexable |
| Signaux comportementaux | 10% | 10 min | 60%/h | **P1** — optimisation UX profil, essentiellement one-shot |
| Citations NAP | 10% | 15 min (trimestre) | 40%/h | **P1** — voir Framework 2 SKILL.md, cadence trimestrielle |
| Proximité | 18% | 0 min | — | **P2** — non actionnable mensuellement (adresse fixe) |
| Site web + Schema.org | 8% | 10 min | 48%/h | **P2** — déléguer `frontend-best-practices` |

**Règle "30 min chargées"** : exécuter uniquement les 4 lignes P0 → 110 min, couvre 41% du poids total de ranking.

---

## Checklist audit mensuel — Ordre d'exécution

### [P0] Complétude profil — 15 min · Poids 10%

- [ ] Description > 750 caractères avec "agence web Clermont-Ferrand" + "Gerzat" dans le corps
- [ ] Horaires à jour et identiques au pied de page du site (cohérence inter-canaux)
- [ ] URL "Site web" pointe sur `https://yk-groupe.com/` — HTTPS, pas une page interne
- [ ] Catégorie principale : **Agence web** — vérifier mensuellement (Google peut proposer des changements)
- [ ] Attributs renseignés : "Devis en ligne disponible", "Accessible PMR" si applicable
- [ ] 0 question Q&A sans réponse ? (déléguer protocole Q&A si oui)

### [P0] Photos et médias — 20 min · Poids 8%

- [ ] ≥ 2 photos publiées ce mois (cible 10-20/mois en régime actif)
- [ ] Dernière photo datée de moins de 90 jours ?
- [ ] Types couverts ce mois : réalisations clients (priorité) > équipe > locaux ZAE Entrepreneurs
- [ ] Légende descriptive avec localisation (ex : "Refonte e-commerce Clermont-Ferrand — YK Groupe")
- [ ] Format : 1080×1080 min, JPEG < 5 Mo, nom de fichier descriptif avant upload

### [P0] Avis clients — 30 min · Poids 16%

- [ ] Volume : ≥ +2 avis ce mois ?
- [ ] Récence : ≥ 1 avis daté < 30 jours ?
- [ ] Réponses : 100% des avis répondus sous 48h ? (réponse patron, personnalisée, pas de template copié)
- [ ] Diversité thèmes : avis mentionnant services distincts (création, SEO, maintenance, Ads) ?
- [ ] 0 avis en 60 jours → signal d'urgence, escalader `upsell-lifecycle-strategist`
- [ ] Lancer protocole de collecte si score insuffisant (voir section Protocole avis)

### [P0] Publications GBP — 45 min · Poids 7%

- [ ] ≥ 2 publications ce mois : 1 réalisation client + 1 conseil technique
- [ ] Chaque publication avec CTA explicite ("Demander un devis", "Voir la réalisation complète")
- [ ] Téléphone visible dans ≥ 1 publication/mois
- [ ] Types alternés : Offre · Actualité · Événement (ne pas publier 2× le même type consécutivement)
- [ ] Ton et orthographe cohérents avec la brand YK Groupe

### [P1] Catégories GBP — 10 min · Poids 13%

- [ ] Catégorie principale : **Agence web** (vérifier, Google peut la modifier sans notification)
- [ ] Catégories secondaires (≤ 9) actives : Agence de référencement · Agence de marketing digital · Consultant en informatique · Développeur web · Agence de communication
- [ ] Aucune catégorie active non couverte par les services réels YK — risque de confusion d'intent

### [P1] Signaux comportementaux — 10 min · Poids 10%

- [ ] Téléphone format 04 XX XX XX XX visible au-dessus du fold profil
- [ ] Bouton "Appeler" testé (numéro actif, ne sonne pas occupé)
- [ ] Lien "Itinéraire" centré sur ZAE des Entrepreneurs, Gerzat 63360 (vérifier le pin une fois/trimestre)

---

## Protocole de collecte d'avis Google — Test A/B J+14 vs J+30

**Contexte** : J+14 capture l'enthousiasme du lancement avant résultats tangibles. J+30 capture l'expérience post-résultats, mais risque de refroidissement émotionnel. Test A/B empirique pour décision fondée sur données réelles.

**Protocole** : sur les 20 prochains projets livrés, alterner J+14 et J+30 (10 projets par cohorte). Message de collecte identique — seul le timing change.

**Mesures par cohorte** : taux de réponse NPS · score NPS moyen · taux de conversion NPS → avis Google public.

**Décision après 20 projets** : adopter le trigger qui maximise la conversion en avis Google public, à condition que le score NPS moyen ne baisse pas de plus de 10 points entre les deux cohortes. Déléguer le tracking → `upsell-lifecycle-strategist` (NPS closed loop).

**Message de collecte** :
> "Bonjour [Prénom], votre site est en ligne depuis [X jours]. Sur 10, quelle est la probabilité que vous recommandiez YK Groupe à un proche ou confrère ?"
> → Score ≥ 9 : invitation Google review immédiate · Score 7-8 : relance J+7 · Score ≤ 6 : appel perso J+48

---

## Q&A proactive — Contrôle du narratif GBP

**Principe** : ne pas attendre que des prospects posent des questions non maîtrisées. Publier soi-même les questions qu'un prospect TPE/PME se pose — contrôle le narratif et ajoute du contenu indexable au profil.

**10 questions à publier (depuis un compte Google tiers, répondre depuis le compte propriétaire)** :
1. "Combien coûte un site internet professionnel en Auvergne ?"
2. "Combien de temps faut-il pour créer un site internet ?"
3. "Faites-vous la maintenance des sites que vous créez ?"
4. "Est-ce que YK Groupe s'occupe du référencement SEO ?"
5. "Travaillez-vous uniquement à Clermont-Ferrand ou dans toute l'Auvergne ?"
6. "Puis-je modifier mon site moi-même après livraison ?"
7. "Proposez-vous des sites e-commerce ?"
8. "Comment se déroule un projet de création de site avec YK Groupe ?"
9. "Quel est le délai pour apparaître en première page Google ?"
10. "Proposez-vous des devis gratuits ?"

**Vérification mensuelle** : aucune question publique restée sans réponse > 48h.

---

## Données de référence YK Groupe — Profil GBP

| Champ | Valeur de référence | Cohérence à vérifier |
|---|---|---|
| Nom | YK Groupe | Identique dans JSON-LD `LocalBusiness.name` → `frontend-best-practices` |
| Adresse | ZAE des Entrepreneurs, Gerzat, 63360 | Identique JSON-LD + pied de page + page contact |
| Téléphone | 04 XX XX XX XX (format fixe local) | Identique JSON-LD + page contact + citations NAP top 20 |
| URL | https://yk-groupe.com/ | Canonical HTTPS sans paramètres |
| Langue | Français (FR) uniquement | Ne pas activer EN — YK ne livre pas en anglais |
| Zone de chalandise | Puy-de-Dôme (63) + Allier (03) si Vichy A/B test actif | Cohérent avec `GeoShape` niveau 3 Schema.org |

---

## Format de livrable — Rapport GBP mensuel

```markdown
# Audit GBP YK Groupe — {YYYY-MM}

## North Star : conversion recherches → actions : __% (cible 8-12%)

| Catégorie | Statut | Action ce mois |
|---|---|---|
| Complétude | ✅/⚠️/🔴 | |
| Photos | ✅/⚠️/🔴 | |
| Avis clients | ✅/⚠️/🔴 | |
| Publications | ✅/⚠️/🔴 | |
| Catégories | ✅/⚠️/🔴 | |
| Q&A | ✅/⚠️/🔴 | |

## Test A/B avis
{Cohorte actuelle : J+14 / J+30 | Projets dans la cohorte : N | Résultats si N ≥ 10}

## Action P0 si North Star < 8%
{1 action prioritaire + délégation si nécessaire}
```
