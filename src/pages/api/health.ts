export const prerender = false;

import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ locals }) => {
  const db = locals.runtime?.env?.DB;
  const kv = locals.runtime?.env?.RATE_LIMIT;

  let dbStatus: 'ok' | 'error' | 'not_configured' = 'not_configured';
  let dbLatencyMs: number | null = null;

  if (db) {
    const t0 = performance.now();
    try {
      await db.prepare('SELECT 1').first();
      dbLatencyMs = Math.round(performance.now() - t0);
      dbStatus = 'ok';
    } catch {
      dbStatus = 'error';
    }
  }

  const allOk = dbStatus === 'ok' || dbStatus === 'not_configured';

  return new Response(
    JSON.stringify({
      status: allOk ? 'ok' : 'degraded',
      ts: new Date().toISOString(),
      services: {
        db: { status: dbStatus, latencyMs: dbLatencyMs },
        kv: { status: kv ? 'ok' : 'not_configured' },
      },
    }),
    {
      status: allOk ? 200 : 503,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    }
  );
};
