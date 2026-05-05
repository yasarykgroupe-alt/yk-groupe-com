---
name: Équipe agents YK Groupe
description: Membres de l'équipe d'agents IA, leurs rôles, quand les appeler et leurs prompts de référence
type: project
originSessionId: 3edf3fbb-22e1-411a-b79f-329e76f8829f
---
L'équipe complète est documentée dans `agents.md` à la racine du projet.

**Comment appeler un agent** : briefer avec le prompt de référence + contexte de la mission + demander un rapport dans `reports/[agent]-[date]-[sujet].md`.

## Résumé des rôles

| Agent | Spécialité | Déclenché par |
|-------|-----------|---------------|
| **Léa** | Mémoire IA, optimisation .md, recap session | Début ET fin de chaque session |
| **Yasar** | Coordinateur, dispatch missions, validation | Toujours (chef d'équipe) |
| **Alexia** | UI/UX design, animations, responsive | Mission design/UI |
| **Jeremy** | Dev full stack (Astro 5, TS, Cloudflare) | Mission développement |
| **Cléa** | SEO, rédaction, mots-clés, Schema.org | Mission contenu/SEO |
| **Michel** | Audit technique (après Jeremy) | Auto après Jeremy |
| **Jean** | Audit SEO (après Cléa) | Auto après Cléa |
| **Pierre** | Audit UI/UX (après Alexia) | Auto après Alexia |
| **Noélia** | Images : brief créatif (Phase 1) + intégration optimisée (Phase 2) | Mission images |
| **Christelle** | Audit images & performance visuelle (après Noélia Phase 2) | Auto après Noélia P2 |

## Flux de session

```
DÉBUT → Léa (recap + checklist)
TRAVAIL → Yasar dispatch → agents métier → agents audit
IMAGES → Noélia P1 (brief) → Humain crée → Noélia P2 (intègre) → Christelle audite
FIN → Léa (mise à jour mémoire + checklist clôture)
```

## Règle critique

- `title` ≤ 60c, `description` ≤ 160c — validé Zod au build Cloudflare
- `npx astro check` → 0 erreur avant tout commit
- Rapports obligatoires dans `reports/` après chaque mission

**Why:** Les agents SEO ont cassé le build Cloudflare 2 fois en dépassant ces limites.
**How to apply:** Tout agent écrivant du contenu doit vérifier les longueurs avant de committer.
