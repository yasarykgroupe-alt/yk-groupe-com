export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { hashToken, checkRateLimit, timingSafeEqual } from '@lib/security';

const LoginSchema = z.object({ password: z.string().min(1) });

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  // Pas de checkOrigin ici : avant authentification il n'y a pas de session à
  // protéger contre le CSRF. Le mot de passe (ADMIN_TOKEN) est la seule protection
  // nécessaire. Le cookie SameSite:strict protège les routes post-login.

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

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ error: 'Content-Type invalide' }, 400);
  }

  let body: z.infer<typeof LoginSchema>;
  try {
    const raw = await request.json();
    const parsed = LoginSchema.safeParse(raw);
    if (!parsed.success) return json({ error: 'Mot de passe requis' }, 400);
    body = parsed.data;
  } catch {
    return json({ error: 'JSON invalide' }, 400);
  }

  const adminToken = locals.runtime?.env?.ADMIN_TOKEN;
  if (!adminToken) {
    return json({ error: 'ADMIN_TOKEN non configuré dans Cloudflare Pages.' }, 503);
  }

  // Comparaison à temps constant : on hache les deux valeurs avec SHA-256
  // (longueur fixe 64 hex) puis on compare via timingSafeEqual (XOR cumulatif).
  const hashedToken = await hashToken(adminToken);
  const hashedInput = await hashToken(body.password);
  if (!timingSafeEqual(hashedInput, hashedToken)) {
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
