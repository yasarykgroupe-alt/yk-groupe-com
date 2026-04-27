export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { getDb, getAvailability } from '@lib/db';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';

const availabilitySchema = z.object({
  day_of_week: z.number().int().min(0).max(6),
  start_time: z.string().regex(/^\d{2}:\d{2}$/, 'format HH:MM requis').optional(),
  end_time: z.string().regex(/^\d{2}:\d{2}$/, 'format HH:MM requis').optional(),
  is_active: z.boolean().optional(),
});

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

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ error: 'JSON invalide' }, 400);
  }

  const parsed = availabilitySchema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    const path = first?.path.join('.') ?? 'body';
    return json({ error: `${path}: ${first?.message ?? 'invalide'}` }, 400);
  }
  const body = parsed.data;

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
