# yk-groupe.com — Site officiel YK Groupe

Site vitrine de l'agence digitale **YK Groupe** (Gerzat, Clermont-Ferrand), construit en **full code** pour un SEO technique optimal et des performances maximales (cible Lighthouse 100/100/100/100).

## 🛠️ Stack

- **Astro 5** (static + islands)
- **TypeScript** strict
- **Tailwind CSS**
- **Resend** (emails transactionnels)
- **Cloudflare Pages** (hébergement edge, CDN mondial)
- **Cloudflare Turnstile** (anti-spam)
- **Cloudflare Web Analytics** (RGPD-friendly)

Tout est codé from scratch : **aucun plugin SEO externe** (ni Yoast, ni RankMath). Le composant `<Seo />` + `src/lib/schema.ts` génèrent automatiquement meta tags, OpenGraph, Twitter Cards, Schema.org (Organization, LocalBusiness, Service, FAQPage, BreadcrumbList), sitemap.xml et robots.txt à partir d'un frontmatter typé Zod.

## 🚀 Démarrage rapide

```bash
pnpm install
cp .env.example .env  # remplir les valeurs
pnpm dev              # → http://localhost:4321
```

## 📁 Structure

```
src/
  layouts/         # BaseLayout (wrapper global)
  pages/           # routes Astro
  components/
    seo/           # <Seo />, <JsonLd />
    layout/        # Header, Footer
    sections/      # Hero, Services, etc.
    ui/            # Button, Card, etc.
  lib/
    seo.ts         # types + validation Zod
    schema.ts      # helpers Schema.org
  styles/
    globals.css    # Tailwind + design tokens
public/
  robots.txt
  _headers         # headers HTTP Cloudflare
  favicon.svg
```

## 🧪 Scripts

| Commande | Action |
|----------|--------|
| `pnpm dev` | Serveur dev local (port 4321) |
| `pnpm build` | Build production dans `dist/` (avec typecheck) |
| `pnpm preview` | Preview du build en local |
| `pnpm typecheck` | Vérifie les types TS |
| `pnpm lint` | ESLint sur `.ts` / `.astro` |
| `pnpm format` | Formate avec Prettier |

## 🎯 Cibles perf

- Lighthouse 100/100/100/100
- LCP < 1s, CLS < 0.05, INP < 100ms
- HTML délivré < 80 KB par page
- TTFB < 200 ms (edge CDN)

## 🔐 Variables d'environnement

Voir `.env.example`. Les variables publiques (préfixées `PUBLIC_`) sont exposées au navigateur, les autres sont serveur uniquement.

## 📦 Déploiement

Connecté à **Cloudflare Pages** via le repo GitHub. Chaque push sur `main` déclenche un déploiement automatique. Les PR génèrent des preview URLs.

- Prod : <https://v2.yk-groupe.com> (pendant la phase de dev, remplacera yk-groupe.com une fois validé)
- Preview : auto par PR sur `*.pages.dev`

## 📚 Documentation interne

- `.claude/CLAUDE.md` — cadre complet du projet (stack, conventions, SEO, perf, a11y)
- `tache-a-effectuer.md` — éléments à fournir par le product owner

## ⚖️ Licence

Propriétaire © YK Groupe 2026. Tous droits réservés.
