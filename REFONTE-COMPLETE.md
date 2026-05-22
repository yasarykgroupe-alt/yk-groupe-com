# Refonte Complète YK Groupe — Plan Exécutif
**Valeur : 15 000€ · Stack : Astro 5 + Tailwind CSS 4 + TypeScript strict**
**Direction Artistique : Agence créative premium niveau US (Huge / Work & Co / Instrument)**
**Contraintes absolues : LCP < 1s · 0 KB JS défaut · Lighthouse 100 · WCAG AA · TypeScript strict**

---

## Principes DA globaux (non négociables sur chaque tâche)

| Règle | Application |
|---|---|
| Eyebrow avec règle 28px accent | `<span class="rule-line">` + label majuscule 11px 0.2em tracking |
| H2 : italic accent + weight 800 | `<em class="accent-em">` — jamais de gradient text sur les titres |
| Shimmer top-border au hover | `::before` pseudo-element, animation 1.6s linear infinite |
| Reveal scroll : translateY(26px) → 0 | Intersection Observer, threshold 0.10, stagger 130ms |
| Grid gap bureau : 2rem | Jamais 1.5rem — air premium |
| Tokens Tailwind exclusivement | `yk-*` — zéro hex hardcodé en HTML |
| `prefers-reduced-motion` | Dans chaque script IIFE + CSS override |
| Aucun commentaire descriptif | Code auto-documenté, commentaires WHY uniquement |

---

## ARCHITECTURE CODE — Réorganisation Google-level

### Structure actuelle → Structure cible

```
src/
├── components/
│   ├── layout/          # INCHANGÉ — Header, Footer
│   ├── sections/        # → Réorganisé par domaine
│   │   ├── home/        # Sections homepage uniquement
│   │   │   ├── Hero.astro
│   │   │   ├── ClientLogos.astro
│   │   │   ├── Services.astro
│   │   │   ├── WhyUs.astro          ← EXTRAIT de index.astro
│   │   │   ├── About.astro
│   │   │   ├── Process.astro
│   │   │   ├── TestimonialsGrid.astro
│   │   │   ├── BlogTeaser.astro
│   │   │   └── PortfolioTeaser.astro
│   │   └── shared/      # Réutilisés sur plusieurs pages
│   │       ├── CtaBand.astro
│   │       ├── FaqTeaser.astro
│   │       ├── ClientsMap.astro
│   │       ├── EstimatorBanner.astro
│   │       └── SeoAuditTool.astro
│   ├── features/        # NOUVEAU — composants métier complexes
│   │   ├── portfolio/
│   │   │   └── PortfolioGrid.astro
│   │   ├── booking/
│   │   │   └── BookingCalendar.astro
│   │   └── estimator/
│   │       └── PriceEstimator.astro
│   ├── ui/              # Atoms UI purs
│   │   ├── Button.astro
│   │   ├── Badge.astro
│   │   ├── FaqAccordion.astro
│   │   ├── CustomCursor.astro
│   │   ├── PageIllustration.astro
│   │   ├── SectionCorners.astro
│   │   └── YkMark.astro
│   └── seo/             # INCHANGÉ
│       ├── Seo.astro
│       └── JsonLd.astro
├── layouts/             # INCHANGÉ
├── lib/                 # INCHANGÉ — helpers typés
├── data/                # INCHANGÉ — données statiques
├── styles/
│   ├── globals.css      # Tokens, animations, utilities globales
│   └── admin.css        # Styles dashboard uniquement
└── types/
    └── index.ts         # Types partagés centralisés
```

**Migration des imports** : mise à jour des alias path après chaque déplacement.
**Zéro rupture** : chaque déplacement = commit atomique avec vérification `astro check`.

---

## PAGES PUBLIQUES

---

### Tâche 1 — Section "Pourquoi Choisir YK Groupe" (Homepage inline → Composant)

**Fichier actuel** : `src/pages/index.astro` lignes 99–144 (inline dans la page)
**Fichier cible** : `src/components/sections/home/WhyUs.astro`

**Prompt DA** :
> Transformer la section "Pourquoi choisir YK Groupe" d'un bloc générique en une section vivante et mémorable. Remplacer les 3 cartes statiques par des cartes avec illustration SVG animée (draw-on animation au scroll pour chaque icône — stroke-dashoffset 0→0 via IntersectionObserver). Ajouter un grand compteur animé (counter-up JS natif) pour les 3 métriques clés : "150+ clients", "3–4 semaines livraison", "0 contrat imposé". Layout : full-width avec fond `yk-surface`, ligne de séparation shimmer top/bottom, eyebrow réglé sur la DA globale. Chaque carte : fond `yk-surface-2`, border `yk-border`, hover shimmer top + translateY(-5px). La section doit respirer : padding-block clamp(4rem, 8vw, 7rem). En bas : pill de prix "dès 590€" transformée en bande tarifaire horizontale avec 3 colonnes (Site vitrine / SEO mensuel / Google Ads) avec lien tarifs et lien agence-web.

**Contraintes** :
- Extraire en composant standalone importé dans `index.astro`
- CounterUp : pure JS, IntersectionObserver déclenché une seule fois
- Aucune lib externe
- `prefers-reduced-motion` : compteurs affichent valeur finale immédiatement

---

### Tâche 2 — Section ClientLogos (Bande logo clients)

**Fichier** : `src/components/sections/ClientLogos.astro`

**Prompt DA** :
> La bande logo clients doit devenir une preuve sociale premium, pas un carrousel générique. Architecture : fond `yk-surface` avec shimmer-border top. Header : eyebrow "ILS NOUS FONT CONFIANCE" + H2 sous-titré "150+ entreprises auvergnates". Deux rangées de logos en CSS infinite scroll (animation `marquee` CSS pure, sans JS) avec vitesses légèrement différentes (rangée 1 : 40s, rangée 2 : 55s reverse). Chaque logo : fond card `yk-surface-2` border `yk-border` radius-xl, padding 20px, opacity 0.6 → 1 au hover avec un léger scale(1.04). Les logos sont générés depuis les noms clients de la DB (initiales dans un carré coloré si pas d'image logo). Fallback élégant si DB vide : placeholder "Votre entreprise ici" en dashed border. Ajouter en dessous du carousel un trust strip horizontal : ★★★★★ 4.9/5 · 150+ avis Google · Lighthouse 100/100 · Devis sous 24h.

**Contraintes** :
- `animation-play-state: paused` au hover sur la rangée survolée
- `prefers-reduced-motion` : carousel stoppé, logos en grid statique

---

### Tâche 3 — Section About (Notre approche)

**Fichier** : `src/components/sections/About.astro`

**Prompt DA** :
> Refonte complète de la section About. Layout editorial asymétrique : colonne gauche (60%) = photo Yasar en grand format avec overlay gradient bottom + badge flottant "Fondateur · Gerzat depuis 2022", colonne droite (40%) = content avec eyebrow, H2 "Une agence, un fondateur,<br><em>un interlocuteur unique</em>", 3 métriques animées (150+ clients / +340% trafic / < 1h réponse) en compteur CSS (counter-up natif au scroll), puis les 3 points avec icône accent SVG + titre bold + description. CTA secondaire "Découvrir notre histoire →" en lien texte accent. Background : fond sombre `[data-theme="dark"]` (thème nuit conservé pour cette section uniquement). Ajouter un élément graphique distinctif : une citation de Yasar en blockquote premium (guillemets décoratifs SVG géants en fond, opacité 0.04) positionnée en absolute dans la colonne image. Reveal : photo depuis gauche (translateX(-30px)), content depuis droite (translateX(30px)), stagger 200ms.

**Contraintes** :
- Photo Yasar : `<Image>` Astro, format AVIF+WebP
- Fond sombre : `data-theme="dark"` déjà géré par les tokens CSS
- Métriques : IntersectionObserver déclenche counter-up une seule fois

---

### Tâche 4 — Section Process (4 étapes méthode)

**Fichier** : `src/components/sections/Process.astro`

**Prompt DA** :
> Transformer les 4 étapes en une timeline horizontale interactive sur desktop, verticale sur mobile. Desktop : une ligne de connexion SVG animée (stroke-dashoffset animation au scroll, progressive de gauche à droite) relie les 4 nœuds circulaires numérotés (grand cercle accent border, chiffre en font-size 1.5rem weight 900). Chaque étape : numéro circulaire en haut, titre H3 bold, durée badge pill accent-tint, description en text-muted. Hover sur une étape : le cercle se remplit de l'accent (transition 0.3s), le titre passe en accent. La ligne SVG progresse jusqu'à l'étape active au hover. Sur mobile : timeline verticale avec ligne verticale accent à gauche. Background : `yk-surface-2` avec pattern points subtils en background-image (radial-gradient dots, opacity 0.03). Eyebrow + H2 centré en haut : "Notre méthode en 4 étapes<br><em>simple et transparente</em>".

**Contraintes** :
- SVG inline (pas d'image) pour la ligne de connexion
- Animation SVG au scroll via IntersectionObserver (threshold 0.3)
- Mobile : la ligne verticale est un `border-left: 2px solid var(--yk-accent)` CSS pur

---

### Tâche 5 — Section TestimonialsGrid (Avis clients)

**Fichier** : `src/components/sections/TestimonialsGrid.astro`

**Prompt DA** :
> Refonte de la grille d'avis en layout masonry premium. Architecture : header deux colonnes (score global gauche + lien Google droite), puis grid masonry CSS (3 colonnes desktop, 2 tablette, 1 mobile) via `column-count`. Chaque card avis : fond `yk-surface-2`, border `yk-border`, radius-2xl, padding 24px, quote mark SVG décoratif en fond (opacité 0.04), avatar initiales colorées selon un hash du nom, nom + poste + étoiles, texte avis en italic. Hover : card lift -5px + shimmer top border. Le score global affiché en grand : "4.9" en font-size 5rem weight 900 + "/5" en muted. Si Trustindex configuré : widget Trustindex intégré en remplacement élégant. Ajouter au bas de section : une bande "Nous rejoindre sur Google" avec CTA vers le profil Google Business.

**Contraintes** :
- `column-count` CSS masonry : pas de JS pour le layout
- Source unique `REVIEWS` conservée pour JSON-LD (cohérence SEO)
- Stagger reveal par card : IntersectionObserver sur chaque card individuelle

---

### Tâche 6 — Section BlogTeaser (Aperçu articles)

**Fichier** : `src/components/sections/BlogTeaser.astro`

**Prompt DA** :
> Refonte du blog teaser en format éditorial magazine. Layout : article featured en grand (colonne gauche 50%, image full-height, overlay gradient bottom avec titre H3 gros + catégorie badge + date) + 2 articles secondaires empilés à droite (image thumbnail 120px + metadata + titre). En bas des articles : barre horizontale "Voir tous nos articles →" avec compteur "12 articles publiés" à gauche et flèche droite animée au hover (translateX 4px). Catégories colorées conservées. Skeleton loading si DB vide : 3 placeholder cards avec animation shimmer CSS. État vide élégant : illustration SVG "Bientôt..." avec CTA "Être notifié" liant vers le contact. Background : `yk-bg` avec shimmer-border top. Eyebrow "ACTUALITÉS DIGITALES" + H2 "Conseils & tendances<br><em>pour votre visibilité</em>".

**Contraintes** :
- Images articles : raw `<img>` (URLs R2 string), pas `<Image>` Astro
- Fallback skeleton : CSS animation `shimmer` existant dans globals.css
- Featured article : premier article de la liste DB

---

### Tâche 7 — Section ClientsMap (Carte clients)

**Fichier** : `src/components/sections/ClientsMap.astro`

**Prompt DA** :
> Moderniser la carte clients. Ajouter au-dessus de la carte un header avec eyebrow "IMPLANTATION LOCALE" + H2 "150+ entreprises font confiance<br><em>à YK Groupe en Auvergne</em>" + sous-titre avec liste des villes principales en badges pills. La carte Google Maps existante conservée mais encadrée dans un `<div>` avec border `yk-border` radius-2xl overflow-hidden + ombre `0 8px 32px rgba(0,0,0,0.08)`. Ajouter en overlay top-left un badge compteur "150+ clients" animé (fade-in au scroll). À droite de la carte (desktop) : liste des 5 villes avec le plus de clients (tri desc) avec un indicator bar proportionnel (CSS width en %, couleur accent, animation width 0→X au scroll). Footer de section : CTA "Votre ville n'est pas listée ? Contactez-nous →".

**Contraintes** :
- Google Maps script : conservé tel quel, lazy-load existant préservé
- Bars de villes : données statiques depuis `src/data/villes.ts`
- `prefers-reduced-motion` : bars affichées directement à leur largeur finale

---

### Tâche 8 — Section FaqTeaser (FAQ aperçu)

**Fichier** : `src/components/sections/FaqTeaser.astro`

**Prompt DA** :
> Refonte du teaser FAQ en section premium. Layout : header gauche (eyebrow + H2 "Les questions qu'on nous pose<br><em>le plus souvent</em>" + description 2 lignes + CTA "Toutes les FAQ →") + accordéon droite (4 questions les plus importantes). L'accordéon doit être une œuvre en soi : each item = border-b `yk-border`, question en font-weight 700 avec icône `+`/`×` animée (rotation 45° CSS au clic, transition 0.3s), réponse en slide-down natif (`max-height` transition 0.4s ease). Hover question : background `yk-surface-2` + accent à gauche (border-left 2px accent). Un seul item ouvert à la fois (JS minimal, aucune lib). Background : `yk-bg`. Shimmer border top. Sur mobile : layout stack, header en plein width, accordéon en dessous.

**Contraintes** :
- Accordéon : JS IIFE 30 lignes max, gestion `aria-expanded`, `aria-controls`
- Schema.org FAQPage : données conservées (source JSON-LD inchangée)
- Pas d'animation au reveal : la section doit être immédiatement utilisable

---

### Tâche 9 — Section CtaBand (Bandeau CTA)

**Fichier** : `src/components/sections/CtaBand.astro`

**Prompt DA** :
> Le CtaBand est la dernière chance de convertir — il doit être inoubliable. Fond : `data-theme="dark"` conservé. Mais le layout change : fond avec texture noise CSS (SVG inline base64 filtres feTurbulence, opacity 0.03) + 3 orbs accent animés en background (animation float CSS, positions absolues, blur 80px, opacity 0.08, différentes durées : 8s/12s/16s). Contenu centré : eyebrow "PRÊT À PASSER À L'ACTION ?", H2 en grand (clamp 2rem→4rem) avec le titre prop, sous-titre contextuel. CTAs en stack : CTA primaire (accent solid, shadow intense) + CTA secondaire (outline blanc) + CTA tertiaire (lien texte muted). Ajouter sous les CTAs : 3 trust items en ligne "✓ Devis sous 24h · ✓ Sans engagement · ✓ Lighthouse 100/100". Ajouter un élément décoratif : un YkMark géant en fond, opacity 0.03, position absolute right-0 bottom-0, rotation légère.

**Contraintes** :
- Props existantes inchangées (title, ctaLabel, ctaHref, secondaryCta, tertiaryCta)
- Orbs : `animation: float Xs ease-in-out infinite alternate` — CSS pur
- Texture noise : SVG inline encodé base64 dans `background-image`

---

### Tâche 10 — Header / Navigation

**Fichier** : `src/components/layout/Header.astro`
**Statut** : Déjà refait — vérifier cohérence DA + ajouter :
- Indicateur actif (souligné accent) sur l'item de nav courant
- Scroll-spy : header devient `backdrop-blur + bg-yk-surface/80` après 60px scroll
- Mobile menu : animation slide-down avec `max-height` CSS, pas de transform

---

### Tâche 11 — Footer

**Fichier** : `src/components/layout/Footer.astro`

**Prompt DA** :
> Refonte du footer en version premium agence. Layout 5 colonnes desktop : colonne brand (40% width) + 3 colonnes nav + colonne contact. Colonne brand : logo YK Groupe (SVG ou Image) + phrase positionnement "Agence digitale premium à Gerzat, au cœur de l'Auvergne" + score étoiles Google "★★★★★ 4.9/5 · 150+ avis" + liens réseaux sociaux (LinkedIn, Instagram, Facebook) avec icônes SVG inline 20px. Colonnes nav : titres uppercase 11px tracking-wide, liens en text-muted hover accent, transition 0.2s. Colonne contact : adresse, téléphone, email, horaires. Barre copyright : flex between — "© 2025 YK Groupe · Gerzat · SIRET XXX" + "Fait avec ♥ à Clermont-Ferrand" + liens légaux. Séparateur top : shimmer-border (identique à tous les autres séparateurs du site). Background : fond quasi-noir `data-theme="dark"` conservé.

**Contraintes** :
- `currentYear` dynamique conservé
- Liens sociaux : `rel="noopener noreferrer"` + `target="_blank"`
- Mobile : 2 colonnes nav + brand plein width en premier

---

## PAGES INTÉRIEURES

---

### Tâche 12 — Page Notre Histoire

**Fichier** : `src/pages/notre-histoire.astro`

**Prompt DA** :
> Refonte en récit éditorial premium — format storytelling chronologique. Hero : PageLayout existant conservé. Contenu : Timeline verticale éditoriale (pas une liste de points) avec années millésimées (2022, 2023, 2024, 2025) en grand, chaque année = un bloc alternant gauche/droite (image + texte). Polices : les années en font-size clamp(5rem, 10vw, 9rem) weight 900 en position absolute (-30px left) en couleur `yk-accent/10` (decoratif), le titre de l'année en font-size 1.5rem weight 800. Photos : Yasar en action, équipe, bureaux (utiliser `about-team.webp` + `founder-yasar-keskin.webp`). Valeurs : section 3 colonnes avec illustration SVG par valeur (Ancrage local / Excellence technique / Relation humaine). Citation fondateur en blockquote premium. CTA final : rejoindre l'aventure.

---

### Tâche 13 — Hub Création de Site Internet

**Fichier** : `src/pages/creation-de-site-internet/index.astro`

**Prompt DA** :
> Page hub modernisée : Hero PageLayout avec badge "Livré en 3-4 semaines". Section principale : 3 offres en cards premium (Site Vitrine / E-commerce / Hébergement) avec illustration SVG dédiée par offre (navigateur / boutique / serveur), prix indicatif "dès 590€", liste des 5 bénéfices clés avec check accent, CTA "En savoir plus →". Section différenciation : comparatif Tableau vs concurrents (freelance / agence Paris / YK Groupe) en 5 critères — Délai / Prix / SEO inclus / Support local / Lighthouse. Process condensé 3 étapes visuelles. FAQTeaser. CtaBand.

---

### Tâche 14 — Pages Services Détail (× 5)

**Fichiers** :
- `site-vitrine.astro` / `site-e-commerce.astro` / `hebergement-web.astro`
- `site-artisan.astro` / `site-restaurant.astro` / `site-professionnel-sante.astro`

**Prompt DA** :
> Template unifié pour les pages services : PageLayout hero premium avec illustration SVG full-color en colonne droite (spécifique à chaque service). Section bénéfices : 2 colonnes, gauche = liste check premium (5 bénéfices), droite = screenshot/mockup du résultat attendu. Section "Ce que comprend l'offre" : grid 3×2 features avec icône SVG + titre + description courte. Section preuve sociale : 2–3 mini témoignages contextuels au service. PricingSection existante adaptée. FAQTeaser. CtaBand adapté au service.

---

### Tâche 15 — Hub Stratégie Digitale

**Fichier** : `src/pages/strategie-digitale/index.astro`

**Prompt DA** :
> Hub stratégie : même structure que hub création web mais focus ROI. Métriques proof animées : "+340% trafic organique moyen", "×4 leads Google Ads", "ROI mesuré dès M3". 3 piliers visuels (SEO / Google Ads / Social) en cards larges avec graphe mini-chart SVG illustratif (courbe ascendante dessinée au scroll). Section "Pourquoi la stratégie avant le site" en format article éditorial 2 colonnes. Processus audit → stratégie → exécution → mesure. CtaBand avec CTA "Audit gratuit en 60s".

---

### Tâche 16 — Page Nos Réalisations (full)

**Fichier** : `src/pages/nos-realisations.astro`

**Prompt DA** :
> Page portfolio complète chargée depuis la DB. Hero avec titre "Nos dernières réalisations<br><em>en Auvergne</em>" + sous-titre + compteur animé "X projets livrés". Filtres par domaine (tabs horizontaux : Tous / Création web / SEO / E-commerce / Ads) — filtrage CSS pur via `:checked` + `~` sibling selector, pas de JS. Grid 3 colonnes desktop : card format 4:3, image cover full, overlay gradient bottom avec titre + domaine + stats. Hover : image scale 1.06, overlay opacity += 0.3, stat panel slide-from-bottom (identique PortfolioTeaser mais full page). Pagination : "Voir plus" en JS fetch (hydratation île uniquement sur le bouton). ClientsMap en bas. CtaBand.

---

### Tâche 17 — Page FAQ (complète)

**Fichier** : `src/pages/faq.astro`

**Prompt DA** :
> Page FAQ premium. Layout : sidebar navigation sticky gauche (5 catégories : Création web / SEO / Tarifs / Processus / Technique) + contenu principal droite avec smooth scroll. Chaque catégorie = section avec eyebrow + H2 + liste accordéons premium (identique FaqTeaser mais complet). Sur mobile : tabs horizontaux scrollables en remplacement de la sidebar. Search FAQ : input en haut de page, filtrage en JS natif (filter() sur textContent des questions). Schema.org FAQPage conservé. CtaBand en bas.

---

### Tâche 18 — Page Contact

**Fichier** : `src/pages/contact.astro`

**Prompt DA** :
> Refonte contact : layout 2 colonnes. Gauche : infos de contact premium — adresse avec map embed mini (iframe Google Maps 300px height), téléphone cliquable, email cliquable, horaires ouverture avec indicateur "Ouvert maintenant" (JS heure locale), liens sociaux. Droite : formulaire premium multi-step (3 étapes : 1. Quel service ? 2. Vos infos 3. Message + Turnstile). Chaque étape : progress bar accent en haut, titre étape + description courte. Transitions entre étapes : slide horizontale CSS. Validation inline : messages d'erreur sous chaque champ (pas de alert), check mark vert si valide. Après envoi : confirmation fullscreen avec animation confetti CSS pur.

---

### Tâche 19 — Page Tarifs

**Fichier** : `src/pages/tarifs/index.astro`

**Prompt DA** :
> Page tarifs complète. Tabs principaux : Site Web / SEO & Ads / Packs. Chaque tab = grid de pricing cards premium (PricingSection existante refaite). Card highlighted (most popular) : border accent 2px + badge "Le plus choisi" + scale(1.02) subtle. Chaque card : titre + prix (clamp font-size) + liste features check/× + CTA. Section "Tout est transparent" : tableau comparatif features vs concurrents. Estimateur project en bannière inline (EstimatorBanner). FAQ tarifs (5 questions clés). CtaBand "Devis personnalisé gratuit".

---

### Tâche 20 — Page Estimateur Projet

**Fichier** : `src/pages/estimer-mon-projet.astro`

**Prompt DA** :
> L'estimateur est un outil ROI — il doit être premium et rassurant. Hero : titre "Estimez votre projet<br><em>en 2 minutes</em>" + sous-titre + barre de confiance (150+ projets estimés). PriceEstimator conservé mais encadré dans un container `yk-surface` border `yk-border` radius-2xl shadow-lg. Ajouter à droite de l'estimateur (desktop) : panneau "Pourquoi utiliser l'estimateur" avec 3 points (Transparent / Sans engagement / Réponse sous 24h) + témoignage mini card. Après soumission : page remerciements inline avec animation tick SVG + prochaines étapes.

---

### Tâche 21 — Page Audit SEO Gratuit (+ correction erreur)

**Fichier** : `src/pages/audit-seo-gratuit.astro`
**Erreur** : `AUDIT_TOKEN_SECRET` non configurée → 500 serveur

**Fix immédiat** :
1. Ajouter fallback dans `/api/audit/init.ts` : si secret absent en dev, utiliser un secret généré à la volée (non sécurisé mais non-bloquant).
2. Ajouter message d'erreur user-friendly si secret absent en prod.
3. Vérifier `.env.example` : `AUDIT_TOKEN_SECRET=` documenté.

**Prompt DA refonte** :
> La page audit SEO est un outil de conversion clé — le premier contact de nombreux prospects. Hero premium avec SeoAuditTool en embedded mode. Section résultats : quand l'audit est lancé, les 4 scores apparaissent en grand format circulaire gauge SVG (stroke-dashoffset animé de 0 → valeur en 1.2s ease-out). Chaque gauge : cercle de fond gris + cercle accent coloré selon score (rouge < 50 / orange 50–89 / vert ≥ 90). Le score numérique compte de 0 → valeur (counter-up 800ms). Recommandations : cards avec icône d'impact (rouge/orange/vert), titre, description, CTA "Faire corriger par YK →" lié au contact. Section bénéfices de la page existante (4 cards) : aligner sur DA globale. CtaBand "Plan d'action offert".

---

### Tâche 22 — Page Blog Index

**Fichier** : `src/pages/blog/index.astro`

**Prompt DA** :
> Magazine éditorial digital. Hero : headline "Conseils & ressources pour votre visibilité digitale" + champ search JS. Featured article (premier) en plein width avec image 16:9 + overlay gradient + méta. Grid articles : 3 colonnes masonry avec filtres catégories (tabs). Pagination : load-more JS (fetch API endpoint `/api/blog?page=X`). Sidebar desktop : top articles + catégories + CTA newsletter (si futur). Méta : titre, description, canonical, breadcrumb.

---

### Tâche 23 — Page Article Blog

**Fichier** : `src/pages/blog/[slug].astro`

**Prompt DA** :
> Article premium format longread. Layout : progress bar de lecture (fixed top, width en % scroll JS). Header article : catégorie badge + H1 + auteur (Yasar avec avatar) + date + temps de lecture estimé. Image principale : full-width avec caption. Corps : prose premium (typography plugin tailwind ou CSS custom — line-height 1.8, font-size 1.0625rem, h2/h3 avec anchor links). Sidebar desktop sticky : table des matières générée depuis les H2 (IntersectionObserver pour highlight actif). Bas article : tags + share buttons + article suggéré. Schema.org BlogPosting complet.

---

### Tâche 24 — Page 404

**Fichier** : `src/pages/404.astro`

**Prompt DA** :
> Page 404 mémorable. Illustration SVG custom : grand "404" en typographie décorative avec une illustration de Clermont-Ferrand (puy de Dôme stylisé en arrière-plan, sans copyright). Animation : les chiffres "404" s'effacent et réapparaissent avec une animation CSS glitch (clip-path alternance). Texte : "Cette page s'est perdue quelque part en Auvergne" + sous-titre humain. 3 liens rapides : Accueil / Nos services / Contact. Barre de recherche simple.

---

### Tâche 25 — Pages Agence Web [ville] (template)

**Fichier** : `src/pages/agence-web-[ville].astro`

**Prompt DA** :
> Template pages locales SEO : même structure premium mais dynamique. Hero spécifique à la ville : "Agence web [Ville]<br><em>qui génère des résultats concrets</em>". Section "Nous connaissons [Ville]" avec données locales (population, entreprises). Portfolio filtré par ville depuis DB. Témoignages clients de cette ville si disponibles. Maillage interne : liens vers pages villes adjacentes + hub services. Schema.org LocalBusiness avec areaServed dynamique.

---

## DASHBOARD ADMIN

---

### Tâche 26 — Dashboard Home Admin

**Fichier** : `src/pages/v9ex67b/index.astro`

**Prompt DA** :
> Dashboard premium niveau Stripe/Linear. Layout : sidebar gauche 240px fixe avec logo YK + nav items icônes + labels (Tableau de bord / Réalisations / Blog / Médias / Avis / Estimateur / Tarifs / Réservations / Paramètres) + en bas : avatar fondateur + nom + déconnexion. Zone principale : header avec titre page + date + badge "Connecté". KPI cards en grid 4 colonnes : Réalisations publiées / Articles blog / Réservations à venir / Leads estimateur — chaque KPI avec icône, chiffre en grand, delta vs semaine précédente avec flèche colorée. Section principale : table réservations à venir + activité récente en liste chronologique. Design : fond `yk-bg` dark theme, sidebar `yk-surface` légèrement plus clair, borders `yk-border`, accents cyan (`--yk-accent` en dark mode). Transitions : sidebar collapse sur mobile (burger).

---

### Tâche 27 — Admin Réalisations

**Fichier** : `src/pages/v9ex67b/realisations/index.astro`

**Prompt DA** :
> CRUD réalisations repensé. Table : colonnes Image thumbnail / Client / Ville / Domaine / Stats / Statut / Actions. Ligne hover : fond `yk-surface-2`. Modale d'édition : layout 2 colonnes (champs gauche + aperçu image droite). Upload image : drag-and-drop zone avec preview immédiate. Toggle "Publié/Brouillon" en switch premium (CSS-only). Filtres : search input + filtre domaine select + filtre statut. Pagination par 20. Toasts de confirmation (success/error) en position fixed bottom-right avec animation slide-up.

---

### Tâche 28 — Admin Blog

**Fichier** : `src/pages/v9ex67b/blog/index.astro` + `[id].astro`

**Prompt DA** :
> Interface édition blog repensée. Liste articles : format card avec image + titre + statut badge + date + actions. Éditeur `[id].astro` : layout éditeur premium (textarea plein écran avec preview side-by-side sur desktop). Toolbar de formatage Markdown au-dessus de la textarea (B / I / H2 / H3 / Link / Image / Code). Compteur caractères pour title et description. Image upload intégrée. Actions sticky en bas : Enregistrer brouillon / Publier / Supprimer.

---

### Tâche 29 — Admin Médias

**Fichier** : `src/pages/v9ex67b/medias/index.astro`

**Prompt DA** :
> Médiathèque type Cloudinary light. Grid d'images avec thumbnails. Click : modale fullscreen avec URL copiable, dimensions, taille, date d'upload, bouton delete. Upload : drag-and-drop multi-fichiers avec progress bar individuelle par fichier. Filtre par type (images / tous). Copy URL en 1 clic avec toast confirmation.

---

### Tâche 30 — Admin Avis

**Fichier** : `src/pages/v9ex67b/avis/index.astro`

**Prompt DA** :
> Gestion avis repensée : affichage liste des avis statiques + lien Trustindex si configuré. Interface CRUD simple pour les avis statiques fallback. Import CSV possible. Preview de ce que verra l'utilisateur sur le site.

---

### Tâche 31 — Admin Estimateur & Leads

**Fichier** : `src/pages/v9ex67b/estimator/index.astro`

**Prompt DA** :
> Dashboard leads estimateur. Table leads : date / nom / email / service choisi / budget estimé / statut (nouveau/contacté/converti). Clic sur lead : panneau latéral (drawer) avec détail complet + champ note interne + bouton "Marquer contacté". Export CSV. Statistiques : taux conversion leads → clients (si data disponible).

---

### Tâche 32 — Admin Tarifs

**Fichier** : `src/pages/v9ex67b/tarifs/index.astro`

**Prompt DA** :
> Interface édition tarifs (connexion API `/api/admin/pricing`). Formulaire par offre : nom, prix, features (liste éditable avec drag pour réordonner), badge "populaire" toggle. Preview live de la card tarif telle qu'elle apparaîtra sur le site.

---

### Tâche 33 — Admin Réservations

**Fichier** : `src/pages/v9ex67b/reservations/index.astro`

**Prompt DA** :
> Calendrier réservations repensé. Vue calendar + vue liste (toggle). Chaque réservation : card avec nom + service + date + heure + statut (confirmé/annulé) + CTA "Annuler" et "Envoyer rappel". Stats semaine : X réservations à venir / X passées. Intégration BookingCalendar frontend refait (voir section suivante).

---

### Tâche 34 — Admin Paramètres

**Fichier** : `src/pages/v9ex67b/parametres/index.astro`

**Prompt DA** :
> Paramètres structurés en sections accordéon : Général (nom agence, adresse, tel) / SEO (meta générales) / Intégrations (clés API masquées avec toggle show/hide) / Sécurité (changer token admin). Chaque section : formulaire inline avec save individuel + toast confirmation.

---

## COMPOSANTS UI TRANSVERSAUX

---

### Tâche 35 — PageLayout (template pages intérieures)

**Fichier** : `src/layouts/PageLayout.astro`

**Prompt DA** :
> Le hero des pages intérieures doit être plus premium. Ajouter : background avec mesh gradient subtle (2-3 orbs accent flous en position absolute), illustration SVG optionnelle en colonne droite (prop `illustration?: string`), trust items en pills animées (slide-in depuis le bas au load), breadcrumb élégant avec séparateurs `›`. Hauteur : clamp(280px, 30vw, 420px) — pas trop haut pour ne pas enterrer le contenu.

---

### Tâche 36 — BookingCalendar (Prise de rdv)

**Fichier** : `src/components/sections/BookingCalendar.astro`

**Prompt DA** :
> Calendrier de prise de RDV repensé. Interface : sélection mois avec chevrons, jours en grid 7 colonnes, jours disponibles en accent hover, jours passés/indisponibles en muted. Sélection créneau : liste pills horaires après clic sur un jour. Formulaire infos : nom, email, téléphone, message (sur 3 colonnes desktop). Confirmation : récap du rdv + animation check SVG. Design côté light pour la page publique.

---

## ORDRE D'EXÉCUTION RECOMMANDÉ

### Sprint 1 — Fondations (Architecture + Fixes)
1. Fix audit SEO erreur (AUDIT_TOKEN_SECRET)
2. Réorganisation architecture composants (déplacements + mise à jour imports)
3. Tâche 1 — WhyUs extrait en composant
4. Tâche 35 — PageLayout hero premium

### Sprint 2 — Homepage (sections dans l'ordre de lecture)
5. Tâche 2 — ClientLogos
6. Tâche 4 — Process
7. Tâche 3 — About
8. Tâche 5 — TestimonialsGrid
9. Tâche 6 — BlogTeaser
10. Tâche 7 — ClientsMap
11. Tâche 8 — FaqTeaser
12. Tâche 9 — CtaBand
13. Tâche 11 — Footer

### Sprint 3 — Pages intérieures (par trafic décroissant)
14. Tâche 21 — Audit SEO page refonte complète
15. Tâche 16 — Nos Réalisations
16. Tâche 17 — FAQ
17. Tâche 18 — Contact
18. Tâche 19 — Tarifs
19. Tâche 20 — Estimateur
20. Tâches 13–15 — Hubs + pages services

### Sprint 4 — Blog & SEO local
21. Tâche 22 — Blog index
22. Tâche 23 — Article blog
23. Tâche 25 — Pages [ville]
24. Tâche 12 — Notre Histoire
25. Tâche 24 — 404

### Sprint 5 — Dashboard admin complet
26. Tâche 26 — Dashboard home
27. Tâche 27 — Admin réalisations
28. Tâche 28 — Admin blog
29. Tâches 29–34 — Autres pages admin

---

## CRITÈRES GO / NO-GO PAR TÂCHE

Avant de marquer une tâche terminée :
- [ ] `pnpm typecheck` — 0 erreurs
- [ ] `pnpm exec astro build` — 0 erreurs
- [ ] DA cohérence : eyebrow ✓ / H2 italic ✓ / shimmer hover ✓ / reveal scroll ✓
- [ ] `prefers-reduced-motion` respecté
- [ ] Mobile responsive testé (320px / 375px / 768px / 1024px / 1440px)
- [ ] Aucun hex hardcodé — tokens `yk-*` uniquement
- [ ] Aucun `any` TypeScript
- [ ] Commit atomique avec message conventionnel

---

*Document généré le 2026-05-22 — Refonte YK Groupe v2.0*
*Chaque tâche est autonome et vérifiable — aucune dépendance circulaire.*
