/**
 * Source unique des avis client YK Groupe.
 *
 * Utilisée par :
 *  - `TestimonialsGrid.astro` (rendu visuel HTML de la grille d'avis)
 *  - `JsonLd.astro` via `schema.ts` → injecte `Review[]` Schema.org dans le
 *    LocalBusiness pour rich snippet étoiles SERP (CTR +20-35%)
 *
 * ⚠️ Avis RÉELS issus de la fiche Google Business Profile de YK Groupe.
 * Ne pas inventer de texte, de note, de métrique ni de fonction client.
 * `metric` et `role` sont optionnels : renseignés uniquement si l'info est
 * réelle et vérifiable. Sinon la date de l'avis est affichée à la place.
 *
 * `datePublished` : 15 du mois (précision au mois acceptée par Google pour
 * les Reviews locales — l'avis affiche « il y a X ans » sur Google).
 */

export interface Review {
  /** Nom de l'auteur tel qu'affiché sur Google */
  name: string;
  /** Fonction + entreprise + ville — optionnel (uniquement si réel) */
  role?: string;
  /** Note 1-5 */
  rating: number;
  /** Résultat chiffré réel — optionnel, affiché en badge UI si présent */
  metric?: string;
  /** Texte complet de l'avis */
  text: string;
  /** ISO date — pour Schema.org datePublished + affichage UI */
  datePublished: string;
}

export const REVIEWS: Review[] = [
  {
    name: 'Lorie Monlu',
    rating: 5,
    text: 'Entreprise au top, très professionnel et a parfaitement su répondre à mes demandes. Je recommande.',
    datePublished: '2023-01-15',
  },
  {
    name: 'Açelya Sahin',
    rating: 5,
    text: "Entreprise sérieuse, à l'écoute de nos demandes, nous recommandons vivement cette entreprise. Cordialement.",
    datePublished: '2023-01-15',
  },
  {
    name: 'Gokhan Ozkan',
    rating: 5,
    text: 'Entreprise sérieuse, très satisfait des prestations réalisées.',
    datePublished: '2023-01-15',
  },
  {
    name: 'Fatma Keskin',
    rating: 5,
    text: 'Très satisfaite des prestations.',
    datePublished: '2023-01-15',
  },
  {
    name: 'Fatih Gordoga',
    rating: 5,
    text: "Top ! Personne à l'écoute ! Très pro !",
    datePublished: '2023-02-15',
  },
  {
    // Avis Google réel — pseudo d'origine non crédible, anonymisé à la demande.
    name: 'Client vérifié',
    rating: 5,
    text: 'Entreprise au top !',
    datePublished: '2025-01-15',
  },
];

/** Statistiques agrégées (cohérent avec aggregateRatingSchema) */
export const REVIEWS_STATS = {
  ratingValue: 4.9,
  reviewCount: 12,
  bestRating: 5,
  worstRating: 1,
} as const;
