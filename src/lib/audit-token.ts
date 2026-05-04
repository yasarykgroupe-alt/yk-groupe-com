import { timingSafeEqual } from './security';

// ─────────────────────────────────────────────────────────────────────────────
//  Audit token — HMAC-SHA256 signé, lie /audit/init à /audit/save.
//
//  Format : "<urlHash>.<timestampMs>.<sigHex>"
//   - urlHash    : sha256 de l'URL normalisée (vérifié côté /save pour éviter
//                  qu'un token signé pour url A serve à sauvegarder url B)
//   - timestamp  : ms epoch, expire après TOKEN_TTL_MS
//   - signature  : HMAC-SHA256(secret, "<urlHash>.<timestamp>"), comparaison
//                  timing-safe
//
//  Le secret AUDIT_TOKEN_SECRET reste server-only (jamais exposé au browser).
// ─────────────────────────────────────────────────────────────────────────────

const TOKEN_TTL_MS = 5 * 60 * 1000; // 5 min — large marge pour PSI lent

async function hmacSha256Hex(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function signAuditToken(urlHash: string, secret: string): Promise<string> {
  const ts = Date.now().toString();
  const payload = `${urlHash}.${ts}`;
  const sig = await hmacSha256Hex(secret, payload);
  return `${payload}.${sig}`;
}

export interface VerifyResult {
  valid: boolean;
  urlHash?: string;
  reason?: 'malformed' | 'expired' | 'bad_signature';
}

export async function verifyAuditToken(token: string, secret: string): Promise<VerifyResult> {
  const parts = token.split('.');
  if (parts.length !== 3) return { valid: false, reason: 'malformed' };
  const [urlHash, ts, sig] = parts;

  if (!/^[0-9a-f]{64}$/i.test(urlHash)) return { valid: false, reason: 'malformed' };
  const tsNum = Number.parseInt(ts, 10);
  if (!Number.isFinite(tsNum)) return { valid: false, reason: 'malformed' };

  if (Date.now() - tsNum > TOKEN_TTL_MS) return { valid: false, reason: 'expired' };

  const expected = await hmacSha256Hex(secret, `${urlHash}.${ts}`);
  if (!timingSafeEqual(sig, expected)) return { valid: false, reason: 'bad_signature' };

  return { valid: true, urlHash };
}

export async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
