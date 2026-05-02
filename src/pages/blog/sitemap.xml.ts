export const prerender = false;

import type { APIRoute } from 'astro';
import { getArticles } from '@lib/blog';

export const GET: APIRoute = async ({ locals }) => {
  const db = locals.runtime?.env?.DB;
  const articles = db ? await getArticles(db, { status: 'published' }) : [];

  const urls = articles
    .map((a) => {
      const lastmod = (a.updated_at ?? a.published_at ?? a.created_at).slice(0, 10);
      return `  <url>
    <loc>https://yk-groupe.com/blog/${a.slug}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};
