---
name: Frontend Best Practices — plugin installé, 35 règles actionnables
description: Plugin frontend-best-practices installé globalement, distillé depuis thedaviddias/Front-End-Checklist (72k stars)
type: feedback
originSessionId: 070e1ebb-321e-444b-8f41-0b5dad03dd19
---
Plugin `frontend-best-practices@frontend-skills` installé au scope user (global).
Source originale : https://github.com/thedaviddias/Front-End-Checklist (72k stars)
Plugin local : `C:\Users\kilic\Documents\frontend-skills`
Repo source cloné : `C:\Users\kilic\Documents\frontend-checklist`

**35 règles distillées en 10 catégories :**

1. **Head** — charset+viewport en premier, title ≤55 chars, description ≤150 chars, canonical, OG 1200×630, Twitter Card, favicon SVG
2. **HTML** — sémantique H5, rel="noopener" sur target="_blank", pages 404/500, W3C valid
3. **Webfonts** — WOFF2 self-hosted (pas Google Fonts), font-display:swap, preload subset latin, <100KB total
4. **CSS** — responsive 320/768/1024/1440px, pas d'inline style, CSS non-bloquant, IDs uniques, Autoprefixer
5. **Images** — AVIF>WebP>JPEG, alt+width+height obligatoires, loading="lazy" sauf LCP, fetchpriority="high" sur LCP, srcset responsive
6. **JavaScript** — zéro JS inline, async/defer obligatoire, vanilla JS préféré, ESLint strict sans erreurs
7. **Sécurité** — HTTPS+HSTS, headers (CSP/X-Frame-Options/X-Content-Type), XSS (textContent pas innerHTML), CSRF token
8. **Performance** — PageSpeed mobile ≥90, LCP<1s, CLS<0.05, INP<100ms, preconnect, preload ressources critiques
9. **Accessibilité** — contraste ≥4.5:1, H1 unique par page, labels sur inputs, focus-visible, prefers-reduced-motion, skip link
10. **SEO** — sitemap.xml, robots.txt, JSON-LD validé Rich Results Test, zéro lien brisé

**Why:** Yasar a demandé (2026-05-01) le meilleur repo frontend le plus étoilé, installé comme skill Claude Code.

**How to apply:** Avant tout livrable frontend, passer la checklist 12 points. Prioriser les règles #high. Adapter à Astro : <Image> gère AVIF/WebP/lazy/srcset automatiquement, sitemap via @astrojs/sitemap, JSON-LD via JsonLd.astro.
