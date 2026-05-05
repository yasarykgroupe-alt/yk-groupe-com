---
name: Backend Best Practices — plugin installé, 30 règles actionnables
description: Plugin node-backend-best-practices installé globalement, distillé depuis goldbergyoni/nodebestpractices (105k stars)
type: feedback
originSessionId: 070e1ebb-321e-444b-8f41-0b5dad03dd19
---
Plugin `node-backend-best-practices@node-backend-skills` installé au scope user (global).
Source originale : https://github.com/goldbergyoni/nodebestpractices (105k stars, Node 22, 2024)
Plugin local : `C:\Users\kilic\Documents\node-backend-skills`
Repo source cloné : `C:\Users\kilic\Documents\nodebestpractices`

**30 règles distillées en 6 catégories :**

1. **Architecture** — composants métier (pas controllers/), 3 couches entry-point/domain/data-access, config via env vars uniquement
2. **Error handling** — async/await partout, erreurs opérationnelles vs programmer (crash sur bug), handler centralisé, toujours await avant return
3. **Sécurité** — rate limiting, headers Helmet, validation Zod, secrets en env, bcrypt ≥12, brute-force protection sur auth, limite payload
4. **Tests** — tests API/composant (pas mocks purs), pattern AAA, noms "When X should Y", data per-test
5. **Production** — logging JSON structuré (Pino/Winston), stdout uniquement, stateless (pas d'état local), lockfile commité, NODE_ENV=production
6. **Docker** — non-root user, multi-stage build

**Why:** Yasar a demandé (2026-05-01) le meilleur repo backend le plus étoilé, installé comme skill Claude Code (option A : clone + SKILL.md distillé).

**How to apply:** Appliquer la checklist 10 points avant tout code backend. Prioriser les règles `#strategic` (architecture, error handling, sécurité).
