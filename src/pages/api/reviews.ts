export const prerender = false;

import type { APIRoute } from 'astro';
import { checkRateLimit } from '@lib/security';
import { isAdmin } from '@lib/admin-auth';
import {
  exchangeRefreshToken,
  resolveAccountAndLocation,
  fetchAllReviews,
  normalizeReviews,
  GoogleBusinessError,
  type NormalizedReview,
} from '@lib/google-business';

// ─────────────────────────────────────────────────────────────────────────────
//  /api/reviews — Google Reviews loader
//
//  Décision Yasar : on garde l'archi OAuth Business Profile API en voie
//  principale (indépendance totale, données complètes, pas de cap à 5 avis).
//  Places API reste en fallback opt-out si l'OAuth n'est pas configuré.
//
//  Auto-discovery : si GOOGLE_BUSINESS_ACCOUNT_ID / GOOGLE_BUSINESS_LOCATION_ID
//  ne sont pas en env vars, on appelle accounts.list + locations.list au
//  premier appel et on cache les résultats 1h en KV (RATE_LIMIT namespace).
//
//  Debug : ?debug=1 retourne un JSON détaillé avec étapes + vars présentes.
//  Protégé par isAdmin (cookie yk_admin obligatoire) — toute autre requête
//  ?debug=1 est silencieusement ignorée.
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

interface ApiPayload {
  rating: number;
  user_ratings_total: number;
  reviews: NormalizedReview[];
  source: 'oauth' | 'places';
  _debug?: Record<string, unknown>;
}

interface ErrorPayload {
  error: string;
  code: string;
  stage: string;
  detail?: string;
  hint?: string;
  _debug?: Record<string, unknown>;
}

// ─── JSON helpers ─────────────────────────────────────────────────────────────

function jsonResponse(payload: ApiPayload | ErrorPayload, status: number, cacheable = false): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': cacheable && status === 200
        ? 'public, max-age=3600, s-maxage=3600'
        : 'no-store',
    },
  });
}

function errorResponse(
  status: number,
  payload: { code: string; message: string; stage: string; detail?: string; hint?: string },
  debug?: Record<string, unknown>
): Response {
  const body: ErrorPayload = {
    error: payload.message,
    code: payload.code,
    stage: payload.stage,
    detail: payload.detail,
    hint: payload.hint,
  };
  if (debug) body._debug = debug;
  return jsonResponse(body, status);
}

// ─── OAuth path (voie principale) ────────────────────────────────────────────

interface OAuthDeps {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  overrideAccountId?: string;
  overrideLocationId?: string;
  kv?: KVNamespace;
  withDebug: boolean;
}

async function fetchViaOAuth(deps: OAuthDeps): Promise<Response> {
  const debug: Record<string, unknown> = {
    path: 'oauth',
    overrideAccountId: deps.overrideAccountId ? 'set' : 'unset',
    overrideLocationId: deps.overrideLocationId ? 'set' : 'unset',
    kvAvailable: Boolean(deps.kv),
  };

  try {
    // 1. Token exchange
    const accessToken = await exchangeRefreshToken(
      deps.clientId,
      deps.clientSecret,
      deps.refreshToken
    );
    debug.tokenExchanged = true;

    // 2. Resolve account + location (avec cache KV 1h ou override env)
    const { accountName, locationName, fromCache } = await resolveAccountAndLocation({
      kv: deps.kv,
      accessToken,
      overrideAccountId: deps.overrideAccountId,
      overrideLocationId: deps.overrideLocationId,
    });
    debug.accountName = accountName;
    debug.locationName = locationName;
    debug.fromCache = fromCache;

    // 3. Reviews paginated
    const { reviews: raw, averageRating, totalReviewCount } = await fetchAllReviews(
      accessToken,
      accountName,
      locationName
    );
    debug.rawReviewCount = raw.length;

    const reviews = normalizeReviews(raw);
    const payload: ApiPayload = {
      rating: Math.round(averageRating * 10) / 10,
      user_ratings_total: totalReviewCount,
      reviews,
      source: 'oauth',
    };
    if (deps.withDebug) payload._debug = debug;
    return jsonResponse(payload, 200, true);
  } catch (err) {
    if (err instanceof GoogleBusinessError) {
      // Status 503 (pas 502) : Cloudflare Pages intercepte 502 et remplace le
      // body JSON par sa page HTML "Bad Gateway", masquant le diagnostic.
      // 503 = "Service Unavailable" — sémantiquement correct ici (Google API
      // upstream a échoué) et passe à travers Cloudflare sans réécriture.
      return errorResponse(
        503,
        {
          code: `OAUTH_${err.step.toUpperCase().replace(/-/g, '_')}_ERROR`,
          stage: err.step,
          message: err.message,
          detail: err.body,
          hint: err.hint,
        },
        deps.withDebug ? debug : undefined
      );
    }
    return errorResponse(
      500,
      {
        code: 'OAUTH_UNEXPECTED',
        stage: 'oauth-unknown',
        message: 'Erreur OAuth inattendue.',
        detail: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
      },
      deps.withDebug ? debug : undefined
    );
  }
}

// ─── Places path (fallback opt-out) ──────────────────────────────────────────

async function fetchViaPlaces(apiKey: string, placeId: string, withDebug: boolean): Promise<Response> {
  const debug: Record<string, unknown> = {
    path: 'places',
    placeIdPrefix: placeId.slice(0, 6) + '...',
  };

  const url =
    `https://maps.googleapis.com/maps/api/place/details/json` +
    `?place_id=${encodeURIComponent(placeId)}` +
    `&fields=reviews,rating,user_ratings_total` +
    `&language=fr&reviews_sort=newest` +
    `&key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url);
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    // 503 plutôt que 502 — Cloudflare Pages intercepte 502 (cf. fetchViaOAuth)
    return errorResponse(
      503,
      {
        code: 'PLACES_HTTP_ERROR',
        stage: 'places-fetch',
        message: `Google Places API a renvoyé HTTP ${res.status}.`,
        detail: body.slice(0, 300),
        hint:
          'Vérifier que la Places API est activée sur le projet Google Cloud et que la clé API n\'est pas restreinte.',
      },
      withDebug ? debug : undefined
    );
  }

  const data = (await res.json()) as PlacesResponse;
  if (data.status !== 'OK') {
    const hintMap: Record<string, string> = {
      REQUEST_DENIED:
        'Clé API invalide ou Places API non activée. https://console.cloud.google.com/apis/library/places-backend.googleapis.com',
      INVALID_REQUEST:
        'Place ID invalide. https://developers.google.com/maps/documentation/places/web-service/place-id',
      NOT_FOUND: 'Place ID introuvable. Vérifier que la fiche Google Business est active.',
      OVER_QUERY_LIMIT: 'Quota Google Places dépassé. Vérifier la facturation Google Cloud.',
      ZERO_RESULTS: 'Aucun résultat pour ce Place ID.',
    };
    return errorResponse(
      503,
      {
        code: `PLACES_${data.status}`,
        stage: 'places-status',
        message: `Google Places: status=${data.status}`,
        detail: data.error_message ?? '(aucun détail)',
        hint: hintMap[data.status] ?? 'https://developers.google.com/maps/documentation/places/web-service/details',
      },
      withDebug ? debug : undefined
    );
  }

  const result = data.result ?? {};
  const reviews: NormalizedReview[] = (result.reviews ?? []).map((r) => ({
    author_name: r.author_name,
    rating: r.rating,
    text: r.text ?? '',
    relative_time_description: r.relative_time_description ?? '',
  }));
  const payload: ApiPayload = {
    rating: result.rating ?? 0,
    user_ratings_total: result.user_ratings_total ?? 0,
    reviews,
    source: 'places',
  };
  if (withDebug) payload._debug = debug;
  return jsonResponse(payload, 200, true);
}

// ─── Handler ─────────────────────────────────────────────────────────────────

export const GET: APIRoute = async ({ locals, request, cookies, url }) => {
  const cfEnv: CloudflareRuntimeEnv | Record<string, never> = locals.runtime?.env ?? {};

  // Rate limit (defense-in-depth en plus du cache edge 1h)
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

  // ── Debug mode (admin only) ───────────────────────────────────────────────
  const debugRequested = url.searchParams.get('debug') === '1';
  const adminUnlocked = debugRequested
    ? await isAdmin(cookies, cfEnv as CloudflareRuntimeEnv).catch(() => false)
    : false;
  const withDebug = debugRequested && adminUnlocked;

  // ── Lecture env (cf binding > import.meta.env build-time) ─────────────────
  // USE_OAUTH_REVIEWS tri-état :
  //   '1'        → OAuth forcé ON (même si secrets manquants → erreur explicite)
  //   '0'        → OAuth forcé OFF, fallback Places (utile si quota v4 pas encore approuvé)
  //   undefined  → auto-detect (OAuth si les 3 secrets présents, sinon Places)
  const useOAuthRaw = cfEnv.USE_OAUTH_REVIEWS ?? import.meta.env.USE_OAUTH_REVIEWS;
  const clientId: string =
    cfEnv.GOOGLE_OAUTH_CLIENT_ID ?? import.meta.env.GOOGLE_OAUTH_CLIENT_ID ?? '';
  const clientSecret: string =
    cfEnv.GOOGLE_OAUTH_CLIENT_SECRET ?? import.meta.env.GOOGLE_OAUTH_CLIENT_SECRET ?? '';
  const refreshToken: string =
    cfEnv.GOOGLE_OAUTH_REFRESH_TOKEN ?? import.meta.env.GOOGLE_OAUTH_REFRESH_TOKEN ?? '';
  const overrideAccountId: string =
    cfEnv.GOOGLE_BUSINESS_ACCOUNT_ID ?? import.meta.env.GOOGLE_BUSINESS_ACCOUNT_ID ?? '';
  const overrideLocationId: string =
    cfEnv.GOOGLE_BUSINESS_LOCATION_ID ?? import.meta.env.GOOGLE_BUSINESS_LOCATION_ID ?? '';
  const apiKey: string =
    cfEnv.GOOGLE_PLACES_API_KEY ?? import.meta.env.GOOGLE_PLACES_API_KEY ?? '';
  const placeId: string =
    cfEnv.GOOGLE_PLACE_ID ?? import.meta.env.GOOGLE_PLACE_ID ?? '';

  // Résolution de la voie selon le tri-état USE_OAUTH_REVIEWS (cf. comment ci-dessus)
  const oauthAvailable = Boolean(clientId && clientSecret && refreshToken);
  const useOAuth =
    useOAuthRaw === '1' ? true :
    useOAuthRaw === '0' ? false :
    oauthAvailable;

  // Diagnostic vars (toujours produit, exposé seulement si withDebug ou erreur de config)
  const envDiag = {
    GOOGLE_OAUTH_CLIENT_ID: clientId ? 'set' : 'MISSING',
    GOOGLE_OAUTH_CLIENT_SECRET: clientSecret ? 'set' : 'MISSING',
    GOOGLE_OAUTH_REFRESH_TOKEN: refreshToken ? 'set' : 'MISSING',
    GOOGLE_BUSINESS_ACCOUNT_ID: overrideAccountId ? 'set' : 'unset (auto-discovery)',
    GOOGLE_BUSINESS_LOCATION_ID: overrideLocationId ? 'set' : 'unset (auto-discovery)',
    GOOGLE_PLACES_API_KEY: apiKey ? 'set' : 'MISSING',
    GOOGLE_PLACE_ID: placeId ? 'set' : 'MISSING',
    USE_OAUTH_REVIEWS: useOAuthRaw ?? 'unset (auto)',
    KV_RATE_LIMIT: cfEnv.RATE_LIMIT ? 'bound' : 'unbound',
  };

  try {
    if (useOAuth) {
      if (!oauthAvailable) {
        return errorResponse(
          503,
          {
            code: 'NOT_CONFIGURED_OAUTH',
            stage: 'config',
            message:
              'OAuth Business Profile non configuré (USE_OAUTH_REVIEWS=1 mais secrets manquants).',
            detail: `clientId=${clientId ? 'set' : 'MISSING'} clientSecret=${clientSecret ? 'set' : 'MISSING'} refreshToken=${refreshToken ? 'set' : 'MISSING'}`,
            hint:
              'Configurer GOOGLE_OAUTH_CLIENT_ID, GOOGLE_OAUTH_CLIENT_SECRET, GOOGLE_OAUTH_REFRESH_TOKEN sur Cloudflare Pages, ou retirer USE_OAUTH_REVIEWS pour basculer sur Places API.',
          },
          withDebug ? { env: envDiag } : undefined
        );
      }
      return await fetchViaOAuth({
        clientId,
        clientSecret,
        refreshToken,
        overrideAccountId: overrideAccountId || undefined,
        overrideLocationId: overrideLocationId || undefined,
        kv: cfEnv.RATE_LIMIT,
        withDebug,
      });
    }

    // Fallback Places API (si OAuth non configuré ET clé Places fournie)
    if (!apiKey || !placeId) {
      return errorResponse(
        503,
        {
          code: 'NOT_CONFIGURED',
          stage: 'config',
          message:
            'Aucune voie configurée pour récupérer les avis (ni OAuth Business Profile, ni Places API).',
          detail: `OAuth secrets: ${oauthAvailable ? 'OK' : 'MISSING'} | Places: apiKey=${apiKey ? 'set' : 'MISSING'} placeId=${placeId ? 'set' : 'MISSING'}`,
          hint:
            'Voie recommandée (Yasar) : configurer les 3 secrets OAuth (GOOGLE_OAUTH_CLIENT_ID, GOOGLE_OAUTH_CLIENT_SECRET, GOOGLE_OAUTH_REFRESH_TOKEN) sur Cloudflare Pages > Settings > Environment Variables. Voir reports/antoine-2026-04-27-crise-reviews-oauth.md pour la procédure pas-à-pas.',
        },
        withDebug ? { env: envDiag } : undefined
      );
    }
    return await fetchViaPlaces(apiKey, placeId, withDebug);
  } catch (err) {
    console.error('[api/reviews] unexpected', err);
    return errorResponse(
      500,
      {
        code: 'UNEXPECTED_ERROR',
        stage: 'handler',
        message: 'Erreur technique inattendue.',
        detail: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
      },
      withDebug ? { env: envDiag } : undefined
    );
  }
};
