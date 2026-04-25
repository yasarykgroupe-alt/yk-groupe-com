export const prerender = false;

import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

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

  if (body.password !== adminToken) {
    return json({ error: 'Mot de passe incorrect.' }, 401);
  }

  cookies.set('yk_admin', adminToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 jours
  });

  return json({ success: true });
};
