export const prerender = false;

import type { APIRoute } from 'astro';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';
import { getArticleBySlug, updateArticle } from '@lib/blog';
import { logger } from '@lib/logger';

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

interface ContentPatch { find: string; replace: string; }

interface ArticlePatch {
  old_slug: string;
  title: string;
  slug: string;
  focus_keyword: string;
  excerpt: string;
  meta_description: string;
  new_h2: string;
  /** URL locale de l'image hébergée sur Cloudflare Pages (public/images/blog/) */
  image_path: string;
  /** Remplacements additionnels dans le contenu (liens internes, IDs uniques…) */
  extra_patches?: ContentPatch[];
}

const PATCHES: ArticlePatch[] = [
  {
    old_slug: 'creer-site-internet-professionnel-tpe-pme-auvergne',
    title: 'Création site internet Clermont-Ferrand : guide 2025',
    slug: 'creation-site-internet-clermont-ferrand-guide-2025',
    focus_keyword: 'création site internet Clermont-Ferrand',
    excerpt: 'Guide complet de création site internet Clermont-Ferrand en 2025 : coûts, délais et erreurs à éviter pour les TPE/PME d\'Auvergne.',
    meta_description: 'Création site internet Clermont-Ferrand en 2025 : coûts, délais, technologies et conseils pratiques pour TPE/PME d\'Auvergne. Devis gratuit YK Groupe sous 24h.',
    new_h2: 'Création site internet Clermont-Ferrand : votre meilleur commercial',
    image_path: '/images/blog/creation-site-internet.jpg',
    extra_patches: [
      {
        find: 'Chez [YK Groupe](/contact/), nous accompagnons',
        replace: 'Chez [YK Groupe](/creation-de-site-internet/), nous accompagnons',
      },
    ],
  },
  {
    old_slug: 'seo-local-clermont-ferrand-7-techniques-google-maps',
    title: 'SEO local Clermont-Ferrand : 7 techniques pour dominer Google Maps',
    slug: 'seo-local-clermont-ferrand-7-techniques-google-maps',
    focus_keyword: 'SEO local Clermont-Ferrand',
    excerpt: 'Découvrez les 7 techniques de SEO local Clermont-Ferrand pour dominer Google Maps et attirer plus de clients qualifiés en Auvergne.',
    meta_description: '7 techniques SEO local Clermont-Ferrand pour dominer Google Maps. Fiche Google Business, citations locales, avis clients — guide pratique pour PME d\'Auvergne.',
    new_h2: 'SEO local Clermont-Ferrand : pourquoi c\'est crucial pour votre entreprise',
    image_path: '/images/blog/seo-local.jpg',
    extra_patches: [
      {
        find: 'Vous voulez un **audit SEO gratuit** de votre site ? [Contactez YK Groupe](/contact/)',
        replace: 'Vous voulez un **audit SEO gratuit** de votre site ? Découvrez notre [service SEO local](/strategie-digitale/referencement-seo/) ou [contactez YK Groupe](/contact/)',
      },
    ],
  },
  {
    old_slug: 'google-ads-tpe-pme-guide-complet-2025',
    title: 'Google Ads Clermont-Ferrand : guide complet pour TPE/PME en 2025',
    slug: 'google-ads-tpe-pme-guide-complet-2025',
    focus_keyword: 'Google Ads Clermont-Ferrand',
    excerpt: 'Google Ads Clermont-Ferrand : guide pour créer des campagnes rentables en Auvergne, maîtriser votre budget et éviter les pièges coûteux.',
    meta_description: 'Google Ads Clermont-Ferrand pour TPE/PME en 2025 : budget, ciblage, types de campagnes et ROI expliqués par l\'agence YK Groupe en Auvergne.',
    new_h2: 'Google Ads Clermont-Ferrand : l\'outil publicitaire le plus puissant',
    image_path: '/images/blog/google-ads.jpg',
    extra_patches: [
      {
        find: '**4. Page de destination inadaptée** : envoyer les visiteurs sur votre page d\'accueil générique au lieu d\'une landing page dédiée fait chuter votre taux de conversion de 50 à 70 %.',
        replace: '**4. Page de destination inadaptée** : envoyer les visiteurs sur votre page d\'accueil générique au lieu d\'une [landing page dédiée](/strategie-digitale/google-ads/) fait chuter votre taux de conversion de 50 à 70 %.',
      },
    ],
  },
  {
    old_slug: 'site-vitrine-ou-ecommerce-quel-choix-auvergne',
    title: 'Site vitrine Clermont-Ferrand ou e-commerce : lequel choisir ?',
    slug: 'site-vitrine-ou-ecommerce-quel-choix-auvergne',
    focus_keyword: 'site vitrine Clermont-Ferrand',
    excerpt: 'Site vitrine Clermont-Ferrand ou e-commerce : les critères clés pour choisir selon votre activité et budget en Auvergne.',
    meta_description: 'Site vitrine Clermont-Ferrand ou e-commerce : comparatif complet des fonctionnalités, coûts et délais par YK Groupe. Choisissez la bonne solution pour votre PME.',
    new_h2: 'Site vitrine Clermont-Ferrand : la question que se posent 8 entrepreneurs sur 10',
    image_path: '/images/blog/site-vitrine-ecommerce.jpg',
    extra_patches: [
      {
        find: '### Ce qu\'il est\n\nUn site vitrine',
        replace: '### Le site vitrine : ce qu\'il est\n\nUn site vitrine',
      },
      {
        find: '### Ce qu\'il est\n\nUn site e-commerce',
        replace: '### Le site e-commerce : ce qu\'il est\n\nUn site e-commerce',
      },
      {
        find: '### Idéal pour\n- Artisans',
        replace: '### Idéal pour un site vitrine\n- Artisans',
      },
      {
        find: '### Idéal pour\n- Boutiques',
        replace: '### Idéal pour un e-commerce\n- Boutiques',
      },
      {
        find: '### Avantages\n- Moins coûteux',
        replace: '### Avantages du site vitrine\n- Moins coûteux',
      },
      {
        find: '### Avantages\n- Ventes possibles',
        replace: '### Avantages du site e-commerce\n- Ventes possibles',
      },
      {
        find: 'Besoin d\'aide pour définir la meilleure stratégie pour votre entreprise à Clermont-Ferrand ? [Contactez YK Groupe](/contact/) pour un échange gratuit sans engagement.',
        replace: 'Consultez notre offre [site vitrine Clermont-Ferrand](/creation-de-site-internet/site-vitrine/) ou [site e-commerce](/creation-de-site-internet/site-e-commerce/) selon vos objectifs. [Contactez YK Groupe](/contact/) pour un échange gratuit sans engagement.',
      },
    ],
  },
  {
    old_slug: '5-signes-refonte-site-internet-est-necessaire',
    title: 'Refonte site internet : 5 signes qu\'il est temps de changer',
    slug: '5-signes-refonte-site-internet-est-necessaire',
    focus_keyword: 'refonte site internet',
    excerpt: 'Refonte site internet : 5 signes clairs que votre site vous coûte des clients chaque jour. Méthode et conseils pratiques par YK Groupe.',
    meta_description: '5 signaux clairs qui indiquent que votre site internet a besoin d\'une refonte urgente. Coûts, méthode et conseils pratiques par YK Groupe à Clermont-Ferrand.',
    new_h2: 'Refonte site internet : quand un site vieillissant coûte plus cher que sa rénovation',
    image_path: '/images/blog/refonte-site-internet.jpg',
    extra_patches: [
      {
        find: '**4. Vérifiez dans Search Console**',
        replace: 'Pour une [migration SEO](/strategie-digitale/referencement-seo/) réussie :\n\n**4. Vérifiez dans Search Console**',
      },
    ],
  },
  {
    old_slug: 'reseaux-sociaux-pme-auvergne-par-ou-commencer',
    title: 'Réseaux sociaux PME Auvergne : stratégie efficace en 2025',
    slug: 'reseaux-sociaux-pme-auvergne-par-ou-commencer',
    focus_keyword: 'réseaux sociaux PME Auvergne',
    excerpt: 'Réseaux sociaux PME Auvergne : choisir la bonne plateforme et créer une stratégie rentable à Clermont-Ferrand sans y consacrer trop de temps.',
    meta_description: 'Réseaux sociaux pour les PME d\'Auvergne en 2025 : choisir la bonne plateforme, créer du contenu efficace et mesurer les résultats. Conseils YK Groupe.',
    new_h2: 'Réseaux sociaux PME Auvergne : la promesse et la réalité',
    image_path: '/images/blog/reseaux-sociaux.jpg',
    extra_patches: [
      {
        find: 'Avec **37 millions d\'utilisateurs actifs en France**, Facebook reste le réseau le plus populaire toutes tranches d\'âge confondues.',
        replace: 'Avec **37 millions d\'utilisateurs actifs en France**, Facebook reste le réseau le plus populaire toutes tranches d\'âge confondues. Pour les [PME d\'Auvergne](/strategie-digitale/reseaux-sociaux/), c\'est souvent le point de départ idéal.',
      },
    ],
  },
];

// POST /api/admin/blog-seo-fix
export const POST: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!(await isAdmin(cookies, locals.runtime?.env))) return json({ error: 'Non autorisé' }, 401);

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  const results: { slug: string; status: 'updated' | 'not_found' }[] = [];

  for (const patch of PATCHES) {
    const article = await getArticleBySlug(db, patch.old_slug);
    if (!article) {
      results.push({ slug: patch.old_slug, status: 'not_found' });
      continue;
    }

    // Remplacement du premier H2 par la version optimisée SEO
    let fixedContent = article.content.replace(/^## .+/m, `## ${patch.new_h2}`);

    // Corrections additionnelles (liens internes, IDs uniques…)
    for (const cp of patch.extra_patches ?? []) {
      fixedContent = fixedContent.replace(cp.find, cp.replace);
    }

    await updateArticle(db, article.id, {
      title: patch.title,
      slug: patch.slug,
      focus_keyword: patch.focus_keyword,
      excerpt: patch.excerpt,
      meta_description: patch.meta_description,
      content: fixedContent,
      schema_type: 'BlogPosting',
      featured_image_url: patch.image_path,
      og_image_url: patch.image_path,
    });

    results.push({ slug: patch.slug, status: 'updated' });
  }

  const updatedCount = results.filter((r) => r.status === 'updated').length;
  logger.info('blog_seo_fix_done', { updated: updatedCount });
  return json({ success: true, results });
};
