/**
 * Utilitaires partagés — fonctions pures réutilisables dans tout le projet.
 */

/**
 * Formate une date ISO (YYYY-MM-DD) en français court avec jour de semaine.
 * Ex. : "2026-05-03" → "dim. 3 mai"
 * Épingle l'heure à midi UTC pour éviter les décalages de fuseau horaire.
 * Utilisé pour les réservations (agenda admin).
 */
export function fmtDate(d: string): string {
  return new Date(d + 'T12:00:00Z').toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

/**
 * Formate une date ISO en français long avec année.
 * Ex. : "2026-05-03" → "3 mai 2026"
 * Accepte null/undefined (retourne '' dans ce cas).
 * Utilisé pour les dates de publication du blog.
 */
export function formatDateFr(iso: string | null | undefined): string {
  if (!iso) return '';
  return new Intl.DateTimeFormat('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(iso));
}

/**
 * Formate un nom de personne selon la convention française :
 *   - Prénom : capitalisation (1ère lettre de chaque sous-mot, séparé par "-")
 *   - Nom de famille : tout en MAJUSCULES
 *
 * Le 1er mot est considéré comme prénom, le reste comme nom.
 * Gère les prénoms composés ("Jean-Pierre dupont" → "Jean-Pierre DUPONT").
 *
 * @example
 *   formatPersonName("yasar keskin")        // "Yasar KESKIN"
 *   formatPersonName("YASAR KESKIN")        // "Yasar KESKIN"
 *   formatPersonName("jean-pierre dupont")  // "Jean-Pierre DUPONT"
 *   formatPersonName("marie de la tour")    // "Marie DE LA TOUR"
 *   formatPersonName("yasar")               // "Yasar"
 */
export function formatPersonName(raw: string): string {
  const trimmed = raw.trim().replace(/\s+/g, ' ');
  if (!trimmed) return '';
  const parts = trimmed.split(' ');
  const firstName = parts[0]
    .split('-')
    .map((p) => (p ? p.charAt(0).toUpperCase() + p.slice(1).toLowerCase() : p))
    .join('-');
  if (parts.length === 1) return firstName;
  const lastName = parts.slice(1).join(' ').toUpperCase();
  return `${firstName} ${lastName}`;
}
