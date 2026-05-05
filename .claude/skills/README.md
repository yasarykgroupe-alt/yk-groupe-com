# Constellation Agents Stratégiques — YK Groupe

> Portail d'entrée : 9 agents spécialisés + 1 master-orchestrator + 4 skills globaux. Lire ce fichier suffit pour choisir l'agent ou le mode d'invocation adapté. Pour les périmètres détaillés, consulter le `SKILL.md` de chaque agent.

## Architecture

```
┌─────────────────────────────┐
│      master-orchestrator    │
│          modes 1 à 7        │
└──────────────┬──────────────┘
               │ orchestre
┌──────────────▼──────────────┐
│     8 agents stratégiques   │
│  conversion  seo  benchmark │
│  brand  analytics  compet.  │
│  upsell  pricing            │
└──────────────┬──────────────┘
               │ délèguent implémentation
┌──────────────▼──────────────┐
│       4 skills globaux      │
│ karpathy  backend  frontend │
│ clean-code-ts               │
└─────────────────────────────┘
```

## 9 Agents stratégiques

| Agent | Persona | Triggers-clés |
|---|---|---|
| master-orchestrator | Chef d'orchestre — mandate, agrège, arbitre | audit complet, vision 360°, conflit entre agents |
| strategic-conversion-auditor | CRO consultant, raisonne en impact revenu | conversion, taux signature, estimateur, JTBD |
| local-seo-strategist | Autorité SEO local, défenseur du moat Schema.org | pages géo, GBP, citations NAP, rich snippets |
| premium-benchmark-strategist | Analyste patterns premium transférables | benchmark, Theodo, Niji, Webflow, social proof |
| brand-storytelling-strategist | Stratège marque, archétypes jungiens | archétype, WHY, tone of voice, copy, storytelling |
| business-analytics-strategist | Architecte de mesure, anti-vanity metrics | NSM, ARPU, attribution, NPS, KPI, funnel |
| competitor-intelligence-strategist | Analyste renseignement, signaux filtrés | concurrent, veille, SWOT, signal rouge/jaune |
| upsell-lifecycle-strategist | Architecte revenus clients (base 150 clients) | upsell, churn, lifecycle, MRR, récurrents |
| pricing-packaging-strategist | Économiste comportemental, corridor étroit | pricing, tarif, tier, Van Westendorp, Decoy |

## 4 Skills globaux

| Skill | Domaine | Ce qu'il fait que les agents ne font pas |
|---|---|---|
| karpathy-guidelines | Planification & chirurgie | Think Before Coding · Simplicity First · Surgical Changes |
| backend-best-practices | API, DB, sécurité serveur | Routes Astro, D1, Resend, Turnstile, rate limiting |
| frontend-best-practices | HTML, CSS, perf, a11y | Composants Astro, Tailwind, Schema.org, Core Web Vitals |
| clean-code-ts | TypeScript strict | Union types, zéro any, discriminated unions, interfaces |

## Invocation

**Syntaxe** : `/agent-name` dans le prompt Claude Code.

**3 patterns d'utilisation :**

**1 — Question ciblée** : `/pricing-packaging-strategist` + "Pro à 250€, c'est cohérent ?" → L'agent adopte son persona, répond dans son périmètre, délègue l'implémentation aux skills globaux.

**2 — Mode orchestré** : `/master-orchestrator` + "Mode 2 — taux de conversion en baisse" → L'orchestrateur identifie les 2-4 agents à invoquer dans l'ordre avant toute action.

**3 — Audit complet** : `/master-orchestrator` + "Mode 1 — vision 360°" → Synthèse stratégique complète, tous axes, output : Strategic Synthesis Report.

## 5 Principes architecturaux

1. **Un agent stratégique NE CODE JAMAIS** — il produit des spécifications que les skills globaux implémentent.
2. **Les recommandations cross-agents sont des outputs textuels**, pas des invocations automatiques — évite les boucles infinies.
3. **Le master-orchestrator est le seul à orchestrer** — les agents spécialisés ne s'invoquent pas directement entre eux.
4. **Délégation explicite** — chaque agent définit QUOI et POURQUOI · les skills globaux définissent le COMMENT technique.
5. **Hypothèses jusqu'à validation terrain** — tout palier, seuil ou métrique est indicatif jusqu'à confirmation par données réelles.

---

_Constellation établie : 2026-05-05 · Réviser si : nouvel agent ajouté (mettre à jour tableau §2) · skill global remplacé (mettre à jour §3 + délégations dans chaque SKILL.md) · nomenclature agent modifiée (synchroniser avec `INVOCATION_PLAYBOOKS.md`)._
