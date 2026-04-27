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
    // le reste. 'always' faisait gonfler le HTML à 100+ KB (Tailwind complet inline).
    // CLAUDE.md cible HTML < 80 KB pré-Brotli — on garde le CSS critical inline et
    // on charge Tailwind compilé via <link> (cache HTTP réutilisable cross-pages).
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
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      filter: (page) => !page.includes('/v9ex67b/') && !page.includes('/api/'),
      // Routes SSR (prerender=false) ne sont pas découvertes automatiquement par
      // @astrojs/sitemap : on les ajoute explicitement ici.
      customPages: [
        'https://yk-groupe.com/',
        'https://yk-groupe.com/contact/',
        'https://yk-groupe.com/nos-realisations/',
      ],
      i18n: {
        defaultLocale: 'fr',
        locales: {
          fr: 'fr-FR',
        },
      },
    }),
  ],
  compressHTML: true,
});
