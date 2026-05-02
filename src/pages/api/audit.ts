export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { checkOrigin, checkRateLimit } from '@lib/security';
import { logger } from '@lib/logger';

// ─────────────────────────────────────────────────────────────────────────────
//  /api/audit — Audit SEO via Google PageSpeed Insights API
//
//  Stratégie : "mobile" (Google Mobile-First Indexing).
//  Locale : fr (titles + descriptions Lighthouse en français).
//  Quota PSI : 25 000 req/jour sans clé, illimité avec PAGESPEED_API_KEY.
//
//  Protections :
//   - checkOrigin : same-site only
//   - checkRateLimit : 5 audits/heure/IP via KV
//   - Turnstile (si configuré) : verify token côté serveur
//   - Anti-SSRF : refuse localhost, IPs privées (RFC 1918), liens locaux
//   - Cache KV 24h par URL hashée (économise quota PSI + accélère)
// ─────────────────────────────────────────────────────────────────────────────

const AuditSchema = z.object({
  url: z.string().url().max(2000),
  turnstile: z.string().optional(),
});

interface AuditResult {
  scores: {
    performance: number;
    accessibility: number;
    seo: number;
    bestPractices: number;
  };
  overall: number;
  finalUrl: string;
  recommendations: Array<{
    id: string;
    title: string;
    description: string;
    impact: 'high' | 'medium' | 'low';
    category: 'performance' | 'accessibility' | 'seo' | 'best-practices';
  }>;
  fetchedAt: string;
}

// Hostnames privés / loopback / link-local — anti-SSRF
const PRIVATE_HOST_RE =
  /^(localhost$|127\.|10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|169\.254\.|::1$|fe80:|fc00:|fd00:|0\.|0\.0\.0\.0$)/i;

async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

interface LighthouseAudit {
  score: number | null;
  title?: string;
  description?: string;
}

interface LighthouseResult {
  finalUrl?: string;
  categories?: Record<string, { score?: number | null; auditRefs?: Array<{ id: string }> }>;
  audits?: Record<string, LighthouseAudit>;
}

const CATEGORY_MAP: Record<string, AuditResult['recommendations'][number]['category']> = {
  performance: 'performance',
  accessibility: 'accessibility',
  seo: 'seo',
  'best-practices': 'best-practices',
};

function parseLighthouse(lhr: LighthouseResult, requestedUrl: string): AuditResult {
  const cats = lhr.categories ?? {};
  const scores = {
    performance: Math.round((cats.performance?.score ?? 0) * 100),
    accessibility: Math.round((cats.accessibility?.score ?? 0) * 100),
    seo: Math.round((cats.seo?.score ?? 0) * 100),
    bestPractices: Math.round((cats['best-practices']?.score ?? 0) * 100),
  };
  const overall = Math.round(
    (scores.performance + scores.accessibility + scores.seo + scores.bestPractices) / 4
  );

  // Recommandations : audits non-passants (score < 0.9), top 5 par sévérité
  const audits = lhr.audits ?? {};
  // Map auditId → catégorie via auditRefs
  const auditToCategory: Record<string, AuditResult['recommendations'][number]['category']> = {};
  for (const [catKey, cat] of Object.entries(cats)) {
    const mapped = CATEGORY_MAP[catKey];
    if (mapped && cat.auditRefs) {
      for (const ref of cat.auditRefs) auditToCategory[ref.id] = mapped;
    }
  }

  const recommendations = Object.entries(audits)
    .filter(([, a]) => typeof a.score === 'number' && a.score < 0.9)
    .map(([id, a]) => {
      const score = a.score as number;
      const impact: 'high' | 'medium' | 'low' =
        score < 0.5 ? 'high' : score < 0.75 ? 'medium' : 'low';
      return {
        id,
        title: a.title ?? id,
        description: (a.description ?? '')
          .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // markdown links → texte brut
          .slice(0, 280),
        impact,
        category: auditToCategory[id] ?? 'performance',
        score,
      };
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, 5)
    .map(({ score: _score, ...rest }) => rest);

  return {
    scores,
    overall,
    finalUrl: lhr.finalUrl ?? requestedUrl,
    recommendations,
    fetchedAt: new Date().toISOString(),
  };
}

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
  if (body && typeof body === 'object' && 'url' in body && typeof (body as Record<string, unknown>).url === 'string') {
    const rawUrl = ((body as Record<string, unknown>).url as string).trim();
    if (rawUrl && !/^https?:\/\//i.test(rawUrl)) {
      (body as Record<string, unknown>).url = `https://${rawUrl}`;
    }
  }

  const parsed = AuditSchema.safeParse(body);
  if (!parsed.success) return json({ error: 'URL invalide' }, 422);

  const { url, turnstile } = parsed.data;

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    return json({ error: 'URL malformée' }, 422);
  }
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    return json({ error: 'URL doit utiliser http ou https' }, 422);
  }
  if (PRIVATE_HOST_RE.test(parsedUrl.hostname)) {
    return json({ error: 'URL non autorisée (domaine privé/local)' }, 422);
  }

  // Turnstile (si configuré côté env)
  const turnstileSecret =
    locals.runtime?.env?.TURNSTILE_SECRET_KEY ?? import.meta.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret && turnstile) {
    const verified = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret: turnstileSecret, response: turnstile }),
    })
      .then((r) => r.json() as Promise<{ success: boolean }>)
      .catch(() => ({ success: false }));
    if (!verified.success) return json({ error: 'Validation anti-bot échouée' }, 422);
  }

  // Normalisation URL pour la clé de cache
  const normalizedUrl = parsedUrl.toString();
  const cacheKey = `audit:${await sha256Hex(normalizedUrl)}`;
  const kv = locals.runtime?.env?.RATE_LIMIT;

  if (kv) {
    try {
      const cached = await kv.get(cacheKey);
      if (cached) return json(JSON.parse(cached));
    } catch {
      /* fail-open : on continue sans cache */
    }
  }

  // Appel PSI API
  const apiKey =
    locals.runtime?.env?.PAGESPEED_API_KEY ?? import.meta.env.PAGESPEED_API_KEY;
  const psiParams = new URLSearchParams({
    url: normalizedUrl,
    strategy: 'mobile',
    locale: 'fr',
  });
  for (const cat of ['PERFORMANCE', 'ACCESSIBILITY', 'SEO', 'BEST_PRACTICES']) {
    psiParams.append('category', cat);
  }
  if (apiKey) psiParams.append('key', apiKey);

  let lhr: LighthouseResult;
  try {
    const res = await fetch(
      `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${psiParams}`,
      {
        signal: AbortSignal.timeout(28_000),
        headers: { 'Referer': 'https://yk-groupe.com/' },
      }
    );
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      // Extraire le message d'erreur PSI si possible
      let psiMsg = '';
      try { psiMsg = (JSON.parse(txt) as { error?: { message?: string } }).error?.message ?? ''; } catch { /* ignore */ }
      logger.error('audit_psi_http_error', { status: res.status, body: txt.slice(0, 400) });

      if (res.status === 429) {
        return json(
          { error: 'Quota Google PageSpeed dépassé. Ajoutez une PAGESPEED_API_KEY dans les variables d\'environnement Cloudflare Pages, ou réessayez dans quelques minutes.' },
          503
        );
      }
      if (res.status === 400) {
        return json(
          { error: `URL invalide ou inaccessible pour PageSpeed Insights${psiMsg ? ` : ${psiMsg}` : '. Vérifiez que le site est public.'}` },
          422
        );
      }
      return json(
        { error: psiMsg || 'Audit indisponible : PageSpeed Insights n\'a pas pu accéder au site cible. Vérifiez que l\'URL est publique et accessible.' },
        503
      );
    }
    const data = (await res.json()) as { lighthouseResult?: LighthouseResult; error?: { message?: string } };
    if (data.error) {
      logger.error('audit_psi_body_error', { error: data.error?.message ?? 'unknown' });
      return json({ error: data.error.message ?? 'Erreur PageSpeed Insights' }, 502);
    }
    if (!data.lighthouseResult) {
      return json({ error: 'Réponse PageSpeed Insights inattendue — réessayez dans quelques instants.' }, 502);
    }
    lhr = data.lighthouseResult;
  } catch (e) {
    const isTimeout = e instanceof Error && (e.name === 'TimeoutError' || e.name === 'AbortError');
    logger.error('audit_fetch_failed', { error: e instanceof Error ? e.message : String(e) });
    return json(
      { error: isTimeout
          ? 'L\'analyse a dépassé 25 secondes. Le site cible est peut-être trop lent ou inaccessible depuis Google.'
          : 'Erreur réseau lors de l\'appel à PageSpeed Insights. Réessayez dans quelques instants.' },
      503
    );
  }

  const result = parseLighthouse(lhr, normalizedUrl);

  if (kv) {
    try {
      await kv.put(cacheKey, JSON.stringify(result), { expirationTtl: 86400 });
    } catch {
      /* fail-soft */
    }
  }

  return json(result);
};
