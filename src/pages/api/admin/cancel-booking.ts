export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { getDb } from '@lib/db';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';

const cancelSchema = z.object({
  id: z.number().int().positive(),
});

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) {
    return json({ error: 'Origine non autorisée' }, 403);
  }
  if (!await isAdmin(cookies, locals.runtime?.env)) {
    return json({ error: 'Non autorisé' }, 401);
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ error: 'JSON invalide' }, 400);
  }

  const parsed = cancelSchema.safeParse(raw);
  if (!parsed.success) {
    return json({ error: 'ID de réservation manquant ou invalide' }, 400);
  }
  const body = parsed.data;

  let db: D1Database;
  try {
    db = getDb(locals);
  } catch {
    return json({ error: 'Base de données non configurée' }, 503);
  }

  const booking = await db
    .prepare('SELECT id, status FROM bookings WHERE id = ?')
    .bind(body.id)
    .first<{ id: number; status: string }>();

  if (!booking) return json({ error: 'Réservation introuvable' }, 404);
  if (booking.status === 'cancelled') return json({ error: 'Déjà annulée' }, 409);

  await db
    .prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?")
    .bind(body.id)
    .run();

  return json({ success: true });
};
