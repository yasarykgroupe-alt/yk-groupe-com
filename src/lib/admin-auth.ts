import type { APIRoute } from 'astro';

export function isAdmin(
  cookies: Parameters<APIRoute>[0]['cookies'],
  env: CloudflareRuntimeEnv | undefined
): boolean {
  const token = env?.ADMIN_TOKEN;
  if (!token) return false;
  return cookies.get('yk_admin')?.value === token;
}
