// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://yk-groupe.com',
  adapter: cloudflare({
    imageService: 'compile',
    routes: {
      extend: {
        exclude: [
          { pattern: '/sitemap-index.xml' },
          { pattern: '/sitemap-0.xml' },
          { pattern: '/sitemap*.xml' },
          { pattern: '/og/*' },
          { pattern: '/fonts/*' },
        ],
      },
    },
  }),
  // Sessions : non utilisées dans ce projet — configurer le driver explicitement
  // pour éviter le warning du Cloudflare adapter qui cherche le binding "SESSION"
  session: {
    driver: 'cloudflare-kv-binding',
    options: { binding: 'RATE_LIMIT' },
  },
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // 'auto' : inline les feuilles de style légères (<4 KB) dans <head>, externalise
    // le reste. 'always' faisait gonfler le HTML à 120+ KB (trop grand, cible 80KB).
    // Tailwind compilé chargé via <link> (cache HTTP réutilisable cross-pages).
    inlineStylesheets: 'auto',
  },
  vite: {
    css: {
      transformer: 'postcss',
    },
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) =>
        !page.includes('/v9ex67b/') &&
        !page.includes('/api/') &&
        !page.includes('/mentions-legales') &&
        !page.includes('/politique-de-cookies') &&
        !page.includes('/404'),
      // Routes SSR (prerender=false) ajoutées manuellement
      // Note: les articles de blog sont générés dynamiquement par /blog/sitemap.xml.ts
      customPages: [
        'https://yk-groupe.com/contact/',
        'https://yk-groupe.com/faq/',
        'https://yk-groupe.com/nos-realisations/',
        'https://yk-groupe.com/blog/',
      ],
      // Priorité et fréquence différenciées par type de page
      serialize(item) {
        const url = item.url;
        if (url === 'https://yk-groupe.com/') {
          return { ...item, priority: 1.0 };
        }
        if (url.includes('/estimer-mon-projet/')) {
          return { ...item, priority: 0.9 };
        }
        if (
          url.includes('/creation-de-site-internet/') ||
          url.includes('/strategie-digitale/')
        ) {
          return { ...item, priority: 0.9 };
        }
        if (url.includes('/agence-web-')) {
          return { ...item, priority: 0.8 };
        }
        if (
          url.includes('/nos-realisations/') ||
          url.includes('/notre-histoire/') ||
          url.includes('/faq/')
        ) {
          return { ...item, priority: 0.8 };
        }
        if (url.includes('/contact/')) {
          return { ...item, priority: 0.7 };
        }
        if (url.includes('/blog/')) {
          return { ...item, priority: 0.7 };
        }
        return { ...item, priority: 0.6 };
      },
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr-FR' },
      },
    }),
  ],
  compressHTML: true,
});
