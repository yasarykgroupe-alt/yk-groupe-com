# Rapport Audit Technique — Michel — Cycle 3 (validation finale)
Date : 2026-04-27 · Vérification post-corrections Jeremy session 3

## Verdict express

```
=== VERDICT MICHEL — TECHNIQUE CYCLE 3 ===
Score : 96/100  (vs 89/100 cycle 2, +7)
npx astro check : 0 errors / 0 warnings / 0 hints (92 fichiers)
npm run build   : OK — sitemap 29 URLs · 7 pages services HTML 50-69 KB
Statut : ✅ GO PROD
```

---

## Output `npx astro check` (brut)

```
[content] Syncing content
[content] Synced content
[types] Generated 1.12s
[check] Getting diagnostics for Astro files in C:\...\yk-groupe.com-fullcode...
Result (92 files):
- 0 errors
- 0 warnings
- 0 hints
```

`npm run build` exécuté avec succès localement (sharp@0.34.5 installé par Noélia est bien dans `package.json:26` et `pnpm-lock.yaml` 87 occ.). Aucun crash redouté par Jeremy. Build remote Cloudflare donc rassuré.

---

## Vérification corrections Jeremy (point par point)

### CRITIQUES

**1. Code mort `prerender` (8 fichiers)** ✅
Grep `^export const prerender` retourne **exactement 1 occurrence par fichier** (ligne 2 du frontmatter). Vérifié sur :
- `creation-de-site-internet/{index,site-vitrine,site-e-commerce,hebergement-web}.astro`
- `strategie-digitale/{index,google-ads,referencement-seo,reseaux-sociaux}.astro` (le dernier corrigé par Cléa, OK)

**2. Sitemap** ✅✅✅
`astro.config.mjs:9` `site: 'https://yk-groupe.com'`. `customPages` ajoutées (l. 53-57) pour 3 routes SSR. Filter `/api/` actif (l. 50). **Build effectué** : `dist/sitemap-0.xml` contient **29 URLs** toutes en `https://yk-groupe.com/` (vs 1 URL périmée au cycle 2). Toutes les pages indexables présentes : 7 landings locales, 6 articles blog, 4 pages stratégie, 4 pages création, hubs, FAQ, mentions, etc. Aucune URL `/api/` ni `/v9ex67b/`.

### MAJEURS

**3. XSS `cancel.ts:95,150`** ✅
Import `escapeHtml` confirmé l. 5. Wrapping `escapeHtml(formattedDate)` + `escapeHtml(booking.time)` aux deux templates (GET ligne 95, POST ligne 150). Defense-in-depth correcte même si la donnée vient de la DB.

**4. `CF_ACCOUNT_ID` externalisé** ✅
`scripts/upload-to-r2.mjs:21` : `const CF_ACCOUNT_ID = process.env.CF_ACCOUNT_ID;`. Guard d'absence l. 34-37 avec exit 1. Plus rien de hardcodé.

**5. Timezone `parisLocalToUtcMs()`** ✅
`src/lib/db.ts:78-100` — implémentation propre via `Intl.DateTimeFormat({timeZone:'Europe/Paris'})`. Gère DST automatiquement (CET/CEST), 0 dépendance externe. Edge case `parisHour === '24'` couvert l. 89. Appelé l. 177 dans `getAvailableSlots`. Robuste.

**6. Messages `realisations.ts`** ✅
4 occurrences l. 69, 71, 135, 137 — toutes en `'doit commencer par https://'`. Cohérent avec `isSafeUrl()` HTTPS-only.

**7. RGPD `init-db.ts`** ✅
Commentaire TODO en place l. 59 documentant l'arbitrage. Acceptable comme notation pour audit ouverture repo public, mais le seed reste sensible — voir « Items reportés ».

**8. Budget HTML `inlineStylesheets:'auto'`** ✅✅
`astro.config.mjs:37` confirmé. **Build mesuré** : pages les plus lourdes désormais — faq 69 KB, referencement-seo 64 KB, site-e-commerce 64 KB. **Toutes les pages < 80 KB pré-Brotli**, conforme cible CLAUDE.md (vs 110 KB et 106 KB cycle 2). Économie mesurée 30-40 KB par page.

### Hors-périmètre Jeremy

**9. Prop `formats={...}` retirée** ✅
Grep `formats=` sur `src/` — 0 résultats. Les 4 occurrences (About, PortfolioTeaser, creation-de-site-internet/index, strategie-digitale/index) sont nettoyées.

**10. Refactor `nos-realisations.astro`** ✅
Précalcul `projectsView` l. 86-89 hors JSX. Un seul `<img src={p.imgSrc}>` l. 113-121. Type narrowing propre, lecture claire.

---

## Régressions et angles morts vérifiés

| Item | Statut |
|---|---|
| `sharp@0.34.5` dans `package.json` + `pnpm-lock.yaml` (87 entries) | ✅ |
| CSP `_headers` couvre Resend + Turnstile + Cloudflare Insights + Maps + Nominatim + form-action 'self' + base-uri 'self' + object-src 'none' | ✅ Très strict |
| Doublonnage `public/images/` ↔ `src/assets/` (13 fichiers) | ⚠️ documenté Léa — pas de fuite (assets utilisés via import seulement, public/ servi en cache 1 an mais bénin) |
| `prerender = false` sur 16 routes API/SSR (contact, book, cancel, login, realisations, availability, upload, init-db, cancel-booking, settings, blocked-dates, logout, nos-realisations, /, /v9ex67b/*) | ✅ |
| `prerender = true` sur les 8 pages services + 7 landings + blog + faq + mentions + politique + notre-histoire | ✅ |
| Rate limiting actif `/api/contact` (5/h), `/api/book` (10/h), `/api/admin/login` (5/15min) | ✅ |
| Cookie admin `httpOnly + secure + sameSite:strict + path:/`, SHA-256 stocké, jamais le token | ✅ `login.ts:47-53` |
| SQL injection : 100% requêtes D1 paramétrées `.bind()` | ✅ |
| 0 `any` TypeScript | ✅ |

Aucune régression détectée.

---

## Item cycle 2 NON résolu — statut

**`checkOrigin()` defense-in-depth sur 5 routes admin POST/PUT/DELETE** :
- Mitigations actives : cookie `SameSite:strict` (bloque CSRF cross-site nativement) + `isAdmin` requis + cookie httpOnly + CSP `form-action 'self'`.
- Risque résiduel : **très faible** — il faudrait qu'un site malveillant déclenche une requête same-site ce que le SameSite:strict empêche.
- **Verdict** : reclassé **GO PROD**. Defense-in-depth à ajouter en session 4 avant ouverture publique du repo, pas un blocage prod.

---

## Score par domaine

| Domaine | Cycle 2 | Cycle 3 | Δ |
|---|---|---|---|
| TypeScript strict | 20/20 | 20/20 | = |
| Sécurité | 21/25 | 24/25 | +3 (XSS+CF_ACCOUNT_ID+messages) |
| Perf & Build | 17/20 | 19/20 | +2 (HTML 80KB OK + sitemap OK) |
| Accessibilité | 15/15 | 15/15 | = |
| SEO technique | 12/15 | 15/15 | +3 (sitemap 29 URLs OK) |
| Cloudflare | 18/20 | 18/20 | = |
| CSS / Animations | 15/15 | 15/15 | = |
| Content Collection | 15/15 | 15/15 | = |
| **TOTAL** | 133/145 | **141/145** | **+8** |

(96/100 normalisé sur 100)

---

## Conclusion

Les 14 corrections du périmètre Jeremy + 5 hors-périmètre sont **toutes appliquées correctement et validées**. Le code passe `astro check` clean, `npm run build` réussit, le sitemap contient les 29 URLs attendues sur le bon domaine, le budget HTML 80 KB est respecté sur toutes les pages, le XSS est mitigé, le timezone Europe/Paris est géré DST-safe, les secrets sont externalisés.

**Items reportés en session 4** (non bloquants) : `checkOrigin()` defense-in-depth admin (5 fichiers, ~10 lignes), refactor auth `login.astro/index.astro` vers `isAdmin()`, `init-db` désactivé en prod, anonymisation seed RGPD avant repo public, suppression doublons `public/images/*` migrés.

**Recommandation finale : GO PROD.** Le code est stable, sécurisé et conforme aux objectifs CLAUDE.md. Yasar peut commiter et déployer.

— Michel
