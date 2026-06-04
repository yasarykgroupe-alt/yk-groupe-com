export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { Resend } from 'resend';
import { getDb } from '@lib/db';
import { logger } from '@lib/logger';
import { notifyLead } from '@lib/notify-webhook';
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
  lead_source: z.string().trim().max(100).optional().or(z.literal('')),
  utm_campaign: z.string().trim().max(100).optional().or(z.literal('')),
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

  // Turnstile — si secret configuré côté serveur, le token est OBLIGATOIRE.
  // Pattern aligné sur /api/contact (fail-closed : pas de bypass si Turnstile
  // est censé être actif). Fail-open uniquement en dev local sans secret.
  const turnstileSecret = env?.TURNSTILE_SECRET_KEY ?? import.meta.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!data.turnstile) {
      return json({ error: 'Validation anti-spam requise. Veuillez réessayer.' }, 422);
    }
    const verified = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret: turnstileSecret, response: data.turnstile }),
    })
      .then((r) => r.json() as Promise<{ success: boolean }>)
      .catch(() => ({ success: false }));
    if (!verified.success) return json({ error: 'Validation anti-spam échouée. Veuillez réessayer.' }, 422);
  }

  // Attribution — read server-side Referer header + client-sent UTM params
  const referrerUrl = request.headers.get('Referer') ?? null;
  const leadSource = data.lead_source || (referrerUrl && !referrerUrl.includes('yk-groupe.com') ? 'referral' : 'direct');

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
  let leadSaved = false;
  let leadError: string | undefined;
  try {
    await db
      .prepare(
        `INSERT INTO estimator_leads
           (email, name, phone, service, choices_json, recommended_plan,
            recommended_price, total_raw, total_final, discount_pct, is_monthly,
            breakdown_json, message, lead_source, referrer_url, utm_campaign)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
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
        data.message || null,
        leadSource || null,
        referrerUrl || null,
        data.utm_campaign || null
      )
      .run();
    // Pour un INSERT standard (non INSERT OR IGNORE), si .run() ne throw pas
    // → la ligne a été insérée. meta.changes peut être undefined sur certaines
    // versions de D1 preview, d'où l'absence de vérification > 0.
    leadSaved = true;
    logger.info('estimator_lead_saved', { email: data.email, service });
  } catch (e) {
    leadError = e instanceof Error ? e.message : String(e);
    logger.error('estimator_lead_insert_error', {
      error: leadError,
      email: data.email,
      service,
      hint: 'Vérifiez que /api/admin/init-db a été exécuté (avec ALLOW_DB_INIT_IN_PROD=1 en prod) pour créer la table estimator_leads',
    });
  }

  // Notif n8n (automatisation 01 — Telegram + CRM Sheet) : fire-and-forget.
  await notifyLead(locals, {
    type: 'estimator',
    name: formattedName,
    email: data.email,
    phone: data.phone || undefined,
    service: SERVICE_LABELS[service],
    message: data.message || undefined,
    lead_source: leadSource || undefined,
    utm_campaign: data.utm_campaign || undefined,
    page: referrerUrl || undefined,
  });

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

  // 6. Réponse — leadSaved/leadError permettent au dashboard de diagnostiquer
  // les problèmes d'insertion (table manquante, contrainte…) sans avoir accès
  // aux logs Cloudflare.
  return json({
    ok: true,
    leadSaved,
    ...(leadError ? { leadError } : {}),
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

// ─────────────────────────────────────────────────────────────────────────────
//  Templates emails YK Groupe — niveau premium agence
//
//  Architecture :
//   - Tables nested (compatibilité Outlook desktop, Yahoo, Outlook.com)
//   - <style> head pour media queries (mobile + dark mode)
//   - Inline styles fallback pour clients qui strippent les <style>
//   - 2 logos (light/dark) avec switch via CSS — supporte Apple Mail,
//     Outlook.com (data-ogsc), iOS Mail. Gmail force light mode (acceptable).
//   - Preheader (preview list email) pour accroche immédiate
//   - Bulletproof CTA buttons (pattern <table><td><a>)
//
//  Couleurs adaptables :
//    Light : bg #F6F7FB · card #FFFFFF · text #0A0E27 · accent #0047FF
//    Dark  : bg #0A0E27 · card #161B33 · text #FFFFFF · accent #4F8AFF
// ─────────────────────────────────────────────────────────────────────────────

const FONT_STACK = `-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif`;

const EMAIL_STYLES = `
/* Reset email clients */
body { margin: 0 !important; padding: 0 !important; width: 100% !important; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; border-collapse: collapse !important; }
img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; max-width: 100%; }
a { text-decoration: none; }

/* ═══ MOBILE (<= 600px) ═══ */
@media only screen and (max-width: 600px) {
  .yk-container { width: 100% !important; max-width: 100% !important; }
  .yk-card-padding { padding: 24px 20px !important; }
  .yk-hero-padding { padding: 28px 20px !important; }
  .yk-plan-padding { padding: 26px 18px !important; }
  .yk-h1 { font-size: 22px !important; line-height: 1.25 !important; }
  .yk-h2 { font-size: 14px !important; }
  .yk-plan-name { font-size: 26px !important; }
  .yk-plan-price { font-size: 30px !important; }
  .yk-body-text { font-size: 14px !important; }
  .yk-small-text { font-size: 13px !important; }
  .yk-cta-button { width: auto !important; display: block !important; margin: 0 auto 10px !important; padding: 14px 22px !important; font-size: 14px !important; }
  .yk-bd-label, .yk-bd-amount { font-size: 13px !important; }
  .yk-bd-total { font-size: 15px !important; }
  .yk-bd-total-amount { font-size: 17px !important; }
  .yk-trust-strip { font-size: 11px !important; }
  .yk-trust-strip strong { display: inline; }
  .yk-logo-img { height: 48px !important; }
}

/* ═══ DARK MODE (Apple Mail, iOS, Yahoo) ═══ */
@media (prefers-color-scheme: dark) {
  .yk-body-bg { background: #0A0E27 !important; }
  /* Header logo : reste en bleu brand — Gmail dark n'inverse pas les couleurs
     saturées, donc bg + logo white restent stables peu importe le thème. */
  /* Cards content (sous le hero) : passent en sombre */
  .yk-card-bg { background: #161B33 !important; border-color: #1F2541 !important; }
  .yk-card-bottom { background: #161B33 !important; border-color: #1F2541 !important; }
  .yk-text-primary, .yk-text-primary strong { color: #FFFFFF !important; }
  .yk-text-secondary { color: #D1D5DB !important; }
  .yk-text-muted { color: #94A3B8 !important; }
  .yk-text-accent { color: #4F8AFF !important; }
  .yk-plan-card { background: #1F2541 !important; }
  .yk-bd-divider { border-color: #2A2E48 !important; }
  .yk-bd-mod-row { border-color: #2A2E48 !important; }
  .yk-bd-subtotal { border-color: #FFFFFF !important; color: #FFFFFF !important; }
  .yk-choices-bg { background: #1F2541 !important; }
  .yk-choices-row td { border-color: #2A2E48 !important; }
  .yk-choices-key { color: #94A3B8 !important; }
  .yk-choices-val { color: #FFFFFF !important; }
  .yk-feature-item { color: #D1D5DB !important; }
  .yk-secondary-cta { background: #161B33 !important; border-color: #4F8AFF !important; color: #4F8AFF !important; }
  .yk-secondary-cta a { color: #4F8AFF !important; }
  .yk-trust-strip { color: #94A3B8 !important; border-color: #2A2E48 !important; }
  .yk-footer-text { color: #94A3B8 !important; }
  .yk-footer-strong { color: #FFFFFF !important; }
  .yk-footer-link { color: #4F8AFF !important; }
  .yk-warning-card { background: #2D2410 !important; border-color: #92400E !important; }
  .yk-warning-text { color: #FCD34D !important; }
  .yk-discount-text { color: #34D399 !important; }
  .yk-bd-total-text { color: #4F8AFF !important; }
}

/* ═══ Outlook.com / Hotmail dark mode (selector data-ogsc) ═══ */
[data-ogsc] .yk-body-bg { background: #0A0E27 !important; }
[data-ogsc] .yk-card-bg, [data-ogsc] .yk-card-bottom { background: #161B33 !important; border-color: #1F2541 !important; }
[data-ogsc] .yk-text-primary, [data-ogsc] .yk-text-primary strong { color: #FFFFFF !important; }
[data-ogsc] .yk-text-secondary { color: #D1D5DB !important; }
[data-ogsc] .yk-text-muted { color: #94A3B8 !important; }
[data-ogsc] .yk-plan-card { background: #1F2541 !important; }
[data-ogsc] .yk-choices-bg { background: #1F2541 !important; }
[data-ogsc] .yk-trust-strip, [data-ogsc] .yk-footer-text { color: #94A3B8 !important; }
`;

function logoBlock(): string {
  // Logo white SVG sur fond brand accent (#0047FF). Cette approche est utilisée
  // par les newsletters premium (Stripe, Linear, Notion…) pour garantir le
  // rendu universel cross-client. Gmail dark mode N'INVERSE PAS les couleurs
  // déjà saturées comme le bleu brand → le fond reste bleu, le logo white
  // reste lisible peu importe le thème système. Plus simple, plus robuste,
  // plus cohérent avec le hero gradient bleu qui suit.
  return `<img class="yk-logo-img"
     src="https://yk-groupe.com/images/logo-yk-groupe-white.svg"
     alt="YK Groupe — Agence digitale Auvergne"
     width="180" height="56"
     style="display:inline-block;border:0;outline:none;text-decoration:none;height:56px;width:auto;max-width:180px;"/>`;
}

function bulletproofCta(href: string, label: string, primary: boolean): string {
  // Bulletproof button : table>td>a — fonctionne dans Outlook desktop + tous
  // les autres clients. Border + background gérés par td et class.
  if (primary) {
    return `
<table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto;">
  <tr><td bgcolor="#0047FF" align="center" style="border-radius:10px;background:#0047FF;mso-padding-alt:0;">
    <a href="${href}" target="_blank" class="yk-cta-button"
       style="display:inline-block;padding:16px 30px;color:#FFFFFF;font-weight:700;font-size:15px;text-decoration:none;font-family:${FONT_STACK};border-radius:10px;mso-padding-alt:16px 30px;line-height:1;">${label}</a>
  </td></tr>
</table>`;
  }
  return `
<table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto;">
  <tr><td bgcolor="#FFFFFF" align="center" class="yk-secondary-cta" style="border:2px solid #0047FF;border-radius:10px;background:#FFFFFF;mso-padding-alt:0;">
    <a href="${href}" target="_blank" class="yk-cta-button"
       style="display:inline-block;padding:14px 28px;color:#0047FF;font-weight:700;font-size:15px;text-decoration:none;font-family:${FONT_STACK};border-radius:10px;mso-padding-alt:14px 28px;line-height:1;">${label}</a>
  </td></tr>
</table>`;
}

function renderProspectEmail(d: ProspectEmailData): string {
  const breakdownHtml = renderBreakdownHtml(d.result, d.priceLabel);
  const featuresHtml = d.features
    .map((f) => `<tr><td style="padding:8px 0;font-family:${FONT_STACK};">
      <table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr>
        <td valign="top" style="padding-right:12px;line-height:1;"><span style="display:inline-block;width:18px;height:18px;background:#0047FF;border-radius:50%;color:#FFFFFF;font-size:11px;font-weight:900;text-align:center;line-height:18px;">✓</span></td>
        <td valign="middle" class="yk-text-secondary yk-feature-item" style="color:#3B4168;font-size:14px;line-height:1.5;">${escapeHtml(f)}</td>
      </tr></table>
    </td></tr>`)
    .join('');
  const choicesHtml = Object.entries(d.choices)
    .map(([k, v]) => `<tr class="yk-choices-row">
      <td class="yk-choices-key" style="padding:9px 14px;color:#5E6480;border-bottom:1px solid #E5E7EE;font-size:12px;font-family:${FONT_STACK};">${escapeHtml(labelForChoice(k))}</td>
      <td class="yk-choices-val" style="padding:9px 14px;color:#0A0E27;font-weight:600;border-bottom:1px solid #E5E7EE;font-size:13px;font-family:${FONT_STACK};text-align:right;">${escapeHtml(v)}</td>
    </tr>`).join('');

  // Preheader : 1ère ligne de preview dans la liste mails
  const preheader = `Votre estimation ${d.serviceLabel.toLowerCase()} — ${d.priceLabel} (plan ${d.result.plan}). Récap détaillé inclus.`;

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="fr">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta http-equiv="X-UA-Compatible" content="IE=edge"/>
<meta name="x-apple-disable-message-reformatting"/>
<meta name="color-scheme" content="light dark"/>
<meta name="supported-color-schemes" content="light dark"/>
<title>Votre estimation YK Groupe</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<style type="text/css">${EMAIL_STYLES}</style>
</head>
<body class="yk-body-bg" style="margin:0;padding:0;width:100%;background:#F6F7FB;font-family:${FONT_STACK};color:#0A0E27;">

<!-- Preheader (preview list, hidden visuellement) -->
<div style="display:none;font-size:1px;color:#F6F7FB;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">${escapeHtml(preheader)}</div>

<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" class="yk-body-bg" style="background:#F6F7FB;">
  <tr><td align="center" style="padding:32px 16px;">

    <table role="presentation" border="0" cellpadding="0" cellspacing="0" class="yk-container" width="600" style="width:600px;max-width:600px;">

      <!-- Header logo sur fond brand bleu (#0047FF) — solution standard utilisée
           par les newsletters premium pour garantir un rendu universel.
           Gmail dark n'inverse pas les couleurs saturées brand → bg + logo
           white restent stables sur tous les clients, tous les thèmes.
           Continuité visuelle directe avec le hero gradient bleu qui suit. -->
      <tr><td bgcolor="#0047FF" style="background-color:#0047FF;border-radius:16px 16px 0 0;padding:32px 32px 24px;text-align:center;line-height:0;">
        ${logoBlock()}
      </td></tr>

      <!-- Hero gradient -->
      <tr><td class="yk-hero-padding" style="background:#0047FF;background:linear-gradient(135deg,#0047FF 0%,#1d4ed8 100%);padding:36px 32px;text-align:center;">
        <h1 class="yk-h1" style="margin:0;color:#FFFFFF;font-size:26px;font-weight:800;font-family:${FONT_STACK};line-height:1.2;letter-spacing:-0.4px;">Votre estimation est prête</h1>
        <p class="yk-small-text" style="margin:10px 0 0;color:#DBE5FF;font-size:14px;font-family:${FONT_STACK};line-height:1.5;">Préparée selon vos besoins exacts</p>
      </td></tr>

      <!-- Body -->
      <tr><td class="yk-card-bottom yk-card-padding" style="background:#FFFFFF;border-radius:0 0 16px 16px;border:1px solid #E5E7EE;border-top:0;padding:36px 36px 32px;font-family:${FONT_STACK};">

        <!-- Greeting -->
        <p class="yk-text-primary yk-body-text" style="margin:0 0 16px;color:#0A0E27;font-size:16px;line-height:1.6;font-family:${FONT_STACK};">Bonjour <strong>${escapeHtml(d.name)}</strong>,</p>
        <p class="yk-text-secondary yk-body-text" style="margin:0 0 28px;color:#3B4168;font-size:15px;line-height:1.65;font-family:${FONT_STACK};">Merci d'avoir utilisé notre estimateur. Voici votre recommandation personnalisée pour votre projet de <strong style="color:#0A0E27;" class="yk-text-primary">${escapeHtml(d.serviceLabel.toLowerCase())}</strong>.</p>

        <!-- Plan recommandé (carte hero) -->
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" class="yk-plan-card" style="background:#F0F2F8;border-radius:14px;margin:0 0 28px;">
          <tr><td class="yk-plan-padding" style="padding:32px 24px;text-align:center;">
            <p class="yk-text-muted" style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.5px;color:#5E6480;text-transform:uppercase;font-family:${FONT_STACK};">Plan recommandé</p>
            <h2 class="yk-plan-name yk-text-accent" style="margin:0 0 14px;font-size:32px;font-weight:800;color:#0047FF;letter-spacing:-0.6px;line-height:1.1;font-family:${FONT_STACK};">${escapeHtml(d.result.plan)}</h2>
            <p class="yk-plan-price yk-text-primary" style="margin:0;font-size:36px;font-weight:800;color:#0A0E27;letter-spacing:-0.5px;line-height:1.1;font-family:${FONT_STACK};">${escapeHtml(d.priceLabel)}</p>
            <p class="yk-text-secondary yk-small-text" style="margin:14px 0 0;font-size:14px;color:#3B4168;font-style:italic;line-height:1.5;font-family:${FONT_STACK};">${escapeHtml(d.result.reason)}</p>
          </td></tr>
        </table>

        ${breakdownHtml}

        ${featuresHtml ? `
        <h3 class="yk-h2 yk-text-primary" style="margin:32px 0 12px;font-size:14px;font-weight:700;color:#0A0E27;text-transform:uppercase;letter-spacing:0.6px;font-family:${FONT_STACK};">Inclus dans ce plan</h3>
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin:0 0 24px;">${featuresHtml}</table>
        ` : ''}

        ${d.result.needsExpertReview ? `
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" class="yk-warning-card" style="background:#FEF3C7;border-radius:8px;margin:0 0 24px;">
          <tr><td style="padding:16px 18px;border-left:4px solid #F59E0B;border-radius:8px;">
            <p class="yk-warning-text" style="margin:0;font-size:13px;color:#92400E;line-height:1.6;font-family:${FONT_STACK};">
              📞 <strong>Projet ambitieux détecté.</strong> Un échange rapide nous permettra d'affiner ce chiffrage et de vous proposer un devis sur mesure adapté à votre contexte.
            </p>
          </td></tr>
        </table>` : ''}

        <!-- Vos choix -->
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" class="yk-choices-bg" style="background:#F0F2F8;border-radius:12px;margin:0 0 28px;">
          <tr><td style="padding:18px 16px 8px;">
            <h3 class="yk-text-muted" style="margin:0 0 12px;font-size:12px;font-weight:700;color:#5E6480;text-transform:uppercase;letter-spacing:0.6px;font-family:${FONT_STACK};">Vos choix</h3>
            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${choicesHtml}</table>
          </td></tr>
        </table>

        <!-- CTAs Bulletproof -->
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
          <tr><td align="center" style="padding:8px 0 12px;">
            ${bulletproofCta('https://yk-groupe.com/contact/?tab=booking', '📅 Réserver un RDV gratuit', true)}
          </td></tr>
          <tr><td align="center" style="padding:0 0 4px;">
            ${bulletproofCta('https://yk-groupe.com/contact/', '💬 Envoyer un message', false)}
          </td></tr>
        </table>

        <!-- Trust strip -->
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
          <tr><td align="center" class="yk-trust-strip" style="padding:24px 0 4px;border-top:1px solid #E5E7EE;margin-top:24px;font-family:${FONT_STACK};font-size:12px;color:#5E6480;line-height:1.6;">
            <strong style="color:#0A0E27;" class="yk-text-primary">150+ clients accompagnés</strong> &middot;
            <strong style="color:#0A0E27;" class="yk-text-primary">Devis ferme sous 24h</strong> &middot;
            <strong style="color:#0A0E27;" class="yk-text-primary">Local Auvergne</strong>
          </td></tr>
        </table>

        <!-- Note bas -->
        <p class="yk-text-muted" style="margin:18px 0 0;font-size:12px;color:#5E6480;line-height:1.6;text-align:center;font-family:${FONT_STACK};">
          Cette estimation est indicative et basée sur la grille tarifaire publique YK Groupe.<br/>
          Notre équipe vous recontacte sous 24h pour affiner votre devis selon vos besoins exacts.
        </p>

      </td></tr>

      <!-- Footer -->
      <tr><td align="center" class="yk-footer-text" style="padding:24px 16px 0;color:#5E6480;font-size:12px;line-height:1.6;font-family:${FONT_STACK};">
        <p style="margin:0 0 6px;">
          <strong class="yk-footer-strong" style="color:#0A0E27;">YK Groupe</strong> — Agence digitale Auvergne
        </p>
        <p style="margin:0 0 4px;">61 Rue des Martyrs, 63360 Gerzat</p>
        <p style="margin:0;">
          <a href="https://yk-groupe.com" class="yk-footer-link" style="color:#0047FF;text-decoration:none;font-weight:600;">yk-groupe.com</a>
          &nbsp;&middot;&nbsp;
          <a href="mailto:contact@yk-groupe.com" class="yk-footer-link" style="color:#0047FF;text-decoration:none;font-weight:600;">contact@yk-groupe.com</a>
        </p>
      </td></tr>

    </table>

  </td></tr>
</table>

</body>
</html>`;
}

function renderBreakdownHtml(r: EstimateResult, priceLabel: string): string {
  const suffix = r.isMonthly ? ' €/mois' : ' €';
  const baseRow = `<tr>
    <td class="yk-bd-label yk-text-secondary" style="padding:10px 0;color:#3B4168;font-size:13px;font-family:${FONT_STACK};">Forfait de base</td>
    <td class="yk-bd-amount yk-text-primary" style="padding:10px 0;color:#0A0E27;font-weight:700;font-size:13px;text-align:right;font-family:${FONT_STACK};white-space:nowrap;">${fmt(r.basePrice)}${suffix}</td>
  </tr>`;
  const modRows = r.modifiers
    .map((m) => `<tr class="yk-bd-mod-row">
      <td class="yk-bd-label yk-text-secondary" style="padding:10px 0;color:#3B4168;font-size:13px;border-top:1px solid #E5E7EE;font-family:${FONT_STACK};">${escapeHtml(m.label)}</td>
      <td class="yk-bd-amount yk-text-primary" style="padding:10px 0;color:#0A0E27;font-weight:700;font-size:13px;text-align:right;border-top:1px solid #E5E7EE;font-family:${FONT_STACK};white-space:nowrap;">+${fmt(m.amount)}${suffix}</td>
    </tr>`).join('');
  const subtotalRow = `<tr>
    <td class="yk-bd-subtotal" style="padding:14px 0 8px;color:#0A0E27;font-weight:700;font-size:14px;border-top:2px solid #0A0E27;font-family:${FONT_STACK};">Sous-total</td>
    <td class="yk-bd-subtotal yk-bd-amount" style="padding:14px 0 8px;color:#0A0E27;font-weight:700;font-size:14px;text-align:right;border-top:2px solid #0A0E27;font-family:${FONT_STACK};white-space:nowrap;">${fmt(r.totalRaw)}${suffix}</td>
  </tr>`;
  const discountRow = r.discountPct > 0
    ? `<tr>
        <td class="yk-discount-text" style="padding:8px 0;color:#16A34A;font-weight:700;font-size:13px;font-family:${FONT_STACK};">Effort gros projet</td>
        <td class="yk-discount-text yk-bd-amount" style="padding:8px 0;color:#16A34A;font-weight:700;font-size:13px;text-align:right;font-family:${FONT_STACK};white-space:nowrap;">−${r.discountPct} %</td>
      </tr>`
    : '';
  const totalRow = `<tr>
    <td class="yk-bd-total yk-bd-total-text yk-text-accent" style="padding:14px 0 0;color:#0047FF;font-weight:800;font-size:16px;font-family:${FONT_STACK};">Total estimé</td>
    <td class="yk-bd-total-amount yk-bd-total-text yk-text-accent yk-bd-amount" style="padding:14px 0 0;color:#0047FF;font-weight:800;font-size:19px;text-align:right;font-family:${FONT_STACK};white-space:nowrap;">${escapeHtml(priceLabel)}</td>
  </tr>`;

  return `
    <h3 class="yk-h2 yk-text-primary" style="margin:0 0 12px;font-size:14px;font-weight:700;color:#0A0E27;text-transform:uppercase;letter-spacing:0.6px;font-family:${FONT_STACK};">Détail du calcul</h3>
    <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin:0 0 8px;">
      ${baseRow}${modRows}${subtotalRow}${discountRow}${totalRow}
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
    .map(([k, v]) => `<tr class="yk-choices-row">
      <td class="yk-choices-key" style="padding:9px 14px;color:#5E6480;border-bottom:1px solid #E5E7EE;font-size:12px;font-family:${FONT_STACK};">${escapeHtml(labelForChoice(k))}</td>
      <td class="yk-choices-val" style="padding:9px 14px;color:#0A0E27;font-weight:600;border-bottom:1px solid #E5E7EE;font-size:13px;font-family:${FONT_STACK};text-align:right;">${escapeHtml(v)}</td>
    </tr>`).join('');
  const breakdownHtml = renderBreakdownHtml(d.result, d.priceLabel);

  const preheader = `${d.serviceLabel} → ${d.result.plan} (${d.priceLabel}) · ${d.name}${d.result.needsExpertReview ? ' · projet ambitieux' : ''}`;

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="fr">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="x-apple-disable-message-reformatting"/>
<meta name="color-scheme" content="light dark"/>
<meta name="supported-color-schemes" content="light dark"/>
<title>Nouveau lead estimateur</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<style type="text/css">${EMAIL_STYLES}</style>
</head>
<body class="yk-body-bg" style="margin:0;padding:0;width:100%;background:#F6F7FB;font-family:${FONT_STACK};color:#0A0E27;">

<div style="display:none;font-size:1px;color:#F6F7FB;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">${escapeHtml(preheader)}</div>

<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" class="yk-body-bg" style="background:#F6F7FB;">
  <tr><td align="center" style="padding:24px 16px;">

    <table role="presentation" border="0" cellpadding="0" cellspacing="0" class="yk-container" width="600" style="width:600px;max-width:600px;">

      <!-- Header logo compact sur fond brand bleu (universel cross-client) -->
      <tr><td bgcolor="#0047FF" style="background-color:#0047FF;border-radius:14px 14px 0 0;padding:24px 28px 20px;text-align:center;line-height:0;">
        ${logoBlock()}
      </td></tr>

      <!-- Body lead -->
      <tr><td class="yk-card-bottom yk-card-padding" style="background:#FFFFFF;border-radius:0 0 14px 14px;border:1px solid #E5E7EE;border-top:0;padding:28px 32px 28px;font-family:${FONT_STACK};">

        <!-- Badge + titre -->
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin:0 0 6px;">
          <tr><td>
            <span class="yk-text-accent" style="display:inline-block;padding:5px 12px;background:#0047FF;background:rgba(0,71,255,0.10);border-radius:999px;color:#0047FF;font-size:11px;font-weight:800;letter-spacing:0.6px;text-transform:uppercase;font-family:${FONT_STACK};">🎯 Nouveau lead estimateur</span>
          </td></tr>
        </table>
        <h2 class="yk-text-primary" style="margin:10px 0 6px;color:#0A0E27;font-size:20px;font-weight:800;line-height:1.25;font-family:${FONT_STACK};">${escapeHtml(d.serviceLabel)} &rarr; <span class="yk-text-accent" style="color:#0047FF;">${escapeHtml(d.result.plan)}</span></h2>
        <p class="yk-text-muted" style="margin:0 0 22px;color:#5E6480;font-size:13px;font-family:${FONT_STACK};">
          <strong class="yk-text-primary" style="color:#0A0E27;">${escapeHtml(d.priceLabel)}</strong>${d.result.discountPct > 0 ? ` <span style="opacity:0.75;">(incl. -${d.result.discountPct}% effort)</span>` : ''}${d.result.needsExpertReview ? ' &middot; <span style="color:#92400E;" class="yk-warning-text">⚠️ projet ambitieux</span>' : ''}
        </p>

        <!-- Coordonnées -->
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin:0 0 22px;">
          <tr><td class="yk-text-muted" style="padding:8px 0;color:#5E6480;width:100px;font-size:13px;font-family:${FONT_STACK};">Nom</td><td class="yk-text-primary" style="padding:8px 0;font-weight:600;color:#0A0E27;font-size:14px;font-family:${FONT_STACK};">${escapeHtml(d.name)}</td></tr>
          <tr><td class="yk-text-muted" style="padding:8px 0;color:#5E6480;font-size:13px;font-family:${FONT_STACK};">Email</td><td style="padding:8px 0;font-size:14px;font-family:${FONT_STACK};"><a href="mailto:${escapeHtml(d.email)}" class="yk-footer-link" style="color:#0047FF;text-decoration:none;font-weight:600;">${escapeHtml(d.email)}</a></td></tr>
          ${d.phone ? `<tr><td class="yk-text-muted" style="padding:8px 0;color:#5E6480;font-size:13px;font-family:${FONT_STACK};">Téléphone</td><td style="padding:8px 0;font-size:14px;font-family:${FONT_STACK};"><a href="tel:${escapeHtml(d.phone)}" class="yk-footer-link" style="color:#0047FF;text-decoration:none;font-weight:600;">${escapeHtml(d.phone)}</a></td></tr>` : ''}
          <tr><td class="yk-text-muted" style="padding:8px 0;color:#5E6480;font-size:13px;font-family:${FONT_STACK};vertical-align:top;">Raison</td><td class="yk-text-secondary" style="padding:8px 0;font-style:italic;color:#3B4168;font-size:13px;font-family:${FONT_STACK};line-height:1.5;">${escapeHtml(d.result.reason)}</td></tr>
        </table>

        ${breakdownHtml}

        <!-- Choix prospect -->
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" class="yk-choices-bg" style="background:#F0F2F8;border-radius:10px;margin:24px 0 16px;">
          <tr><td style="padding:14px 14px 4px;">
            <h3 class="yk-text-muted" style="margin:0 0 8px;font-size:11px;font-weight:700;color:#5E6480;text-transform:uppercase;letter-spacing:0.6px;font-family:${FONT_STACK};">Choix prospect</h3>
            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${choicesHtml}</table>
          </td></tr>
        </table>

        ${d.message ? `
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" class="yk-warning-card" style="background:#FFFBEB;border-radius:8px;margin:0 0 16px;">
          <tr><td style="padding:14px 16px;border-left:3px solid #F59E0B;border-radius:8px;">
            <p class="yk-warning-text" style="margin:0 0 6px;font-size:11px;font-weight:700;color:#92400E;text-transform:uppercase;letter-spacing:0.5px;font-family:${FONT_STACK};">Message du prospect</p>
            <p class="yk-text-primary" style="margin:0;font-size:14px;color:#0A0E27;line-height:1.5;white-space:pre-wrap;font-family:${FONT_STACK};">${escapeHtml(d.message)}</p>
          </td></tr>
        </table>` : ''}

        <p class="yk-text-muted" style="margin:18px 0 0;font-size:12px;color:#5E6480;text-align:center;font-family:${FONT_STACK};">Lead capturé via l'estimateur — répondre sous 24h pour conversion optimale.</p>

      </td></tr>

    </table>

  </td></tr>
</table>

</body>
</html>`;
}

