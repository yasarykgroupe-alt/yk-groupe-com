export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '@lib/db';
import { checkOrigin, checkRateLimit, escapeHtml } from '@lib/security';

const html = (body: string, status = 200) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/html;charset=UTF-8' } });

function page(icon: string, title: string, message: string, color: string, extra = ''): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>${title} — YK Groupe</title>
  <meta name="robots" content="noindex,nofollow"/>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'Montserrat Variable','Montserrat',system-ui,-apple-system,sans-serif;background:#07080D;color:#F4F5FA;
         display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px}
    .card{background:#101119;border:1px solid #22253A;border-radius:20px;
          padding:48px 40px;max-width:480px;width:100%;text-align:center}
    .icon{font-size:56px;margin-bottom:20px}
    h1{color:${color};font-size:24px;margin-bottom:12px}
    p{color:#8A8FAA;line-height:1.7;font-size:15px}
    a.btn,button.btn{display:inline-block;margin-top:28px;
          background:linear-gradient(135deg,#00E0FF,#A78BFA);
          color:#07080D;font-weight:700;padding:14px 32px;
          border-radius:10px;text-decoration:none;font-size:15px;
          border:none;cursor:pointer;font-family:inherit}
    a.btn-ghost{display:inline-block;margin-top:14px;margin-left:12px;
          color:#8A8FAA;font-size:14px;text-decoration:underline}
  </style>
</head>
<body>
  <div class="card">
    <div class="icon">${icon}</div>
    <h1>${title}</h1>
    <p>${message}</p>
    ${extra}
    <a class="btn" href="/">Retour au site</a>
  </div>
</body>
</html>`;
}

// GET — affiche une page de confirmation (ne modifie PAS l'état)
// Protège contre les prefetchers email qui déclenchent les GET automatiquement
export const GET: APIRoute = async ({ url, locals }) => {
  const token = url.searchParams.get('token');

  if (!token) {
    return html(page('❌', 'Lien invalide', 'Ce lien est incomplet ou a expiré.', '#8A8FAA'));
  }

  let db: D1Database;
  try {
    db = getDb(locals);
  } catch {
    return html(page('⚠️', 'Erreur', 'Service temporairement indisponible.', '#FBBF24'));
  }

  const booking = await db
    .prepare('SELECT id, status, date, time FROM bookings WHERE token = ?')
    .bind(token)
    .first<{ id: number; status: string; date: string; time: string }>();

  if (!booking) {
    return html(
      page('❓', 'Lien introuvable', "Ce lien d'annulation est invalide ou a déjà été utilisé.", '#8A8FAA')
    );
  }

  if (booking.status === 'cancelled') {
    return html(page('ℹ️', 'Déjà annulé', 'Ce rendez-vous a déjà été annulé.', '#8A8FAA'));
  }

  const formattedDate = new Date(booking.date + 'T12:00:00Z').toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  // Page de confirmation — l'annulation se fait via POST
  const confirmForm = `
    <form method="POST" action="/api/cancel?token=${encodeURIComponent(token)}" style="display:inline">
      <button type="submit" class="btn">Confirmer l'annulation</button>
    </form>
    <br/><a class="btn-ghost" href="/">Annuler — garder mon rendez-vous</a>
  `;

  return html(
    page(
      '⚠️',
      'Annuler votre rendez-vous ?',
      `Rendez-vous du <strong>${escapeHtml(formattedDate)}</strong> à <strong>${escapeHtml(booking.time)}</strong>.<br/><br/>Cette action est irréversible.`,
      '#FBBF24',
      confirmForm
    )
  );
};

// POST — effectue l'annulation réelle après confirmation
export const POST: APIRoute = async ({ request, url, locals }) => {
  if (!checkOrigin(request)) {
    return html(page('❌', 'Requête non autorisée', 'Origine non autorisée.', '#8A8FAA'), 403);
  }

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowed = await checkRateLimit({
    kv: locals.runtime?.env?.RATE_LIMIT,
    ip,
    key: 'cancel',
    limit: 5,
    windowSeconds: 900,
  });
  if (!allowed) {
    return html(page('⏳', 'Trop de tentatives', 'Réessayez dans 15 minutes.', '#FBBF24'), 429);
  }

  const token = url.searchParams.get('token');

  if (!token) {
    return html(page('❌', 'Lien invalide', 'Ce lien est incomplet ou a expiré.', '#8A8FAA'), 400);
  }

  let db: D1Database;
  try {
    db = getDb(locals);
  } catch {
    return html(page('⚠️', 'Erreur', 'Service temporairement indisponible.', '#FBBF24'), 503);
  }

  const booking = await db
    .prepare('SELECT id, status, date, time FROM bookings WHERE token = ?')
    .bind(token)
    .first<{ id: number; status: string; date: string; time: string }>();

  if (!booking) {
    return html(
      page('❓', 'Lien introuvable', "Ce lien d'annulation est invalide ou a déjà été utilisé.", '#8A8FAA'),
      404
    );
  }

  if (booking.status === 'cancelled') {
    return html(page('ℹ️', 'Déjà annulé', 'Ce rendez-vous a déjà été annulé.', '#8A8FAA'));
  }

  await db
    .prepare("UPDATE bookings SET status = 'cancelled' WHERE token = ?")
    .bind(token)
    .run();

  const formattedDate = new Date(booking.date + 'T12:00:00Z').toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  return html(
    page(
      '✅',
      'Rendez-vous annulé',
      `Votre rendez-vous du <strong>${escapeHtml(formattedDate)}</strong> à <strong>${escapeHtml(booking.time)}</strong> a bien été annulé.<br/><br/>Si vous souhaitez reprendre un rendez-vous, vous pouvez le faire directement sur notre site.`,
      '#00E0FF'
    )
  );
};
