---
name: MEMORY — Index principal
description: Index de toute la mémoire du projet YK Groupe Platform
type: project
originSessionId: 3edf3fbb-22e1-411a-b79f-329e76f8829f
---
# MEMORY — YK Groupe Platform (Astro 5 + Cloudflare)

**Version projet** : v1.0-rc · **Dernière mise à jour** : 2026-05-04 (estimateur de prix + fix LCP — 22 commits — 68b1a50)

## Profil & préférences
- [Profil utilisateur](user_profile.md) — Yasar KESKIN, product owner, agence ~100 projets/an, 100-200k€ CA

## Configuration & stack
- [Config baseline](config_baseline.md) — stack verrouillée, secrets Cloudflare, bindings D1/R2, CSP, headers sécurité
- [Intégrations techniques](project_integrations.md) — APIs actives (Maps, Places, Turnstile, Resend, D1, R2), routes SSR, pièges TypeScript, intégrations futures planifiées

## État du projet
- [État actuel](project_state.md) — version v0.9, décisions archi, problèmes non résolus, prochaine session
- [Dashboard clients](project_dashboard.md) — gestion clients carte depuis admin

## Modules (sections isolées et identifiables)
- [Carte des modules](modules.md) — identifiants [SITE][ADMIN][MAP][BOOKING][PORTFOLIO][CONTACT][DB][API][SEO][LOCAL][BLOG] + modules planifiés [CRM][CLIENT][DEVIS]

## Roadmap & suivi
- [Roadmap](roadmap.md) — tâches prioritisées HIGH/MEDIUM/LOW avec statut TODO/DONE, données manquantes
- [Patchnotes](patchnotes.md) — historique v0.1→v0.8, prochaines versions planifiées

## Feedback (règles permanentes)
- [Feedback design](feedback_design.md) — thème Nuit validé, logo h-12, pages riches, dark partout
- [Feedback technique](feedback_technical.md) — apostrophes TS, imageService compile dans adapter, prerender=true statique, timing attack SHA-256, HTTPS-only isSafeUrl, text-white sur accent WCAG fail, CSP inline handlers, AdminLayout SSR auth, event delegation, AbortSignal.timeout, aria-busy, DOM update partiel CRUD
- [Karpathy Guidelines](feedback_karpathy.md) — plugin installé globalement, 4 règles obligatoires avant chaque tâche (Think/Simplicity/Surgical/Goal-Driven)
- [Backend Best Practices](feedback_backend.md) — plugin installé globalement, 30 règles distillées depuis nodebestpractices (105k stars) : architecture/errors/sécurité/tests/prod
- [Frontend Best Practices](feedback_frontend.md) — plugin installé globalement, 35 règles distillées depuis Front-End-Checklist (72k stars) : head/HTML/CSS/images/JS/a11y/sécu/perf/SEO
- [Clean Code + TypeScript Strict](feedback_cleancode_ts.md) — plugin installé globalement, 2 skills : clean-code-js (92k stars) + typescript-book (21.5k stars) : SOLID, zéro any, discriminated unions
- [Protocole constellation agents](feedback_constellation_protocol.md) — règles génération 9 agents stratégiques : Q1-Q4, pauses, Transparence Préventive, 3 options arbitrage avant choix business fondateur
- [Rapports agents systématiques](feedback_reporting_systematic.md) — sauvegarder chaque rapport agent en `reports/YYYY-MM-DD-mode[N]-agent[N]-[nom].md` immédiatement, avant de passer à l'agent suivant

## SEO & Compétition
- [Analyse concurrentielle](competitive_analysis.md) — 62 pages, 11 KW, scores réels mai 2026, projections trafic M1→M12, 5 opportunités prioritaires

## Références
- [Références assets](reference_assets.md) — logos, images, repo GitHub, URLs, contact

## Équipe agents
- [Agents équipe](agents_team.md) — 10 membres : Léa (Mémoire), Yasar (Coord), Alexia (UI/UX), Jeremy (Dev), Cléa (SEO), Michel (Tech Audit), Jean (SEO Audit), Pierre (UI/UX Audit), Noélia (Images — P1 brief + P2 intégration), Christelle (Audit images post-Noélia P2)
- Personnalités documentées dans agents.md (racine projet) — 9 traits + tics verbaux
- Engagements d'équipe : apprentissage rétroactif systématique, audit après chaque correction, zéro tolérance erreurs
