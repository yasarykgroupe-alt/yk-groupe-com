export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { checkOrigin, checkRateLimit } from '@lib/security';
import { logger } from '@lib/logger';
import { sha256Hex, signAuditToken } from '@lib/audit-token';

// ─────────────────────────────────────────────────────────────────────────────
//  POST /api/audit/init — pré-vol de l'audit SEO
//
//  Étapes :
//   1. CSRF (checkOrigin) + rate limit 5/h/IP via KV
//   2. Validation URL (HTTPS, pas de domaine privé/local — anti-SSRF)
//   3. Vérification Turnstile si token fourni
//   4. Lookup cache KV 24h sur l'URL normalisée
//      - HIT  → renvoie { cached: true, result }
//      - MISS → renvoie { cached: false, token, normalizedUrl }
//
//  Le browser appelle ensuite PSI directement (pas de timeout CF Workers),
//  puis POSTe le résultat brut à /api/audit/save avec le token.
// ─────────────────────────────────────────────────────────────────────────────

const InitSchema = z.object({
  url: z.string().url().max(2000),
  turnstile: z.string().optional(),
});

const PRIVATE_HOST_RE =
  /^(localhost$|127\.|10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|169\.254\.|::1$|fe80:|fc00:|fd00:|0\.|0\.0\.0\.0$)/i;

export const POST: APIRoute = async ({ request, locals }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) {
    return json({ error: 'Origine non autorisée' }, 403);
  }

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowed = await checkRateLimit({
    kv: locals.runtime?.env?.RATE_LIMIT,
    ip,
    key: 'audit',
    limit: 5,
    windowSeconds: 3600,
  });
  if (!allowed) {
    return json({ error: 'Limite atteinte (5 audits/heure). Réessayez plus tard.' }, 429);
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ error: 'Content-Type invalide' }, 400);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Requête invalide' }, 400);
  }

  // Normalisation : ajoute https:// si l'utilisateur a saisi uniquement le domaine
  if (
    body &&
    typeof body === 'object' &&
    'url' in body &&
    typeof (body as Record<string, unknown>).url === 'string'
  ) {
    const rawUrl = ((body as Record<string, unknown>).url as string).trim();
    if (rawUrl && !/^https?:\/\//i.test(rawUrl)) {
      (body as Record<string, unknown>).url = `https://${rawUrl}`;
    }
  }

  const parsed = InitSchema.safeParse(body);
  if (!parsed.success) return json({ error: 'URL invalide' }, 422);

  const { url, turnstile } = parsed.data;

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    return json({ error: 'URL malformée' }, 422);
  }
  if (parsedUrl.protocol !== 'https:') {
    return json({ error: 'URL doit utiliser https' }, 422);
  }
  if (PRIVATE_HOST_RE.test(parsedUrl.hostname)) {
    return json({ error: 'URL non autorisée (domaine privé/local)' }, 422);
  }

  // Turnstile — si secret configuré, token OBLIGATOIRE (fail-closed).
  // Pattern aligné sur /api/contact pour cohérence.
  const turnstileSecret =
    locals.runtime?.env?.TURNSTILE_SECRET_KEY ?? import.meta.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!turnstile) {
      return json({ error: 'Validation anti-spam requise. Veuillez réessayer.' }, 422);
    }
    const verified = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret: turnstileSecret, response: turnstile }),
    })
      .then((r) => r.json() as Promise<{ success: boolean }>)
      .catch(() => ({ success: false }));
    if (!verified.success) return json({ error: 'Validation anti-spam échouée. Veuillez réessayer.' }, 422);
  }

  const normalizedUrl = parsedUrl.toString();
  const urlHash = await sha256Hex(normalizedUrl);
  const cacheKey = `audit:${urlHash}`;
  const kv = locals.runtime?.env?.RATE_LIMIT;

  if (kv) {
    try {
      const cached = await kv.get(cacheKey);
      if (cached) {
        return json({ cached: true, result: JSON.parse(cached) });
      }
    } catch {
      /* fail-open : on continue sans cache */
    }
  }

  // Fallback dev-only : évite un 500 bloquant en local quand AUDIT_TOKEN_SECRET
  // n'est pas encore configurée. En prod, le vrai secret doit toujours être défini.
  const secret =
    locals.runtime?.env?.AUDIT_TOKEN_SECRET ??
    import.meta.env.AUDIT_TOKEN_SECRET ??
    'dev-only-fallback-not-for-production';
  if (!locals.runtime?.env?.AUDIT_TOKEN_SECRET && !import.meta.env.AUDIT_TOKEN_SECRET) {
    logger.warn('audit_init_dev_mode', { message: 'AUDIT_TOKEN_SECRET absent — mode dev sans sécurité token' });
  }

  const token = await signAuditToken(urlHash, secret);
  return json({ cached: false, token, normalizedUrl });
};
