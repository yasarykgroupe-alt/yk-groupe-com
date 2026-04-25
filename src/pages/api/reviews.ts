import type { APIRoute } from 'astro';

interface GoogleReview {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
}

interface PlacesResponse {
  result: {
    reviews: GoogleReview[];
    rating: number;
    user_ratings_total: number;
  };
  status: string;
}

export const GET: APIRoute = async (context) => {
  // Cloudflare secrets : accessibles via locals.runtime.env en Worker, import.meta.env en local
  const env = (context.locals as any)?.runtime?.env ?? {};
  const apiKey: string = env.GOOGLE_PLACES_API_KEY ?? import.meta.env.GOOGLE_PLACES_API_KEY ?? '';
  const placeId: string = env.GOOGLE_PLACE_ID ?? import.meta.env.GOOGLE_PLACE_ID ?? '';

  if (!apiKey || !placeId) {
    return new Response(JSON.stringify({ error: 'Google Places not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const url =
      `https://maps.googleapis.com/maps/api/place/details/json` +
      `?place_id=${placeId}` +
      `&fields=reviews,rating,user_ratings_total` +
      `&language=fr` +
      `&reviews_sort=newest` +
      `&key=${apiKey}`;

    const res = await fetch(url);

    if (!res.ok) throw new Error(`Google API ${res.status}`);

    const data: PlacesResponse = await res.json();

    if (data.status !== 'OK') throw new Error(`Places status: ${data.status}`);

    return new Response(JSON.stringify(data.result), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    });
  } catch (err) {
    console.error('[api/reviews]', err);
    return new Response(JSON.stringify({ error: 'Failed to fetch reviews' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
