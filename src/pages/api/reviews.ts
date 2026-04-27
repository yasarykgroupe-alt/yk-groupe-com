export const prerender = false;

import type { APIRoute } from 'astro';
import { checkRateLimit } from '@lib/security';

// ─────────────────────────────────────────────────────────────────────────────
//  /api/reviews — Google Reviews loader
//
//  Stratégie (renversée vs. version précédente) :
//    1. Places API (1 seule API key + Place ID) — voie principale, simple, fiable
//    2. OAuth Business Profile API — uniquement si USE_OAUTH_REVIEWS=1
//       (config complexe : 3 secrets + refresh token qui peut expirer)
//
//  En cas d'erreur, on renvoie un JSON détaillé (cause, étape, status HTTP)
//  pour faciliter le debug côté admin sans avoir à fouiller les logs CF.
// ─────────────────────────────────────────────────────────────────────────────

interface PlacesResponse {
  status: string;
  error_message?: string;
  result?: {
    rating?: number;
    user_ratings_total?: number;
    reviews?: Array<{
      author_name: string;
      rating: number;
      text?: string;
      relative_time_description?: string;
      time?: number;
    }>;
  };
}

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
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`OAuth token exchange failed (HTTP ${res.status}): ${body.slice(0, 200)}`);
  }
  const data = await res.json() as { access_token?: string; error?: string; error_description?: string };
  if (!data.access_token) {
    throw new Error(`OAuth: no access_token returned. error=${data.error ?? 'unknown'} desc=${data.error_description ?? ''}`);
  }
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

// ── JSON error helper avec contexte verbeux ─────────────────────────────────
function errorResponse(
  status: number,
  payload: { code: string; message: string; stage: string; detail?: string; hint?: string }
): Response {
  return new Response(JSON.stringify({
    error: payload.message,
    code: payload.code,
    stage: payload.stage,
    detail: payload.detail,
    hint: payload.hint,
  }), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

// ── Voie principale : Places API (recommended) ──────────────────────────────
async function fetchViaPlaces(apiKey: string, placeId: string): Promise<Response> {
  const url =
    `https://maps.googleapis.com/maps/api/place/details/json` +
    `?place_id=${encodeURIComponent(placeId)}` +
    `&fields=reviews,rating,user_ratings_total` +
    `&language=fr&reviews_sort=newest` +
    `&key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url);
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    return errorResponse(502, {
      code: 'PLACES_HTTP_ERROR',
      stage: 'places-fetch',
      message: `Google Places API a renvoyé HTTP ${res.status}.`,
      detail: body.slice(0, 300),
      hint: 'Vérifier que la Places API est activée sur le projet Google Cloud et que la clé n\'est pas restreinte.',
    });
  }

  const data = await res.json() as PlacesResponse;

  if (data.status !== 'OK') {
    // Codes Google Places usuels : REQUEST_DENIED, INVALID_REQUEST, NOT_FOUND, OVER_QUERY_LIMIT, ZERO_RESULTS
    const hintMap: Record<string, string> = {
      REQUEST_DENIED: 'Clé API invalide ou Places API non activée. Vérifier https://console.cloud.google.com/apis/library/places-backend.googleapis.com',
      INVALID_REQUEST: 'Place ID invalide. Récupérer le bon Place ID via https://developers.google.com/maps/documentation/places/web-service/place-id',
      NOT_FOUND: 'Place ID introuvable. Vérifier que la fiche Google Business est bien active.',
      OVER_QUERY_LIMIT: 'Quota Google Places dépassé. Vérifier la facturation Google Cloud.',
      ZERO_RESULTS: 'Aucun résultat pour ce Place ID.',
    };
    return errorResponse(502, {
      code: `PLACES_${data.status}`,
      stage: 'places-status',
      message: `Google Places: status=${data.status}`,
      detail: data.error_message ?? '(aucun détail)',
      hint: hintMap[data.status] ?? 'Consulter https://developers.google.com/maps/documentation/places/web-service/details',
    });
  }

  const result = data.result ?? {};
  return new Response(JSON.stringify({
    rating: result.rating ?? 0,
    user_ratings_total: result.user_ratings_total ?? 0,
    reviews: result.reviews ?? [],
    source: 'places',
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}

// ── Voie alternative : OAuth Business Profile (opt-in) ──────────────────────
async function fetchViaOAuth(clientId: string, clientSecret: string, refreshToken: string): Promise<Response> {
  let accessToken: string;
  try {
    accessToken = await getAccessToken(clientId, clientSecret, refreshToken);
  } catch (err) {
    return errorResponse(502, {
      code: 'OAUTH_TOKEN_EXCHANGE_FAILED',
      stage: 'oauth-token',
      message: 'Échec de l\'échange du refresh token OAuth.',
      detail: err instanceof Error ? err.message : String(err),
      hint: 'Le refresh token a probablement expiré (>6 mois sans usage, ou compte modifié). Régénérer via OAuth Playground : https://developers.google.com/oauthplayground',
    });
  }

  // 1. Compte Business Profile
  const accountsRes = await fetch('https://mybusinessaccountmanagement.googleapis.com/v1/accounts', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!accountsRes.ok) {
    const body = await accountsRes.text().catch(() => '');
    return errorResponse(502, {
      code: 'OAUTH_ACCOUNTS_ERROR',
      stage: 'oauth-accounts',
      message: `Business Profile Accounts API: HTTP ${accountsRes.status}`,
      detail: body.slice(0, 300),
      hint: 'Vérifier que l\'API "My Business Account Management" est activée sur le projet Google Cloud.',
    });
  }
  const accountsData = await accountsRes.json() as { accounts?: Array<{ name: string }> };
  const accountName = accountsData.accounts?.[0]?.name;
  if (!accountName) {
    return errorResponse(502, {
      code: 'OAUTH_NO_ACCOUNT',
      stage: 'oauth-accounts',
      message: 'Aucun compte Business Profile lié à cet OAuth.',
      hint: 'Vérifier que le compte Google ayant autorisé l\'OAuth est bien gestionnaire de la fiche.',
    });
  }

  // 2. Première fiche
  const locRes = await fetch(
    `https://mybusinessbusinessinformation.googleapis.com/v1/${accountName}/locations?readMask=name`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );
  if (!locRes.ok) {
    const body = await locRes.text().catch(() => '');
    return errorResponse(502, {
      code: 'OAUTH_LOCATIONS_ERROR',
      stage: 'oauth-locations',
      message: `Business Profile Locations API: HTTP ${locRes.status}`,
      detail: body.slice(0, 300),
      hint: 'Vérifier que l\'API "My Business Business Information" est activée.',
    });
  }
  const locData = await locRes.json() as { locations?: Array<{ name: string }> };
  const locationName = locData.locations?.[0]?.name;
  if (!locationName) {
    return errorResponse(502, {
      code: 'OAUTH_NO_LOCATION',
      stage: 'oauth-locations',
      message: 'Aucune fiche trouvée sur ce compte.',
    });
  }

  // 3. Reviews (paginated)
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
    if (!revRes.ok) {
      const body = await revRes.text().catch(() => '');
      return errorResponse(502, {
        code: 'OAUTH_REVIEWS_ERROR',
        stage: 'oauth-reviews',
        message: `Business Profile Reviews API: HTTP ${revRes.status}`,
        detail: body.slice(0, 300),
        hint: 'L\'API v4 "mybusiness.googleapis.com" requiert un quota approuvé manuellement par Google. Préférer Places API pour un setup simple.',
      });
    }
    const revData = await revRes.json() as GBPReviewsResponse;
    allReviews.push(...(revData.reviews ?? []));
    if (revData.averageRating) averageRating = revData.averageRating;
    if (revData.totalReviewCount) totalReviewCount = revData.totalReviewCount;
    pageToken = revData.nextPageToken ?? '';
  } while (pageToken);

  const reviews = allReviews.map((r) => ({
    author_name: r.reviewer.displayName,
    rating: starRatingToNumber(r.starRating),
    text: r.comment ?? '',
    relative_time_description: relativeDate(r.updateTime),
  }));

  return new Response(JSON.stringify({
    rating: Math.round(averageRating * 10) / 10,
    user_ratings_total: totalReviewCount,
    reviews,
    source: 'oauth',
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}

export const GET: APIRoute = async ({ locals, request }) => {
  const cfEnv: CloudflareRuntimeEnv | Record<string, never> = locals.runtime?.env ?? {};

  // Rate limiting : 30 req/min/IP (defense-in-depth en plus du cache edge 1h).
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowed = await checkRateLimit({
    kv: cfEnv.RATE_LIMIT,
    ip,
    key: 'reviews',
    limit: 30,
    windowSeconds: 60,
  });
  if (!allowed) {
    return errorResponse(429, {
      code: 'RATE_LIMITED',
      stage: 'rate-limit',
      message: 'Trop de requêtes. Veuillez réessayer dans une minute.',
    });
  }

  // ── Choix de la voie : OAuth uniquement si explicitement activé ─────────
  const useOAuth = (cfEnv.USE_OAUTH_REVIEWS ?? import.meta.env.USE_OAUTH_REVIEWS) === '1';

  const apiKey: string = cfEnv.GOOGLE_PLACES_API_KEY ?? import.meta.env.GOOGLE_PLACES_API_KEY ?? '';
  const placeId: string = cfEnv.GOOGLE_PLACE_ID ?? import.meta.env.GOOGLE_PLACE_ID ?? '';
  const clientId: string = cfEnv.GOOGLE_OAUTH_CLIENT_ID ?? import.meta.env.GOOGLE_OAUTH_CLIENT_ID ?? '';
  const clientSecret: string = cfEnv.GOOGLE_OAUTH_CLIENT_SECRET ?? import.meta.env.GOOGLE_OAUTH_CLIENT_SECRET ?? '';
  const refreshToken: string = cfEnv.GOOGLE_OAUTH_REFRESH_TOKEN ?? import.meta.env.GOOGLE_OAUTH_REFRESH_TOKEN ?? '';

  try {
    // Voie A : OAuth (opt-in)
    if (useOAuth) {
      if (!clientId || !clientSecret || !refreshToken) {
        return errorResponse(503, {
          code: 'NOT_CONFIGURED_OAUTH',
          stage: 'config',
          message: 'OAuth Business Profile non configuré (USE_OAUTH_REVIEWS=1 mais secrets manquants).',
          detail: `clientId=${clientId ? 'set' : 'MISSING'} clientSecret=${clientSecret ? 'set' : 'MISSING'} refreshToken=${refreshToken ? 'set' : 'MISSING'}`,
          hint: 'Configurer GOOGLE_OAUTH_CLIENT_ID, GOOGLE_OAUTH_CLIENT_SECRET, GOOGLE_OAUTH_REFRESH_TOKEN sur Cloudflare Pages, ou retirer USE_OAUTH_REVIEWS pour basculer sur Places API.',
        });
      }
      return await fetchViaOAuth(clientId, clientSecret, refreshToken);
    }

    // Voie B (par défaut) : Places API
    if (!apiKey || !placeId) {
      return errorResponse(503, {
        code: 'NOT_CONFIGURED_PLACES',
        stage: 'config',
        message: 'Google Places API non configurée.',
        detail: `GOOGLE_PLACES_API_KEY=${apiKey ? 'set' : 'MISSING'} GOOGLE_PLACE_ID=${placeId ? 'set' : 'MISSING'}`,
        hint: '1) Activer Places API sur https://console.cloud.google.com/apis/library/places-backend.googleapis.com — 2) Créer une clé API sur https://console.cloud.google.com/apis/credentials — 3) Récupérer le Place ID YK Groupe via https://developers.google.com/maps/documentation/places/web-service/place-id — 4) Ajouter GOOGLE_PLACES_API_KEY et GOOGLE_PLACE_ID dans Cloudflare Pages > Settings > Environment Variables.',
      });
    }
    return await fetchViaPlaces(apiKey, placeId);
  } catch (err) {
    console.error('[api/reviews] unexpected', err);
    return errorResponse(500, {
      code: 'UNEXPECTED_ERROR',
      stage: 'handler',
      message: 'Erreur technique inattendue.',
      detail: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
    });
  }
};
