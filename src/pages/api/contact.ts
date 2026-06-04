export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { Resend } from 'resend';
import { checkOrigin, checkRateLimit, escapeHtml } from '@lib/security';
import { logger } from '@lib/logger';
import { notifyLead } from '@lib/notify-webhook';

const ContactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().regex(/^(?:\+?[\d\s\-().]{7,20})?$/).refine(
    (v) => !v || /\d{4,}/.test(v.replace(/\D/g, '')),
    'Numéro invalide'
  ).optional(),
  subject: z.string().max(100).optional(),
  message: z.string().min(20).max(3000),
  turnstile: z.string().optional(),
  hp_website: z.string().optional(),
});

async function verifyTurnstile(token: string, secret: string): Promise<boolean> {
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    });
    const data = (await res.json()) as { success: boolean };
    return data.success;
  } catch {
    return false;
  }
}

export const POST: APIRoute = async ({ request, locals }) => {
  const t0 = performance.now();
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  const env = locals.runtime?.env;

  // CSRF : vérification de l'origine
  if (!checkOrigin(request)) {
    return json({ error: 'Origine non autorisée' }, 403);
  }

  // Rate limiting : 5 messages / heure / IP
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowed = await checkRateLimit({
    kv: env?.RATE_LIMIT,
    ip,
    key: 'contact',
    limit: 5,
    windowSeconds: 3600,
  });
  if (!allowed) {
    return json({ error: 'Trop de messages envoyés. Veuillez réessayer dans une heure.' }, 429);
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    return json({ error: 'Content-Type invalide' }, 400);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'JSON invalide' }, 400);
  }

  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) {
    return json({ error: 'Champs invalides', details: parsed.error.flatten() }, 422);
  }

  const { name, email, phone, subject, message, turnstile, hp_website } = parsed.data;

  // Honeypot : si rempli → bot. Répondre 200 pour ne pas alerter le bot.
  if (hp_website && hp_website.trim().length > 0) {
    return json({ success: true, message: 'Message envoyé.' });
  }

  // Vérification Turnstile — si secret configuré, le token est obligatoire
  const turnstileSecret = env?.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!turnstile) {
      return json({ error: 'Validation anti-spam requise. Veuillez réessayer.' }, 422);
    }
    const valid = await verifyTurnstile(turnstile, turnstileSecret);
    if (!valid) {
      return json({ error: 'Validation anti-spam échouée. Veuillez réessayer.' }, 422);
    }
  }

  // Envoi email via Resend
  const resendKey = env?.RESEND_API_KEY;
  const emailFrom =
    env?.CONTACT_EMAIL_FROM ??
    import.meta.env.CONTACT_EMAIL_FROM ??
    'no-reply@yk-groupe.com';
  const emailTo =
    env?.CONTACT_EMAIL_TO ??
    import.meta.env.CONTACT_EMAIL_TO ??
    'contact@yk-groupe.com';

  if (resendKey) {
    const resend = new Resend(resendKey);
    const subjectLine = subject
      ? `[YK Groupe] ${subject} — ${name}`
      : `[YK Groupe] Nouveau message de ${name}`;

    const { error } = await resend.emails.send({
      from: emailFrom,
      to: emailTo,
      replyTo: email,
      subject: subjectLine,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
          <h2 style="color:#0047FF">Nouveau message de contact</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;font-weight:bold;width:120px">Nom :</td><td>${escapeHtml(name)}</td></tr>
            <tr><td style="padding:8px 0;font-weight:bold">Email :</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
            ${phone ? `<tr><td style="padding:8px 0;font-weight:bold">Téléphone :</td><td>${escapeHtml(phone)}</td></tr>` : ''}
            ${subject ? `<tr><td style="padding:8px 0;font-weight:bold">Sujet :</td><td>${escapeHtml(subject)}</td></tr>` : ''}
          </table>
          <hr style="margin:16px 0;border-color:#eee"/>
          <h3>Message :</h3>
          <p style="white-space:pre-wrap;color:#333">${escapeHtml(message)}</p>
          <hr style="margin:16px 0;border-color:#eee"/>
          <p style="font-size:12px;color:#999">Message reçu depuis yk-groupe.com/contact/</p>
        </div>
      `,
    });

    if (error) {
      logger.error('contact_resend_error', { error: JSON.stringify(error), ip });
      return json({ error: "Erreur d'envoi. Veuillez réessayer ou nous contacter par téléphone." }, 500);
    }

    // Confirmation à l'utilisateur
    try {
      await resend.emails.send({
        from: emailFrom,
        to: email,
        replyTo: emailTo,
        subject: '✅ Message reçu — YK Groupe vous répond sous 24h',
        html: `
<div style="font-family:'Montserrat Variable','Montserrat',system-ui,sans-serif;max-width:600px;margin:0 auto;background:#07080D;color:#F4F5FA;padding:40px 32px;border-radius:16px;border:1px solid #22253A">
  <div style="text-align:center;margin-bottom:32px">
    <img src="${import.meta.env.PUBLIC_SITE_URL ?? 'https://yk-groupe.com'}/images/logo-yk-groupe-white.svg" alt="YK Groupe" height="56" style="display:block;margin:0 auto"/>
  </div>
  <h2 style="color:#0047FF;font-size:20px;margin:0 0 8px">Message bien reçu ✅</h2>
  <p style="color:#C9CCE0;font-size:14px;line-height:1.7;margin:0 0 24px">
    Bonjour ${escapeHtml(name)},<br/><br/>
    Merci pour votre message. Notre équipe reviendra vers vous <strong style="color:#F4F5FA">sous 24h</strong> (jours ouvrés).
  </p>
  <div style="background:#101119;border:1px solid #22253A;border-radius:12px;padding:18px 20px;margin-bottom:24px">
    <p style="margin:0 0 6px;color:#8A8FAA;font-size:12px;text-transform:uppercase;letter-spacing:1px">Votre message</p>
    <p style="margin:0;color:#C9CCE0;font-size:14px;white-space:pre-wrap">${escapeHtml(message)}</p>
  </div>
  <p style="color:#8A8FAA;font-size:13px;line-height:1.6;margin:0 0 24px">
    En attendant, vous pouvez consulter nos réalisations ou nous appeler directement :<br/>
    <a href="tel:+33635061066" style="color:#0047FF">06 35 06 10 66</a>
  </p>
  <hr style="border:none;border-top:1px solid #22253A;margin:24px 0"/>
  <p style="font-size:12px;color:#8A8FAA;text-align:center;margin:0">
    YK Groupe · Agence digitale · Gerzat / Clermont-Ferrand<br/>
    <a href="${import.meta.env.PUBLIC_SITE_URL ?? 'https://yk-groupe.com'}" style="color:#8A8FAA">yk-groupe.com</a>
  </p>
</div>`,
      });
    } catch (confirmErr) {
      logger.warn('contact_confirmation_email_failed', { error: String(confirmErr) });
    }
  } else {
    logger.warn('contact_resend_not_configured', { ip });
  }

  // Notif n8n (automatisation 01 — Telegram + CRM Sheet) : fire-and-forget.
  await notifyLead(locals, {
    type: 'contact',
    name,
    email,
    phone: phone || undefined,
    service: subject || undefined,
    message,
    page: request.headers.get('Referer') || undefined,
  });

  logger.info('contact_sent', { ip, durationMs: Math.round(performance.now() - t0) });
  return json({ success: true, message: 'Message envoyé. On vous répondra sous 24h.' });
};
