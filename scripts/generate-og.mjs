/**
 * generate-og.mjs — Génère les images Open Graph 1200×630 pour chaque page publique.
 * Usage : node scripts/generate-og.mjs
 * Dépendance : sharp (déjà dans package.json)
 */

import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'fs';
import { dirname } from 'path';

const pages = [
  { slug: 'home', title: 'Agence Web & Digitale', subtitle: 'à Clermont-Ferrand', output: 'public/og/home.jpg' },
  { slug: 'notre-histoire', title: 'Notre Histoire', subtitle: 'YK Groupe depuis 2022', output: 'public/og/notre-histoire.jpg' },
  { slug: 'creation-site', title: 'Création de Site Internet', subtitle: 'Sites vitrines, e-commerce & hébergement', output: 'public/og/creation-site.jpg' },
  { slug: 'site-vitrine', title: 'Création de Site Vitrine', subtitle: 'Site professionnel sur mesure', output: 'public/og/site-vitrine.jpg' },
  { slug: 'site-ecommerce', title: 'Création de Site E-commerce', subtitle: 'Boutique en ligne WooCommerce', output: 'public/og/site-ecommerce.jpg' },
  { slug: 'hebergement', title: 'Hébergement Web Professionnel', subtitle: 'Performance & sécurité garanties', output: 'public/og/hebergement.jpg' },
  { slug: 'strategie-digitale', title: 'Stratégie Digitale', subtitle: 'SEO, Google Ads, Réseaux sociaux', output: 'public/og/strategie-digitale.jpg' },
  { slug: 'referencement-seo', title: 'Référencement SEO', subtitle: 'Top 3 Google en Auvergne', output: 'public/og/referencement-seo.jpg' },
  { slug: 'google-ads', title: 'Google Ads', subtitle: 'Campagnes Search & Display rentables', output: 'public/og/google-ads.jpg' },
  { slug: 'reseaux-sociaux', title: 'Réseaux Sociaux', subtitle: 'Community management & publicités', output: 'public/og/reseaux-sociaux.jpg' },
  { slug: 'nos-realisations', title: 'Nos Réalisations', subtitle: 'Portfolio de sites créés en Auvergne', output: 'public/og/nos-realisations.jpg' },
  { slug: 'faq', title: 'Questions Fréquentes', subtitle: 'Tout savoir sur nos services', output: 'public/og/faq.jpg' },
  { slug: 'contact', title: 'Contact & Devis Gratuit', subtitle: 'Répondons-nous sous 24h', output: 'public/og/contact.jpg' },
  { slug: 'blog', title: 'Blog & Actualités', subtitle: 'Conseils web & digital en Auvergne', output: 'public/og/blog.jpg' },
];

/**
 * Échappe les caractères spéciaux XML pour usage dans un SVG.
 * @param {string} str
 * @returns {string}
 */
function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Génère le SVG 1200×630 pour une page donnée.
 * @param {{ title: string; subtitle: string }} page
 * @returns {string}
 */
function buildSvg(page) {
  const title = escapeXml(page.title);
  const subtitle = escapeXml(page.subtitle);

  return `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <!-- Dark background -->
  <rect width="1200" height="630" fill="#111111"/>
  <!-- Red accent bar (left side) -->
  <rect x="0" y="0" width="8" height="630" fill="#B2353B"/>
  <!-- Bottom accent line -->
  <rect x="0" y="590" width="1200" height="4" fill="#B2353B" opacity="0.4"/>
  <!-- YK Groupe brand -->
  <text x="80" y="100" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#B2353B">YK GROUPE</text>
  <text x="80" y="135" font-family="Arial, sans-serif" font-size="16" fill="#888888">Agence web &amp; digitale · Gerzat, Clermont-Ferrand</text>
  <!-- Page title (large) -->
  <text x="80" y="320" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="#FFFFFF">${title}</text>
  <!-- Subtitle -->
  <text x="80" y="390" font-family="Arial, sans-serif" font-size="28" fill="#AAAAAA">${subtitle}</text>
  <!-- CTA -->
  <text x="80" y="560" font-family="Arial, sans-serif" font-size="20" fill="#B2353B">yk-groupe.com</text>
</svg>`;
}

let successCount = 0;
let errorCount = 0;

for (const page of pages) {
  try {
    // S'assurer que le dossier de sortie existe
    mkdirSync(dirname(page.output), { recursive: true });

    const svgString = buildSvg(page);
    const svgBuffer = Buffer.from(svgString);
    const jpegBuffer = await sharp(svgBuffer).jpeg({ quality: 90 }).toBuffer();
    writeFileSync(page.output, jpegBuffer);

    console.log(`✓ ${page.output}`);
    successCount++;
  } catch (err) {
    console.error(`✗ ${page.output} — ${err.message}`);
    errorCount++;
  }
}

console.log(`\nTerminé : ${successCount} générée(s)${errorCount > 0 ? `, ${errorCount} erreur(s)` : ''}.`);
