export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { logger } from '@lib/logger';

const VALID_SERVICES = z.enum([
  'hebergement', 'site-vitrine', 'site-ecommerce',
  'referencement-seo', 'google-ads', 'reseaux-sociaux',
]);

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600',
    },
  });

interface PlanRow {
  plan_name: string;
  ideal_for: string;
  price: string;
  price_detail: string | null;
  is_highlight: number;
  sort_order: number;
}

interface FeatureRow {
  plan_name: string;
  feature_text: string;
  sort_order: number;
}

export const GET: APIRoute = async ({ url, locals }) => {
  const serviceRaw = url.searchParams.get('service')?.trim();
  if (!serviceRaw) return json({ error: 'Paramètre service requis' }, 400);

  const serviceResult = VALID_SERVICES.safeParse(serviceRaw);
  if (!serviceResult.success) return json({ error: 'Service invalide' }, 400);
  const service = serviceResult.data;

  const db = locals.runtime?.env?.DB;
  if (!db) return json({ error: 'DB non configurée' }, 503);

  try {
    const plans = await db
      .prepare(
        `SELECT plan_name, ideal_for, price, price_detail, is_highlight, sort_order
         FROM pricing_plans
         WHERE service = ? AND is_published = 1
         ORDER BY sort_order ASC`
      )
      .bind(service)
      .all<PlanRow>();

    if (!plans.results?.length) return json({ service, plans: [] });

    const features = await db
      .prepare(
        `SELECT pp.plan_name, pf.feature_text, pf.sort_order
         FROM pricing_features pf
         JOIN pricing_plans pp ON pp.id = pf.plan_id
         WHERE pp.service = ? AND pp.is_published = 1
         ORDER BY pp.sort_order ASC, pf.sort_order ASC`
      )
      .bind(service)
      .all<FeatureRow>();

    const featuresByPlan: Record<string, string[]> = {};
    for (const f of features.results ?? []) {
      (featuresByPlan[f.plan_name] ??= []).push(f.feature_text);
    }

    return json({
      service,
      plans: plans.results.map((p) => ({
        plan_name: p.plan_name,
        ideal_for: p.ideal_for,
        price: p.price,
        price_detail: p.price_detail,
        is_highlight: p.is_highlight === 1,
        features: featuresByPlan[p.plan_name] ?? [],
      })),
    });
  } catch (e) {
    logger.error('pricing_error', { error: e instanceof Error ? e.message : String(e), service });
    return json({ error: 'Erreur technique' }, 500);
  }
};
