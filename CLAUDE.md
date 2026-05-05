# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> Full product, design system, SEO strategy, and role definition are in `.claude/CLAUDE.md`. This file covers commands, architecture, and code conventions.

---

## Commands

```bash
pnpm dev              # Dev server (localhost:4321)
pnpm build            # astro check + build + upload assets to R2
pnpm typecheck        # astro check (TypeScript + Astro templates)
pnpm lint             # ESLint (ESLint 9 flat config — eslint.config.mjs)
pnpm format           # Prettier (formats .ts .tsx .astro .md .json .css)
pnpm test             # Vitest (run once)
pnpm test:watch       # Vitest (watch mode)
pnpm generate:og      # Generate Open Graph images
```

`pnpm build` runs `astro check && astro build && node scripts/upload-to-r2.mjs` — the R2 upload step requires `CF_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, and `R2_SECRET_ACCESS_KEY` env vars. For local build verification use `astro check && astro build` directly.

---

## Architecture

### Rendering modes
Pages default to **static prerendering**. Pages that need server-side logic (API routes, admin panel, contact form) export `export const prerender = false` or live under `src/pages/api/`. All pages use the Cloudflare adapter.

Static pages: set `export const prerender = true` (or omit — static is the default).  
SSR pages: omit the export, or explicitly set `false`. The admin panel (`/v9ex67b/`) and all `api/` routes are SSR.

### Cloudflare bindings
D1 (SQLite) and R2 are accessed via `locals.runtime.env`. Helper in `src/lib/db.ts` wraps D1 access. In dev, Wrangler provides these via `wrangler.toml`. Required bindings: `DB` (D1), and R2 bucket for media uploads.

### Admin panel
Lives at `/v9ex67b/` (obscure path = only security layer). Auth is cookie-based; `src/lib/admin-auth.ts` exports `requireAuth(locals)` — every admin page calls this in frontmatter and redirects to `/v9ex67b/login` on failure.

### SEO system
`src/components/seo/Seo.astro` reads a typed `SeoProps` object and emits `<title>`, meta, Open Graph, Twitter Cards, canonical, and hreflang. `src/lib/schema.ts` builds JSON-LD objects emitted by `src/components/seo/JsonLd.astro`. Every page passes a `seo` prop from its frontmatter — never construct raw `<meta>` tags directly.

### Blog
Blog posts live in Cloudflare D1 (not file-based content collections). CRUD is via `src/pages/api/admin/blog.ts` and `blog/[id].ts`. Public rendering is in `src/pages/blog/[slug].astro`. `src/lib/blog.ts` contains the DB query helpers.

### Estimator
`/estimer-mon-projet` is a multi-step price estimator. Questions served from `api/estimator/questions.ts`, leads saved to D1 via `api/estimator/lead.ts`. Admin view at `/v9ex67b/estimator/`.

---

## Key Conventions

### Path aliases (tsconfig.json)
```
@/*              → src/*
@components/*    → src/components/*
@layouts/*       → src/layouts/*
@lib/*           → src/lib/*
@styles/*        → src/styles/*
@types/*         → src/types/*
```

### TypeScript
Strict mode (`strict: true`, `noImplicitAny`, `strictNullChecks`, `noUnusedLocals`, `noUnusedParameters`). Zero `any`. ESLint warns on `@typescript-eslint/no-explicit-any`.

### Tailwind tokens
Always use `yk-*` semantic tokens (`text-yk-text`, `bg-yk-surface`, `text-yk-accent`, etc.) — never hardcode hex values. Dark theme tokens apply automatically under `[data-theme="dark"]`, which is only set on the admin layout (`src/layouts/AdminLayout.astro`). The public site is light-only.

### Images
All images must use Astro's `<Image>` component (`import { Image } from 'astro:assets'`). The Cloudflare adapter uses `compile` image service — never use raw `<img src>` for local assets.

### Form protection
All public-facing forms use Cloudflare Turnstile. Turnstile token is validated server-side in the API endpoint before processing. Do not skip this step when adding new forms.

### CSP
`public/_headers` defines the Content-Security-Policy. Adding new external domains requires updating the appropriate directive there. The CSP blocks inline event handlers — use `addEventListener` in scripts, not `onclick=`.

### Logging
Use `src/lib/logger.ts` (not `console.log`). `console.warn` and `console.error` are allowed by ESLint; `console.log` is warned.

---

## Test Coverage

Tests live in `src/**/*.test.ts` (Vitest, node environment). Currently one test file: `src/lib/__tests__/security.test.ts` covering security utilities. Run a single file: `pnpm vitest run src/lib/__tests__/security.test.ts`.

---

## Environment Variables

Copy `.env.example` to `.env`. Key groups:
- **Resend** — `RESEND_API_KEY`, `CONTACT_EMAIL_FROM`, `CONTACT_EMAIL_TO`
- **Turnstile** — `PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`
- **Admin** — `ADMIN_TOKEN` (cookie secret), `ALLOW_DB_INIT_IN_PROD`
- **Cloudflare R2** — `CF_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_PUBLIC_URL`
- **Google Maps** — `PUBLIC_GOOGLE_MAPS_API_KEY`
- **PSI Audit** — `PUBLIC_PSI_API_KEY`, `AUDIT_TOKEN_SECRET`

`PUBLIC_*` vars are exposed to the client; all others are server-only.
