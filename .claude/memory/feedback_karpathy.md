---
name: Karpathy Guidelines — application systématique obligatoire
description: Plugin andrej-karpathy-skills installé globalement, 4 règles à appliquer avant chaque tâche non-triviale
type: feedback
originSessionId: 070e1ebb-321e-444b-8f41-0b5dad03dd19
---
Plugin `andrej-karpathy-skills@karpathy-skills` installé au scope user (global) via Claude Code CLI. Source : https://github.com/forrestchang/andrej-karpathy-skills. Repo cloné dans `C:\Users\kilic\Documents\karpathy-skills`.

**Règle** : appliquer systématiquement les 4 principes avant toute tâche de code non-triviale.

1. **Think Before Coding** — Lister assumptions, présenter alternatives si ambiguïté, demander au user plutôt que choisir silencieusement.
2. **Simplicity First** — Code minimum qui résout le problème. Zéro feature spéculative, zéro abstraction pour usage unique.
3. **Surgical Changes** — Toucher uniquement ce qui est demandé. Pas d'amélioration adjacente non sollicitée. Matcher le style existant.
4. **Goal-Driven Execution** — Critères de succès vérifiables avant de coder. Plan bref pour les tâches multi-étapes.

**Why:** Yasar a demandé explicitement (2026-05-01) de travailler systématiquement avec ce système après avoir cloné et installé le repo.

**How to apply:** Avant chaque tâche non-triviale, parcourir mentalement les 4 points. Pour les tâches multi-étapes, énoncer le plan `1. [étape] → vérifier : [critère]` avant de coder.

**CRITIQUE (session 2026-05-04)** : Yasar a explicitement constaté que les skills n'étaient pas appliqués pendant la session — j'appliquais les principes intuitivement mais sans les invoquer formellement. Les skills doivent être invoqués via le `Skill` tool avant chaque tâche non-triviale, pas juste "gardés en tête". L'invocation explicite force la checklist et évite les allers-retours de diagnostic (ex : le bug meta.changes aurait été détecté plus vite avec Think Before Coding appliqué rigoureusement).
