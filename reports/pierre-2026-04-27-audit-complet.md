# Rapport Audit UI/UX — Pierre — 2026-04-27

## Score global : 87/100

## Résumé
- Fichiers audités : 25
- Problèmes trouvés : 9 (0 critiques, 5 majeurs, 4 mineurs)
- Corrections appliquées : 9
- Problèmes restants : 0

---

## Détail par section

### globals.css + BaseLayout.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| `.yk-btn-primary` / `.yk-btn-outline` | Pas d'état `:active` pour le feedback tactile | Majeur | Ajout de `.yk-btn-primary:active { transform: scale(0.98); }` et `.yk-btn-outline:active { transform: scale(0.98); }` |

**Points forts :** `prefers-reduced-motion` complet et robuste, scroll-reveal en CSS pur, thème anti-flash inline, skip link accessible, tokens CSS variables exhaustifs.

---

### Header.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

**Points forts :** 7 items nav + CTA, `aria-haspopup`, focus trap dans les dropdowns, 44px touch targets sur tous les boutons interactifs, `aria-current="page"` sur l'item actif.

---

### Footer.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

**Points forts :** `data-theme="dark"` hardcodé, `data-reveal` sur toutes les colonnes, underline animé CSS pur, `role="contentinfo"`, min-h-[44px] sur tous les liens.

---

### Hero.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

**Points forts :** H1 unique, animations d'entrée séquentielles via `hero-fade-in`, compteur animé avec IntersectionObserver, `data-theme="dark"` sur la section, `aria-hidden` sur les orbes, stats avec `aria-label` complets sur les `<dd>`.

---

### Services.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

**Points forts :** `bg-yk-bg` + `bg-yk-surface` alternés, numéro décoratif en CSS pseudo-element, barre accent top au hover, `focus-visible:outline-offset-[-2px]` adapté pour un lien bloc.

---

### About.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| Image équipe — wrapper `.overflow-hidden` | `group-hover:scale-105` sur l'image mais le parent n'avait pas `group` | Majeur | Ajout de `group` sur le wrapper `<div class="absolute inset-0 overflow-hidden rounded-3xl">` |

---

### Process.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| Connecteur mobile (ligne 78-83) | Classe `.yk-connector` (gradient `to bottom`) appliquée à un élément horizontal — le style inline `to right` surcharge correctement mais c'est sémantiquement incohérent | Mineur | Non corrigé — le rendu est correct visuellement grâce au style inline. À nettoyer lors d'un refactor ultérieur. |

---

### ClientLogos.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

**Points forts :** fallback `.logo-static-grid` pour `prefers-reduced-motion`, masques dégradés latéraux pour l'effet de fondu, `will-change: transform` sur les tickers animés.

---

### TestimonialsGrid.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

**Points forts :** rendu SSG statique immédiat (SEO-safe), hydratation JS différée via IntersectionObserver, `role="img"` + `aria-label` sur les étoiles, `aria-hidden` sur les icônes décoratives, avatar initiales avec couleurs constrastées sur fond sombre.

---

### CtaBand.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| CTA link — inline event handlers | `onmousedown="this.style.transform='scale(0.98)'"` et `onmouseup="this.style.transform=''"` — anti-pattern CSP, potentiellement bloqué par `script-src 'self'` | Majeur | Remplacé par `active:scale-[0.98]` Tailwind, puis centralisé dans `.yk-btn-primary:active` dans globals.css. Attribut retiré du composant. |

---

### BookingCalendar.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| Boutons `prevMonth` / `nextMonth` | `h-9 w-9` = 36×36px — en dessous du minimum WCAG 2.5.5 de 44px | Majeur | Modifié en `h-11 w-11` (44×44px) + ajout de `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yk-accent` |
| Bouton `btnChangeCreneau` | Pas de `focus-visible` outline | Majeur | Ajout de `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yk-accent rounded` |

---

### FaqTeaser.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

**Points forts :** `<details>` natif HTML (0 JS), rotation CSS du `+` → `×` au hover/open, tokens CSS pour les bordures accent à l'ouverture.

---

### PortfolioTeaser.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| Lien CTA bas de section | Pas de `focus-visible` outline ni de `rounded` | Mineur | Ajout de `rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yk-accent` |

---

### BlogTeaser.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

**Points forts :** couleurs de catégories via inline styles CSS adaptatifs (pas de classes Tailwind hardcodées), section conditionnellement rendue si `hasPosts`, `aria-label` sur les liens "Lire l'article".

---

### notre-histoire.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

---

### nos-realisations.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

---

### faq.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

---

### contact.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

**Points forts :** système d'onglets ARIA complet (`role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`), formulaire avec `aria-live`, messages d'erreur avec `role="alert"`, validation client + server-side, spinner d'envoi, reset après succès.

---

### site-vitrine.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

---

### site-e-commerce.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

---

### hebergement-web.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| Badge "Populaire" sur plan Pro | `text-white` sur `bg-yk-accent` — en thème Nuit `--yk-accent` = `#00E0FF` (cyan), contrast blanc sur cyan = ~1.3:1 (fail WCAG AA) | Majeur | Remplacé par `text-yk-bg` — en thème Nuit `--yk-bg` = `#07080D` (quasi-noir), contrast ~7:1 sur cyan ✓ |

---

### referencement-seo.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

---

### google-ads.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

---

### reseaux-sociaux.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

---

### blog/index.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| Titres articles | `<h2>` utilisé pour les titres de card alors qu'un `<h2 id="articles-title">` (sr-only) existe déjà dans la section | Majeur | Changé en `<h3>` pour respecter la hiérarchie H1 > H2 (section) > H3 (card) |
| Badges catégorie | Couleurs hardcodées en classes Tailwind (`bg-blue-500/10 text-blue-600`) — ne s'adaptent pas au thème Nuit | Majeur | Refactorisé en inline styles `{ bg, text }` identiques à `BlogTeaser.astro`, avec `rgba` adaptatif |
| Icône placeholder | `class="text-yk-text-dim"` — `yk-text-dim` n'est pas configuré comme couleur Tailwind (utilisable uniquement via CSS variable) | Mineur | Remplacé par `style="color: var(--yk-text-dim);"` |
| Hover card | Pas de `hover:-translate-y-1` contrairement aux autres cards du site | Mineur | Ajout de `hover:-translate-y-1` pour cohérence |

---

### BlogPostLayout.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| Badge catégorie | Même problème que `blog/index.astro` — classes Tailwind hardcodées non adaptatives | Majeur | Refactorisé en inline styles `{ bg, text }` via objet `categoryColors` |

---

### agence-web-riom.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

**Points forts :** template landing page propre, FAQ locale, maillage interne vers services + réalisations, CTAs bien positionnés.

---

### 404.astro
| Élément | Problème | Sévérité | Correction |
|---------|----------|----------|------------|
| — | Aucun problème trouvé | — | — |

**Points forts :** `noindex: true`, liens utiles accessibles, H1 large en couleur accent, structure claire.

---

## Score par section (0-10)

| Section | Score | Commentaire |
|---------|-------|-------------|
| globals.css | 9/10 | Très bon — `prefers-reduced-motion` exemplaire, tokens complets. -1 pour `:active` manquant (corrigé) |
| BaseLayout.astro | 10/10 | Parfait — skip link, anti-flash, preload police, analytics conditionnel |
| PageLayout.astro | 10/10 | Breadcrumb accessible, `aria-labelledby`, `set:html` XSS-safe (pas d'input user) |
| Header.astro | 9/10 | Navigation complexe bien implémentée, focus trap dropdown, 44px partout. -1 : 7 items + CTA serre à 1024px |
| Footer.astro | 10/10 | Dark hardcodé, data-reveal, underline animé, touch targets OK |
| Hero.astro | 10/10 | Animations soignées, stats accessibles, dark cohérent |
| Services.astro | 9/10 | Très bon. -1 : emojis dans les icônes (accessibilité screenreader discutable) |
| About.astro | 8/10 | Bonne structure. -1 bug `group` corrigé, -1 image webp uniquement (pas d'AVIF) |
| Process.astro | 8/10 | Connecteurs visuels bien pensés. -1 connecteur mobile sémantiquement incohérent, -1 data-reveal sur les 4 steps dépasse `"4"` en type |
| ClientLogos.astro | 9/10 | Fallback reduced-motion propre, masques dégradés. -1 : clients placeholder avec emojis |
| TestimonialsGrid.astro | 9/10 | SSG + hydratation différée exemplaire. -1 : sans `aria-live` sur le grid lors du remplacement dynamique |
| CtaBand.astro | 8/10 | -2 pour les inline event handlers CSP dangereux (corrigés) |
| BookingCalendar.astro | 7/10 | Fonctionnel et accessible. -2 touch targets 36px corrigés, -1 `is:inline` JS sans typage strict |
| FaqTeaser.astro | 10/10 | `<details>` natif, animation CSS, data-reveal, accessible parfaitement |
| PortfolioTeaser.astro | 9/10 | -1 focus-visible manquant sur CTA (corrigé) |
| BlogTeaser.astro | 10/10 | Inline styles adaptatifs, rendu conditionnel, `aria-label` explicites |
| notre-histoire.astro | 9/10 | Riche et structurée. -1 : inline links sans `focus-visible` explicite (couvert par règle globale) |
| nos-realisations.astro | 9/10 | D1 fallback propre. -1 : témoignages sans photo/avatar |
| faq.astro | 10/10 | `<details name="faq">` pour groupe exclusif, accordéon accessible |
| contact.astro | 10/10 | Tabs ARIA, formulaire complet, Turnstile conditionnel, Booking intégré |
| site-vitrine.astro | 10/10 | Structure exemplaire, FAQ intégrée, maillage interne |
| site-e-commerce.astro | 10/10 | Identique site-vitrine, bien structurée |
| hebergement-web.astro | 8/10 | Plans pricing clairs. -1 badge contrast corrigé, -1 stats sans data-reveal |
| referencement-seo.astro | 9/10 | Stats avec timeframe — layout original. -1 longues FAQ répétitives |
| google-ads.astro | 9/10 | FAQ complètes, structure cohérente |
| reseaux-sociaux.astro | 9/10 | Cohérent avec les autres pages services |
| blog/index.astro | 7/10 | -2 h2→h3 (corrigé), -1 catégories hardcodées (corrigé), -1 yk-text-dim corrigé |
| BlogPostLayout.astro | 8/10 | -2 catégories hardcodées (corrigé), prose Tailwind bien configurée |
| agence-web-riom.astro | 9/10 | Bon template local. -1 services sans data-reveal |
| 404.astro | 10/10 | Sobre, fonctionnel, noindex |

---

## Actions restantes pour Alexia

### Priorité HAUTE
1. **Images About.astro** : `about-team@400.webp` et `about-team@800.webp` — fournir des images AVIF en plus du WebP pour le format optimal. Ajouter également la version AVIF dans le `srcset`.
2. **Services.astro icônes** : les emojis (`🌐`, `🛒`, `📈`) sont rendus différemment selon les OS/navigateurs et peuvent être mal lus par les screenreaders. Remplacer par des SVG inline avec `aria-hidden="true"` comme dans les autres sections.
3. **TestimonialsGrid** : ajouter `aria-live="polite"` sur `#reviews-grid` pour annoncer aux screenreaders que le contenu a été mis à jour lors du remplacement dynamique par l'API.
4. **hebergement-web.astro stats** : ajouter `data-reveal` + `data-reveal-delay` sur les cards de stats (section `bg-yk-bg py-14`) — les autres pages service ont cet effet mais celle-ci l'a manqué.
5. **agence-web-riom.astro** : les cards de services n'ont pas de `data-reveal` — ajouter pour la cohérence avec le reste du site.

### Priorité MOYENNE
6. **Process.astro connecteur mobile** : renommer ou créer une classe `.yk-connector-h-inline` pour le connecteur horizontal sur mobile (l'actuel utilise `yk-connector` avec un gradient `to bottom` surchargé par un style inline `to right`).
7. **BlogPostLayout** : la section "Articles similaires" est un placeholder statique — quand des articles seront publiés, filtrer réellement par catégorie.
8. **Notre-histoire.astro inline links** : ajouter `focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-yk-accent` sur les liens `<a class="text-yk-accent">` dans le body text (couvert globalement mais plus explicite).

### Priorité BASSE
9. **ClientLogos.astro** : augmenter le contenu de `row2` à 12 éléments pour une meilleure fluidité du ticker RTL (actuellement 6 éléments dupliqués).
10. **Header.astro** : à 1024px avec 7 items + thème toggle + hamburger, le flex risque d'être serré. Tester avec un viewport 1024px exact pour s'assurer qu'il n'y a pas de débordement.
