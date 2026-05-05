# INTEGRATION_GLOBAL_SKILLS — Délégation aux 4 skills globaux · YK Groupe

> Règle d'or : un agent stratégique définit QUOI et POURQUOI · un skill global définit le COMMENT technique. Un agent ne code jamais directement.

## Matrice de délégation — 9 agents × 4 skills

| Agent | karpathy-guidelines | backend-best-practices | frontend-best-practices | clean-code-ts |
|---|---|---|---|---|
| master-orchestrator | Planning — toujours en phase de préparation | Modes 1/5 implémentation API | Modes 1/4/6 refonte page /tarifs ou /estimer | Structures TypeScript si changent |
| strategic-conversion-auditor | Planning fixes CRO priorisés | API estimateur, D1 leads, endpoint contact | Friction UX, meta tags, microcopy | Types event tracking analytics |
| local-seo-strategist | Modifications chirurgicales pages géo | API review collection, endpoint GBP | JSON-LD Schema.org, meta, villes.ts | Extensions interface VilleData |
| premium-benchmark-strategist | Simplicity First avant copie de pattern | Chargement dynamique social proof | Implémentation patterns visuels premium | Structures données benchmark scoring |
| brand-storytelling-strategist | Planning refresh marque · cohérence copy | API blog narratif D1 | Copy meta/OG, microcopy composants | Constantes vocabulaire brand TypeScript |
| business-analytics-strategist | Goal-Driven avant tout build D1 | Events API, D1 queries analytics | Ordre chargement scripts, perf tracking | Interfaces schemas événements |
| competitor-intelligence-strategist | Rarement — uniquement si signal → action code | Stockage data veille D1 si persisté | — | — |
| upsell-lifecycle-strategist | Admin panel chirurgical lifecycle | Email API Resend, D1 clients, CRM léger | Formulaires NPS, a11y, états feedback | Interfaces lifecycle TypeScript |
| pricing-packaging-strategist | Changements logique estimateur prix | API pricing, D1 paliers, logique zone grise | Page /tarifs, estimateur multi-étapes | Union types `'Essentiel'\|'Pro'\|'Premium'\|'PME'` |

## Règle 1 — Délégation directe au skill global

**Critère** : la question est purement technique, sans implication de priorisation business ou de cohérence stratégique.

Exemples → délégation directe :
- "Comment optimiser le LCP sur mobile ?" → `frontend-best-practices` direct
- "Quelle structure de migration D1 pour ajouter une colonne ?" → `backend-best-practices` direct
- "Quel pattern TypeScript pour cette interface d'événement ?" → `clean-code-ts` direct
- "Dans quel ordre placer ces blocs de code pour éviter le layout shift ?" → `karpathy-guidelines` direct

## Règle 2 — Passage par agent stratégique d'abord

**Critère** : la question contient une dimension business, de priorisation ou de cohérence stratégique avant l'implémentation.

Exemples → agent d'abord :
- "Comment améliorer mon site pour convertir plus ?" → `strategic-conversion-auditor` (qui audite les fuites AARRR, puis délègue les fixes à `frontend-best-practices`)
- "Quelles métriques tracker pour piloter mon MRR ?" → `business-analytics-strategist` (qui définit le NSM, puis délègue l'instrumentation D1 à `backend-best-practices`)
- "Mes pages géo sont-elles bien architecturées pour le SEO local ?" → `local-seo-strategist` (qui audite le geo-mesh, puis délègue les modifications Schema.org à `frontend-best-practices`)

**Critère de bascule** : si la question contient un mot business (convertir, MRR, clients, SEO, pricing, churn, benchmark) → Règle 2. Si la question est purement technique (LCP, TypeScript, migration, pattern) → Règle 1.

## Zone grise handoff — strategic-conversion-auditor ↔ upsell-lifecycle-strategist

Ces 2 agents touchent tous deux au revenu mais depuis des angles opposés :
- `strategic-conversion-auditor` : **prospects dans le funnel** (AARRR — Acquisition à Revenue · avant la signature)
- `upsell-lifecycle-strategist` : **clients existants** (Lifecycle — Onboarding à Advocacy · après la signature)

**Trigger de bascule** : le contrat signé. Avant = conversion-auditor. Après = upsell-lifecycle.

**Cas limite** : prospect chaud en Phase Revenue (devis envoyé, relance en cours) → conversion-auditor jusqu'à la signature, puis handoff immédiat vers upsell-lifecycle pour déclencher le protocole Onboarding J+14.

## Règle d'autonomie graduée — Cascade constellation

Définie dans `master-orchestrator/SKILL.md`. S'applique à l'ensemble des 9 agents quand ils délèguent des actions aux skills globaux.

| Catégorie | Exemples représentatifs | Protocole |
|---|---|---|
| Cat.1 — Pleine autonomie | Audits read-only · Optimisations Lighthouse/SEO · Refactoring TypeScript · Copy existant · Bugs bornés | Exécuter → diff post-commit |
| Cat.2 — Validation requise | Modifications tarifaires · Communications clients · Décisions irréversibles (DNS, canonical, suppressions) · Voix narrative globale · Estimateur | Présenter → attendre "go" explicite |

Chaque agent indique la catégorie dans son output : `[Cat.1 — autonomie]` ou `[Cat.2 — validation requise]`.

---

_Réviser si : nouvel agent ajouté (ajouter 1 ligne dans la matrice) · skill global remplacé (mettre à jour toutes les cellules concernées) · zone grise supplémentaire identifiée en session (ajouter une section Zone grise)._
