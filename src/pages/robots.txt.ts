import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = () => {
  const content = `User-agent: *
Allow: /
Disallow: /v9ex67b/
Disallow: /api/

# Sitemap généré par @astrojs/sitemap
Sitemap: https://yk-groupe.com/sitemap-index.xml

Crawl-delay: 1
`;

  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
