export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { Resend } from 'resend';
import { checkOrigin, checkRateLimit, escapeHtml } from '@lib/security';

const ContactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().regex(/^[+\d\s\-().]{0,20}$/).optional(),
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
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  // CSRF : vérification de l'origine
  if (!checkOrigin(request)) {
    return json({ error: 'Origine non autorisée' }, 403);
  }

  // Rate limiting : 5 messages / heure / IP
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowed = await checkRateLimit({
    kv: locals.runtime?.env?.RATE_LIMIT,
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
  if (hp_website && hp_website.length > 0) {
    return json({ success: true, message: 'Message envoyé.' });
  }

  // Vérification Turnstile — si secret configuré, le token est obligatoire
  const turnstileSecret =
    locals.runtime?.env?.TURNSTILE_SECRET_KEY ?? import.meta.env.TURNSTILE_SECRET_KEY;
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
  const resendKey =
    locals.runtime?.env?.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY;
  const emailFrom =
    locals.runtime?.env?.CONTACT_EMAIL_FROM ??
    import.meta.env.CONTACT_EMAIL_FROM ??
    'no-reply@yk-groupe.com';
  const emailTo =
    locals.runtime?.env?.CONTACT_EMAIL_TO ??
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
      console.error('[contact API] Resend error:', JSON.stringify(error));
      return json({ error: "Erreur d'envoi. Veuillez réessayer ou nous contacter par téléphone." }, 500);
    }
  } else {
    console.warn('[contact API] Message reçu (Resend non configuré)');
  }

  return json({ success: true, message: 'Message envoyé. On vous répondra sous 24h.' });
};
