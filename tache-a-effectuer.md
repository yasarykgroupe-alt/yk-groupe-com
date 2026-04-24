# 📋 Tâches à effectuer — YK Groupe Fullcode

> Centralise les actions **manuelles** que seul le product owner (Yasar) peut faire : éléments à fournir, comptes à créer, DNS à configurer. Chaque tâche = 1 case à cocher.

---

## 🔐 Phase 1 — Setup infrastructure (urgent, 30-45 min)

### 1. GitHub — Créer le repo
- [ ] Se connecter sur **[github.com/yasarykgroupe-alt](https://github.com/yasarykgroupe-alt)**
- [ ] Cliquer **"New repository"** en haut à droite
- [ ] Remplir :
  - Repository name : `yk-groupe-com`
  - Description : `Site officiel YK Groupe — Astro + TypeScript + Tailwind`
  - Visibility : **Private** (recommandé pour démarrer)
  - **NE PAS** cocher "Add README" / "Add .gitignore" / "Add license" (on les a déjà en local)
- [ ] Cliquer **"Create repository"**
- [ ] Copier l'URL SSH ou HTTPS affichée (ex. `https://github.com/yasarykgroupe-alt/yk-groupe-com.git`) et me la communiquer.

### 2. Cloudflare — Créer le compte (si pas déjà fait)
- [ ] Aller sur **[dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up)**
- [ ] Créer un compte avec l'email pro (ex. `contact@yk-groupe.com`)
- [ ] Vérifier l'email

### 3. Cloudflare — Ajouter le domaine yk-groupe.com
- [ ] Dans le dashboard Cloudflare, cliquer **"Add a site"**
- [ ] Saisir `yk-groupe.com` → **Free plan**
- [ ] Cloudflare scanne les DNS existants de yk-groupe.com (WordPress live)
- [ ] **Important** : vérifier que TOUS les enregistrements DNS du WordPress sont bien listés (A records, CNAMEs, MX, TXT SPF/DKIM/DMARC) — sinon le site WordPress pourrait tomber
- [ ] À la fin du scan, Cloudflare donne **2 nameservers** (ex. `lisa.ns.cloudflare.com`, `bob.ns.cloudflare.com`)
- [ ] Aller chez ton registrar actuel de yk-groupe.com (OVH, Gandi, Infomaniak...) et remplacer les nameservers par ceux de Cloudflare
- [ ] Attendre la propagation DNS (15 min - 24h, généralement < 2h)
- [ ] Confirmer dans Cloudflare que le domaine est "Active"

### 4. Cloudflare Pages — Créer le projet (après repo GitHub créé)
- [ ] Dans Cloudflare dashboard, aller sur **Workers & Pages**
- [ ] **Create** > **Pages** > **Connect to Git**
- [ ] Autoriser Cloudflare à accéder à GitHub → choisir `yasarykgroupe-alt/yk-groupe-com`
- [ ] Configuration du build :
  - Framework preset : **Astro**
  - Build command : `pnpm build`
  - Build output directory : `dist`
  - Root directory : *(laisser vide)*
  - Environment variables : **pnpm** v9+ recommandé
    - Variable `PNPM_VERSION` = `10`
- [ ] Cliquer **Save and Deploy**
- [ ] Après 1-2 min, le site est en ligne sur `yk-groupe-com.pages.dev`

### 5. Cloudflare Pages — Connecter le domaine `v2.yk-groupe.com`
- [ ] Dans le projet Pages, onglet **Custom domains** > **Set up a custom domain**
- [ ] Saisir `v2.yk-groupe.com`
- [ ] Cloudflare crée automatiquement le CNAME dans la zone DNS
- [ ] Attendre 1-5 min → SSL provisionné automatiquement
- [ ] Vérifier que `https://v2.yk-groupe.com` répond et affiche le site

---

## 📨 Phase 2 — Services externes (30 min)

### 6. Resend — Emails de contact
- [ ] Créer compte sur **[resend.com](https://resend.com)** (gratuit 100 emails/jour)
- [ ] Dans **Domains** > **Add Domain**, ajouter `yk-groupe.com`
- [ ] Resend donne 3 enregistrements DNS à ajouter dans Cloudflare (MX, TXT, CNAME DKIM)
- [ ] Ajouter ces enregistrements dans Cloudflare DNS de yk-groupe.com
- [ ] Retourner dans Resend et cliquer **Verify DNS Records** (prend 5-30 min)
- [ ] Aller dans **API Keys** > **Create API Key** > full access
- [ ] Copier la clé (commence par `re_...`)
- [ ] Me la communiquer ou l'ajouter toi-même dans Cloudflare Pages > Variables > `RESEND_API_KEY`

### 7. Cloudflare Turnstile — Protection anti-spam formulaires
- [ ] Dans le dashboard Cloudflare : **Turnstile** (menu gauche)
- [ ] **Add site** :
  - Site name : `yk-groupe.com`
  - Domain : `v2.yk-groupe.com` (ajouter aussi `yk-groupe.com` pour plus tard)
  - Widget Mode : **Managed** (recommandé)
- [ ] Copier les 2 clés : **Site Key** (publique) + **Secret Key** (privée)
- [ ] Les ajouter dans Cloudflare Pages > Variables :
  - `PUBLIC_TURNSTILE_SITE_KEY` = site key
  - `TURNSTILE_SECRET_KEY` = secret key

### 8. Cloudflare Web Analytics — Stats RGPD-friendly
- [ ] Dashboard Cloudflare : **Analytics & Logs** > **Web Analytics**
- [ ] **Add a site** > `v2.yk-groupe.com`
- [ ] Cloudflare donne un token de tracking
- [ ] Le copier dans Cloudflare Pages > Variables > `PUBLIC_CF_ANALYTICS_TOKEN`

---

## 📸 Phase 3 — Éléments factuels à me fournir (pas d'urgence)

Éléments dont j'ai besoin pour compléter les pages. Peuvent être fournis au fur et à mesure de la Phase 2 du dev (création des pages).

### 9. Coordonnées entreprise exactes
- [ ] **Adresse postale exacte** de YK Groupe à Gerzat (rue + numéro + code postal)
- [ ] **Coordonnées GPS** précises (pour Schema.org LocalBusiness — affinera le ranking local Google)
- [ ] **Téléphone** principal (format international +33...)
- [ ] **Email public** (différent du contact@yk-groupe.com ? ex. contact vs support)
- [ ] **Horaires d'ouverture** exacts (actuellement mis L-V 9h-18h en placeholder)
- [ ] **N° SIRET** + statut juridique (SARL, SAS, EI ?) — pour mentions légales

### 10. Photos et visuels
- [ ] **Logo YK Groupe** en SVG (versions blanc sur fond sombre + noir sur fond clair)
- [ ] **Portrait professionnel** de Yasar KESKIN (pour page Notre Histoire) — format 1200×1500px idéal
- [ ] **Photo locaux / bureau** YK Groupe (si envie, sinon stock image pro)
- [ ] **Image OpenGraph** brandée 1200×630px (fond sombre YK + logo + slogan) — je peux la générer via un mockup si tu préfères
- [ ] **Favicons** finaux : favicon.ico + favicon.svg custom + apple-touch-icon.png 180×180

### 11. Réalisations clients (portfolio)
Pour chaque projet à afficher sur `/nos-realisations/`, idéalement 6-9 projets :
- [ ] Nom du client (ex. Kaan Auto, Pro Façade Toiture, Kine Rehab 63, Habitat Construction, Hookah Shop, Mike Artisan Peintre déjà identifiés)
- [ ] Secteur / catégorie (Artisan, Commerce, Profession libérale, E-commerce…)
- [ ] Type de prestation (Site vitrine, E-commerce, SEO, Google Ads)
- [ ] Capture d'écran / mockup du site livré (si possible WebP 1200×750px)
- [ ] Phrase d'accroche (ex. "Refonte complète + SEO local → +340% trafic en 6 mois")
- [ ] URL du site client (pour "Voir le site →")
- [ ] Autorisation d'afficher (accord écrit recommandé — template fourni sur demande)

### 12. Avis clients Google (pour Schema AggregateRating)
- [ ] Note moyenne Google (ex. 4.9/5)
- [ ] Nombre d'avis total
- [ ] 3-5 témoignages à afficher (nom + ville + texte)

### 13. Réseaux sociaux (pour Schema.org `sameAs`)
- [ ] URL LinkedIn YK Groupe
- [ ] URL Facebook
- [ ] URL Instagram
- [ ] URL Google Business Profile (fiche Google entreprise)
- [ ] Autres si applicable

### 14. Mentions légales — informations requises
- [ ] Raison sociale complète
- [ ] Capital social (si société)
- [ ] RCS / ville d'immatriculation
- [ ] N° TVA intracommunautaire
- [ ] Directeur de publication (Yasar KESKIN ?)
- [ ] Hébergeur : Cloudflare (je remplirai)

---

## 🚀 Phase 4 — Une fois tout validé (switch prod)

### 15. Switch du domaine principal
Quand le nouveau site est validé à 100% visuellement et fonctionnellement :
- [ ] Dans Cloudflare Pages > Custom domains, ajouter `yk-groupe.com` (en plus de `v2.yk-groupe.com`)
- [ ] Supprimer les enregistrements DNS pointant vers le WordPress actuel
- [ ] Créer un redirect 301 `www.yk-groupe.com` → `yk-groupe.com` (dans Cloudflare Rules)
- [ ] Garder `v2.yk-groupe.com` actif 6 mois en redirect 301 vers yk-groupe.com
- [ ] Soumettre le nouveau sitemap sur Google Search Console
- [ ] Bing Webmaster Tools — idem
- [ ] Désactiver le WordPress (garder en backup local minimum 1 an)

---

## ✅ Statut

| Phase | Statut |
|-------|--------|
| Phase 1 — Infrastructure | ⏳ En attente user |
| Phase 2 — Services externes | ⏳ En attente user |
| Phase 3 — Éléments factuels | ⏳ À fournir au fil du dev |
| Phase 4 — Switch prod | 🔒 Bloqué (dépend Phase 1-3 + validation finale) |

---

## 📌 Règle

Dès que tu coches un item ou que tu peux me fournir un élément : dis-le-moi en conversation, je continue de développer en parallèle. **Je n'attends PAS pour avancer** — les éléments manquants sont mis en placeholder explicite et listés ici.
