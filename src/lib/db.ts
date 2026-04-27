/**
 * Helpers Cloudflare D1 — accès base de données + logique créneaux.
 */

// ─── Types internes ──────────────────────────────────────────────────────────

export interface Availability {
  day_of_week: number;
  start_time: string;
  end_time: string;
  is_active: number;
}

export interface Booking {
  id: number;
  date: string;
  time: string;
  duration: number;
  client_name: string;
  client_email: string;
  client_phone: string | null;
  service: string | null;
  message: string | null;
  status: string;
  token: string;
  created_at: string;
}

export interface BookingSettings {
  slot_duration: number;
  advance_booking_days: number;
  min_notice_hours: number;
  buffer_minutes: number;
}

// ─── Accesseur DB ─────────────────────────────────────────────────────────────

export function getDb(locals: App.Locals): D1Database {
  const db = locals.runtime?.env?.DB;
  if (!db) throw new Error('D1 non configuré — ajoutez le binding DB dans Cloudflare Pages.');
  return db;
}

// ─── Paramètres ───────────────────────────────────────────────────────────────

export async function getSettings(db: D1Database): Promise<BookingSettings> {
  const rows = await db
    .prepare('SELECT key, value FROM settings')
    .all<{ key: string; value: string }>();
  const map: Record<string, string> = {};
  for (const r of rows.results ?? []) map[r.key] = r.value;
  return {
    slot_duration: parseInt(map['slot_duration'] ?? '30', 10),
    advance_booking_days: parseInt(map['advance_booking_days'] ?? '60', 10),
    min_notice_hours: parseInt(map['min_notice_hours'] ?? '24', 10),
    buffer_minutes: parseInt(map['buffer_minutes'] ?? '0', 10),
  };
}

// ─── Disponibilités ───────────────────────────────────────────────────────────

export async function getAvailability(db: D1Database): Promise<Availability[]> {
  const rows = await db
    .prepare('SELECT * FROM availability ORDER BY day_of_week')
    .all<Availability>();
  return rows.results ?? [];
}

// ─── Génération de créneaux ───────────────────────────────────────────────────

/**
 * Convertit une date locale Europe/Paris (YYYY-MM-DD HH:MM) en timestamp UTC
 * en utilisant l'API Intl pour calculer l'offset DST correct (CET/CEST).
 * Approche : on construit la date comme si elle était en UTC, puis on demande
 * à Intl à quelle heure correspondrait ce timestamp à Paris ; la différence
 * donne l'offset à appliquer.
 */
function parisLocalToUtcMs(date: string, time: string): number {
  const naiveUtcMs = Date.parse(`${date}T${time}:00Z`);
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false,
  });
  const parts = fmt.formatToParts(new Date(naiveUtcMs));
  const get = (t: Intl.DateTimeFormatPartTypes): string =>
    parts.find((p) => p.type === t)?.value ?? '00';
  const parisHour = get('hour') === '24' ? '00' : get('hour');
  const parisAsIfUtcMs = Date.UTC(
    parseInt(get('year'), 10),
    parseInt(get('month'), 10) - 1,
    parseInt(get('day'), 10),
    parseInt(parisHour, 10),
    parseInt(get('minute'), 10),
    parseInt(get('second'), 10),
  );
  const offsetMs = parisAsIfUtcMs - naiveUtcMs;
  return naiveUtcMs - offsetMs;
}

function timeToMinutes(time: string): number {
  const parts = time.split(':');
  const h = parseInt(parts[0] ?? '0', 10);
  const m = parseInt(parts[1] ?? '0', 10);
  return (isNaN(h) ? 0 : h) * 60 + (isNaN(m) ? 0 : m);
}

function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function generateAllSlots(
  startTime: string,
  endTime: string,
  slotDuration: number,
  bufferMinutes: number
): string[] {
  const slots: string[] = [];
  const start = timeToMinutes(startTime);
  const end = timeToMinutes(endTime);
  const step = slotDuration + bufferMinutes;
  for (let t = start; t + slotDuration <= end; t += step) {
    slots.push(minutesToTime(t));
  }
  return slots;
}

// ─── Créneaux disponibles pour une date ───────────────────────────────────────

export async function getAvailableSlots(db: D1Database, date: string): Promise<string[]> {
  const settings = await getSettings(db);
  const avail = await getAvailability(db);

  // Vérifier si la date est bloquée
  const blocked = await db
    .prepare('SELECT id FROM blocked_dates WHERE date = ?')
    .bind(date)
    .first<{ id: number }>();
  if (blocked) return [];

  // Vérifier la disponibilité du jour de la semaine (getDay() : 0=Dim … 6=Sam)
  const dayOfWeek = new Date(date + 'T12:00:00Z').getDay();
  const dayAvail = avail.find((a) => a.day_of_week === dayOfWeek);
  if (!dayAvail || !dayAvail.is_active) return [];

  // Vérifier que la date n'est pas trop loin dans le futur (comparaison ISO, timezone-safe)
  const maxDate = new Date(Date.now() + settings.advance_booking_days * 86400000)
    .toISOString().split('T')[0]!;
  if (date > maxDate) return [];

  // Générer tous les créneaux possibles
  const allSlots = generateAllSlots(
    dayAvail.start_time,
    dayAvail.end_time,
    settings.slot_duration,
    settings.buffer_minutes
  );

  // Récupérer les créneaux déjà réservés
  const booked = await db
    .prepare("SELECT time FROM bookings WHERE date = ? AND status != 'cancelled'")
    .bind(date)
    .all<{ time: string }>();
  const bookedTimes = new Set((booked.results ?? []).map((b) => b.time));

  // Filtrer : créneaux réservés + créneaux trop proches dans le temps
  const now = Date.now();
  const minNoticeMs = settings.min_notice_hours * 3600000;

  return allSlots.filter((slot) => {
    if (bookedTimes.has(slot)) return false;
    // Les rendez-vous sont saisis en heure locale Europe/Paris ; on convertit
    // vers UTC avec l'offset DST correct (CET +01:00 / CEST +02:00).
    const slotTs = parisLocalToUtcMs(date, slot);
    return slotTs - now >= minNoticeMs;
  });
}

// ─── Créer une réservation ────────────────────────────────────────────────────

export interface NewBookingData {
  date: string;
  time: string;
  duration: number;
  client_name: string;
  client_email: string;
  client_phone?: string;
  service?: string;
  message?: string;
}

export async function createBooking(
  db: D1Database,
  data: NewBookingData
): Promise<{ id: number; token: string } | null> {
  const token = crypto.randomUUID();

  // INSERT conditionnel atomique — protège contre la double-réservation simultanée
  const result = await db
    .prepare(
      `INSERT INTO bookings
         (date, time, duration, client_name, client_email, client_phone, service, message, token)
       SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?
       WHERE NOT EXISTS (
         SELECT 1 FROM bookings WHERE date = ? AND time = ? AND status != 'cancelled'
       )`
    )
    .bind(
      data.date, data.time, data.duration,
      data.client_name, data.client_email,
      data.client_phone ?? null, data.service ?? null, data.message ?? null, token,
      data.date, data.time
    )
    .run();

  if (result.meta.changes === 0) return null;

  const row = await db
    .prepare('SELECT id FROM bookings WHERE token = ?')
    .bind(token)
    .first<{ id: number }>();

  return { id: row?.id ?? 0, token };
}

// ─── Lire les réservations ────────────────────────────────────────────────────

export async function getUpcomingBookings(db: D1Database): Promise<Booking[]> {
  const today = new Date().toISOString().split('T')[0]!;
  const rows = await db
    .prepare(
      "SELECT * FROM bookings WHERE date >= ? ORDER BY date ASC, time ASC"
    )
    .bind(today)
    .all<Booking>();
  return rows.results ?? [];
}

export async function getPastBookings(db: D1Database): Promise<Booking[]> {
  const today = new Date().toISOString().split('T')[0]!;
  const rows = await db
    .prepare(
      "SELECT * FROM bookings WHERE date < ? ORDER BY date DESC, time DESC LIMIT 50"
    )
    .bind(today)
    .all<Booking>();
  return rows.results ?? [];
}

// ─── Jours avec disponibilité (pour le calendrier client) ────────────────────

export async function getActiveDaysOfWeek(db: D1Database): Promise<number[]> {
  const rows = await db
    .prepare('SELECT day_of_week FROM availability WHERE is_active = 1')
    .all<{ day_of_week: number }>();
  return (rows.results ?? []).map((r) => r.day_of_week);
}
