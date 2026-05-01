export const prerender = false;

import type { APIRoute } from 'astro';

interface RealisationRow {
  client_name: string;
  city: string;
  domain: string;
  lat: number | null;
  lng: number | null;
  color: string;
}

export const GET: APIRoute = async ({ url, locals }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
      },
    });

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ clients: [] }, 200);

  const type = url.searchParams.get('type');

  try {
    if (type === 'ticker') {
      // Tous les clients publiés pour le ticker "Ils nous font confiance"
      const rows = await db
        .prepare(
          `SELECT client_name, domain FROM realisations
           WHERE is_published = 1
           ORDER BY created_at DESC LIMIT 48`
        )
        .all<{ client_name: string; domain: string }>();

      return json({
        clients: (rows.results ?? []).map((r) => ({
          name: r.client_name,
          sector: r.domain,
        })),
      });
    }

    // Par défaut : clients pour la carte Google Maps
    const rows = await db
      .prepare(
        `SELECT client_name, city, domain, lat, lng, color
         FROM realisations
         WHERE show_on_map = 1
           AND lat IS NOT NULL AND lng IS NOT NULL
         ORDER BY created_at DESC`
      )
      .all<RealisationRow>();

    const clients = (rows.results ?? []).map((r) => ({
      name: r.client_name,
      city: r.city,
      sector: r.domain,
      lat: r.lat,
      lng: r.lng,
      color: r.color,
    }));

    return json({ clients });
  } catch {
    return json({ clients: [] });
  }
};
