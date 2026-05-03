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
