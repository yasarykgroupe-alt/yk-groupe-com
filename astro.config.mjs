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
    inlineStylesheets: 'always',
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
      filter: (page) => !page.includes('/v9ex67b/'),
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
