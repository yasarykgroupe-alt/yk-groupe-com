const fs = require('fs');
const path = require('path');

const root = process.cwd();
const files = [
  'src/pages/index.astro',
  'src/pages/notre-histoire.astro',
  'src/pages/creation-de-site-internet/index.astro',
  'src/pages/creation-de-site-internet/site-vitrine.astro',
  'src/pages/creation-de-site-internet/site-e-commerce.astro',
  'src/pages/creation-de-site-internet/hebergement-web.astro',
  'src/pages/strategie-digitale/index.astro',
  'src/pages/strategie-digitale/referencement-seo.astro',
  'src/pages/strategie-digitale/google-ads.astro',
  'src/pages/strategie-digitale/reseaux-sociaux.astro',
  'src/pages/nos-realisations.astro',
  'src/pages/faq.astro',
  'src/pages/contact.astro',
  'src/pages/mentions-legales.astro',
  'src/pages/politique-de-cookies.astro',
  'src/pages/404.astro',
  'src/pages/agence-web-riom.astro',
  'src/pages/agence-web-issoire.astro',
  'src/pages/agence-web-vichy.astro',
  'src/pages/agence-web-thiers.astro',
  'src/pages/agence-web-aubiere.astro',
  'src/pages/blog/index.astro',
  'src/content/blog/agence-web-clermont-ferrand-guide.md',
  'src/content/blog/7-signes-votre-site-wordpress-est-depasse.mdx',
  'src/content/blog/combien-coute-un-site-internet-professionnel.mdx',
  'src/content/blog/google-ads-vs-seo-quelle-strategie-choisir.mdx',
  'src/content/blog/seo-local-clermont-ferrand-guide-complet.mdx',
  'src/content/blog/site-vitrine-artisan-pourquoi-comment.mdx',
];

function extract(label, content) {
  // Multiline-aware: capture first quoted string after `label:`
  const re = new RegExp(label + "\\s*:\\s*([\"'`])((?:\\\\.|[^\\\\])*?)\\1", 's');
  const m = content.match(re);
  if (m) return m[2];
  // Multiline string variant
  const re2 = new RegExp(label + "\\s*:\\s*\\n\\s*([\"'`])((?:\\\\.|[^\\\\])*?)\\1", 's');
  const m2 = content.match(re2);
  return m2 ? m2[2] : null;
}

for (const f of files) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) {
    console.log(f.padEnd(75) + ' MISSING');
    continue;
  }
  const c = fs.readFileSync(p, 'utf8');
  const t = extract('title', c) || '';
  const d = extract('description', c) || '';
  console.log(f.padEnd(75) + ' T=' + String(t.length).padStart(3) + ' D=' + String(d.length).padStart(3));
}
