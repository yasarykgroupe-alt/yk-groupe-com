# 📋 Tâches à effectuer — YK Groupe Fullcode

> Centralise les actions **manuelles** que seul Yasar peut faire.
> Dernière mise à jour : 2026-04-25

---

## ✅ Déjà terminé (infrastructure + dev)

| Tâche | Statut |
|-------|--------|
| Repo GitHub créé + Cloudflare Pages connecté | ✅ |
| Domaine `v2.yk-groupe.com` actif (HTTPS) | ✅ |
| Tous les secrets Cloudflare configurés (Resend, Turnstile, Maps, Trustindex…) | ✅ |
| 15 pages marketing créées et déployées | ✅ |
| 6 pages services enrichies (stats, processus, FAQ 6 Q&R, Schema.org) | ✅ |
| 2 hubs de services enrichis avec FAQ (création web + stratégie digitale) | ✅ |
| Thème Nuit appliqué sur tout le site | ✅ |
| Carte 47 clients Google Maps (thème sombre, fitBounds) | ✅ |
| Avis Google via Trustindex widget (compte gratuit, depuis 2026-04-30) | ✅ |
| Responsive mobile/tablet corrigé sur tous les composants | ✅ |
| Mentions légales complètes (SARLU, SIRET, RCS, TVA) | ✅ |

---

## 🔴 Actions immédiates (Cloudflare Dashboard — 5 min)

Ces deux options causent des bugs visibles sur le site :

### 1. Désactiver "AI Scrapers" (bug robots.txt)
- Connexion : **[dash.cloudflare.com](https://dash.cloudflare.com)** → yk-groupe.com
- Aller dans : **Security** > **Bots** > **AI Scrapers & Crawlers**
- Désactiver le toggle **"Block AI Scrapers and Crawlers"**
- Pourquoi : Cloudflare injecte des règles dans robots.txt qui bloquent des robots légitimes (Googlebot inclus parfois)

### 2. Désactiver "Email Obfuscation" (bug emails dans le HTML)
- Dans le dashboard Cloudflare : **Speed** > **Optimization** > **Content Optimization**
- Désactiver **"Email Address Obfuscation"**
- Pourquoi : Cloudflare modifie les adresses email dans le HTML, ce qui casse leur rendu

---

## 🟡 À faire avant le switch de domaine

### 3. Google Search Console — vérifier la propriété et soumettre le sitemap
1. Aller sur **[search.google.com/search-console](https://search.google.com/search-console)**
2. Ajouter la propriété `v2.yk-groupe.com` (ou `yk-groupe.com` si déjà vérifiée)
3. Vérification recommandée : **balise HTML** (me donner le code meta — je l'intègre)
4. Une fois vérifié : **Sitemaps** > Soumettre `https://v2.yk-groupe.com/sitemap-index.xml`

### 4. Google Rich Results Test — vérifier le Schema.org
Tester ces 3 URLs sur **[search.google.com/test/rich-results](https://search.google.com/test/rich-results)** :
- `https://v2.yk-groupe.com/` → doit retourner `LocalBusiness` + `FAQPage`
- `https://v2.yk-groupe.com/creation-de-site-internet/` → doit retourner `Service` + `FAQPage`
- `https://v2.yk-groupe.com/faq/` → doit retourner `FAQPage` (toutes les Q&R)

---

## 📸 Éléments à me fournir (contenu)

### 5. Adresse et coordonnées exactes
- [ ] **Adresse postale exacte** de YK Groupe à Gerzat (rue + numéro + CP)
- [ ] **Coordonnées GPS précises** (pour le marqueur HQ sur la carte — actuellement `45.828, 3.117` en placeholder)
- [ ] **URL Google Business Profile** officielle (ex. `https://maps.google.com/maps?cid=...`)

### 6. Images portfolio
Pour la page `/nos-realisations/`, j'ai besoin de **captures d'écran ou mockups** des 6 réalisations actuellement en placeholder :
- `portfolio-1.webp` → **Kaan Auto** (site vitrine auto)
- `portfolio-2.webp` → **Pro Façade Toiture** (site vitrine artisan)
- `portfolio-3.webp` → **Kine Rehab 63** (site vitrine kiné)
- `portfolio-4.webp` → **Habitat Construction** (site vitrine BTP)
- `portfolio-5.webp` → **Hookah Shop** (e-commerce)
- `portfolio-6.webp` → **Mike Artisan Peintre** (site vitrine peintre)

Format idéal : WebP ou JPG, 1200×750px. Les placer dans `public/images/`.

### 7. Portrait professionnel (page Notre Histoire)
- [ ] Photo Yasar KESKIN en haute qualité (format portrait, 1200×1500px idéal)
- [ ] À placer dans `public/images/founder.webp` (remplace le placeholder actuel)

---

## 🚀 Switch domaine production (quand site validé à 100%)

> ⚠️ Action irréversible — à faire seulement quand le site est totalement validé.

1. Dans Cloudflare Pages > **Custom domains** : ajouter `yk-groupe.com`
2. Supprimer les enregistrements DNS qui pointent vers le WordPress (A records)
3. Créer un redirect 301 `www.yk-groupe.com` → `yk-groupe.com` (Cloudflare Rules)
4. Garder `v2.yk-groupe.com` actif 3-6 mois en redirect 301
5. Soumettre le nouveau sitemap dans Google Search Console
6. Désactiver le WordPress (garder backup local minimum 1 an)

---

## 🔧 En cours de développement (Claude)

| Tâche | Statut |
|-------|--------|
| Dashboard admin carte clients (CRUD marqueurs sans passer par Claude) | 🔄 Prévu |
| Espace blog (Content Collections Astro + articles pilotes) | 🔄 Prévu |

---

## 🆕 Estimateur de prix interactif — V2 (post-MVP)

| Tâche | Priorité | Note |
|-------|----------|------|
| **Génération PDF du devis** (lib `pdf-lib`) | 🟡 Moyenne | MVP utilise un email HTML stylé. PDF en V2 si demande conversion observée. ~300KB ajoutés au bundle Worker (à valider sous limite 1MB) |
| **CRUD admin des questions** | 🟡 Moyenne | Questions seedées en DB via init-db.ts. Pour modifier sans toucher au code, créer `/v9ex67b/estimator/questions/` (CRUD similaire à `/tarifs/`) |
| **Action `init-db` pour seeder estimator_questions en prod** | 🔴 Immédiat (dès déploiement) | Aller sur `/v9ex67b/parametres/`, lancer "Init DB" pour créer les tables `estimator_questions` + `estimator_leads` et seed les 15 questions par défaut. Sinon l'estimateur ne fonctionnera pas en prod. |
| **Harmoniser les prix** : 990 € (PricingSection fallback) vs 1 200 € (FAQ + meta SEO site-vitrine) | 🟢 Faible | Détecté lors de l'analyse pour l'estimateur — décider si on aligne tout sur 590 € (DB live), 990 € (fallback) ou 1 200 € (FAQ marketing) |
| **Bouton "Refaire estimation" qui pré-sélectionne autre service** | 🟢 Faible | Actuellement réinitialise mais reste sur le service en cours. Possibilité d'offrir "Estimer un autre service" |
| **Export CSV des leads** | 🟢 Faible | Bouton dans `/v9ex67b/estimator/` pour export par mois |

---

## 📌 Règle

Dès que tu peux me fournir un élément (image, URL, coordonnées) : dis-le en conversation, j'intègre immédiatement. Je n'attends pas pour avancer.
