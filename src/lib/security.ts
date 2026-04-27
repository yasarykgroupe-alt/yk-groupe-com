/**
 * Utilitaires de sécurité : CSRF origin check, rate limiting, hashing.
 */

// ─── CSRF : vérification de l'origine ────────────────────────────────────────

const ALLOWED_ORIGINS = [
  'https://yk-groupe.com',
  'https://www.yk-groupe.com',
];

export function checkOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // requête same-origin (pas d'en-tête Origin)
  return ALLOWED_ORIGINS.some(
    (o) => origin === o || origin.endsWith('.pages.dev')
  );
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
  if (!opts.kv) return true; // KV non configuré → on laisse passer
  const rlKey = `rl:${opts.key}:${opts.ip}`;
  try {
    const current = await opts.kv.get(rlKey);
    const count = current ? parseInt(current, 10) : 0;
    if (count >= opts.limit) return false;
    await opts.kv.put(rlKey, String(count + 1), { expirationTtl: opts.windowSeconds });
    return true;
  } catch (e) {
    console.error('[rate-limit] KV indisponible:', e);
    return true; // erreur KV → fail-open, ne pas bloquer l'utilisateur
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

// ─── Échappement HTML (protection XSS dans les templates email) ──────────────

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}
