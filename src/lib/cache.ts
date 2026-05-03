/**
 * Cloudflare Cache Purge — déclenché après chaque mutation admin.
 * Variables requises dans les secrets Cloudflare Pages :
 *   CLOUDFLARE_ZONE_ID   — Zone ID (dashboard → Overview → Zone ID)
 *   CLOUDFLARE_API_TOKEN — Token avec permission "Zone.Cache Purge"
 * Silencieux si non configuré (pas d'erreur en dev local).
 */

const SITE_URL = 'https://yk-groupe.com';

/** URLs à purger après une mutation sur les réalisations */
export const REALISATION_CACHE_URLS = [
  `${SITE_URL}/`,
  `${SITE_URL}/nos-realisations/`,
];

/** URLs à purger après une mutation sur les articles de blog */
export function blogCacheUrls(slug?: string | null): string[] {
  return [
    `${SITE_URL}/`,
    `${SITE_URL}/blog/`,
    `${SITE_URL}/blog/sitemap.xml`,
    ...(slug ? [`${SITE_URL}/blog/${slug}/`] : []),
  ];
}

export async function purgeCache(
  urls: string[],
  env: Record<string, unknown> | undefined | null
): Promise<void> {
  const zoneId = env?.CLOUDFLARE_ZONE_ID as string | undefined;
  const token = env?.CLOUDFLARE_API_TOKEN as string | undefined;
  if (!zoneId || !token) return;

  try {
    await fetch(`https://api.cloudflare.com/client/v4/zones/${zoneId}/purge_cache`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ files: urls }),
    });
  } catch {
    // Fail silently — purge is best-effort, ne bloque pas la réponse API
  }
}
