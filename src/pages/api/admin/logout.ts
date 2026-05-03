export const prerender = false;

import type { APIRoute } from 'astro';
import { isAdmin } from '@lib/admin-auth';
import { checkOrigin } from '@lib/security';

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) {
    return new Response(JSON.stringify({ error: 'Origine non autorisée' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  // Vérifier que la session est bien admin avant de supprimer le cookie,
  // pour éviter qu'un tiers force la déconnexion via CSRF.
  if (!await isAdmin(cookies, locals.runtime?.env)) {
    return new Response(null, { status: 302, headers: { Location: '/v9ex67b/login/' } });
  }

  cookies.delete('yk_admin', { path: '/' });
  return new Response(null, {
    status: 302,
    headers: { Location: '/v9ex67b/login/' },
  });
};
