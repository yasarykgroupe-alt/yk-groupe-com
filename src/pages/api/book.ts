export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { getDb, getAvailableSlots, createBooking, getSettings } from '@lib/db';
import { sendBookingEmails } from '@lib/booking-email';
import { checkOrigin, checkRateLimit, verifyTurnstile } from '@lib/security';
import { logger } from '@lib/logger';
import { notifyLead } from '@lib/notify-webhook';

const BookingSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date invalide'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Heure invalide'),
  client_name: z.string().min(2).max(100),
  client_email: z.string().email('Email invalide'),
  client_phone: z.string().regex(/^[+\d\s\-().]{0,20}$/).optional(),
  service: z.string().max(100).optional(),
  message: z.string().max(1000).optional(),
  turnstile: z.string().optional(),
  utm_source: z.string().max(100).optional(),
});

export const POST: APIRoute = async ({ request, locals }) => {
  const t0 = performance.now();
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  // CSRF : vérification de l'origine
  if (!checkOrigin(request)) {
    return json({ error: 'Origine non autorisée' }, 403);
  }

  // Rate limiting : 10 tentatives / heure / IP
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const allowed = await checkRateLimit({
    kv: locals.runtime?.env?.RATE_LIMIT,
    ip,
    key: 'book',
    limit: 10,
    windowSeconds: 3600,
  });
  if (!allowed) {
    return json({ error: 'Trop de tentatives. Veuillez réessayer dans une heure.' }, 429);
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ error: 'Content-Type invalide' }, 400);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Corps de requête invalide' }, 400);
  }

  // Turnstile — si secret configuré, le token est obligatoire (fail-closed)
  const turnstileSecret = locals.runtime?.env?.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const tsToken = (body as Record<string, unknown>)?.turnstile;
    if (!tsToken || typeof tsToken !== 'string') {
      return json({ error: 'Validation anti-spam requise. Veuillez réessayer.' }, 422);
    }
    const valid = await verifyTurnstile(tsToken, turnstileSecret);
    if (!valid) {
      return json({ error: 'Validation anti-spam échouée. Veuillez réessayer.' }, 422);
    }
  }

  const parsed = BookingSchema.safeParse(body);
  if (!parsed.success) {
    return json({ error: 'Données invalides', details: parsed.error.flatten() }, 422);
  }

  let db: D1Database;
  try {
    db = getDb(locals);
  } catch {
    return json({ error: 'Base de données non configurée' }, 503);
  }

  const { date, time, client_name, client_email, client_phone, service, message, utm_source } = parsed.data;

  // Vérifier que le créneau est toujours disponible (pre-check rapide)
  const available = await getAvailableSlots(db, date);
  if (!available.includes(time)) {
    return json(
      { error: "Ce créneau n'est plus disponible. Veuillez en choisir un autre." },
      409
    );
  }

  const settings = await getSettings(db);

  // INSERT atomique — protège contre la double-réservation simultanée
  const booking = await createBooking(db, {
    date,
    time,
    duration: settings.slot_duration,
    client_name,
    client_email,
    client_phone,
    service,
    message,
  });

  if (!booking) {
    return json(
      { error: "Ce créneau vient d'être réservé simultanément. Veuillez en choisir un autre." },
      409
    );
  }

  const { token } = booking;

  // Notif n8n (automatisation 01 — Telegram + CRM Sheet) : fire-and-forget.
  await notifyLead(locals, {
    type: 'booking',
    name: client_name,
    email: client_email,
    phone: client_phone || undefined,
    service: service || undefined,
    message: message || undefined,
    lead_source: utm_source || undefined,
    utm_source: utm_source || undefined,
    page: request.headers.get('Referer') || undefined,
  });

  // Envoi emails (non-bloquant)
  const resendKey = locals.runtime?.env?.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY;
  const emailFrom =
    locals.runtime?.env?.CONTACT_EMAIL_FROM ??
    import.meta.env.CONTACT_EMAIL_FROM ??
    'no-reply@yk-groupe.com';
  const adminEmail =
    locals.runtime?.env?.CONTACT_EMAIL_TO ??
    import.meta.env.CONTACT_EMAIL_TO ??
    'contact@yk-groupe.com';

  if (resendKey) {
    try {
      await sendBookingEmails({
        resendKey,
        emailFrom,
        adminEmail,
        clientName: client_name,
        clientEmail: client_email,
        clientPhone: client_phone,
        service,
        message,
        date,
        time,
        token,
      });
    } catch (err) {
      logger.error('book_email_error', { error: err instanceof Error ? err.message : String(err), ip, date, time });
    }
  }

  logger.info('book_created', { ip, date, time, service: service ?? null, durationMs: Math.round(performance.now() - t0) });
  return json({ success: true, token, message: 'Rendez-vous confirmé ! Un email de confirmation vous a été envoyé.' });
};
