export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '@lib/db';
import { logger } from '@lib/logger';
import { SUPPORTED_SERVICES, type EstimatorService } from '@lib/estimator-classifier';

// ─────────────────────────────────────────────────────────────────────────────
//  GET /api/estimator/questions/?service=site-vitrine
//
//  Renvoie la liste ordonnée des questions publiées pour un service donné.
//  Cache HTTP 5 min côté CDN.
//
//  Format renvoyé pour chaque question selon son type :
//   - 'radio'  : { type:'radio',  options: string[] }
//   - 'number' : { type:'number', config: { min, max, step, default, unit } }
// ─────────────────────────────────────────────────────────────────────────────

interface QuestionRow {
  id: number;
  question_key: string;
  question_label: string;
  question_help: string | null;
  question_type: string;
  options_json: string;
  is_required: number;
  sort_order: number;
}

export interface NumberConfig {
  min: number;
  max: number;
  step: number;
  default: number;
  unit: string;
}

export interface QuestionPublic {
  id: number;
  key: string;
  label: string;
  help: string | null;
  type: 'radio' | 'number';
  options?: string[];      // type === 'radio'
  config?: NumberConfig;   // type === 'number'
  required: boolean;
}

export const GET: APIRoute = async ({ url, locals }) => {
  const json = (data: unknown, status = 200, cacheSeconds = 0) =>
    new Response(JSON.stringify(data), {
      status,
      headers: {
        'Content-Type': 'application/json',
        ...(cacheSeconds > 0
          ? { 'Cache-Control': `public, max-age=${cacheSeconds}, s-maxage=${cacheSeconds}` }
          : {}),
      },
    });

  const service = url.searchParams.get('service') as EstimatorService | null;
  if (!service || !SUPPORTED_SERVICES.includes(service)) {
    return json({ error: 'Service invalide' }, 400);
  }

  let db;
  try { db = getDb(locals); } catch { return json({ error: 'DB non configurée' }, 503); }

  try {
    const rows = await db
      .prepare(
        `SELECT id, question_key, question_label, question_help, question_type,
                options_json, is_required, sort_order
           FROM estimator_questions
          WHERE service = ? AND is_published = 1
          ORDER BY sort_order ASC, id ASC`
      )
      .bind(service)
      .all<QuestionRow>();

    const questions: QuestionPublic[] = (rows.results ?? []).map((r) => {
      const type: 'radio' | 'number' = r.question_type === 'number' ? 'number' : 'radio';
      const base = {
        id: r.id,
        key: r.question_key,
        label: r.question_label,
        help: r.question_help,
        type,
        required: r.is_required === 1,
      };
      try {
        const parsed = JSON.parse(r.options_json) as unknown;
        if (type === 'radio' && Array.isArray(parsed) && parsed.every((v) => typeof v === 'string')) {
          return { ...base, options: parsed as string[] };
        }
        if (type === 'number' && parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const cfg = parsed as Partial<NumberConfig>;
          return {
            ...base,
            config: {
              min: typeof cfg.min === 'number' ? cfg.min : 1,
              max: typeof cfg.max === 'number' ? cfg.max : 100,
              step: typeof cfg.step === 'number' ? cfg.step : 1,
              default: typeof cfg.default === 'number' ? cfg.default : 1,
              unit: typeof cfg.unit === 'string' ? cfg.unit : '',
            },
          };
        }
      } catch {
        logger.warn('estimator_options_json_invalid', { question_id: r.id });
      }
      return type === 'number'
        ? { ...base, config: { min: 1, max: 100, step: 1, default: 1, unit: '' } }
        : { ...base, options: [] };
    });

    return json({ service, questions }, 200, 300);
  } catch (e) {
    logger.error('estimator_questions_db_error', {
      error: e instanceof Error ? e.message : String(e),
    });
    return json({ error: 'Erreur lecture base de données' }, 500);
  }
};
