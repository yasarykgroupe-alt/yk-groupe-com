export const prerender = false;

import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ cookies }) => {
  cookies.delete('yk_admin', { path: '/' });
  return new Response(null, {
    status: 302,
    headers: { Location: '/v9ex67b/login/' },
  });
};
