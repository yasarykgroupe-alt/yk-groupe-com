# Cycle 6 — Fix warning CSS minifier esbuild

**Auteur** : Alexia (UI/UX, design senior YK Groupe)
**Date** : 2026-04-27
**Cycle** : 6
**Sujet** : élimination du warning `[esbuild css minify] Expected identifier but found "-"` au build production

---

## 1. Contexte

Le build Cloudflare Pages remontait, juste avant la phase de prerender, le warning suivant :

```
[vite] [esbuild css minify]
▲ [WARNING] Expected identifier but found "-" [css-syntax-error]
    <stdin>:2027:2:
      2027 │   -: .;
           ╵   ^
```

Le build réussissait, mais Yasar applique la règle « zéro warning ». Le warning devait disparaître.

---

## 2. Localisation exacte de la règle invalide

### 2.1 Sortie CSS bundlée (avant minification)

Pour identifier la règle, j'ai temporairement désactivé `cssMinify` et `minify` dans `vite.build` (`astro.config.mjs`), ce qui a permis d'inspecter le CSS non minifié bundlé par Vite.

**Fichier dans le bundle de prod** : `dist/_astro/_slug_.BFOju2aD.css` (CSS du blog `[slug].astro`)
**Lignes 2026-2028** :

```css
.\[-\:\.\] {
  -: .;
}
```

C'est exactement la règle qui faisait planter esbuild lors de la minification — Tailwind avait généré une classe arbitraire `.\[-\:\.\]` (échappement de `[-:.]`) avec un déclaration invalide `-: .;`.

### 2.2 Source réelle dans le code

Tailwind 3 (mode JIT) scanne **tous les fichiers** matchés par `content` de `tailwind.config.ts` (incluant `.ts`) à la recherche de classes candidates. Dans ces fichiers, le **regex character-class** `[-:.]` était présent à deux endroits :

- **`src/pages/api/admin/upload.ts:51`** (dans le scope du content glob → scanné par Tailwind) :
  ```ts
  const amzDate = now.toISOString().replace(/[-:.]/g, '').slice(0, 15) + 'Z';
  ```
- `scripts/upload-to-r2.mjs:64` (hors `src/`, **pas** scanné par Tailwind → pas concerné)

Tailwind voyait `[-:.]` dans `upload.ts` et l'interprétait comme une **classe utilitaire arbitrary-property** (syntaxe `[<prop>:<value>]`) → propriété = `-`, valeur = `.` → règle CSS générée `.\[-\:\.\] { -: .; }`.

---

## 3. Cause probable

**Pattern regex JavaScript classique** confondu avec la syntaxe Tailwind « arbitrary properties » `[propriété:valeur]`.

Tailwind JIT n'a aucun moyen de distinguer un character-class regex `[-:.]` d'une classe CSS arbitraire `[-:.]` quand il scanne du texte brut → il génère une règle CSS, qui est syntaxiquement invalide CSS, et esbuild raise un warning à la minification.

C'est un faux positif Tailwind documenté ; la solution standard est de **ne jamais laisser le pattern littéral `[<prop>:<value>]` dans le code source scanné**.

---

## 4. Correction appliquée

### Fichier : `src/pages/api/admin/upload.ts`

**Avant (ligne 51)** :
```ts
const amzDate = now.toISOString().replace(/[-:.]/g, '').slice(0, 15) + 'Z';
```

**Après (lignes 51-54)** :
```ts
// Note: caractères supprimés un par un (tiret, deux-points, point) pour éviter
// que Tailwind JIT n'interprète une character-class regex comme une classe CSS
// arbitraire (warning esbuild css-syntax-error sur `<stdin>:NNNN`).
const amzDate = now.toISOString().replace(/-/g, '').replace(/:/g, '').replace(/\./g, '').slice(0, 15) + 'Z';
```

**Justification du choix** :
- 3 `.replace()` chaînés au lieu d'un seul avec character-class → comportement strictement identique (suppression des `-`, `:` et `.`)
- Aucune perte de perf perceptible (la chaîne `now.toISOString()` fait 24 caractères max)
- Plus aucun `[…:…]` littéral dans le source → Tailwind ne peut plus le confondre avec une arbitrary property
- Commentaire explicatif laissé pour les futurs devs (le comment ne contient pas le pattern problématique)

`scripts/upload-to-r2.mjs` est hors content glob (pas dans `src/`) — laissé tel quel.

---

## 5. Validation

### 5.1 `npx astro check`

```
Result (92 files):
- 0 errors
- 0 warnings
- 0 hints
```

✅ Aucune régression TypeScript / Astro.

### 5.2 `npx astro build` (extrait du bloc « Building server entrypoints »)

**Avant le fix** :
```
[build] Building server entrypoints...
[WARN] [vite] [esbuild css minify]
▲ [WARNING] Expected identifier but found "-" [css-syntax-error]
    <stdin>:2027:2:
      2027 │   -: .;
           ╵   ^

[vite] ✓ built in 5.30s
```

**Après le fix** :
```
[build] Building server entrypoints...
[vite] ✓ built in 5.36s
[build] ✓ Completed in 5.39s.
```

✅ **0 warning CSS minifier**. Le bloc `[esbuild css minify]` a totalement disparu du log.

### 5.3 Vérification du bundle CSS final

```bash
grep -F -- "-: ." dist/_astro/*.css
# (aucun résultat)
```

✅ La règle invalide n'est plus présente dans le CSS minifié.

---

## 6. Verdict

**GO PROD** ✅

- `astro check` : 0/0/0 (inchangé)
- `astro build` : aucun warning, aucune erreur
- Bundle CSS final propre, plus aucune règle invalide
- Aucun changement fonctionnel (signature SigV4 R2 inchangée — la chaîne `amzDate` est strictement identique)
- Pas de commit (Yasar valide)

Le fix est minimal (1 ligne modifiée + commentaire), sans dette technique, et règle définitivement le warning. Tailwind v4 (futur upgrade) gérera mieux ces faux positifs ; en attendant, la convention « pas de `[<a>:<b>]` littéral dans le code source » est suffisante.

---

## 7. Recommandation pour la suite

Ajouter dans la doc équipe / CLAUDE.md une note rapide :

> **Convention regex** : éviter les character-class regex de la forme `/[a-z:.]/` ou similaire dans les fichiers scannés par Tailwind (`src/**/*.{astro,ts,tsx,…}`). Le pattern `[<lettres>:<lettres>]` peut être confondu avec une classe Tailwind arbitrary-property et générer du CSS invalide. Préférer plusieurs `.replace()` chaînés ou utiliser `replaceAll(char, '')`.

Cette convention vaut aussi pour les chaînes de format custom (`[date:YYYY-MM-DD]`, `[type:foo]`, etc.) en JSX/TS. Si nécessaire, on peut aussi ajouter `safelist: { pattern: ... }` ou des fichiers exclus dans `tailwind.config.ts > content`, mais c'est plus lourd que de simplement nettoyer le code source.
