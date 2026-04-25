import type { APIRoute } from 'astro';

interface PlacesV1Review {
  rating: number;
  relativePublishTimeDescription: string;
  text?: { text: string; languageCode: string };
  originalText?: { text: string; languageCode: string };
  authorAttribution: { displayName: string; uri: string; photoUri: string };
}

interface PlacesV1Response {
  rating?: number;
  userRatingCount?: number;
  reviews?: PlacesV1Review[];
}

export const GET: APIRoute = async (context) => {
  // Cloudflare secrets via locals.runtime.env (runtime), fallback import.meta.env (local dev)
  const cfEnv = (context.locals as any)?.runtime?.env ?? {};
  const apiKey: string = cfEnv.GOOGLE_PLACES_API_KEY ?? import.meta.env.GOOGLE_PLACES_API_KEY ?? '';
  const placeId: string = cfEnv.GOOGLE_PLACE_ID ?? import.meta.env.GOOGLE_PLACE_ID ?? '';

  if (!apiKey || !placeId) {
    return new Response(JSON.stringify({ error: 'Google Places not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    // Places API v1 — retourne rating, userRatingCount, reviews (5 max)
    const url = `https://places.googleapis.com/v1/places/${placeId}`;
    const res = await fetch(url, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews',
        'Accept-Language': 'fr',
      },
    });

    if (!res.ok) throw new Error(`Places API v1 error: ${res.status}`);

    const data: PlacesV1Response = await res.json();

    // Normaliser au même format que l'ancien endpoint pour compatibilité client-side
    const reviews = (data.reviews ?? []).map((r) => ({
      author_name: r.authorAttribution.displayName,
      rating: r.rating,
      text: r.text?.text ?? r.originalText?.text ?? '',
      relative_time_description: r.relativePublishTimeDescription,
    }));

    return new Response(
      JSON.stringify({
        rating: data.rating,
        user_ratings_total: data.userRatingCount,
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
    return new Response(JSON.stringify({ error: 'Failed to fetch reviews' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
