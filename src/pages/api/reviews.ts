export const prerender = false;

import type { APIRoute } from 'astro';
import { checkRateLimit } from '@lib/security';

async function getAccessToken(clientId: string, clientSecret: string, refreshToken: string): Promise<string> {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });
  if (!res.ok) throw new Error(`Token exchange failed: ${res.status}`);
  const data = await res.json() as { access_token?: string };
  if (!data.access_token) throw new Error('No access token returned');
  return data.access_token;
}

function starRatingToNumber(star: string): number {
  const map: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
  return map[star] ?? 0;
}

function relativeDate(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diffMs / 86_400_000);
  if (days < 2) return 'il y a 1 jour';
  if (days < 30) return `il y a ${days} jours`;
  const months = Math.floor(days / 30);
  if (months < 2) return 'il y a 1 mois';
  if (months < 12) return `il y a ${months} mois`;
  const years = Math.floor(months / 12);
  return years === 1 ? 'il y a un an' : `il y a ${years} ans`;
}

interface GBPReview {
  reviewer: { displayName: string };
  starRating: string;
  comment?: string;
  updateTime: string;
}

interface GBPReviewsResponse {
  reviews?: GBPReview[];
  averageRating?: number;
  totalReviewCount?: number;
  nextPageToken?: string;
}

export const GET: APIRoute = async ({ locals, request }) => {
  const cfEnv: CloudflareRuntimeEnv | Record<string, never> = locals.runtime?.env ?? {};

  // Rate limiting : 30 req/min/IP. Defense-in-depth en plus du cache edge 1h
  // (un attaquant pourrait sinon multiplier les requêtes pour tenter d'épuiser
  // le quota Google Business Profile API). Fail-open si KV non configuré
  // — cohérent avec le pattern des autres routes (contact, book).
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowed = await checkRateLimit({
    kv: cfEnv.RATE_LIMIT,
    ip,
    key: 'reviews',
    limit: 30,
    windowSeconds: 60,
  });
  if (!allowed) {
    return new Response(JSON.stringify({ error: 'Trop de requêtes. Veuillez réessayer dans une minute.' }), {
      status: 429,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const clientId: string = cfEnv.GOOGLE_OAUTH_CLIENT_ID ?? import.meta.env.GOOGLE_OAUTH_CLIENT_ID ?? '';
  const clientSecret: string = cfEnv.GOOGLE_OAUTH_CLIENT_SECRET ?? import.meta.env.GOOGLE_OAUTH_CLIENT_SECRET ?? '';
  const refreshToken: string = cfEnv.GOOGLE_OAUTH_REFRESH_TOKEN ?? import.meta.env.GOOGLE_OAUTH_REFRESH_TOKEN ?? '';

  // Fallback Places API v0 si OAuth pas configuré
  if (!clientId || !clientSecret || !refreshToken) {
    const apiKey: string = cfEnv.GOOGLE_PLACES_API_KEY ?? import.meta.env.GOOGLE_PLACES_API_KEY ?? '';
    const placeId: string = cfEnv.GOOGLE_PLACE_ID ?? import.meta.env.GOOGLE_PLACE_ID ?? '';
    if (!apiKey || !placeId) {
      return new Response(JSON.stringify({ error: 'not configured' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    try {
      const url =
        `https://maps.googleapis.com/maps/api/place/details/json` +
        `?place_id=${placeId}&fields=reviews,rating,user_ratings_total&language=fr&reviews_sort=newest&key=${apiKey}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json() as { status: string; result: unknown };
      if (data.status !== 'OK') throw new Error(`Places: ${data.status}`);
      return new Response(JSON.stringify(data.result), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
      });
    } catch (err) {
      console.error('[api/reviews] Places fallback:', err);
      return new Response(JSON.stringify({ error: 'Une erreur technique est survenue' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }

  try {
    const accessToken = await getAccessToken(clientId, clientSecret, refreshToken);

    // 1. Récupère le compte Business Profile
    const accountsRes = await fetch('https://mybusinessaccountmanagement.googleapis.com/v1/accounts', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!accountsRes.ok) throw new Error(`Accounts API error: ${accountsRes.status}`);
    const accountsData = await accountsRes.json() as { accounts?: Array<{ name: string }> };
    const accountName = accountsData.accounts?.[0]?.name;
    if (!accountName) throw new Error('Aucun compte Business Profile trouvé');

    // 2. Récupère la première fiche (location)
    const locRes = await fetch(
      `https://mybusinessbusinessinformation.googleapis.com/v1/${accountName}/locations?readMask=name`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    if (!locRes.ok) throw new Error(`Locations API error: ${locRes.status}`);
    const locData = await locRes.json() as { locations?: Array<{ name: string }> };
    const locationName = locData.locations?.[0]?.name;
    if (!locationName) throw new Error('Aucune fiche trouvée');

    // 3. Récupère tous les avis (pagination)
    const allReviews: GBPReview[] = [];
    let pageToken = '';
    let averageRating = 0;
    let totalReviewCount = 0;

    do {
      const reviewUrl = new URL(`https://mybusiness.googleapis.com/v4/${locationName}/reviews`);
      reviewUrl.searchParams.set('pageSize', '50');
      if (pageToken) reviewUrl.searchParams.set('pageToken', pageToken);

      const revRes = await fetch(reviewUrl.toString(), {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!revRes.ok) throw new Error(`Reviews API error: ${revRes.status}`);
      const revData = await revRes.json() as GBPReviewsResponse;

      allReviews.push(...(revData.reviews ?? []));
      if (revData.averageRating) averageRating = revData.averageRating;
      if (revData.totalReviewCount) totalReviewCount = revData.totalReviewCount;
      pageToken = revData.nextPageToken ?? '';
    } while (pageToken);

    // Normalise au même format que l'API Places pour compatibilité client-side
    const reviews = allReviews.map((r) => ({
      author_name: r.reviewer.displayName,
      rating: starRatingToNumber(r.starRating),
      text: r.comment ?? '',
      relative_time_description: relativeDate(r.updateTime),
    }));

    return new Response(
      JSON.stringify({
        rating: Math.round(averageRating * 10) / 10,
        user_ratings_total: totalReviewCount,
        reviews,
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
      }
    );
  } catch (err) {
    console.error('[api/reviews]', err);
    return new Response(JSON.stringify({ error: 'Une erreur technique est survenue' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
