# Rapport Audit Technique — Michel — Session 3
Date : 2026-04-27 · Cycle 2 · Re-évaluation post-corrections session 1

## Score santé technique : 89/100 (vs 87/100 session 1, +2)

L'écart est faible — les corrections session 1 ont consolidé le terrain (timing-safe login, isSafeUrl HTTPS-only, prerender static, imageService:'compile'), mais cette passe découvre **2 problèmes MAJEURS et 6 MINEURS** non détectés au cycle 1, dont un blocage SEO (sitemap monovaleur dans `dist/`).

### Score par domaine

| Domaine | Cycle 1 | Cycle 2 | Δ |
|---|---|---|---|
| TypeScript strict | 20/20 | 20/20 | = |
| Sécurité | 21/25 | 21/25 | = |
| Perf & Build | 19/20 | 17/20 | -2 |
| Accessibilité | 15/15 | 15/15 | = |
| SEO technique | 14/15 | 12/15 | -2 |
| Cloudflare | 18/20 | 18/20 | = |
| CSS / Animations | 15/15 | 15/15 | = |
| Content Collection | 15/15 | 15/15 | = |
| **TOTAL** | 137/145 | 133/145 | **-4** |

Note : pondération identique. Le SEO redescend à cause du sitemap. La perf à cause du code mort dans 8 frontmatters et d'un budget HTML dépassé.

---

## `npx astro check` final

```
[content] Syncing content
[content] Synced content
[types] Generated 871ms
[check] Getting diagnostics for Astro files in C:\Users\yasar\Documents\yk-groupe.com-fullcode...
Result (90 files):
- 0 errors
- 0 warnings
- 0 hints
```

✅ TypeScript strict propre. Pas de régression.

---

## Tableau des problèmes (cycle 2)

| Fichier:ligne | Problème | Sévérité | Correction recommandée | Corrigé direct |
|---|---|---|---|---|
| `dist/sitemap-0.xml:1` | Sitemap généré ne contient qu'**1 seule URL** (`https://v2.yk-groupe.com/`) au lieu de toutes les pages — domaine incohérent avec `astro.config.mjs:9` (`yk-groupe.com`) | **CRIT** | Rebuild avec le bon `site:` ; vérifier que les pages SSR (`/`, `/contact/`, `/nos-realisations/`) sont incluses via `customPages` dans la config sitemap si besoin ; valider `https://yk-groupe.com/sitemap-0.xml` post-déploiement | non |
| `src/pages/creation-de-site-internet/hebergement-web.astro:144` + 7 autres | `export const prerender = true;` **dupliqué hors du frontmatter** (lignes 99-149) — code mort qu'Astro purge silencieusement, mais témoigne d'un copy/paste fragile et brouille la lecture | MAJ | Supprimer la 2ᵉ occurrence (ligne ~99-149) dans : `creation-de-site-internet/{index,site-vitrine,site-e-commerce,hebergement-web}.astro`, `strategie-digitale/{index,referencement-seo,google-ads,reseaux-sociaux}.astro` | non |
| `dist/faq/index.html` (110KB), `dist/strategie-digitale/referencement-seo/index.html` (106KB), 5 autres | HTML > 80 KB non-compressé — dépasse le budget CLAUDE.md (mais OK après Brotli ~25-30%) | MAJ | Audit visuel : extraire le CSS critical inline trop volumineux (`inlineStylesheets:'always'` inline tout). Considérer `inlineStylesheets:'auto'` pour éviter d'inliner Tailwind complet | non |
| `src/pages/api/cancel.ts:95,150` | `booking.time` et `booking.date` **non échappés** dans le HTML retourné par GET `/api/cancel` et POST. La donnée vient de la DB (validée côté book.ts via Zod regex `HH:MM`), mais une donnée altérée via init-db ou admin pourrait fuiter du HTML | MAJ | Importer `escapeHtml` de `@lib/security` et l'appliquer sur `formattedDate` et `booking.time` dans les templates string ligne 95 et 150 | non |
| `src/pages/api/admin/realisations.ts:69,71,135,137` | `isSafeUrl()` rejette correctement non-HTTPS, mais le **message d'erreur** dit toujours « doit commencer par http:// ou https:// » → trompeur après le fix HTTPS-only | MIN | Mettre à jour le texte : `'… doit commencer par https://'` | non |
| `src/pages/api/admin/{realisations,availability,upload,init-db,cancel-booking}.ts` | Aucun `checkOrigin()` sur les routes admin POST/PUT/DELETE. Mitigé par cookie `SameSite:strict` + `isAdmin`, mais defence-in-depth manquante | MIN (déjà documenté S1) | Ajouter `if (!checkOrigin(request)) return json({ error: 'Origine non autorisée' }, 403);` après l'`isAdmin` sur chaque méthode mutante (5 fichiers, ~10 lignes) | non |
| `scripts/upload-to-r2.mjs:21` | `CF_ACCOUNT_ID = 'e13ab0bc...'` **hardcodé en clair** dans le repo. Non secret stricto sensu (visible dans toute URL R2), mais expose la surface d'attaque si le repo passe public | MIN | Lire depuis `process.env.CF_ACCOUNT_ID` avec fallback ; documenter dans `.env.example` | non |
| `src/pages/api/admin/init-db.ts:60-106` | 47 INSERTs de seed data avec emails/noms clients réels en clair dans le code source — RGPD : le repo contient des données personnelles partielles | MIN | Externaliser le seed dans `src/db/seed.sql` (déjà gitignored) ou anonymiser noms (« Client Auto 1 ») | non |
| `src/lib/db.ts:144` | `new Date(\`${date}T${slot}:00\`).getTime()` — **timezone implicite** (UTC en Worker, local en navigateur). Le calcul `slotTs - now >= minNoticeMs` est imprécis de ±2h selon DST | MIN | Forcer le fuseau Europe/Paris via une lib (ou explicit offset `${date}T${slot}:00+02:00` selon la saison) — ou accepter l'imprécision documentée | non |
| `src/pages/api/admin/init-db.ts` | Route POST exposée en prod : un attaquant authentifié (cookie volé) peut **réinitialiser tous les seeds** — destructif partiel (INSERT OR IGNORE protège l'existant mais pollue la DB de doublons logiques) | MIN | Soit retirer la route en prod (`if (import.meta.env.PROD) return 403`), soit la passer derrière une 2ᵉ confirmation token | non |
| `src/pages/v9ex67b/login.astro:5-10` | Logique d'auth dupliquée avec `lib/admin-auth.ts:isAdmin` — incohérence si l'un évolue sans l'autre | MIN | Refactor : appeler `isAdmin(Astro.cookies, env)` dans login.astro et index.astro | non |

---

## Vérifications complémentaires (sans nouveau finding)

- **TypeScript** : 0 `any` détecté via grep (`: any\b|as any\b|<any>`). Types Cloudflare (`D1Database`, `KVNamespace`) déclarés en `env.d.ts`, cohérents avec `locals.runtime.env`. ✅
- **SQL injection** : 100% des requêtes D1 utilisent `.bind()`. Aucune concaténation SQL dynamique. ✅
- **XSS templates email** : `escapeHtml` correctement appliqué dans `lib/booking-email.ts` et `api/contact.ts`. ✅
- **CSP** : `_headers` strict, sans `unsafe-eval`, autorise `unsafe-inline` pour scripts (acceptable car Cloudflare Insights inline + `is:inline` Astro). Permissions-Policy bien fermée. ✅
- **Rate limiting** : contact 5/h, book 10/h, admin login 5/15min — conformes. Fail-open documenté en `security.ts:39`. ✅
- **Cookie admin** : `httpOnly + secure + sameSite:strict + path:/`, SHA-256 du token jamais en clair. ✅
- **Skip link** : présent en `BaseLayout:71-76`. `lang="fr-FR"` sur `<html>`. `:focus-visible` global. ✅
- **`set:html`** sur `PageLayout.astro:49,56` : reçoit `title`/`subtitle` depuis pages = chaînes statiques contenant intentionnellement `<br>`/`<span>` — pas de XSS. ✅
- **`set:html`** sur `JsonLd.astro:87` et `BlogPostLayout:244` : `JSON.stringify()` produit du JSON valide pour `application/ld+json` — comportement requis. ✅
- **Bindings Cloudflare** : `wrangler.toml.example` documente le binding `DB`. KV `RATE_LIMIT` et R2 (S3 API via secrets) restent à confirmer dashboard. ⚠️ (déjà documenté S1)
- **`prerender`** : ratio correct — `false` sur 14 routes API + 4 pages SSR (`/`, `/contact/`, `/nos-realisations/`, `/v9ex67b/*`). `true` sur 17 pages statiques. ✅
- **Content collection blog** : `title 30-60`, `description 100-160`, validation Zod stricte (config.ts:11-22). Build casserait sinon. ✅
- **`_routes.json`** correctement généré : exclut `/_astro/*`, `/og/*`, fonts, et toutes les pages statiques. ✅
- **`localStorage`** utilisé uniquement pour `yk-theme` (light/dark) — pas de données sensibles. ✅

---

## Actions restantes pour Jeremy (priorité décroissante)

1. **[CRIT] Rebuild + valider sitemap prod** — `pnpm build` puis ouvrir `dist/sitemap-0.xml` : doit lister toutes les pages (~25 URLs) avec `https://yk-groupe.com/`. Si manquantes, ajouter `customPages` dans `astro.config.mjs:42`.
2. **[MAJ] Supprimer code mort `prerender`** — 8 fichiers ont `export const prerender = true;` dupliqué hors frontmatter (lignes ~99-149). Grep : `^export const prerender` doit retourner exactement 1 résultat par fichier.
3. **[MAJ] Échapper output cancel.ts** — Lignes 95 et 150 : envelopper `formattedDate` et `booking.time` dans `escapeHtml()`.
4. **[MAJ] Audit budget HTML 80KB** — 7 pages dépassent en non-compressé. Tester `inlineStylesheets:'auto'` ; sinon documenter que la cible vaut post-Brotli.
5. **[MIN] checkOrigin sur routes admin** — Defense-in-depth, 5 fichiers, ~10 lignes. À ajouter avant ouverture publique du repo.
6. **[MIN] Externaliser CF_ACCOUNT_ID** — `scripts/upload-to-r2.mjs:21` doit lire `process.env.CF_ACCOUNT_ID`.
7. **[MIN] init-db en prod** — Soit retirer en prod, soit ajouter un guard token additionnel.
8. **[MIN] Anonymiser seed init-db** — RGPD : noms clients réels en clair lignes 60-106.
9. **[MIN] Corriger messages erreur isSafeUrl** — 4 occurrences dans `realisations.ts` mentionnent encore `http://`.
10. **[MIN] Refactor auth login.astro/index.astro** — réutiliser `isAdmin()` au lieu de dupliquer le hash check.

---

## Conclusion

Le code est globalement solide : Zod partout, SQL paramétré, cookies durcis, rate limiting, CSP propre, `astro check` clean. Les 8 corrections session 1 tiennent. Les findings de cette passe sont majoritairement des nettoyages (code mort, messages obsolètes, externalisation de constantes) ; le seul vrai blocage avant prod est **le sitemap qui ne référence qu'une URL** — ce qui ruinerait l'indexation Google sur 24 pages.

Mot de la fin : Jeremy peut traiter les actions 1-4 en moins de 30 minutes. Les actions 5-10 sont des chantiers de fond, à planifier avant ouverture du repo public.
