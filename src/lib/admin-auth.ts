import type { APIRoute } from 'astro';
import { hashToken, timingSafeEqual } from '@lib/security';

// isAdmin compare le cookie à SHA-256(ADMIN_TOKEN) — le token en clair n'est jamais stocké en cookie
export async function isAdmin(
  cookies: Parameters<APIRoute>[0]['cookies'],
  env: CloudflareRuntimeEnv | undefined
): Promise<boolean> {
  const token = env?.ADMIN_TOKEN;
  if (!token) return false;
  const cookieVal = cookies.get('yk_admin')?.value;
  if (!cookieVal) return false;
  const expected = await hashToken(token);
  return timingSafeEqual(cookieVal, expected);
}
