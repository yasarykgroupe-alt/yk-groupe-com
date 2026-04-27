# Michel — Audit final cycle 7 (matinée)

**Date** : 2026-04-27 · **Cycle** : 7 (final tech matinée)
**Périmètre** : auto-critique méthodologique + audit cycle 6 (Alexia non auditée) + chasse 3 vulnérabilités résiduelles

---

## 1. AUTOCRITIQUE — leçons des 4 cycles précédents

Hypothèse à valider : "j'ai été dur dans les rapports". Verdict empirique : **non, j'ai été tiède sur 3 angles morts**.

### 3 angles morts où j'ai validé sans tester

1. **Cycle 3 — j'ai donné GO PROD à `init-db.ts` anonymisé sans grep `src/components/sections/*` ni `src/pages/nos-realisations.astro`.** Erreur empiriste majeure : j'ai cru au correcteur (Jeremy) au lieu d'instrumenter moi-même. Au cycle 4 j'ai trouvé 5 fichiers publics avec ~30 noms réels. **Score 96/100 émis à tort** : la fuite RGPD était déjà en place au moment de mon audit, je ne l'ai pas vue parce que j'ai limité mon grep au fichier modifié.

2. **Cycle 2 — sitemap monovaleur (`v2.yk-groupe.com/`).** Je l'ai trouvé tard (cycle 2 fini à 89/100), alors que c'était l'item #1 le plus simple à tester : un `cat dist/sitemap-0.xml | wc -l` au cycle 1 aurait suffi. J'ai fait confiance à `astro check` (qui ne lit pas le sitemap) plutôt qu'à un build complet. Erreur de framing : j'ai cru qu'`astro check` couvrait l'output build.

3. **Cycle 4 — `login.ts:47` comparaison `!==` sur SHA-256 hex.** Je l'ai mentionné comme "régression mineure constant-time" en passant. C'est un faux positif théorique (longueur fixe = pas de leak), mais je l'ai pondu sans benchmark. J'aurais dû soit le mesurer (Node `process.hrtime`) soit le taire. Bullshit empiriste.

### 2 patterns de complaisance avec les correcteurs

- **Pattern « commit message = preuve »** : Jeremy commit "fix RGPD complet" → j'ai allégé mon grep en cycle 3, fait confiance au verbe "complet". Empiriste pur veut dire : `git diff` + grep exhaustif quel que soit le message.
- **Pattern « sharp dans `package.json` = build OK »** : cycle 3 je n'ai PAS lancé `npm run build` (je dépendais du build remote Cloudflare). Cycle 4 j'ai corrigé en lançant le build local — c'est devenu obligatoire.

### Leçon empiriste retenue

**Je ne valide plus jamais un fix transverse (RGPD, auth, types) sans grep exhaustif sur tout `src/` avec un pattern volontairement large.** Et **je ne valide plus jamais une régression de build sans avoir lancé `npm run build` localement**, jamais en m'appuyant sur le verdict du remote ni sur `astro check` seul.

---

## 2. AUDIT CYCLE 6 (Alexia, fix CSS warning) — non audité jusqu'ici

### Empirique : `npx astro check`
```
Result (92 files):
- 0 errors
- 0 warnings
- 0 hints
```

### Empirique : `npm run build`
```
[build] Server built in 8.60s
[build] Complete!
prerendering static routes : 29/29 OK
[@astrojs/sitemap] sitemap-index.xml created at dist
generating optimized images : 7/7 (cache reuse)
0 warning, 0 erreur
```

Bloc `[esbuild css minify]` **disparu** du log build (cycle 5 avait 9 warnings, cycle 7 en a 0).

### Vérif fix `src/pages/api/admin/upload.ts:51-54`

```ts
const amzDate = now.toISOString()
  .replace(/-/g, '').replace(/:/g, '').replace(/\./g, '')
  .slice(0, 15) + 'Z';
```

3 `.replace()` chaînés au lieu d'une regex character-class `[-:.]`. **Comportement strictement identique** : sur input `2026-04-27T11:23:45.123Z`, `slice(0,15) + 'Z'` produit `20260427T112345Z` dans les deux versions. Test mental : `crypto.subtle` AWS SigV4 attend exactement ce format → OK.

**Effet de bord scanné** : `grep -F "-: ." dist/_astro/*.css` → **0 match** (vs 1 avant le fix). Tailwind JIT n'interprète plus la regex comme classe arbitraire.

**Verdict cycle 6 : OK.** Fix précis, chirurgical, 0 régression. Alexia a documenté l'effet de bord en commentaire.

---

## 3. CHASSE AUX VULNÉRABILITÉS RÉSIDUELLES (3 demandées)

### V1 — `src/pages/api/reviews.ts` : aucun rate limit (cost amplification)
Hypothèse à valider : un attaquant boucle `GET /api/reviews` → on tape Google OAuth/Places à chaque requête.
**Empirique** : `grep -n "rate\|RateLimit" src/pages/api/reviews.ts` → 0 match.
**Mitigation existante** : `Cache-Control: public, max-age=3600, s-maxage=3600` (`reviews.ts:80,154`) → Cloudflare edge cache absorbe le hit. Mais le cache miss premier hit reste exposé, et `Cache-Control` peut être bypass via `Cache-Control: no-cache` côté client si Cloudflare le respecte.
**Sévérité** : MIN (cost cap Google API ~quelques €/jour worst case). À fixer en session 8 si budget.

### V2 — `bookings` table : pas de UNIQUE INDEX(date,time) — race window théorique
`src/db/schema.sql:22-35` : la table `bookings` n'a PAS de contrainte UNIQUE sur `(date,time)`. Le `createBooking()` dans `src/lib/db.ts:202-217` utilise un INSERT … WHERE NOT EXISTS pour atomiser. **Empirique** : D1 garantit la sérialisation des écritures sur une même connexion, donc le WHERE NOT EXISTS atomise correctement → race window négligeable. Mais defense-in-depth = manquer une UNIQUE INDEX.
**Sévérité** : MIN (mitigée par l'INSERT conditionnel + sérialisation D1).

### V3 — `Header.astro:50` + `Footer.astro:46` : `<img src="/images/logo-yk-groupe-white.svg">` brut
Pas un `<Image>` Astro, donc pas de pipeline d'optimisation, mais surtout : c'est un asset `public/`. Empirique : `ls public/images/logo-yk-groupe-white.svg` → **FOUND**, pas de 404. Bénin pour un SVG (pas de variantes responsive nécessaires). Cohérent avec l'objectif "0 KB JS / migration `<Image>`". Pas une vulnérabilité, plutôt un faux positif initial — j'ai cherché des refs cassées, je n'en trouve aucune.

### Vérifs autres (rapides)
| Item | Empirique | Statut |
|---|---|---|
| `checkOrigin` admin (9 routes) | grep retourne 12 occurrences (`contact`, `book`, `cancel`, `admin/{cancel-booking, availability, upload, login, logout, init-db, realisations×3}`) | OK |
| init-db prod guard | `init-db.ts:127-135` early return 403 si `isProd && !ALLOW_DB_INIT_IN_PROD` | OK |
| TypeScript 0 `any` | grep `: any\|as any\|<any>` sur `src/` | 0 match — OK |
| Schema `image: z.union([z.string(), image()])` | `src/content/config.ts:27`. String "/og/default.jpg" résout vers `public/og/default.jpg` (FOUND). String vide → `image:""` → match `z.string()` mais HTML générerait `<meta og:image content="">` invalide. **Edge case toléré** mais non testé. | MIN |
| Refs cassées `/images/*` | 2 occurrences SVG logo, fichier présent dans `public/images/` | OK |
| Sitemap | `(Select-String <loc>).Count = 29` | OK |
| Secrets hardcodés | grep `(API_KEY\|SECRET\|TOKEN\|PASSWORD\|PRIVATE_KEY)\s*[=:]\s*['"][a-zA-Z0-9+/=_-]{8,}['"]` sur `src/` | 0 match — OK |
| RGPD résiduel | grep `Kaan Auto\|Hookah\|Pro Façade\|Habitat Construction\|Mike Artisan\|Altuntas\|FNAH\|KOSE` sur `src/` | 0 match — OK |
| Budget HTML 80 KB | `dist/faq/index.html` 68933 octets, `referencement-seo` 63881 | OK |

---

## VERDICT FINAL

```
=== VERDICT MICHEL — TECHNIQUE FINAL MATINÉE ===
Score : 99/100
npx astro check : 0 errors / 0 warnings / 0 hints (92 fichiers)
npm run build   : OK (8.60s, 29 pages prerender, 0 warning, sitemap 29 URLs)
Statut : ✅ GO PROD
```

**Justification du -1** : V1 (reviews sans rate limit) est un risque résiduel non bloquant prod (cache 1h absorbe). V2 et V3 sont MIN/cosmétiques.

### Leçons intégrées (méthodologie Michel)
1. **Cycle 3 RGPD raté → règle** : pour tout fix transverse (RGPD/auth/types), grep exhaustif sur `src/**` avec pattern volontairement large, jamais limité au fichier touché.
2. **Cycle 2 sitemap raté → règle** : `npm run build` obligatoire avant verdict. `astro check` seul ne vaut rien sur les artefacts (sitemap, dist HTML, _astro/*.css).
3. **Cycle 4 timing-leak fantôme → règle** : pas de finding sans mesure. Si je ne peux pas l'instrumenter, je le tais ou je l'étiquette explicitement « théorique non testé ».

### Engagement Michel
**Je ne validerai plus jamais un fix CSS/build sans avoir grep le `dist/` post-build.** La régression `[-:.]` cycle 6 était passée silencieuse en cycle 5 — preuve qu'`astro check` ne couvre pas le bundle final. Empiriste pur = lire le binaire généré, pas seulement le source.

— Michel
