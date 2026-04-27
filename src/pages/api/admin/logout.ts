export const prerender = false;

import type { APIRoute } from 'astro';
import { checkOrigin } from '@lib/security';

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  // CSRF defense-in-depth : refuser les requêtes hors origines autorisées
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) {
    return new Response(JSON.stringify({ error: 'Origine non autorisée' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  cookies.delete('yk_admin', { path: '/' });
  return new Response(null, {
    status: 302,
    headers: { Location: '/v9ex67b/login/' },
  });
};
