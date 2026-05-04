// ─────────────────────────────────────────────────────────────────────────────
//  Estimator classifier — mappe les choix utilisateur sur le plan recommandé.
//
//  La logique est ICI (pas en DB) car elle décrit les seuils business, pas
//  des données. Si tu modifies les questions dans le dashboard admin, pense à
//  mettre à jour les règles ici (et inversement).
//
//  Plans cibles (alignés sur la table pricing_plans en DB) :
//   - site-vitrine      : Essentiel | Pro | Sur mesure
//   - site-ecommerce    : Boutique | E-commerce Pro | Sur mesure
//   - referencement-seo : Essentiel | Pro | Autorité
//
//  Les valeurs des choix correspondent aux libellés des options seedées dans
//  estimator_questions.options_json (voir init-db.ts).
// ─────────────────────────────────────────────────────────────────────────────

export type EstimatorService = 'site-vitrine' | 'site-ecommerce' | 'referencement-seo';

export type EstimatorChoices = Record<string, string>;

export interface ClassificationResult {
  /** Nom du plan recommandé, identique à pricing_plans.plan_name */
  plan: string;
  /** Raison principale de la recommandation (highlight UX) */
  reason: string;
}

const VITRINE_TRIGGERS_CUSTOM = ['13 pages ou plus'];
const VITRINE_TRIGGERS_PRO = ['6 à 12 pages'];

const ECOM_TRIGGERS_CUSTOM = ['Plus de 500 produits'];
const ECOM_TRIGGERS_PRO = ['51 à 500 produits'];

const SEO_TRIGGERS_AUTORITE = {
  keywords: ['16 à 30 mots-clés'],
  content: ['8 contenus par mois'],
};
const SEO_TRIGGERS_PRO = {
  keywords: ['6 à 15 mots-clés'],
  content: ['4 contenus par mois'],
};

function isYes(value: string | undefined): boolean {
  return value === 'Oui';
}

function classifyVitrine(choices: EstimatorChoices): ClassificationResult {
  if (
    VITRINE_TRIGGERS_CUSTOM.includes(choices.pages_count ?? '') ||
    isYes(choices.has_member_area) ||
    isYes(choices.has_api_integrations)
  ) {
    const reason = isYes(choices.has_member_area)
      ? 'Espace membre demandé — projet personnalisé'
      : isYes(choices.has_api_integrations)
        ? 'Intégrations tierces — architecture sur mesure'
        : 'Projet de plus de 12 pages — plan personnalisé recommandé';
    return { plan: 'Sur mesure', reason };
  }
  if (
    VITRINE_TRIGGERS_PRO.includes(choices.pages_count ?? '') ||
    isYes(choices.has_blog) ||
    isYes(choices.has_analytics)
  ) {
    const reason = isYes(choices.has_blog)
      ? 'Blog intégré — plan Pro avec SEO optimisé'
      : isYes(choices.has_analytics)
        ? 'Analytics + Google My Business — plan Pro inclus'
        : 'Site complet 6 à 12 pages — plan Pro adapté';
    return { plan: 'Pro', reason };
  }
  return {
    plan: 'Essentiel',
    reason: 'Site clé en main jusqu\'à 5 pages — plan Essentiel suffisant',
  };
}

function classifyEcommerce(choices: EstimatorChoices): ClassificationResult {
  if (
    ECOM_TRIGGERS_CUSTOM.includes(choices.products_count ?? '') ||
    isYes(choices.has_erp) ||
    isYes(choices.is_b2b)
  ) {
    const reason = isYes(choices.is_b2b)
      ? 'B2B / marketplace / abonnements — architecture sur mesure'
      : isYes(choices.has_erp)
        ? 'Connexion ERP/CRM — architecture sur mesure'
        : 'Catalogue de plus de 500 produits — plan personnalisé';
    return { plan: 'Sur mesure', reason };
  }
  if (
    ECOM_TRIGGERS_PRO.includes(choices.products_count ?? '') ||
    isYes(choices.has_marketing) ||
    isYes(choices.has_multi_payment)
  ) {
    const reason = isYes(choices.has_marketing)
      ? 'Email marketing + filtres avancés — plan E-commerce Pro'
      : isYes(choices.has_multi_payment)
        ? 'Multi-paiement — plan E-commerce Pro adapté'
        : 'Catalogue 51 à 500 produits — plan E-commerce Pro';
    return { plan: 'E-commerce Pro', reason };
  }
  return {
    plan: 'Boutique',
    reason: 'Catalogue jusqu\'à 50 produits — plan Boutique suffisant',
  };
}

function classifySeo(choices: EstimatorChoices): ClassificationResult {
  if (
    SEO_TRIGGERS_AUTORITE.keywords.includes(choices.keywords_count ?? '') ||
    SEO_TRIGGERS_AUTORITE.content.includes(choices.content_freq ?? '') ||
    isYes(choices.needs_pr)
  ) {
    const reason = isYes(choices.needs_pr)
      ? 'Relations presse digitale — plan Autorité'
      : SEO_TRIGGERS_AUTORITE.content.includes(choices.content_freq ?? '')
        ? '8 contenus/mois — plan Autorité adapté'
        : 'Top 3 sur 16-30 mots-clés — plan Autorité recommandé';
    return { plan: 'Autorité', reason };
  }
  if (
    SEO_TRIGGERS_PRO.keywords.includes(choices.keywords_count ?? '') ||
    SEO_TRIGGERS_PRO.content.includes(choices.content_freq ?? '') ||
    isYes(choices.needs_link_building)
  ) {
    const reason = isYes(choices.needs_link_building)
      ? 'Link building actif — plan Pro avec backlinks'
      : SEO_TRIGGERS_PRO.content.includes(choices.content_freq ?? '')
        ? '4 contenus/mois — plan Pro adapté'
        : 'Top 10 sur 6-15 mots-clés — plan Pro recommandé';
    return { plan: 'Pro', reason };
  }
  return {
    plan: 'Essentiel',
    reason: 'Démarrage SEO local — plan Essentiel suffisant',
  };
}

/**
 * Classifie les choix utilisateur en plan recommandé pour un service donné.
 *
 * Les valeurs de `choices` doivent être les libellés exacts des options
 * (ex: "1 à 5 pages", "Oui", "8 contenus par mois") tels que définis dans
 * estimator_questions.options_json.
 *
 * Si le service est inconnu, lève une erreur (fail-fast — ne devrait pas
 * arriver car validé en amont par Zod côté API).
 */
export function classify(service: EstimatorService, choices: EstimatorChoices): ClassificationResult {
  switch (service) {
    case 'site-vitrine':
      return classifyVitrine(choices);
    case 'site-ecommerce':
      return classifyEcommerce(choices);
    case 'referencement-seo':
      return classifySeo(choices);
  }
}

export const SUPPORTED_SERVICES: readonly EstimatorService[] = [
  'site-vitrine',
  'site-ecommerce',
  'referencement-seo',
] as const;

export const SERVICE_LABELS: Record<EstimatorService, string> = {
  'site-vitrine': 'Site vitrine',
  'site-ecommerce': 'Site e-commerce',
  'referencement-seo': 'Référencement SEO',
};
