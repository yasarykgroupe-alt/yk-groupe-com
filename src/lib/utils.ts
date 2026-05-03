/**
 * Utilitaires partagés — fonctions pures réutilisables dans tout le projet.
 */

/**
 * Formate une date ISO (YYYY-MM-DD) en français court.
 * Ex. : "2026-05-03" → "dim. 3 mai"
 * Épingle l'heure à midi UTC pour éviter les décalages de fuseau horaire.
 */
export function fmtDate(d: string): string {
  return new Date(d + 'T12:00:00Z').toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}
