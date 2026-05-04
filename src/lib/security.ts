import { logger } from '@lib/logger';

// ─── CSRF : vérification de l'origine ────────────────────────────────────────

const DEFAULT_ALLOWED_ORIGINS = [
  'https://yk-groupe.com',
  'https://www.yk-groupe.com',
  'https://v2.yk-groupe.com',
  'http://localhost:4321',
  'http://127.0.0.1:4321',
];

function parseAllowedOrigins(allowedOriginsEnv: string | undefined): string[] {
  const fromEnv = allowedOriginsEnv
    ? allowedOriginsEnv.split(',').map((o) => o.trim()).filter((o) => o.length > 0)
    : [];
  return [...DEFAULT_ALLOWED_ORIGINS, ...fromEnv];
}

function originMatches(candidate: string, allowed: string[]): boolean {
  // Vérifie la liste blanche exacte puis les previews Cloudflare Pages du projet uniquement.
  // On n'accepte pas tout .pages.dev — seul le projet yk-groupe-com est autorisé.
  return allowed.some((o) => candidate === o) ||
    /^https:\/\/[\w-]+\.yk-groupe-com\.pages\.dev$/.test(candidate);
}

/**
 * Vérifie l'origine d'une requête (CSRF defense-in-depth).
 *
 * - Si `Origin` est présent → doit matcher la liste autorisée.
 * - Sinon, fallback sur `Referer` (certains navigateurs strippent Origin).
 * - Si aucun des deux → on REFUSE (politique stricte sur routes admin mutatives).
 *
 * Note : c'est une couche supplémentaire. Le cookie `SameSite:strict` + `isAdmin`
 * restent les protections principales contre CSRF.
 */
export function checkOrigin(
  request: Request,
  allowedOriginsEnv?: string
): boolean {
  const allowed = parseAllowedOrigins(allowedOriginsEnv);

  const origin = request.headers.get('origin');
  if (origin) {
    const ok = originMatches(origin, allowed);
    if (!ok) {
      logger.warn('csrf_origin_blocked', {
        origin,
        path: new URL(request.url).pathname,
        method: request.method,
      });
    }
    return ok;
  }

  const referer = request.headers.get('referer');
  if (referer) {
    try {
      const refererOrigin = new URL(referer).origin;
      const ok = originMatches(refererOrigin, allowed);
      if (!ok) {
        logger.warn('csrf_referer_blocked', {
          refererOrigin,
          path: new URL(request.url).pathname,
          method: request.method,
        });
      }
      return ok;
    } catch {
      logger.warn('csrf_referer_invalid', {
        referer,
        path: new URL(request.url).pathname,
      });
      return false;
    }
  }

  logger.warn('csrf_no_origin', {
    path: new URL(request.url).pathname,
    method: request.method,
  });
  return false;
}

// ─── Rate limiting via KV Cloudflare (fail-open si KV non configuré) ─────────

export interface RateLimitOptions {
  kv: KVNamespace | undefined;
  ip: string;
  key: string;
  limit: number;
  windowSeconds: number;
}

export async function checkRateLimit(opts: RateLimitOptions): Promise<boolean> {
  if (!opts.kv) return true;
  const rlKey = `rl:${opts.key}:${opts.ip}`;
  try {
    const current = await opts.kv.get(rlKey);
    const count = current ? parseInt(current, 10) : 0;
    if (count >= opts.limit) {
      logger.warn('rate_limit_exceeded', { key: opts.key, ip: opts.ip, count, limit: opts.limit });
      return false;
    }
    await opts.kv.put(rlKey, String(count + 1), { expirationTtl: opts.windowSeconds });
    return true;
  } catch (e) {
    logger.error('rate_limit_kv_error', { key: opts.key, error: e instanceof Error ? e.message : String(e) });
    return true; // fail-open
  }
}

// ─── Hash SHA-256 (utilisé pour la session admin) ────────────────────────────

export async function hashToken(token: string): Promise<string> {
  const buf = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(token)
  );
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// Comparaison à temps constant pour deux chaînes de longueur égale (typiquement
// deux hashes hex SHA-256, longueur fixe 64). Évite le timing leak d'un `===`
// qui sort dès le 1er octet différent — l'attaquant pourrait deviner le hash
// octet par octet à coups de chronométrage. Web Crypto n'expose pas
// timingSafeEqual, donc on déroule un OR cumulatif sur tous les octets.
export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

// ─── Vérification Cloudflare Turnstile ───────────────────────────────────────

export async function verifyTurnstile(token: string, secret: string): Promise<boolean> {
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    });
    const data = (await res.json()) as { success: boolean };
    return data.success;
  } catch {
    return false;
  }
}

// ─── Échappement HTML (protection XSS dans les templates email) ──────────────

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}
