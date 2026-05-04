export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { checkOrigin } from '@lib/security';
import { logger } from '@lib/logger';
import { sha256Hex, verifyAuditToken } from '@lib/audit-token';
import { parseLighthouse, looksLikeLighthouseResult } from '@lib/audit-parser';

// ─────────────────────────────────────────────────────────────────────────────
//  POST /api/audit/save — sauvegarde le résultat PSI obtenu côté browser
//
//  Reçoit { token, normalizedUrl, lighthouseResult } envoyé par le frontend
//  après son appel direct à PSI. Vérifie :
//   1. CSRF (checkOrigin)
//   2. HMAC du token (anti-spoofing) + cohérence urlHash(normalizedUrl)
//   3. Structure minimale du payload Lighthouse
//
//  Puis : parse → renvoie le résultat compact + l'écrit en KV (TTL 24h).
//
//  Pas de rate limit ici : /init a déjà consommé un slot. /save est juste
//  l'écriture de complétion d'un audit déjà autorisé.
// ─────────────────────────────────────────────────────────────────────────────

const SaveSchema = z.object({
  token: z.string().min(64).max(256),
  normalizedUrl: z.string().url().max(2000),
  // lighthouseResult : payload PSI brut, validé structurellement plus bas
  lighthouseResult: z.unknown(),
});

export const POST: APIRoute = async ({ request, locals }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  if (!checkOrigin(request, locals.runtime?.env?.ALLOWED_ORIGINS)) {
    return json({ error: 'Origine non autorisée' }, 403);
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

  const parsed = SaveSchema.safeParse(body);
  if (!parsed.success) return json({ error: 'Payload invalide' }, 422);

  const { token, normalizedUrl, lighthouseResult } = parsed.data;

  const secret =
    locals.runtime?.env?.AUDIT_TOKEN_SECRET ?? import.meta.env.AUDIT_TOKEN_SECRET;
  if (!secret) {
    logger.error('audit_save_missing_secret', {});
    return json({ error: 'Configuration serveur incomplète.' }, 500);
  }

  const tokenCheck = await verifyAuditToken(token, secret);
  if (!tokenCheck.valid) {
    logger.warn('audit_save_token_invalid', { reason: tokenCheck.reason });
    return json(
      {
        error:
          tokenCheck.reason === 'expired'
            ? 'Session expirée. Relancez l\'audit.'
            : 'Jeton invalide.',
      },
      401
    );
  }

  // Vérifie que l'URL renvoyée par le frontend correspond bien à celle signée
  // dans le token (empêche un attaquant de réutiliser un token signé pour url A
  // afin de polluer le cache de url B).
  const expectedHash = await sha256Hex(normalizedUrl);
  if (expectedHash !== tokenCheck.urlHash) {
    logger.warn('audit_save_url_mismatch', {});
    return json({ error: 'URL incohérente avec le jeton.' }, 401);
  }

  if (!looksLikeLighthouseResult(lighthouseResult)) {
    logger.warn('audit_save_bad_lhr_shape', {});
    return json({ error: 'Réponse PageSpeed inattendue.' }, 422);
  }

  const result = parseLighthouse(lighthouseResult, normalizedUrl);

  const kv = locals.runtime?.env?.RATE_LIMIT;
  if (kv) {
    try {
      await kv.put(`audit:${expectedHash}`, JSON.stringify(result), { expirationTtl: 86400 });
    } catch {
      /* fail-soft : le résultat est quand même renvoyé au browser */
    }
  }

  return json({ result });
};
