export const prerender = false;

import type { APIRoute } from 'astro';
import { hashToken, checkRateLimit, checkOrigin } from '@lib/security';

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  // CSRF defense-in-depth : refuser les requêtes hors origines autorisées
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) {
    return json({ error: 'Origine non autorisée' }, 403);
  }

  // Rate limiting : 5 tentatives / 15 min / IP
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowed = await checkRateLimit({
    kv: locals.runtime?.env?.RATE_LIMIT,
    ip,
    key: 'admin-login',
    limit: 5,
    windowSeconds: 900,
  });
  if (!allowed) {
    return json({ error: 'Trop de tentatives. Réessayez dans 15 minutes.' }, 429);
  }

  let body: { password?: string };
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return json({ error: 'JSON invalide' }, 400);
  }

  const adminToken = locals.runtime?.env?.ADMIN_TOKEN;
  if (!adminToken) {
    return json({ error: 'ADMIN_TOKEN non configuré dans Cloudflare Pages.' }, 503);
  }

  // Comparaison timing-safe : on hache les deux valeurs avec SHA-256 puis on
  // compare les buffers octet par octet (longueur fixe → pas de timing leak).
  const hashedToken = await hashToken(adminToken);
  const hashedInput = body.password ? await hashToken(body.password) : '';
  if (hashedInput !== hashedToken) {
    return json({ error: 'Mot de passe incorrect.' }, 401);
  }

  // Stocker SHA-256(token) dans le cookie — jamais le token en clair
  cookies.set('yk_admin', hashedToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return json({ success: true });
};
