export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb, getAvailableSlots } from '@lib/db';
import { checkRateLimit } from '@lib/security';
import { logger } from '@lib/logger';

export const GET: APIRoute = async ({ request, locals, url }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowed = await checkRateLimit({
    kv: locals.runtime?.env?.RATE_LIMIT,
    ip,
    key: 'slots',
    limit: 30,
    windowSeconds: 60,
  });
  if (!allowed) return json({ error: 'Trop de requêtes. Réessayez dans une minute.' }, 429);

  const date = url.searchParams.get('date');
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return json({ error: 'Paramètre date invalide (format YYYY-MM-DD requis)' }, 400);
  }

  // Refus des dates passées
  const today = new Date().toISOString().split('T')[0]!;
  if (date < today) return json({ slots: [], date });

  let db: D1Database;
  try {
    db = getDb(locals);
  } catch {
    return json({ error: 'Base de données non configurée' }, 503);
  }

  try {
    const slots = await getAvailableSlots(db, date);
    return new Response(JSON.stringify({ slots, date }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=60, s-maxage=120',
      },
    });
  } catch (err) {
    logger.error('slots_error', { error: err instanceof Error ? err.message : String(err), ip, date });
    return json({ error: 'Erreur serveur' }, 500);
  }
};
