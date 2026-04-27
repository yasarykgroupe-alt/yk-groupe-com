export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb, getAvailability } from '@lib/db';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';

export const GET: APIRoute = async ({ locals, cookies }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  let db: D1Database;
  try {
    db = getDb(locals);
  } catch {
    return json({ error: 'Base de données non configurée' }, 503);
  }

  const avail = await getAvailability(db);
  return json({ availability: avail });
};

// Met à jour un jour de disponibilité
export const POST: APIRoute = async ({ request, locals, cookies }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS))
    return json({ error: 'Origine non autorisée' }, 403);
  if (!await isAdmin(cookies, locals.runtime?.env)) return json({ error: 'Non autorisé' }, 401);

  let body: { day_of_week?: number; start_time?: string; end_time?: string; is_active?: boolean };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return json({ error: 'JSON invalide' }, 400);
  }

  if (body.day_of_week === undefined || body.day_of_week < 0 || body.day_of_week > 6) {
    return json({ error: 'day_of_week invalide (0-6)' }, 400);
  }

  const timeRx = /^\d{2}:\d{2}$/;
  if (body.start_time && !timeRx.test(body.start_time))
    return json({ error: 'start_time invalide (format HH:MM requis)' }, 400);
  if (body.end_time && !timeRx.test(body.end_time))
    return json({ error: 'end_time invalide (format HH:MM requis)' }, 400);

  let db: D1Database;
  try {
    db = getDb(locals);
  } catch {
    return json({ error: 'Base de données non configurée' }, 503);
  }

  await db
    .prepare(
      `INSERT INTO availability (day_of_week, start_time, end_time, is_active)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(day_of_week) DO UPDATE SET
         start_time = excluded.start_time,
         end_time   = excluded.end_time,
         is_active  = excluded.is_active`
    )
    .bind(
      body.day_of_week,
      body.start_time ?? '09:00',
      body.end_time ?? '18:00',
      body.is_active ? 1 : 0
    )
    .run();

  return json({ success: true });
};
