/**
 * Utilitaires de sécurité : CSRF origin check, rate limiting, hashing.
 */

// ─── CSRF : vérification de l'origine ────────────────────────────────────────

// Origines autorisées par défaut. Les previews Cloudflare Pages (`*.pages.dev`)
// sont autorisées dynamiquement dans le matcher ci-dessous.
const DEFAULT_ALLOWED_ORIGINS = [
  'https://yk-groupe.com',
  'https://www.yk-groupe.com',
  'https://v2.yk-groupe.com',
  'http://localhost:4321',
  'http://127.0.0.1:4321',
];

function parseAllowedOrigins(allowedOriginsEnv: string | undefined): string[] {
  // Toujours combiner DEFAULT_ALLOWED_ORIGINS + env var (au lieu de remplacer).
  // Évite que les domaines officiels (yk-groupe.com, www., v2.) soient
  // accidentellement désactivés par une mauvaise valeur env.
  const fromEnv = allowedOriginsEnv
    ? allowedOriginsEnv.split(',').map((o) => o.trim()).filter((o) => o.length > 0)
    : [];
  return [...DEFAULT_ALLOWED_ORIGINS, ...fromEnv];
}

function originMatches(candidate: string, allowed: string[]): boolean {
  return allowed.some((o) => candidate === o) || candidate.endsWith('.pages.dev');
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
  if (origin) return originMatches(origin, allowed);

  // Fallback Referer si Origin absent (certains user-agents l'omettent sur same-origin)
  const referer = request.headers.get('referer');
  if (referer) {
    try {
      const refererOrigin = new URL(referer).origin;
      return originMatches(refererOrigin, allowed);
    } catch {
      return false;
    }
  }

  // Ni Origin ni Referer → on bloque (politique stricte pour routes admin)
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

// ─── Échappement HTML (protection XSS dans les templates email) ──────────────

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}
