export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '@lib/db';

function isAdmin(cookies: Parameters<APIRoute>[0]['cookies'], env: CloudflareRuntimeEnv | undefined): boolean {
  const token = env?.ADMIN_TOKEN;
  if (!token) return false;
  return cookies.get('yk_admin')?.value === token;
}

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  if (!isAdmin(cookies, locals.runtime?.env)) {
    return json({ error: 'Non autorisé' }, 401);
  }

  let body: { id?: number };
  try {
    body = (await request.json()) as { id?: number };
  } catch {
    return json({ error: 'JSON invalide' }, 400);
  }

  if (!body.id || typeof body.id !== 'number') {
    return json({ error: 'ID de réservation manquant' }, 400);
  }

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
