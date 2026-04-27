# Brief images & médias — yk-groupe.com

**Auteur** : Noélia (stratégie images & médias)
**Date** : 2026-04-27
**Phase** : 1/2 — Brief créatif (Phase 2 = intégration code après livraison visuels)
**Destinataires** : Yasar KESKIN + photographe / illustrateur

---

## Section 1 — Inventaire actuel

### `public/images/`

| Fichier | Taille | Format | Usage actuel | Statut |
|---|---|---|---|---|
| `about-team.webp` (+ @400/@600/@800) | 9-19 KB | WebP responsive | About section | OK (mais générique) |
| `cta-bg.png` | 68 KB | PNG | CTA Band | À convertir AVIF/WebP |
| `developpement.webp` | 45 KB | WebP | Hub `/creation-de-site-internet/` | À renouveler (charte 2025) |
| `founder-yasar-keskin.webp` | 50 KB | WebP | `/notre-histoire/` | Placeholder — manque photo pro |
| `logo-yk-groupe-*.png/svg` | 9-35 KB | PNG + SVG | Header / Footer | OK |
| `objectif.webp` | 25 KB | WebP | Hub `/strategie-digitale/` | À renouveler (charte 2025) |
| `portfolio-1.webp` -> `portfolio-6.webp` | 14-26 KB | WebP | PortfolioTeaser + nos-realisations | Placeholders — manquent vrais visuels |
| `services-bg-1.jpg` | 264 KB | JPG | Section services | Trop lourd, à convertir AVIF |
| `services-bg-2.jpg` | 680 KB | JPG | Section services | **Trop lourd (budget < 200 KB)** |

### `public/og/`

| Fichier | Taille | Format | Dimensions | Statut |
|---|---|---|---|---|
| `default.jpg` | 264 KB | JPG | (à vérifier 1200x630) | **Utilisé partout — non optimal pour SEO social** |

**Constat** : 1 seule OG pour ~25 pages. Aucune OG dédiée par page ni par article blog. Tous les `frontmatter.ogImage` pointent vers `/og/default.jpg`.

---

## Section 2 — Brief par image (tableau synthétique)

| Page | Emplacement | Nom fichier suggéré | Dimensions | Format | Thème & ambiance | Sujet précis | Position | Priorité |
|---|---|---|---|---|---|---|---|---|
| `/` | OG | `og/home.jpg` | 1200x630 | JPG (90%) | Charte Électrique, gradient cyan->lavande->ambre | Logo YK + claim "Agence digitale Clermont-Ferrand" + grille subtile | OG | CRIT |
| `/notre-histoire/` | OG + Founder | `og/notre-histoire.jpg` + `founder.webp` | 1200x630 / 1200x1500 | JPG / WebP+AVIF | Sobre, lumière chaude, fond noir profond | Yasar bureau / portrait pro 3/4 face, regard confiant, fond floutéGerzat | OG + Section | CRIT |
| `/creation-de-site-internet/` | OG + Hero | `og/creation-web.jpg` + `creation-web-hero.webp` | 1200x630 / 1600x1000 | JPG / WebP+AVIF | Écran code + maquette navigateur, ambiance studio sombre cyan | Plan rapproché code Astro/TS sur écran retina, palette cyan-lavande | OG + Section | CRIT |
| `/creation-de-site-internet/site-vitrine/` | OG | `og/site-vitrine.jpg` | 1200x630 | JPG | Maquette site artisan sur laptop, lumière douce | Mockup laptop + smartphone affichant un site vitrine artisan auvergnat | OG | IMP |
| `/creation-de-site-internet/site-e-commerce/` | OG | `og/ecommerce.jpg` | 1200x630 | JPG | Cart UI moderne, panier + check-out | Mockup boutique en ligne (shopify/woo) + icones paiement | OG | IMP |
| `/creation-de-site-internet/hebergement-web/` | OG | `og/hebergement.jpg` | 1200x630 | JPG | Datacenter / serveurs lumineux cyan | Visuel serveur 3D ou abstraction "cloud" + icone bouclier | OG | IMP |
| `/strategie-digitale/` | OG + Hero | `og/strategie.jpg` + `strategie-hero.webp` | 1200x630 / 1600x1000 | JPG / WebP | Dashboard analytics, courbes ascendantes | Capture dashboard GA4/Search Console stylisée + icones SEO/Ads/Social | OG + Section | CRIT |
| `/strategie-digitale/referencement-seo/` | OG | `og/seo.jpg` | 1200x630 | JPG | Loupe + SERP Google + position #1 | Capture SERP locale "agence Clermont" + classement #1 mis en avant | OG | IMP |
| `/strategie-digitale/google-ads.../` | OG | `og/google-ads.jpg` | 1200x630 | JPG | Logo Google Ads stylisé + courbe ROI | Mockup interface Google Ads + KPI conversion | OG | IMP |
| `/strategie-digitale/reseaux-sociaux/` | OG | `og/reseaux-sociaux.jpg` | 1200x630 | JPG | Mosaique Instagram + chiffres engagement | Grid feed Instagram pro + icones Meta/LinkedIn/TikTok | OG | IMP |
| `/nos-realisations/` | OG | `og/realisations.jpg` | 1200x630 | JPG | Mosaique 6 captures sites clients réels | Wall of work avec 6 thumbnails portfolio | OG | CRIT |
| `/faq/` | OG | `og/faq.jpg` | 1200x630 | JPG | Bulle question + accent cyan | Composition Q&R typo Montserrat sur fond noir | OG | OPT |
| `/contact/` | OG | `og/contact.jpg` | 1200x630 | JPG | Telephone + map Gerzat | Photo bureau ou mini-carte Auvergne stylisée | OG | IMP |
| `/blog/` | OG | `og/blog.jpg` | 1200x630 | JPG | Pile articles + accent cyan | Composition "Blog YK" + 3-4 thumbnails articles featured | OG | IMP |
| `/agence-web-aubiere/` | OG | `og/aubiere.jpg` | 1200x630 | JPG | Vue Aubiere + accent cyan | Photo / illustration Aubiere + claim "Agence web Aubiere" | OG | OPT |
| `/agence-web-issoire/` | OG | `og/issoire.jpg` | 1200x630 | JPG | Vue Issoire + accent cyan | Idem Issoire | OG | OPT |
| `/agence-web-riom/` | OG | `og/riom.jpg` | 1200x630 | JPG | Vue Riom + accent cyan | Idem Riom | OG | OPT |
| `/agence-web-thiers/` | OG | `og/thiers.jpg` | 1200x630 | JPG | Vue Thiers + accent cyan | Idem Thiers | OG | OPT |
| `/agence-web-vichy/` | OG | `og/vichy.jpg` | 1200x630 | JPG | Vue Vichy + accent cyan | Idem Vichy | OG | OPT |
| `/404` | OG | `og/404.jpg` | 1200x630 | JPG | Glitch + clin oeil charte cyan | "Erreur 404 — On vous ramene a l'accueil" | OG | OPT |
| Section `About` | Photo equipe | `about-team-real.webp` (+ @400/@800/@1200) | 1600x1000 | WebP+AVIF | Studio, lumiere naturelle | Yasar + freelances en reunion / ecran code visible | Card | IMP |
| Section `Services` | Background | `services-bg-electric.avif` | 2400x1600 | AVIF (max 200 KB) | Gradient cyan->lavande, grille subtile | Abstrait, pas photo, anime ondulation lente | Section bg | IMP |
| Section `CtaBand` | Background | `cta-bg-electric.avif` | 2400x800 | AVIF | Gradient lavande->cyan, particules | Abstrait, ne pas concurrencer texte CTA | Section bg | IMP |

---

## Section 3 — Sections detaillees

### A. OG images (priorite CRIT pour social/SEO)

**Pourquoi** : Google, LinkedIn, Facebook, WhatsApp affichent l'OG image lors du partage. Avec une seule `default.jpg` partout, chaque page partagee a la meme vignette -> mauvais pour le CTR social et les Rich Results.

**Production recommandee** : template Figma (1200x630, marge securite 60 px) avec 3 zones : titre page (Montserrat ExtraBold 64 px), sous-titre (Regular 28 px), logo YK bottom-left, accent diagonal cyan->lavande. **20 OG a produire** (1 par page principale + 6 articles blog + 5 villes).

### B. Hero & section (illustration de service)

3 visuels critiques :

1. **Hero homepage** : actuellement gradient CSS pur. OK pour LCP < 1s, mais 1 visuel d'ambiance (mockup screen + grain photo) renforcerait l'identite. Format 1920x1080 WebP+AVIF, < 80 KB.
2. **`developpement.webp`** (hub creation web) : remplacer par photo studio "ecran code Astro" avec palette cyan-lavande et reflet ecran. 1600x1000, < 100 KB.
3. **`objectif.webp`** (hub strategie digitale) : remplacer par capture dashboard analytics stylisee charte 2025. 1600x1000, < 100 KB.

### C. Portraits humains

| Sujet | Brief | Format final | Priorite |
|---|---|---|---|
| Yasar KESKIN — portrait 3/4 face | Studio, lumiere chaude laterale, fond noir profond #0A0A0A, regard direct, sourire mesure, tenue noire / chemise sombre, ambiance "fondateur expert" | 1200x1500 (ratio 4:5) WebP+AVIF + fallback JPG | CRIT |
| Yasar bureau Gerzat | Plan large, Yasar a son bureau, ecran allume avec code/maquette, fenetre lumineuse en arriere-plan, plan paysage | 1600x1067 (3:2) WebP+AVIF | IMP |
| Equipe (si freelances reguliers) | Photo de groupe 3-5 personnes, casual pro, meme fond que Yasar pour coherence | 1600x1067 | OPT |

**Photographe pro recommande** : seance de 2h studio Clermont-Ferrand, livrable RAW + exports retouches (3 portraits + 5 ambiances bureau).

### D. Photos lieu / bureau Gerzat

- Facade exterieur batiment YK Groupe (1600x1067, plan large)
- Interieur bureau / salle reunion (1600x1067, lumiere naturelle)
- Detail desk (clavier + ecran + mug logo YK) — pour image footer ou page contact (1200x800)

A utiliser sur `/contact/` (carte + photo bureau a cote du formulaire) et `/notre-histoire/` (timeline 2022 "implantation Gerzat").

### E. Logos clients (41 manquants — actuellement emojis)

`ClientLogos.astro` affiche 16 entrees emoji + nom. La carte `ClientsMap` mentionne 47 clients. **41 logos PNG/SVG transparents minimum** a recuperer aupres des clients.

**Specs par logo** :
- Format : SVG (preferentiel) ou PNG transparent
- Dimensions : hauteur normalisee 80 px (largeur libre, max 200 px)
- Fond : transparent obligatoire
- Variante monochrome blanche pour theme Nuit (ou filtre CSS `filter: brightness(0) invert(1)` si logo dark)
- Nommage : `public/images/logos/<slug-client>.svg` (ex: `kaan-auto.svg`, `pro-facade-toiture.svg`)

**Action Yasar** : email type a envoyer aux 41 clients : *"Pour notre nouveau site, pouvez-vous me transmettre votre logo en SVG ou PNG transparent ? Cela nous permet de vous mettre en avant gracieusement."*

### F. Hero blog (6 articles)

| Article | Visuel suggere | Nom fichier | Format |
|---|---|---|---|
| `agence-web-clermont-ferrand-guide` | Vue Clermont + ecran laptop superpose | `blog/clermont-guide.webp` | 1600x900 WebP+AVIF |
| `7-signes-votre-site-wordpress-est-depasse` | Logo WordPress fissure + chrono | `blog/wordpress-depasse.webp` | 1600x900 |
| `combien-coute-un-site-internet-professionnel` | Calculatrice + euros + maquette | `blog/cout-site.webp` | 1600x900 |
| `google-ads-vs-seo-quelle-strategie-choisir` | Balance Google Ads vs SEO | `blog/ads-vs-seo.webp` | 1600x900 |
| `seo-local-clermont-ferrand-guide-complet` | Loupe + carte Auvergne + pin Google | `blog/seo-local.webp` | 1600x900 |
| `site-vitrine-artisan-pourquoi-comment` | Artisan en activite + smartphone affichant son site | `blog/artisan-site.webp` | 1600x900 |

Tous a placer dans `public/images/blog/` puis renseigner `image:` dans le frontmatter de chaque .mdx.

---

## Section 4 — Notes pour humain

### Charte 2025 (rappel)
- **Palette principale** : bleu cyan `#00E0FF`, lavande `#A78BFA`, ambre `#FBBF24` (accent), fond noir profond `#0A0A0A` / `#111111`.
- **PAS de rouge** (la couleur historique a ete eliminee en session 1 du chantier — toute image "rouge YK" est obsolete).
- **Typographie OG** : Montserrat ExtraBold (titres) + Regular (sous-titres). Self-hosted, deja dans `public/fonts/`.
- **Style global** : sobre, premium, technique, "Electrique" -> reflets cyan, gradients diagonaux, grain photo subtil.

### Photographie pro vs illustration vs stock
- **Pro obligatoire** : portraits Yasar, photos bureau, photos equipe, captures vraies realisations clients (portfolio). Aucun stock acceptable ici — c'est l'authenticite locale qui vend.
- **Illustration / 3D** : illustrations services (hebergement, e-commerce, ads, SEO). Midjourney v7 ou DALL-E 4 avec prompts charte cyan/lavande. Verifier coherence cross-pages (meme style 3D / meme grain).
- **Stock acceptable** : backgrounds abstraits sections, gradients, mockups laptops generiques (Unsplash + retouche couleurs charte). A utiliser avec parcimonie.

### Outils suggeres
- **Photographe pro Clermont** (portraits + bureau) : 1 seance 2h, budget 400-600 EUR.
- **Midjourney v7** ou **DALL-E 4** : illustrations services. Prompts type : *"isometric illustration, hosting servers glowing cyan and lavender, dark background, premium tech style, ratio 16:10, 4k"*.
- **Figma** : template OG (1 fichier maitre, 20 declinaisons). Export JPG qualite 90.
- **Squoosh.app** ou **cwebp** + **avifenc** : conversion AVIF/WebP. Cible : LCP image < 50 KB hero, < 100 KB section, < 80 KB OG.
- **TinyPNG** : compression PNG (logos clients) avec preservation transparence.

### Coherence visuelle (anti-effet patchwork)
1. Toujours appliquer le **meme grain photo** (overlay subtil 3-5%) sur photos pro.
2. Toujours respecter le **gradient diagonal** cyan->lavande comme fil rouge.
3. **Eviter** : photos avec teintes chaudes (orange/rouge), aplats verts (sauf cas precis), fonds blancs sur OG.
4. **Tester chaque OG** sur [opengraph.xyz](https://www.opengraph.xyz/) avant integration.

### Budget perf rappel
- LCP image < 1s -> chaque hero must be < 80 KB AVIF.
- `services-bg-2.jpg` actuel a 680 KB **doit etre remplace en priorite** (depasse le budget).
- Toutes les nouvelles images doivent etre livrees en source haute def + 3 declinaisons responsive (@400, @800, @1200) en WebP + AVIF.

### Priorites de production (ordre conseille)
1. **Sprint 1 (CRIT)** : portrait Yasar pro + 6 captures portfolio reelles + OG home + OG notre-histoire + OG creation-web + OG strategie + OG realisations.
2. **Sprint 2 (IMP)** : 41 logos clients + 6 hero blog + 9 OG restantes (services detail + contact + blog).
3. **Sprint 3 (OPT)** : 5 OG villes + OG faq + OG 404 + photo equipe + photos bureau Gerzat.

---

**Total a produire** : ~25 OG + 6 hero blog + 3 portraits humains + 6 captures portfolio + 41 logos clients + 3 backgrounds sections + 2-3 photos lieu = **~85 visuels** repartis sur 3 sprints.

**Phase 2** (integration code) : declenchee pour chaque sprint a la livraison des visuels — j'integre les `frontmatter.ogImage`, je remplace les chemins, je convertis AVIF/WebP, je verifie LCP par page, je valide Rich Results Test.
