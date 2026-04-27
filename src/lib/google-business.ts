// ─────────────────────────────────────────────────────────────────────────────
//  google-business.ts — Helpers Google Business Profile API (OAuth2)
//
//  Pourquoi un fichier dédié ?
//    - Isole la logique OAuth + endpoints v1/v4 hors du handler API.
//    - Permet de cacher les ID account/location en KV (évite 2 round-trips
//      Google sur chaque appel /api/reviews).
//    - Normalise les erreurs en {step, status, body} pour debug verbeux côté
//      handler (?debug=1).
//
//  Endpoints utilisés :
//    - https://oauth2.googleapis.com/token          (refresh → access)
//    - https://mybusinessaccountmanagement.googleapis.com/v1/accounts
//    - https://mybusinessbusinessinformation.googleapis.com/v1/{account}/locations
//    - https://mybusiness.googleapis.com/v4/{account}/{location}/reviews
//
//  Doc Google :
//    - https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list
//    - https://developers.google.com/my-business/reference/businessinformation/rest/v1/accounts/list
// ─────────────────────────────────────────────────────────────────────────────

export interface GBPError {
  step:
    | 'oauth-token'
    | 'oauth-accounts'
    | 'oauth-locations'
    | 'oauth-reviews'
    | 'config';
  status: number;
  message: string;
  body?: string;
  hint?: string;
}

export class GoogleBusinessError extends Error {
  step: GBPError['step'];
  status: number;
  body?: string;
  hint?: string;
  constructor(err: GBPError) {
    super(err.message);
    this.name = 'GoogleBusinessError';
    this.step = err.step;
    this.status = err.status;
    this.body = err.body;
    this.hint = err.hint;
  }
}

export interface GBPRawReview {
  reviewer: { displayName?: string; profilePhotoUrl?: string };
  starRating: 'STAR_RATING_UNSPECIFIED' | 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE' | string;
  comment?: string;
  createTime?: string;
  updateTime: string;
  reviewReply?: { comment: string; updateTime: string };
}

export interface NormalizedReview {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
}

export interface GBPReviewsResult {
  rating: number;
  user_ratings_total: number;
  reviews: NormalizedReview[];
  source: 'oauth';
  /** Diagnostic info : populated only when caller passes `withDebug: true`. */
  _debug?: {
    accountName: string;
    locationName: string;
    fromCache: { account: boolean; location: boolean };
    rawSampleCount: number;
  };
}

// ─── Token exchange ──────────────────────────────────────────────────────────

export async function exchangeRefreshToken(
  clientId: string,
  clientSecret: string,
  refreshToken: string
): Promise<string> {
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
    throw new GoogleBusinessError({
      step: 'oauth-token',
      status: res.status,
      message: `OAuth token exchange a échoué (HTTP ${res.status}).`,
      body: body.slice(0, 400),
      hint:
        'Vérifier que GOOGLE_OAUTH_CLIENT_ID + GOOGLE_OAUTH_CLIENT_SECRET + GOOGLE_OAUTH_REFRESH_TOKEN sont corrects et que le refresh token n\'a pas expiré (>6 mois sans usage). Régénérer si besoin via https://developers.google.com/oauthplayground avec scope https://www.googleapis.com/auth/business.manage',
    });
  }

  const data = (await res.json()) as {
    access_token?: string;
    error?: string;
    error_description?: string;
  };
  if (!data.access_token) {
    throw new GoogleBusinessError({
      step: 'oauth-token',
      status: 500,
      message: `OAuth: access_token absent. error=${data.error ?? 'unknown'} desc=${data.error_description ?? ''}`,
      hint:
        'Régénérer le refresh token via OAuth Playground (scope https://www.googleapis.com/auth/business.manage).',
    });
  }
  return data.access_token;
}

// ─── Account discovery (cached 1h en KV) ─────────────────────────────────────

const CACHE_KEY_ACCOUNT = 'gbp:accountName';
const CACHE_KEY_LOCATION = 'gbp:locationName';
const CACHE_TTL_SECONDS = 3600; // 1h

async function fetchFirstAccountName(accessToken: string): Promise<string> {
  const res = await fetch('https://mybusinessaccountmanagement.googleapis.com/v1/accounts', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new GoogleBusinessError({
      step: 'oauth-accounts',
      status: res.status,
      message: `accounts.list a renvoyé HTTP ${res.status}.`,
      body: body.slice(0, 400),
      hint:
        'Activer "My Business Account Management API" sur https://console.cloud.google.com/apis/library/mybusinessaccountmanagement.googleapis.com et vérifier que le compte Google ayant autorisé l\'OAuth est bien gestionnaire de la fiche YK Groupe.',
    });
  }
  const data = (await res.json()) as {
    accounts?: Array<{ name: string; accountName?: string }>;
  };
  const name = data.accounts?.[0]?.name;
  if (!name) {
    throw new GoogleBusinessError({
      step: 'oauth-accounts',
      status: 404,
      message: 'Aucun compte Business Profile trouvé pour ce token OAuth.',
      hint:
        'Vérifier que le compte Google qui a autorisé l\'OAuth est bien propriétaire/gestionnaire de la fiche Google Business YK Groupe.',
    });
  }
  return name;
}

async function fetchFirstLocationName(accessToken: string, accountName: string): Promise<string> {
  // readMask=name suffit ici — on veut juste l'identifiant locations/{id}
  const url = `https://mybusinessbusinessinformation.googleapis.com/v1/${accountName}/locations?readMask=name&pageSize=10`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new GoogleBusinessError({
      step: 'oauth-locations',
      status: res.status,
      message: `locations.list a renvoyé HTTP ${res.status}.`,
      body: body.slice(0, 400),
      hint:
        'Activer "My Business Business Information API" sur https://console.cloud.google.com/apis/library/mybusinessbusinessinformation.googleapis.com',
    });
  }
  const data = (await res.json()) as { locations?: Array<{ name: string }> };
  const name = data.locations?.[0]?.name;
  if (!name) {
    throw new GoogleBusinessError({
      step: 'oauth-locations',
      status: 404,
      message: 'Aucune fiche (location) trouvée sur ce compte.',
      hint:
        'La fiche YK Groupe doit être active et liée au compte Google qui a autorisé l\'OAuth.',
    });
  }
  return name;
}

interface ResolveContext {
  kv?: KVNamespace;
  accessToken: string;
  /** Optionnel : préfixe d'override (ex: "accounts/123") issu d'env vars. */
  overrideAccountId?: string;
  overrideLocationId?: string;
}

interface ResolvedIds {
  accountName: string; // "accounts/{id}"
  locationName: string; // "locations/{id}"
  fromCache: { account: boolean; location: boolean };
}

/**
 * Résout les noms qualifiés Google Business :
 *   - Si override env présent → utilise direct (et normalise au format `accounts/X`).
 *   - Sinon, tente le cache KV 1h.
 *   - Sinon, appelle Google et cache.
 */
export async function resolveAccountAndLocation(ctx: ResolveContext): Promise<ResolvedIds> {
  const fromCache = { account: false, location: false };

  // Override env (chemin le plus rapide)
  if (ctx.overrideAccountId && ctx.overrideLocationId) {
    return {
      accountName: normalizeAccountName(ctx.overrideAccountId),
      locationName: normalizeLocationName(ctx.overrideLocationId),
      fromCache,
    };
  }

  // Cache KV
  let accountName: string | null = null;
  let locationName: string | null = null;
  if (ctx.kv) {
    try {
      accountName = await ctx.kv.get(CACHE_KEY_ACCOUNT);
      locationName = await ctx.kv.get(CACHE_KEY_LOCATION);
      if (accountName) fromCache.account = true;
      if (locationName) fromCache.location = true;
    } catch {
      // KV indisponible → on continue sans cache
    }
  }

  if (!accountName) {
    accountName = await fetchFirstAccountName(ctx.accessToken);
    if (ctx.kv) {
      try {
        await ctx.kv.put(CACHE_KEY_ACCOUNT, accountName, { expirationTtl: CACHE_TTL_SECONDS });
      } catch {
        /* fail-soft */
      }
    }
  }

  if (!locationName) {
    locationName = await fetchFirstLocationName(ctx.accessToken, accountName);
    if (ctx.kv) {
      try {
        await ctx.kv.put(CACHE_KEY_LOCATION, locationName, { expirationTtl: CACHE_TTL_SECONDS });
      } catch {
        /* fail-soft */
      }
    }
  }

  return { accountName, locationName, fromCache };
}

function normalizeAccountName(input: string): string {
  return input.startsWith('accounts/') ? input : `accounts/${input}`;
}

function normalizeLocationName(input: string): string {
  return input.startsWith('locations/') ? input : `locations/${input}`;
}

// ─── Reviews fetch (paginated) ───────────────────────────────────────────────

interface GBPReviewsPageResponse {
  reviews?: GBPRawReview[];
  averageRating?: number;
  totalReviewCount?: number;
  nextPageToken?: string;
}

export async function fetchAllReviews(
  accessToken: string,
  accountName: string,
  locationName: string
): Promise<{ reviews: GBPRawReview[]; averageRating: number; totalReviewCount: number }> {
  const collected: GBPRawReview[] = [];
  let pageToken = '';
  let averageRating = 0;
  let totalReviewCount = 0;

  // Hard cap (sécurité boucle) : 10 pages × 50 = 500 avis max
  for (let page = 0; page < 10; page++) {
    const url = new URL(`https://mybusiness.googleapis.com/v4/${accountName}/${locationName}/reviews`);
    url.searchParams.set('pageSize', '50');
    if (pageToken) url.searchParams.set('pageToken', pageToken);

    const res = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new GoogleBusinessError({
        step: 'oauth-reviews',
        status: res.status,
        message: `reviews.list a renvoyé HTTP ${res.status}.`,
        body: body.slice(0, 400),
        hint:
          'L\'API v4 mybusiness.googleapis.com requiert un quota approuvé manuellement par Google. Demande standard : https://support.google.com/business/contact/api_default — délai 1-3 semaines.',
      });
    }
    const data = (await res.json()) as GBPReviewsPageResponse;
    if (data.reviews) collected.push(...data.reviews);
    if (data.averageRating) averageRating = data.averageRating;
    if (data.totalReviewCount) totalReviewCount = data.totalReviewCount;
    pageToken = data.nextPageToken ?? '';
    if (!pageToken) break;
  }

  return { reviews: collected, averageRating, totalReviewCount };
}

// ─── Normalisation ───────────────────────────────────────────────────────────

const STAR_MAP: Record<string, number> = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
};

export function starToNumber(star: string): number {
  return STAR_MAP[star] ?? 0;
}

export function relativeFr(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  if (Number.isNaN(diffMs) || diffMs < 0) return '';
  const days = Math.floor(diffMs / 86_400_000);
  if (days < 2) return 'il y a 1 jour';
  if (days < 30) return `il y a ${days} jours`;
  const months = Math.floor(days / 30);
  if (months < 2) return 'il y a 1 mois';
  if (months < 12) return `il y a ${months} mois`;
  const years = Math.floor(months / 12);
  return years === 1 ? 'il y a un an' : `il y a ${years} ans`;
}

export function normalizeReviews(raw: GBPRawReview[]): NormalizedReview[] {
  return raw.map((r) => ({
    author_name: r.reviewer?.displayName ?? 'Anonyme',
    rating: starToNumber(r.starRating),
    text: r.comment ?? '',
    relative_time_description: relativeFr(r.updateTime),
  }));
}
