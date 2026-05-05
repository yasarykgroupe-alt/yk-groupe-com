---
name: Clean Code TS + TypeScript Strict — plugins installés
description: Plugin clean-code-and-typescript installé globalement — 2 skills : Clean Code (92k stars) + TypeScript Strict patterns (21.5k stars)
type: feedback
originSessionId: 070e1ebb-321e-444b-8f41-0b5dad03dd19
---
Plugin `clean-code-and-typescript@clean-code-ts-skills` installé au scope user (global).
Sources : ryanmcdermott/clean-code-javascript (92k stars) + basarat/typescript-book (21.5k stars)
Plugin local : `C:\Users\kilic\Documents\clean-code-ts-skills`
Repos sources : `C:\Users\kilic\Documents\clean-code-js` et `C:\Users\kilic\Documents\typescript-book`

**Skill 1 — Clean Code JS/TS (25 règles) :**
- Variables : noms explicites, un vocabulaire par concept, pas de mapping mental, pas de contexte redondant
- Fonctions : ≤2 args (sinon objet), une chose, nom = action, pas de flag boolean, fonctions pures
- Classes : composition > héritage, SRP
- SOLID : SRP/OCP/LSP/ISP/DIP
- Erreurs : objets Error typés, jamais de catch silencieux
- Commentaires : le POURQUOI uniquement, jamais le QUOI

**Skill 2 — TypeScript Strict (20 patterns) :**
- Zéro `any` → `unknown`, generics, ou union
- `as` uniquement pour narrowing légitime (jamais `as unknown as X`)
- Discriminated unions avec `assertNever` pour exhaustive checks
- `as const` sur les tableaux et objets de constantes
- `undefined` pour optionnels, `null` si API/DB
- `interface` pour entités extensibles, `type` pour unions/transformations
- Generics contraints avec `extends keyof`
- Utility types (Partial, Omit, Pick, ReturnType...)
- Pas d'export default
- tsconfig : noUncheckedIndexedAccess, exactOptionalPropertyTypes, noImplicitReturns

**Why:** Yasar a demandé (2026-05-01) d'installer ce qui manquait après le bilan des plugins.

**How to apply:** Avant tout code TS : checklist 8 points clean-code + checklist 10 points TS strict.
