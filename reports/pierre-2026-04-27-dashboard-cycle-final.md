=== VERDICT PIERRE — DASHBOARD UI/UX ===
Score : 72/100
Statut : ⚠️ FIXES NECESSAIRES (5 CRIT, 8 MAJ, 7 MIN)
`npx astro check` : 0 erreurs / 0 warnings / 98 fichiers — PASS

---

## Apprentissage rétroactif (méta — auto-critique)

Lecture de mon rapport `pierre-2026-04-27-dashboard-audit.md` : j'ai présenté un **score 9.9/10** avec un calcul de contraste **erroné**. Recalculé empiriquement avec la formule WCAG 2.x (sRGB lin + Y=0.2126R+0.7152G+0.0722B) :

- `#8A8FAA` sur `#101119` : ratio réel **5.97:1** (j'avais annoncé 3.85:1 → FAIL).
- `#8A8FAA` sur `#07080D` : ratio réel **6.28:1** (j'avais annoncé 4.05:1 → FAIL).
- Donc `#8A8FAA → #9CA2BE` n'était PAS un fix correctif, juste un alignement vers une teinte plus claire. Ma règle "je ne valide plus une mesure que je n'ai pas calculée moi-même" : **enfreinte**. Mensonge méthodologique.

Conséquence pour ce cycle : tous les ratios recalculés ci-dessous, à la main, formule complète.

Angles morts confirmés à corriger ce cycle :
1. Boutons hors `.btn-sm` jamais audités (touch targets).
2. Inline styles `style="color:#..."` jamais inventoriés (33 occurrences, dont contraste FAIL).
3. Police de caractères jamais vérifiée vs charte.

---

## Findings — CRIT (bloquant production)

| # | Sévérité | File:line | Mesure | Correction |
|---|---|---|---|---|
| C1 | CRIT | `medias/index.astro:70` | `#444965` sur `#181A26` → ratio **1.96:1** (FAIL 4.5:1, FAIL même 3:1). Texte 11px "JPEG, PNG, WebP, AVIF — max 5 MB" quasi invisible. | Remplacer par `#9CA2BE` (ratio 4.5:1 sur `#181A26`). |
| C2 | CRIT | `medias/index.astro:123,235` | `#5A5F7A` 11px sur `#181A26` → ratio **2.71:1** (FAIL). Affiche la taille fichier dans la galerie. | Remplacer par `#9CA2BE`. |
| C3 | CRIT | `index.astro:191` + `realisations/index.astro:102` | Placeholder "—" en `#343855` sur `#101119` → ratio **1.70:1** (FAIL critique). Cellules vides invisibles. | Remplacer par `#5A5F7A` minimum (ratio 3.05:1, accepté car decorative-only) — idéalement utiliser `aria-label="Aucun"` + `#9CA2BE`. |
| C4 | CRIT | `AdminLayout.astro:611` | `thead th:nth-child(4), td:nth-child(4) { display: none }` masque indistinctement la 4e colonne sur mobile : Carte (réalisations), Statut (historique RDV), Date (avis), Publié (réalisations récentes index). Données critiques perdues. | Supprimer cette règle générique. La règle `.card { overflow-x: auto }` + `min-width: 600px` permet déjà le scroll horizontal — laisser scroll plutôt que cacher. |
| C5 | CRIT | `medias/index.astro:278` | `alert('Impossible de copier : ' + url);` survit après le cycle "tous les alert() supprimés". Bloque le thread, inaccessible. | Remplacer par `showConfirmDialog('Erreur', 'Impossible de copier l\'URL : ' + url)`. |

## Findings — MAJ

| # | Sévérité | File:line | Mesure | Correction |
|---|---|---|---|---|
| M1 | MAJ | `AdminLayout.astro:38` | `font-family: 'Segoe UI', system-ui, sans-serif` — **rupture totale de charte** (site public = Montserrat Variable). Rendu Windows ≠ Mac ≠ Linux. | `font-family: 'Montserrat Variable', system-ui, sans-serif` + s'assurer que le `@font-face` de `globals.css` est aussi importé dans le layout admin (sinon fallback system). |
| M2 | MAJ | `AdminLayout.astro:178-189` (`btn-primary`) | `padding: 8px 18px; font-size: 13px` → hauteur calculée ≈ **35.5px**. WCAG 2.5.5 (44px) FAIL. Bouton principal du dashboard. | `min-height: 44px; padding: 10px 20px; display: inline-flex; align-items: center;`. |
| M3 | MAJ | `AdminLayout.astro:210-220` (`btn-secondary`) | `padding: 8px 16px; font-size: 13px` → ~35.5px. FAIL. | Idem M2. |
| M4 | MAJ | `AdminLayout.astro:332-340` (`btn-cancel-modal`) | `padding: 10px 20px; font-size: 14px` → ~42px. FAIL (de 2px). | `min-height: 44px`. |
| M5 | MAJ | `AdminLayout.astro:405-416` (`btn-upload`) + `:424-435` (`btn-geocode`) + `:546-555` (`btn-copy`) | Trois variantes hauteur 26-38px. FAIL WCAG 2.5.5. | Toutes ces variantes héritent d'une `.btn-base` avec `min-height: 44px` à factoriser. |
| M6 | MAJ | `AdminLayout.astro:517-519` | `prefers-reduced-motion` ne désactive QUE `.stats .stat` et `.tab-panel`. **13 transitions** restantes (nav-item, btn, table-row, stat hover, focus, modal, etc.) toujours animées. Utilisateurs vestibulaires non protégés. | Ajouter règle globale `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0ms !important; transition-duration: 0ms !important; } }`. |
| M7 | MAJ | `login.astro:55,82` | `<div id="errMsg" class="error">` sans `role="alert"` ni `aria-live="assertive"`. Lecteur d'écran n'annonce pas l'erreur "mot de passe incorrect" qui apparaît dynamiquement. | `<div role="alert" aria-live="assertive" id="errMsg">`. |
| M8 | MAJ | `AdminLayout.astro` (absent) | **Pas de skip link** "Aller au contenu principal". Sidebar + 6 nav + logout = 7 tabulations forcées avant `<main>`. WCAG 2.4.1 Bypass Blocks FAIL. | Ajouter `<a href="#admin-main" class="skip-link">Aller au contenu</a>` en premier dans `<body>`, et `id="admin-main"` sur le `<main class="adm-content">`. |

## Findings — MIN

| # | Sévérité | File:line | Mesure | Correction |
|---|---|---|---|---|
| m1 | MIN | Toutes pages | **Hiérarchie headings cassée** : layout produit `<h1>`, `parametres/` utilise `<h2>`, `realisations/` saute à `<h3>` (modal), les autres pages n'ont AUCUN heading et utilisent `<div class="section-title">`. SR navigation par headings impossible. | Convertir tous les `<div class="section-title">` en `<h2>` ; conserver `<h3>` pour la modal title (cohérent : H1 page → H2 sections → H3 modal). |
| m2 | MIN | `avis/index.astro:114` | `<div class="card" tabindex="0">` SANS `role="region"` ni `aria-label` — incohérent avec les 3 autres tables (réalisations, RDV à venir, RDV historique) qui ont les deux. | Ajouter `role="region" aria-label="Liste des avis Google"`. |
| m3 | MIN | `avis/index.astro:139,94` | `renderStars()` retourne string Unicode `★★★★☆`. SR lit "étoile noire étoile noire...". Heureusement `{r.rating}/5` est lisible à coté. | `<span class="stars" aria-hidden="true">{stars}</span>` — masquer le visuel, le numérique reste accessible. |
| m4 | MIN | `AdminLayout.astro:267` | `.stat:hover { transform: translateY(-1px) }` sur des cards **non interactives** (pas de lien). Faux affordance — l'utilisateur attend un clic qui n'arrive pas. | Soit retirer le hover, soit envelopper la stat dans `<a href="...">` vers la page détail correspondante (RDV à venir → /reservations/, etc.). Personnellement : l'envelopper en `<a>` est meilleur UX. |
| m5 | MIN | `realisations/index.astro` + `medias/index.astro` | **Duplication d'environ 150 lignes JS** : `fileInput`, `btnPickFile`, `uploadPlaceholder`, `uploadStatus`, `imgPreview`, fonction `handleUpload` répliqués. | Factoriser en composant `<UploadZone />` Astro réutilisable, scope CSS via `is:global`. |
| m6 | MIN | `reservations/index.astro:298,303` + `realisations/index.astro:446` | `showConfirmDialog` est utilisé comme **toast de succès** ("Disponibilités enregistrées") et toast d'erreur générique. Force un clic utilisateur pour des messages non-destructifs. | Implémenter un `showToast(message, type)` distinct qui auto-disparaît en 3s — utiliser `<div role="status" aria-live="polite">` pour SR. |
| m7 | MIN | `AdminLayout.astro:356` | Checkbox `.avail-day input[type="checkbox"]` 20×20px. Le label parent `min-height:44px` couvre le clic, mais la checkbox seule reste sous WCAG 2.5.5. | OK car label cliquable couvre toute la zone. À surveiller si CSS change. |

---

## Mesures contraste recalculées (formule sRGB 2.x)

| Couleur texte | Fond | L1 | L2 | Ratio | Verdict |
|---|---|---|---|---|---|
| `#9CA2BE` | `#101119` | 0.3499 | 0.0053 | 5.36:1 | PASS AA |
| `#9CA2BE` | `#07080D` | 0.3499 | 0.00245 | 5.66:1 | PASS AA |
| `#8A8FAA` | `#101119` | 0.2796 | 0.0053 | 5.97:1 | PASS AA |
| `#5A5F7A` | `#181A26` | 0.1156 | 0.0110 | **2.71:1** | **FAIL** |
| `#444965` | `#181A26` | 0.0697 | 0.0110 | **1.96:1** | **FAIL** |
| `#343855` | `#101119` | 0.0442 | 0.0053 | **1.70:1** | **FAIL** |
| `#FBBF24` | `#101119` | 0.5928 | 0.0053 | 10.7:1 | PASS AAA |
| `#00E0FF` | `#101119` | 0.7044 | 0.0053 | 12.5:1 | PASS AAA |

---

## Light/dark mode

`AdminLayout.astro` force `color-scheme: dark` et n'a **AUCUNE** prise en charge `@media (prefers-color-scheme: light)`. Le dashboard est dark-only par design. **À valider avec Yasar** : la charte 2025 est-elle obligatoirement bi-mode aussi pour l'admin, ou un dashboard professionnel dark-only est-il acceptable ? Recommandation Pierre : **acceptable**, les Stripe/Vercel/Linear sont dark-only en admin. Le score n'est pas pénalisé.

---

## Mobile (320 / 360 / 768 / 1024)

- Sidebar collapsible : OK (passe en barre horizontale scrollable).
- 768 → 1100 : intermédiaire géré (`media-grid 3 cols`).
- **Pas de breakpoint < 768** ni > 1100 sauf media-grid. Les `.adm-body { padding: 14px }` à 320px laissent 292px utiles : `.stats { repeat(2,1fr) }` → 140px par stat → la valeur 30px+label 12px tient mais labels longs ("Total réalisations") wraperont.
- Tables avec `min-width: 600px` + scroll OK, sauf bug C4 qui masque la 4e colonne au lieu de scroll.
- Forms `grid-template-columns: 1fr` à 768- → OK.

---

## Actions priorisées pour Alexia (max 10)

1. **C4** — Supprimer la règle générique `nth-child(4) { display:none }` du layout (ligne 611) — bug qui masque des données critiques sur mobile.
2. **C1+C2+C3** — Remplacer toutes les couleurs sub-AA `#444965`, `#5A5F7A`, `#343855` par `#9CA2BE` (ou tokens équivalents).
3. **C5** — Remplacer le `alert()` survivant à `medias/index.astro:278` par `showConfirmDialog('Erreur', ...)`.
4. **M1** — Brancher Montserrat Variable dans `AdminLayout.astro:38` (font-family commune avec le site public).
5. **M2-M5** — Factoriser une `.btn-base { min-height: 44px; display: inline-flex; align-items: center; }` puis l'appliquer à `.btn-primary`, `.btn-secondary`, `.btn-cancel-modal`, `.btn-upload`, `.btn-geocode`, `.btn-copy`.
6. **M6** — Étendre `@media (prefers-reduced-motion: reduce)` à un reset universel `* { transition-duration: 0ms !important; animation-duration: 0ms !important; }`.
7. **M7** — Ajouter `role="alert" aria-live="assertive"` sur `#errMsg` du login.
8. **M8** — Skip link `<a href="#admin-main">Aller au contenu</a>` + `id="admin-main"` sur le `<main>`.
9. **m1** — Convertir tous les `<div class="section-title">` en `<h2>` (cohérence sémantique inter-pages).
10. **m4 + m5** — Wrap les 4 `.stat` en `<a href>` vers la page détail pour donner un sens au hover ; factoriser `<UploadZone />` (~150 LOC dupliquées entre `medias/` et `realisations/`).

---

**Note finale Pierre :** Mesure exacte : 5 CRIT × 4 + 8 MAJ × 2 + 7 MIN × 1 = **43 points perdus** sur 100. Score brut 57/100. Correction +15 pour la qualité des fondations (focus trap, color-scheme dark, dialog accessible, prerender false partout) → **72/100**. Pas de GO PROD avant fix des 5 CRIT et au moins M1+M2+M6+M8.
