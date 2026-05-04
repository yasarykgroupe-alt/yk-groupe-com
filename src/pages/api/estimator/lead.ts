export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { Resend } from 'resend';
import { getDb } from '@lib/db';
import { logger } from '@lib/logger';
import { checkOrigin, checkRateLimit, escapeHtml } from '@lib/security';
import { formatPersonName } from '@lib/utils';
import {
  estimate,
  SERVICE_LABELS,
  type EstimatorService,
  type EstimateResult,
} from '@lib/estimator-classifier';

// ─────────────────────────────────────────────────────────────────────────────
//  Map des question_keys → labels FR lisibles. Utilisé pour traduire les
//  clés techniques dans le récap email (côté prospect + équipe).
//
//  Synchroniser avec init-db.ts si tu ajoutes/modifies des questions.
// ─────────────────────────────────────────────────────────────────────────────
const CHOICE_LABELS: Record<string, string> = {
  // Site vitrine
  pages_count: 'Nombre de pages',
  has_blog: 'Blog intégré',
  has_analytics: 'Analytics + GMB',
  has_member_area: 'Espace membre',
  has_api_integrations: 'Intégrations tierces',
  // Site e-commerce
  products_count: 'Nombre de produits',
  has_marketing: 'Email marketing + filtres',
  has_multi_payment: 'Multi-paiement',
  has_erp: 'Connexion ERP/CRM',
  is_b2b: 'B2B / abonnements',
  // SEO
  keywords_count: 'Mots-clés ciblés',
  content_freq: 'Contenus / mois',
  needs_link_building: 'Link building',
  needs_pr: 'Relations presse',
  geo_scope: 'Périmètre géographique',
};

function labelForChoice(key: string): string {
  return CHOICE_LABELS[key] ?? key;
}

// ─────────────────────────────────────────────────────────────────────────────
//  POST /api/estimator/lead — capture lead + calcule prix mathématique.
//
//  Étapes :
//   1. CSRF + rate limit + Turnstile
//   2. Validation Zod
//   3. estimate() → plan + breakdown + total + dégressivité
//   4. INSERT estimator_leads (snapshot total + breakdown)
//   5. Email récap au prospect (Resend) + notif YK
//   6. Renvoie EstimateResult complet pour affichage immédiat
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
    return json({ error: 'Trop de demandes. Réessayez dans une heure.' }, 429);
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
    return json({ ok: true }, 200);
  }

  // Turnstile
  const turnstileSecret = env?.TURNSTILE_SECRET_KEY ?? import.meta.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret && data.turnstile) {
    const verified = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret: turnstileSecret, response: data.turnstile }),
    })
      .then((r) => r.json() as Promise<{ success: boolean }>)
      .catch(() => ({ success: false }));
    if (!verified.success) return json({ error: 'Validation anti-bot échouée' }, 422);
  }

  // 3. Calcul mathématique
  const service = data.service as EstimatorService;
  const result = estimate(service, data.choices);

  // Récup features (lookup pricing_plans pour afficher dans email — best-effort)
  let features: string[] = [];
  let db;
  try {
    db = getDb(locals);
  } catch {
    return json({ error: 'DB non configurée' }, 503);
  }

  try {
    const planRow = await db
      .prepare(`SELECT id FROM pricing_plans WHERE service = ? AND plan_name = ? LIMIT 1`)
      .bind(service, result.plan)
      .first<{ id: number }>();
    if (planRow?.id) {
      const featRows = await db
        .prepare(`SELECT feature_text FROM pricing_features WHERE plan_id = ? ORDER BY sort_order ASC, id ASC`)
        .bind(planRow.id)
        .all<PricingFeatureRow>();
      features = (featRows.results ?? []).map((r) => r.feature_text);
    }
  } catch {
    /* fail-soft : pas de features dans le récap */
  }

  // 4. Save lead — nom formaté à la française : "Yasar KESKIN"
  const formattedName = formatPersonName(data.name);
  const priceLabel = formatPriceLabel(result);
  try {
    await db
      .prepare(
        `INSERT INTO estimator_leads
           (email, name, phone, service, choices_json, recommended_plan,
            recommended_price, total_raw, total_final, discount_pct, is_monthly,
            breakdown_json, message)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        data.email,
        formattedName,
        data.phone || null,
        service,
        JSON.stringify(data.choices),
        result.plan,
        priceLabel,
        result.totalRaw,
        result.totalFinal,
        result.discountPct,
        result.isMonthly ? 1 : 0,
        JSON.stringify({ basePrice: result.basePrice, modifiers: result.modifiers }),
        data.message || null
      )
      .run();
  } catch (e) {
    logger.error('estimator_lead_insert_error', {
      error: e instanceof Error ? e.message : String(e),
    });
  }

  // 5. Emails
  const resendKey = env?.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY;
  const emailFrom = env?.CONTACT_EMAIL_FROM ?? import.meta.env.CONTACT_EMAIL_FROM;
  const emailTo = env?.CONTACT_EMAIL_TO ?? import.meta.env.CONTACT_EMAIL_TO;

  let prospectEmailOk = false;
  let teamEmailOk = false;

  if (resendKey && emailFrom && emailTo) {
    const resend = new Resend(resendKey);
    const serviceLabel = SERVICE_LABELS[service];

    // ── Email prospect (récap personnalisé) ──
    // Le SDK Resend ne throw PAS sur erreur API : il renvoie { data, error }.
    // Le bug précédent ignorait silencieusement les erreurs (rejet DKIM,
    // domaine non vérifié, quota dépassé…) → l'API répondait 200 sans
    // qu'aucun email ne soit parti. Pattern aligné sur /api/contact.ts.
    try {
      const { error: prospectErr } = await resend.emails.send({
        from: emailFrom,
        to: data.email,
        replyTo: emailTo,
        subject: `Votre estimation YK Groupe — ${serviceLabel} (${result.plan})`,
        html: renderProspectEmail({ name: formattedName, serviceLabel, result, priceLabel, features, choices: data.choices }),
      });
      if (prospectErr) {
        logger.error('estimator_prospect_email_error', { error: JSON.stringify(prospectErr), to: data.email });
      } else {
        prospectEmailOk = true;
      }
    } catch (e) {
      logger.error('estimator_prospect_email_throw', { error: e instanceof Error ? e.message : String(e) });
    }

    // ── Notif équipe YK ──
    try {
      const { error: teamErr } = await resend.emails.send({
        from: emailFrom,
        to: emailTo,
        replyTo: data.email,
        subject: `[Estimateur] ${formattedName} — ${serviceLabel} → ${result.plan} (${priceLabel})`,
        html: renderTeamNotifEmail({ name: formattedName, email: data.email, phone: data.phone, serviceLabel, result, priceLabel, message: data.message, choices: data.choices }),
      });
      if (teamErr) {
        logger.error('estimator_team_email_error', { error: JSON.stringify(teamErr) });
      } else {
        teamEmailOk = true;
      }
    } catch (e) {
      logger.error('estimator_team_email_throw', { error: e instanceof Error ? e.message : String(e) });
    }
  } else {
    logger.warn('estimator_email_not_configured', {
      hasKey: !!resendKey, hasFrom: !!emailFrom, hasTo: !!emailTo,
    });
  }

  // 6. Réponse — emailStatus permet au frontend d'avertir le prospect si
  // l'envoi a échoué (cas rare mais traçable).
  return json({
    ok: true,
    plan: {
      name: result.plan,
      basePrice: result.basePrice,
      modifiers: result.modifiers,
      totalRaw: result.totalRaw,
      totalFinal: result.totalFinal,
      discountPct: result.discountPct,
      isMonthly: result.isMonthly,
      needsExpertReview: result.needsExpertReview,
      reason: result.reason,
      priceLabel,
      features,
    },
    emailStatus: { prospect: prospectEmailOk, team: teamEmailOk },
  });
};

// ─── Helpers formatage ─────────────────────────────────────────────────────

function fmt(n: number): string {
  return n.toLocaleString('fr-FR').replace(',', ' ');
}

function formatPriceLabel(r: EstimateResult): string {
  const suffix = r.isMonthly ? ' €/mois' : ' €';
  return `${fmt(r.totalFinal)}${suffix}`;
}

// ─── Templates emails ──────────────────────────────────────────────────────

interface ProspectEmailData {
  name: string;
  serviceLabel: string;
  result: EstimateResult;
  priceLabel: string;
  features: string[];
  choices: Record<string, string>;
}

// Logo officiel YK Groupe — SVG hébergé sur le site, référencé via <img>.
// `text-align:center` sur le wrapper + `display:inline-block` sur l'img =
// recette qui fonctionne universellement (Gmail/Outlook/Apple Mail/Yahoo).
// `border:0; outline:none` indispensable pour Outlook qui ajoute un border
// par défaut sur les images.
const LOGO_HTML = `
<div style="text-align:center;line-height:0;">
  <img src="https://yk-groupe.com/images/logo-yk-groupe-black.svg"
       alt="YK Groupe — Agence digitale Auvergne"
       width="180"
       height="56"
       style="display:inline-block;border:0;outline:none;text-decoration:none;height:56px;width:auto;max-width:180px;"/>
</div>`;

function renderProspectEmail(d: ProspectEmailData): string {
  const breakdownHtml = renderBreakdownHtml(d.result, d.priceLabel);
  const featuresHtml = d.features
    .map((f) => `<li style="margin:6px 0;color:#3B4168;line-height:1.5;">${escapeHtml(f)}</li>`)
    .join('');
  const choicesHtml = Object.entries(d.choices)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#5E6480;border-bottom:1px solid #E5E7EE;font-size:12px;">${escapeHtml(labelForChoice(k))}</td><td style="padding:6px 12px;color:#0A0E27;font-weight:600;border-bottom:1px solid #E5E7EE;font-size:13px;">${escapeHtml(v)}</td></tr>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="utf-8"><title>Votre estimation YK Groupe</title></head>
<body style="margin:0;background:#F6F7FB;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0A0E27;">
  <div style="max-width:600px;margin:0 auto;padding:32px 24px;">
    <!-- Header brand : logo centré -->
    <div style="background:#fff;padding:28px 32px 24px;border-radius:16px 16px 0 0;border:1px solid #E5E7EE;border-bottom:0;text-align:center;">
      ${LOGO_HTML}
    </div>
    <div style="background:linear-gradient(135deg,#0047FF 0%,#1d4ed8 100%);padding:28px 32px;text-align:center;border-left:1px solid #E5E7EE;border-right:1px solid #E5E7EE;">
      <h1 style="margin:0;color:#fff;font-size:22px;font-weight:800;letter-spacing:-0.3px;">Votre estimation est prête ✨</h1>
      <p style="margin:8px 0 0;color:rgba(255,255,255,0.88);font-size:13px;">Personnalisée selon vos besoins exacts</p>
    </div>
    <div style="background:#fff;padding:32px;border-radius:0 0 16px 16px;border:1px solid #E5E7EE;border-top:0;">
      <p style="margin:0 0 20px;font-size:16px;line-height:1.6;">Bonjour <strong>${escapeHtml(d.name)}</strong>,</p>
      <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#3B4168;">Merci d'avoir utilisé notre estimateur. Voici votre recommandation personnalisée pour votre projet de <strong>${escapeHtml(d.serviceLabel.toLowerCase())}</strong> :</p>

      <div style="background:linear-gradient(135deg,#F0F2F8 0%,#E5E7EE 100%);border-radius:14px;padding:28px;margin:0 0 24px;text-align:center;">
        <p style="margin:0 0 4px;font-size:11px;font-weight:700;letter-spacing:1.5px;color:#5E6480;text-transform:uppercase;">Plan recommandé</p>
        <h2 style="margin:0 0 12px;font-size:30px;font-weight:800;color:#0047FF;letter-spacing:-0.5px;">${escapeHtml(d.result.plan)}</h2>
        <p style="margin:0;font-size:32px;font-weight:800;color:#0A0E27;">${escapeHtml(d.priceLabel)}</p>
        <p style="margin:14px 0 0;font-size:13px;color:#3B4168;font-style:italic;">${escapeHtml(d.result.reason)}</p>
      </div>

      ${breakdownHtml}

      ${featuresHtml ? `
      <h3 style="margin:24px 0 12px;font-size:14px;font-weight:700;color:#0A0E27;text-transform:uppercase;letter-spacing:0.5px;">Inclus dans ce plan</h3>
      <ul style="margin:0 0 24px;padding:0 0 0 20px;font-size:14px;">${featuresHtml}</ul>
      ` : ''}

      ${d.result.needsExpertReview ? `
      <div style="background:#FEF3C7;border-left:3px solid #F59E0B;border-radius:6px;padding:14px 16px;margin:0 0 24px;">
        <p style="margin:0;font-size:13px;color:#92400E;line-height:1.6;">
          📞 <strong>Projet ambitieux détecté.</strong> Un échange rapide nous permettra
          d'affiner ce chiffrage et de vous proposer un devis sur mesure adapté à votre
          contexte. Contactez-nous via le bouton ci-dessous.
        </p>
      </div>` : ''}

      <div style="background:#F0F2F8;border-radius:12px;padding:16px;margin:0 0 24px;">
        <h3 style="margin:0 0 12px;font-size:12px;font-weight:700;color:#5E6480;text-transform:uppercase;letter-spacing:0.5px;">Vos choix</h3>
        <table style="width:100%;border-collapse:collapse;">${choicesHtml}</table>
      </div>

      <div style="text-align:center;margin:32px 0 16px;">
        <a href="https://yk-groupe.com/contact/?tab=booking" style="display:inline-block;background:#0047FF;color:#fff;padding:14px 28px;border-radius:10px;font-weight:700;font-size:15px;text-decoration:none;margin:0 4px 8px;">📅 Réserver un RDV gratuit</a>
        <a href="https://yk-groupe.com/contact/" style="display:inline-block;border:2px solid #0047FF;color:#0047FF;padding:12px 26px;border-radius:10px;font-weight:700;font-size:15px;text-decoration:none;margin:0 4px 8px;background:#fff;">💬 Envoyer un message</a>
      </div>

      <p style="margin:24px 0 0;font-size:13px;color:#5E6480;line-height:1.6;text-align:center;">
        Cette estimation est indicative et basée sur la grille tarifaire publique YK Groupe.<br>
        Notre équipe vous recontacte sous 24h pour affiner votre devis selon vos besoins exacts.
      </p>
    </div>
    <div style="margin:20px 0 0;text-align:center;color:#5E6480;font-size:12px;">
      <p style="margin:0 0 6px;">
        <strong style="color:#0A0E27;">YK Groupe</strong> — Agence digitale Auvergne
      </p>
      <p style="margin:0 0 4px;">61 Rue des Martyrs, 63360 Gerzat</p>
      <p style="margin:0;">
        <a href="https://yk-groupe.com" style="color:#0047FF;text-decoration:none;font-weight:600;">yk-groupe.com</a>
        &nbsp;·&nbsp;
        <a href="mailto:contact@yk-groupe.com" style="color:#0047FF;text-decoration:none;font-weight:600;">contact@yk-groupe.com</a>
      </p>
    </div>
  </div>
</body>
</html>`;
}

function renderBreakdownHtml(r: EstimateResult, priceLabel: string): string {
  const suffix = r.isMonthly ? ' €/mois' : ' €';
  const baseRow = `<tr><td style="padding:8px 0;color:#3B4168;font-size:13px;">Forfait de base</td><td style="padding:8px 0;color:#0A0E27;font-weight:600;font-size:13px;text-align:right;">${fmt(r.basePrice)}${suffix}</td></tr>`;
  const modRows = r.modifiers
    .map((m) => `<tr><td style="padding:8px 0;color:#3B4168;font-size:13px;border-top:1px solid #E5E7EE;">${escapeHtml(m.label)}</td><td style="padding:8px 0;color:#0A0E27;font-weight:600;font-size:13px;text-align:right;border-top:1px solid #E5E7EE;">+${fmt(m.amount)}${suffix}</td></tr>`)
    .join('');
  const subtotalRow = `<tr><td style="padding:10px 0 6px;color:#0A0E27;font-weight:700;font-size:14px;border-top:2px solid #0A0E27;">Sous-total</td><td style="padding:10px 0 6px;color:#0A0E27;font-weight:700;font-size:14px;text-align:right;border-top:2px solid #0A0E27;">${fmt(r.totalRaw)}${suffix}</td></tr>`;
  const discountRow = r.discountPct > 0
    ? `<tr><td style="padding:6px 0;color:#16A34A;font-weight:700;font-size:13px;">Effort gros projet</td><td style="padding:6px 0;color:#16A34A;font-weight:700;font-size:13px;text-align:right;">−${r.discountPct} %</td></tr>`
    : '';
  const totalRow = `<tr><td style="padding:12px 0 0;color:#0047FF;font-weight:800;font-size:16px;">Total estimé</td><td style="padding:12px 0 0;color:#0047FF;font-weight:800;font-size:18px;text-align:right;">${escapeHtml(priceLabel)}</td></tr>`;

  return `
    <h3 style="margin:0 0 12px;font-size:14px;font-weight:700;color:#0A0E27;text-transform:uppercase;letter-spacing:0.5px;">Détail du calcul</h3>
    <table style="width:100%;border-collapse:collapse;margin:0 0 8px;">
      ${baseRow}
      ${modRows}
      ${subtotalRow}
      ${discountRow}
      ${totalRow}
    </table>
  `;
}

interface TeamNotifEmailData {
  name: string;
  email: string;
  phone?: string;
  serviceLabel: string;
  result: EstimateResult;
  priceLabel: string;
  message?: string;
  choices: Record<string, string>;
}

function renderTeamNotifEmail(d: TeamNotifEmailData): string {
  const choicesHtml = Object.entries(d.choices)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#5E6480;border-bottom:1px solid #E5E7EE;font-size:12px;">${escapeHtml(labelForChoice(k))}</td><td style="padding:6px 12px;color:#0A0E27;font-weight:600;border-bottom:1px solid #E5E7EE;font-size:13px;">${escapeHtml(v)}</td></tr>`)
    .join('');
  const breakdownHtml = renderBreakdownHtml(d.result, d.priceLabel);

  return `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"></head>
<body style="margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0A0E27;background:#F6F7FB;">
  <div style="max-width:600px;margin:0 auto;padding:24px;">
    <div style="background:#fff;border-radius:12px;padding:28px;border:1px solid #E5E7EE;">
      <div style="margin:0 0 20px;text-align:center;">${LOGO_HTML}</div>
      <h2 style="margin:0 0 4px;color:#0047FF;font-size:18px;">🎯 Nouveau lead — Estimateur</h2>
      <p style="margin:0 0 20px;font-size:13px;color:#5E6480;">${escapeHtml(d.serviceLabel)} → <strong>${escapeHtml(d.result.plan)}</strong> · <strong>${escapeHtml(d.priceLabel)}</strong>${d.result.discountPct > 0 ? ` (incl. -${d.result.discountPct}% effort)` : ''}${d.result.needsExpertReview ? ' · ⚠️ projet ambitieux à affiner' : ''}</p>

      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px;">
        <tr><td style="padding:8px 0;color:#5E6480;width:120px;">Nom</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(d.name)}</td></tr>
        <tr><td style="padding:8px 0;color:#5E6480;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(d.email)}" style="color:#0047FF;">${escapeHtml(d.email)}</a></td></tr>
        ${d.phone ? `<tr><td style="padding:8px 0;color:#5E6480;">Téléphone</td><td style="padding:8px 0;"><a href="tel:${escapeHtml(d.phone)}" style="color:#0047FF;">${escapeHtml(d.phone)}</a></td></tr>` : ''}
        <tr><td style="padding:8px 0;color:#5E6480;">Raison</td><td style="padding:8px 0;font-style:italic;">${escapeHtml(d.result.reason)}</td></tr>
      </table>

      ${breakdownHtml}

      <div style="background:#F0F2F8;border-radius:8px;padding:14px;margin:20px 0 16px;">
        <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:#5E6480;text-transform:uppercase;letter-spacing:0.5px;">Choix prospect</p>
        <table style="width:100%;border-collapse:collapse;">${choicesHtml}</table>
      </div>

      ${d.message ? `
      <div style="background:#FFFBEB;border-left:3px solid #F59E0B;border-radius:6px;padding:14px;margin:0 0 16px;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#92400E;text-transform:uppercase;letter-spacing:0.5px;">Message du prospect</p>
        <p style="margin:0;font-size:14px;line-height:1.5;white-space:pre-wrap;">${escapeHtml(d.message)}</p>
      </div>` : ''}

      <p style="margin:20px 0 0;font-size:12px;color:#5E6480;text-align:center;">Lead capturé via l'estimateur — répondre sous 24h pour conversion optimale.</p>
    </div>
  </div>
</body></html>`;
}
