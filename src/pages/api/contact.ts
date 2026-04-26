export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { Resend } from 'resend';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

const ContactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  subject: z.string().max(100).optional(),
  message: z.string().min(20).max(3000),
  turnstile: z.string().optional(),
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

export const POST: APIRoute = async ({ request }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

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

  const { name, email, phone, subject, message, turnstile } = parsed.data;

  // Vérification Turnstile (uniquement si configuré)
  const turnstileSecret = import.meta.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret && turnstile) {
    const valid = await verifyTurnstile(turnstile, turnstileSecret);
    if (!valid) {
      return json({ error: 'Validation anti-spam échouée. Veuillez réessayer.' }, 422);
    }
  }

  // Envoi email via Resend
  const resendKey = import.meta.env.RESEND_API_KEY;
  const emailFrom = import.meta.env.CONTACT_EMAIL_FROM || 'no-reply@yk-groupe.com';
  const emailTo = import.meta.env.CONTACT_EMAIL_TO || 'contact@yk-groupe.com';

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
      console.error('[contact API] Resend error:', error);
      return json({ error: "Erreur d'envoi. Veuillez réessayer ou nous contacter par téléphone." }, 500);
    }
  } else {
    // En développement sans clé Resend, on log simplement
    console.log('[contact API] Message reçu (Resend non configuré):', { name, email, subject, message });
  }

  return json({ success: true, message: 'Message envoyé. On vous répondra sous 24h.' });
};
