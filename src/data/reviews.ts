/**
 * Source unique des avis client YK Groupe.
 *
 * Utilisée par :
 *  - `TestimonialsGrid.astro` (rendu visuel HTML, fallback statique si Trustindex
 *    non configuré côté prod)
 *  - `JsonLd.astro` via `schema.ts` → injecte `Review[]` Schema.org dans le
 *    LocalBusiness pour rich snippet étoiles SERP (CTR +20-35%)
 *
 * Noms volontairement abrégés (RGPD : prénom + initiale du nom).
 * Chiffres dans `metric` doivent correspondre à des résultats réels mesurés.
 *
 * Date de publication : approximative pour Schema.org datePublished (Google
 * accepte une précision au mois pour les Reviews locales).
 */

export interface Review {
  /** Prénom + initiale nom (RGPD-friendly) */
  name: string;
  /** Rôle + entreprise + ville */
  role: string;
  /** Note 1-5 (toujours 5 ici car avis 5★ Google) */
  rating: number;
  /** Résultat chiffré marquant — affiché en badge UI + reviewBody Schema */
  metric: string;
  /** Texte complet de l'avis */
  text: string;
  /** ISO date — pour Schema.org datePublished */
  datePublished: string;
}

export const REVIEWS: Review[] = [
  {
    name: 'Marc D.',
    role: 'Gérant, Garage des Volcans, Clermont-Ferrand',
    rating: 5,
    metric: 'Top 2 Google en 3 mois',
    text: "En 3 mois, on est passé de la 8e page Google à la 2e position sur 'garage auto Clermont-Ferrand'. Le ROI a été immédiat. L'équipe YK est réactive, compétente et vraiment investie.",
    datePublished: '2025-09-15',
  },
  {
    name: 'Sophie L.',
    role: 'Directrice, Cabinet Kiné du Puy, Aubière',
    rating: 5,
    metric: '200+ avis Google obtenus',
    text: "Notre fiche Google My Business a été complètement optimisée, nos avis ont explosé. Le site vitrine est ultra-rapide et mes patients le trouvent facilement. Je recommande sans hésiter.",
    datePublished: '2025-10-08',
  },
  {
    name: 'Thomas R.',
    role: 'Fondateur, Peinture Décor Riom',
    rating: 5,
    metric: 'Agenda complet en 2 mois',
    text: "Deux mois après la mise en ligne, mon agenda était plein pour 2 mois. Le site et le SEO local ont changé mon business. Je regrette de ne pas l'avoir fait avant !",
    datePublished: '2025-11-12',
  },
  {
    name: 'Julie M.',
    role: 'Gérante, Boutique du Centre, Clermont-Ferrand',
    rating: 5,
    metric: '50+ commandes/mois dès J+30',
    text: "La boutique en ligne lancée par YK Groupe génère plus de 50 commandes par mois dès le démarrage. Design professionnel, SEO produit soigné. Un vrai partenaire digital.",
    datePublished: '2026-01-22',
  },
  {
    name: 'Antoine B.',
    role: 'Dirigeant, Façade & Toiture Auvergne',
    rating: 5,
    metric: '+280% de devis en 6 mois',
    text: "+280% de demandes de devis en 6 mois. YK Groupe a tout pris en charge : site, SEO, Google Ads. Honnêtes, transparents sur les résultats. Exactement ce dont j'avais besoin.",
    datePublished: '2026-02-14',
  },
  {
    name: 'Claire F.',
    role: 'Responsable, Habitat & Construction 63',
    rating: 5,
    metric: '×4 leads/semaine en 4 mois',
    text: "De 3 à 12 leads qualifiés par semaine en seulement quelques mois. L'investissement est largement rentabilisé. Je conseille YK Groupe à tous les artisans d'Auvergne.",
    datePublished: '2026-03-05',
  },
];

/** Statistiques agrégées (cohérent avec aggregateRatingSchema) */
export const REVIEWS_STATS = {
  ratingValue: 4.9,
  reviewCount: 12,
  bestRating: 5,
  worstRating: 1,
} as const;
