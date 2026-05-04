export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { Resend } from 'resend';
import { getDb } from '@lib/db';
import { logger } from '@lib/logger';
import { checkOrigin, checkRateLimit, escapeHtml } from '@lib/security';
import {
  classify,
  SERVICE_LABELS,
  type EstimatorService,
} from '@lib/estimator-classifier';

// ─────────────────────────────────────────────────────────────────────────────
//  POST /api/estimator/lead — capture un lead d'estimation et envoie le récap.
//
//  Étapes :
//   1. CSRF (origin) + rate limit 5/h/IP via KV
//   2. Validation Zod (email, name, service, choices)
//   3. Turnstile si configuré (anti-bot)
//   4. Classification besoins → plan recommandé (lib estimator-classifier)
//   5. Lookup du prix du plan dans pricing_plans (single source of truth)
//   6. INSERT estimator_leads (snapshot)
//   7. Email récap au prospect (Resend) + notif YK
//   8. Renvoie { plan, price, features } pour affichage immédiat
//
//  Honeypot `hp_website` pour bots basiques (champ caché en HTML).
// ─────────────────────────────────────────────────────────────────────────────

const LeadSchema = z.object({
  email: z.string().email().max(200),
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().max(30).optional().or(z.literal('')),
  service: z.enum(['site-vitrine', 'site-ecommerce', 'referencement-seo']),
  choices: z.record(z.string(), z.string()),
  message: z.string().trim().max(2000).optional().or(z.literal('')),
  turnstile: z.string().optional(),
  hp_website: z.string().max(0).optional().or(z.literal('')),
});

interface PricingPlanRow {
  id: number;
  plan_name: string;
  ideal_for: string;
  price: string;
  price_detail: string | null;
}

interface PricingFeatureRow {
  feature_text: string;
}

export const POST: APIRoute = async ({ request, locals }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  const env = locals.runtime?.env;

  if (!checkOrigin(request, env?.ALLOWED_ORIGINS)) {
    return json({ error: 'Origine non autorisée' }, 403);
  }

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowed = await checkRateLimit({
    kv: env?.RATE_LIMIT,
    ip,
    key: 'estimator',
    limit: 5,
    windowSeconds: 3600,
  });
  if (!allowed) {
    return json(
      { error: 'Trop de demandes. Réessayez dans une heure.' },
      429
    );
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

  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return json({ error: `${first?.path.join('.')}: ${first?.message}` }, 422);
  }
  const data = parsed.data;

  // Honeypot
  if (data.hp_website && data.hp_website.length > 0) {
    logger.warn('estimator_lead_honeypot_triggered', { ip });
    return json({ ok: true }, 200); // silent success pour ne rien révéler
  }

  // Turnstile (si configuré)
  const turnstileSecret =
    env?.TURNSTILE_SECRET_KEY ?? import.meta.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret && data.turnstile) {
    const verified = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: data.turnstile,
        }),
      }
    )
      .then((r) => r.json() as Promise<{ success: boolean }>)
      .catch(() => ({ success: false }));
    if (!verified.success) {
      return json({ error: 'Validation anti-bot échouée' }, 422);
    }
  }

  // 4. Classification
  const service = data.service as EstimatorService;
  const classification = classify(service, data.choices);

  // 5. Lookup prix dans pricing_plans (single source of truth)
  let db;
  try {
    db = getDb(locals);
  } catch {
    return json({ error: 'DB non configurée' }, 503);
  }

  let plan: PricingPlanRow | null;
  try {
    plan = await db
      .prepare(
        `SELECT id, plan_name, ideal_for, price, price_detail
           FROM pricing_plans
          WHERE service = ? AND plan_name = ? AND is_published = 1
          LIMIT 1`
      )
      .bind(service, classification.plan)
      .first<PricingPlanRow>();
  } catch (e) {
    logger.error('estimator_pricing_lookup_error', {
      error: e instanceof Error ? e.message : String(e),
    });
    return json({ error: 'Erreur lecture tarifs' }, 500);
  }

  if (!plan) {
    logger.error('estimator_plan_not_found', {
      service,
      plan_name: classification.plan,
    });
    return json(
      { error: 'Plan recommandé introuvable. Contactez-nous directement.' },
      500
    );
  }

  // Récupération des features du plan
  let features: string[] = [];
  try {
    const featRows = await db
      .prepare(
        `SELECT feature_text FROM pricing_features
          WHERE plan_id = ? ORDER BY sort_order ASC, id ASC`
      )
      .bind(plan.id)
      .all<PricingFeatureRow>();
    features = (featRows.results ?? []).map((r) => r.feature_text);
  } catch {
    /* fail-soft : on continue sans la liste de features */
  }

  // 6. Save lead
  try {
    await db
      .prepare(
        `INSERT INTO estimator_leads
           (email, name, phone, service, choices_json, recommended_plan,
            recommended_price, message)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        data.email,
        data.name,
        data.phone || null,
        service,
        JSON.stringify(data.choices),
        plan.plan_name,
        plan.price,
        data.message || null
      )
      .run();
  } catch (e) {
    logger.error('estimator_lead_insert_error', {
      error: e instanceof Error ? e.message : String(e),
    });
    // On continue quand même : l'email est plus important que le log DB
  }

  // 7. Envoi des emails (prospect + notif YK)
  const resendKey = env?.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY;
  const emailFrom = env?.CONTACT_EMAIL_FROM ?? import.meta.env.CONTACT_EMAIL_FROM;
  const emailTo = env?.CONTACT_EMAIL_TO ?? import.meta.env.CONTACT_EMAIL_TO;

  if (resendKey && emailFrom && emailTo) {
    const resend = new Resend(resendKey);
    const serviceLabel = SERVICE_LABELS[service];
    const choicesHtml = Object.entries(data.choices)
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 12px;color:#5E6480;border-bottom:1px solid #E5E7EE;">${escapeHtml(k)}</td><td style="padding:6px 12px;color:#0A0E27;font-weight:600;border-bottom:1px solid #E5E7EE;">${escapeHtml(v)}</td></tr>`
      )
      .join('');

    // Email au prospect
    const prospectHtml = renderProspectEmail({
      name: data.name,
      serviceLabel,
      planName: plan.plan_name,
      planPrice: plan.price,
      planPriceDetail: plan.price_detail,
      planIdealFor: plan.ideal_for,
      reason: classification.reason,
      features,
      choicesHtml,
    });

    try {
      await resend.emails.send({
        from: emailFrom,
        to: data.email,
        replyTo: emailTo,
        subject: `Votre estimation YK Groupe — ${serviceLabel} (${plan.plan_name})`,
        html: prospectHtml,
      });
    } catch (e) {
      logger.error('estimator_prospect_email_error', {
        error: e instanceof Error ? e.message : String(e),
      });
    }

    // Notif équipe YK
    const notifHtml = renderTeamNotifEmail({
      name: data.name,
      email: data.email,
      phone: data.phone,
      serviceLabel,
      planName: plan.plan_name,
      planPrice: plan.price,
      reason: classification.reason,
      message: data.message,
      choicesHtml,
    });

    try {
      await resend.emails.send({
        from: emailFrom,
        to: emailTo,
        replyTo: data.email,
        subject: `[Estimateur] ${data.name} — ${serviceLabel} → ${plan.plan_name}`,
        html: notifHtml,
      });
    } catch (e) {
      logger.error('estimator_team_email_error', {
        error: e instanceof Error ? e.message : String(e),
      });
    }
  } else {
    logger.warn('estimator_email_not_configured', {});
  }

  // 8. Réponse au browser pour affichage immédiat
  return json({
    ok: true,
    plan: {
      name: plan.plan_name,
      price: plan.price,
      priceDetail: plan.price_detail,
      idealFor: plan.ideal_for,
      reason: classification.reason,
      features,
    },
  });
};

// ─── Templates emails ──────────────────────────────────────────────────────

interface ProspectEmailData {
  name: string;
  serviceLabel: string;
  planName: string;
  planPrice: string;
  planPriceDetail: string | null;
  planIdealFor: string;
  reason: string;
  features: string[];
  choicesHtml: string;
}

function renderProspectEmail(d: ProspectEmailData): string {
  const featuresHtml = d.features
    .map(
      (f) =>
        `<li style="margin:6px 0;color:#3B4168;line-height:1.5;">${escapeHtml(f)}</li>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="utf-8"><title>Votre estimation YK Groupe</title></head>
<body style="margin:0;background:#F6F7FB;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0A0E27;">
  <div style="max-width:600px;margin:0 auto;padding:32px 24px;">
    <div style="background:#0047FF;padding:28px 32px;border-radius:16px 16px 0 0;text-align:center;">
      <h1 style="margin:0;color:#fff;font-size:22px;font-weight:700;letter-spacing:-0.3px;">Votre estimation est prête</h1>
      <p style="margin:6px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">YK Groupe — Agence digitale Auvergne</p>
    </div>
    <div style="background:#fff;padding:32px;border-radius:0 0 16px 16px;border:1px solid #E5E7EE;border-top:0;">
      <p style="margin:0 0 20px;font-size:16px;line-height:1.6;">Bonjour <strong>${escapeHtml(d.name)}</strong>,</p>
      <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#3B4168;">Merci d'avoir utilisé notre estimateur. Voici votre recommandation personnalisée pour votre projet de <strong>${escapeHtml(d.serviceLabel.toLowerCase())}</strong> :</p>

      <div style="background:linear-gradient(135deg,#F0F2F8 0%,#E5E7EE 100%);border-radius:14px;padding:28px;margin:0 0 28px;text-align:center;">
        <p style="margin:0 0 4px;font-size:11px;font-weight:700;letter-spacing:1.5px;color:#5E6480;text-transform:uppercase;">Plan recommandé</p>
        <h2 style="margin:0 0 12px;font-size:30px;font-weight:800;color:#0047FF;letter-spacing:-0.5px;">${escapeHtml(d.planName)}</h2>
        <p style="margin:0;font-size:24px;font-weight:700;color:#0A0E27;">${escapeHtml(d.planPrice)}</p>
        ${d.planPriceDetail ? `<p style="margin:4px 0 0;font-size:13px;color:#5E6480;">${escapeHtml(d.planPriceDetail)}</p>` : ''}
        <p style="margin:14px 0 0;font-size:13px;color:#3B4168;font-style:italic;">${escapeHtml(d.reason)}</p>
      </div>

      ${featuresHtml ? `
      <h3 style="margin:0 0 12px;font-size:14px;font-weight:700;color:#0A0E27;text-transform:uppercase;letter-spacing:0.5px;">Inclus dans ce plan</h3>
      <ul style="margin:0 0 28px;padding:0 0 0 20px;font-size:14px;">${featuresHtml}</ul>
      ` : ''}

      <div style="background:#F0F2F8;border-radius:12px;padding:20px;margin:0 0 24px;">
        <h3 style="margin:0 0 12px;font-size:13px;font-weight:700;color:#5E6480;text-transform:uppercase;letter-spacing:0.5px;">Vos choix</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">${d.choicesHtml}</table>
      </div>

      <div style="text-align:center;margin:32px 0 16px;">
        <a href="https://yk-groupe.com/contact/" style="display:inline-block;background:#0047FF;color:#fff;padding:14px 28px;border-radius:10px;font-weight:700;font-size:15px;text-decoration:none;margin:0 4px 8px;">Discuter avec l'équipe</a>
      </div>

      <p style="margin:24px 0 0;font-size:13px;color:#5E6480;line-height:1.6;text-align:center;">
        Cette estimation est indicative. Notre équipe vous recontacte sous 24h pour affiner votre devis selon vos besoins exacts.
      </p>
    </div>
    <p style="margin:20px 0 0;text-align:center;font-size:12px;color:#5E6480;">
      YK Groupe — 2 rue de l'industrie, 63360 Gerzat<br>
      <a href="https://yk-groupe.com" style="color:#0047FF;text-decoration:none;">yk-groupe.com</a>
    </p>
  </div>
</body>
</html>`;
}

interface TeamNotifEmailData {
  name: string;
  email: string;
  phone?: string;
  serviceLabel: string;
  planName: string;
  planPrice: string;
  reason: string;
  message?: string;
  choicesHtml: string;
}

function renderTeamNotifEmail(d: TeamNotifEmailData): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="utf-8"></head>
<body style="margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0A0E27;background:#F6F7FB;">
  <div style="max-width:600px;margin:0 auto;padding:24px;">
    <div style="background:#fff;border-radius:12px;padding:28px;border:1px solid #E5E7EE;">
      <h2 style="margin:0 0 4px;color:#0047FF;font-size:18px;">🎯 Nouveau lead — Estimateur</h2>
      <p style="margin:0 0 20px;font-size:13px;color:#5E6480;">${escapeHtml(d.serviceLabel)} → <strong>${escapeHtml(d.planName)}</strong> (${escapeHtml(d.planPrice)})</p>

      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
        <tr><td style="padding:8px 0;color:#5E6480;width:120px;">Nom</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(d.name)}</td></tr>
        <tr><td style="padding:8px 0;color:#5E6480;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(d.email)}" style="color:#0047FF;">${escapeHtml(d.email)}</a></td></tr>
        ${d.phone ? `<tr><td style="padding:8px 0;color:#5E6480;">Téléphone</td><td style="padding:8px 0;"><a href="tel:${escapeHtml(d.phone)}" style="color:#0047FF;">${escapeHtml(d.phone)}</a></td></tr>` : ''}
        <tr><td style="padding:8px 0;color:#5E6480;">Raison</td><td style="padding:8px 0;font-style:italic;">${escapeHtml(d.reason)}</td></tr>
      </table>

      <div style="background:#F0F2F8;border-radius:8px;padding:14px;margin:0 0 16px;">
        <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:#5E6480;text-transform:uppercase;letter-spacing:0.5px;">Choix prospect</p>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">${d.choicesHtml}</table>
      </div>

      ${d.message ? `
      <div style="background:#FFFBEB;border-left:3px solid #F59E0B;border-radius:6px;padding:14px;margin:0 0 16px;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#92400E;text-transform:uppercase;letter-spacing:0.5px;">Message du prospect</p>
        <p style="margin:0;font-size:14px;line-height:1.5;white-space:pre-wrap;">${escapeHtml(d.message)}</p>
      </div>` : ''}

      <p style="margin:20px 0 0;font-size:12px;color:#5E6480;text-align:center;">
        Lead capturé via l'estimateur — répondre sous 24h pour conversion optimale.
      </p>
    </div>
  </div>
</body>
</html>`;
}
