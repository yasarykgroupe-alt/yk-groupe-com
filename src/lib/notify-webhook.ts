import { logger } from '@lib/logger';

/**
 * Charge utile envoyée au webhook n8n (automatisation 01 : notification lead
 * temps réel Telegram + CRM Google Sheet). Champs optionnels selon la source.
 */
export interface LeadNotification {
  type: 'estimator' | 'contact' | 'booking';
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  lead_source?: string;
  utm_source?: string;
  utm_campaign?: string;
  page?: string;
}

/**
 * Notifie n8n d'un nouveau lead.
 *
 * Fire-and-forget : si l'environnement Cloudflare expose `ctx.waitUntil`, la
 * requête se poursuit APRÈS la réponse au visiteur (zéro latence ajoutée) ;
 * sinon (dev local) on attend avec un timeout court. Toute erreur est avalée :
 * la notification ne doit JAMAIS bloquer ni faire échouer l'enregistrement du
 * lead. Aucune donnée n'est envoyée si `N8N_LEAD_WEBHOOK_URL` n'est pas défini.
 */
export async function notifyLead(
  locals: App.Locals,
  payload: LeadNotification,
): Promise<void> {
  const env = locals.runtime?.env;
  const url = env?.N8N_LEAD_WEBHOOK_URL ?? import.meta.env.N8N_LEAD_WEBHOOK_URL;
  if (!url) return;

  const token = env?.N8N_WEBHOOK_TOKEN ?? import.meta.env.N8N_WEBHOOK_TOKEN ?? '';

  const task = fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-yk-token': token },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(2500),
  })
    .then(() => undefined)
    .catch((err: unknown) => {
      logger.warn('n8n_notify_failed', {
        type: payload.type,
        error: err instanceof Error ? err.message : String(err),
      });
    });

  const ctx = locals.runtime?.ctx;
  if (ctx?.waitUntil) {
    ctx.waitUntil(task);
    return;
  }
  await task;
}
