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

export const GET: APIRoute = async ({ locals }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=60',
      },
    });

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ clients: [] }, 200);

  try {
    const rows = await db
      .prepare(
        `SELECT client_name, city, domain, lat, lng, color
         FROM realisations
         WHERE is_published = 1 AND show_on_map = 1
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
