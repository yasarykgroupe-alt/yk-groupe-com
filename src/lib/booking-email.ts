/**
 * Templates emails de confirmation de rendez-vous (Resend).
 */
import { Resend } from 'resend';
import { escapeHtml } from '@lib/security';

const SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? 'https://yk-groupe.com';

function fmtDate(date: string): string {
  return new Date(date + 'T12:00:00Z').toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export interface BookingEmailParams {
  resendKey: string;
  emailFrom: string;
  adminEmail: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string | null;
  service?: string | null;
  message?: string | null;
  date: string;
  time: string;
  token: string;
}

export async function sendBookingEmails(p: BookingEmailParams): Promise<void> {
  const resend = new Resend(p.resendKey);
  const formattedDate = fmtDate(p.date);
  const cancelUrl = `${SITE_URL}/api/cancel?token=${p.token}`;

  // ── Email client ──────────────────────────────────────────────────────────
  await resend.emails.send({
    from: p.emailFrom,
    to: p.clientEmail,
    subject: `✅ RDV confirmé — ${formattedDate} à ${p.time} | YK Groupe`,
    html: `
<div style="font-family:'Montserrat Variable','Montserrat',system-ui,-apple-system,sans-serif;max-width:600px;margin:0 auto;background:#07080D;color:#F4F5FA;padding:40px 32px;border-radius:16px;border:1px solid #22253A">
  <div style="text-align:center;margin-bottom:32px">
    <img src="https://pub-ea0b0db2b9ec4efda66f8d5962932176.r2.dev/site/logo-yk-groupe-white.png" alt="YK Groupe" height="36"/>
  </div>

  <h2 style="color:#00E0FF;font-size:22px;margin:0 0 8px">Rendez-vous confirmé ✅</h2>
  <p style="color:#C9CCE0;font-size:14px;margin:0 0 28px">
    Bonjour ${escapeHtml(p.clientName)},<br/>
    Votre rendez-vous avec YK Groupe est bien enregistré. On vous attend !
  </p>

  <div style="background:#101119;border:1px solid #22253A;border-radius:12px;padding:20px;margin-bottom:24px">
    <table style="width:100%;border-collapse:collapse">
      <tr>
        <td style="padding:8px 0;color:#8A8FAA;font-size:13px;width:110px">📅 Date</td>
        <td style="padding:8px 0;color:#F4F5FA;font-weight:600;font-size:14px">${formattedDate}</td>
      </tr>
      <tr>
        <td style="padding:8px 0;color:#8A8FAA;font-size:13px">🕐 Heure</td>
        <td style="padding:8px 0;color:#F4F5FA;font-weight:600;font-size:14px">${escapeHtml(p.time)}</td>
      </tr>
      ${p.service ? `<tr><td style="padding:8px 0;color:#8A8FAA;font-size:13px">💼 Service</td><td style="padding:8px 0;color:#C9CCE0;font-size:14px">${escapeHtml(p.service)}</td></tr>` : ''}
      <tr>
        <td style="padding:8px 0;color:#8A8FAA;font-size:13px">📍 Format</td>
        <td style="padding:8px 0;color:#C9CCE0;font-size:14px">Appel ou visioconférence (lien envoyé la veille)</td>
      </tr>
    </table>
  </div>

  <p style="color:#8A8FAA;font-size:13px;line-height:1.6">
    Besoin d'annuler ou de reporter ?<br/>
    <a href="${cancelUrl}" style="color:#00E0FF">Annuler ce rendez-vous</a>
    &nbsp;·&nbsp;
    <a href="mailto:contact@yk-groupe.com" style="color:#00E0FF">Nous contacter</a>
  </p>

  <hr style="border:none;border-top:1px solid #22253A;margin:28px 0"/>
  <p style="font-size:12px;color:#8A8FAA;text-align:center;margin:0">
    YK Groupe · Agence digitale · Gerzat / Clermont-Ferrand<br/>
    <a href="${SITE_URL}" style="color:#8A8FAA">${SITE_URL}</a>
  </p>
</div>`,
  });

  // ── Notification admin ────────────────────────────────────────────────────
  await resend.emails.send({
    from: p.emailFrom,
    to: p.adminEmail,
    subject: `📅 Nouveau RDV — ${p.clientName} · ${formattedDate} à ${p.time}`,
    html: `
<div style="font-family:sans-serif;max-width:600px;margin:0 auto">
  <h2 style="color:#00E0FF">Nouveau rendez-vous 📅</h2>
  <table style="width:100%;border-collapse:collapse;font-size:14px">
    <tr><td style="padding:6px 0;font-weight:bold;width:120px">Client :</td><td>${escapeHtml(p.clientName)}</td></tr>
    <tr><td style="padding:6px 0;font-weight:bold">Email :</td><td><a href="mailto:${escapeHtml(p.clientEmail)}">${escapeHtml(p.clientEmail)}</a></td></tr>
    ${p.clientPhone ? `<tr><td style="padding:6px 0;font-weight:bold">Tél :</td><td>${escapeHtml(p.clientPhone)}</td></tr>` : ''}
    <tr><td style="padding:6px 0;font-weight:bold">Date :</td><td><strong>${formattedDate} à ${escapeHtml(p.time)}</strong></td></tr>
    ${p.service ? `<tr><td style="padding:6px 0;font-weight:bold">Service :</td><td>${escapeHtml(p.service)}</td></tr>` : ''}
    ${p.message ? `<tr><td style="padding:6px 0;font-weight:bold;vertical-align:top">Message :</td><td style="white-space:pre-wrap">${escapeHtml(p.message)}</td></tr>` : ''}
  </table>
  <p style="margin-top:20px">
    <a href="${SITE_URL}/v9ex67b/" style="background:#00E0FF;color:#07080D;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:700">Voir dans l'admin →</a>
  </p>
</div>`,
  });
}
