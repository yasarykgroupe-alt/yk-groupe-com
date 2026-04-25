export const prerender = false;

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { getDb, getAvailableSlots, createBooking, getSettings } from '@lib/db';
import { sendBookingEmails } from '@lib/booking-email';

const BookingSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date invalide'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Heure invalide'),
  client_name: z.string().min(2).max(100),
  client_email: z.string().email('Email invalide'),
  client_phone: z.string().max(30).optional(),
  service: z.string().max(100).optional(),
  message: z.string().max(1000).optional(),
});

export const POST: APIRoute = async ({ request, locals }) => {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Corps de requête invalide' }, 400);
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

  const { date, time, client_name, client_email, client_phone, service, message } = parsed.data;

  // Vérifier que le créneau est toujours disponible (double-check)
  const available = await getAvailableSlots(db, date);
  if (!available.includes(time)) {
    return json(
      { error: "Ce créneau n'est plus disponible. Veuillez en choisir un autre." },
      409
    );
  }

  const settings = await getSettings(db);
  const { token } = await createBooking(db, {
    date,
    time,
    duration: settings.slot_duration,
    client_name,
    client_email,
    client_phone,
    service,
    message,
  });

  // Envoi emails (non-bloquant en cas d'erreur)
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
    sendBookingEmails({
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
    }).catch((err: unknown) => console.error('[/api/book] Email error:', err));
  }

  return json({ success: true, token, message: 'Rendez-vous confirmé ! Un email de confirmation vous a été envoyé.' });
};
