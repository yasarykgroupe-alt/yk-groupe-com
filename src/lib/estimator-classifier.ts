// ─────────────────────────────────────────────────────────────────────────────
//  Estimator pricing engine — calcul mathématique du prix recommandé.
//
//  Modèle :
//   - Base prix par service (cohérent avec pricing_plans en DB)
//   - Modificateurs additifs selon les choix utilisateur
//   - Dégressivité automatique sur les gros projets (signal commercial
//     "effort sur gros chantiers")
//
//  Le prix est TOUJOURS calculé — plus de "Sur devis" non chiffré. Les très
//  gros projets reçoivent quand même une estimation chiffrée + une note
//  invitant à un échange pour affiner.
//
//  Si tu modifies les barèmes ici, pense à mettre à jour les questions
//  seedées dans init-db.ts pour rester cohérent.
// ─────────────────────────────────────────────────────────────────────────────

export type EstimatorService = 'site-vitrine' | 'site-ecommerce' | 'referencement-seo';

export type EstimatorChoices = Record<string, string>;

export interface BreakdownItem {
  label: string;
  amount: number; // en € (mensuel ou one-shot selon isMonthly)
}

export interface EstimateResult {
  /** Plan recommandé (Essentiel / Pro / Sur mesure / Boutique / E-commerce Pro / Autorité) */
  plan: string;
  /** Prix de base avant modificateurs */
  basePrice: number;
  /** Lignes additionnelles (extras choisis par l'utilisateur) */
  modifiers: BreakdownItem[];
  /** Prix avant dégressivité */
  totalRaw: number;
  /** Pourcentage de dégressivité appliqué (0, 3, 5, 7, 10) */
  discountPct: number;
  /** Montant final (€), après dégressivité, arrondi à l'entier */
  totalFinal: number;
  /** true = prix mensuel (SEO), false = one-shot (vitrine, e-com) */
  isMonthly: boolean;
  /** true = projet hors barème simple → encourager un échange direct */
  needsExpertReview: boolean;
  /** Raison principale de la recommandation (highlight UX) */
  reason: string;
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

// ─── Helpers ───────────────────────────────────────────────────────────────

function isYes(v: string | undefined): boolean {
  return v === 'Oui';
}

function parseInt0(v: string | undefined): number {
  if (!v) return 0;
  const n = parseInt(v, 10);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/**
 * Dégressivité one-shot (projets) :
 *   < 2 000 €    → 0 %
 *   2 000-3 999 → -3 %
 *   4 000-6 999 → -5 %
 *   7 000-14 999 → -7 %
 *   ≥ 15 000 €   → -10 %
 */
function projectDiscountPct(amount: number): number {
  if (amount >= 15_000) return 10;
  if (amount >= 7_000) return 7;
  if (amount >= 4_000) return 5;
  if (amount >= 2_000) return 3;
  return 0;
}

/**
 * Dégressivité mensuelle (SEO/abonnements) — seuils plus bas car récurrent :
 *   < 400 €/mois  → 0 %
 *   400-799       → -3 %
 *   800-1 499     → -5 %
 *   ≥ 1 500       → -7 %
 */
function recurringDiscountPct(amount: number): number {
  if (amount >= 1_500) return 7;
  if (amount >= 800) return 5;
  if (amount >= 400) return 3;
  return 0;
}

function applyDiscount(raw: number, pct: number): number {
  return Math.round(raw * (1 - pct / 100));
}

// ─── Site vitrine ──────────────────────────────────────────────────────────

function estimateVitrine(c: EstimatorChoices): EstimateResult {
  // 1. Base + pages
  //    Forfait 5 pages = 590 € (cohérent plan Essentiel)
  //    Tranche 6-12 = +90 €/page → 12 pages ≈ 1220 € (proche Pro à 1300 €)
  //    Tranche 13-25 = +110 €/page (complexité accrue)
  //    Tranche 26+   = +130 €/page (architecture, perfs, SEO étendu)
  const pages = Math.max(1, parseInt0(c.pages_count) || 5);

  let basePrice = 590;
  const modifiers: BreakdownItem[] = [];

  if (pages > 5) {
    const tier1 = Math.min(pages - 5, 7); // pages 6 à 12
    if (tier1 > 0) modifiers.push({ label: `${tier1} page${tier1 > 1 ? 's' : ''} supplémentaire${tier1 > 1 ? 's' : ''} (6-12)`, amount: tier1 * 90 });
  }
  if (pages > 12) {
    const tier2 = Math.min(pages - 12, 13); // pages 13 à 25
    if (tier2 > 0) modifiers.push({ label: `${tier2} page${tier2 > 1 ? 's' : ''} supplémentaire${tier2 > 1 ? 's' : ''} (13-25)`, amount: tier2 * 110 });
  }
  if (pages > 25) {
    const tier3 = pages - 25;
    if (tier3 > 0) modifiers.push({ label: `${tier3} page${tier3 > 1 ? 's' : ''} supplémentaire${tier3 > 1 ? 's' : ''} (26+)`, amount: tier3 * 130 });
  }

  // 2. Modificateurs fonctionnels
  if (isYes(c.has_blog)) modifiers.push({ label: 'Blog intégré', amount: 250 });
  if (isYes(c.has_analytics)) modifiers.push({ label: 'Google Analytics + Google My Business optimisés', amount: 150 });
  if (isYes(c.has_member_area)) modifiers.push({ label: 'Espace membre / espace client', amount: 1200 });
  if (isYes(c.has_api_integrations)) modifiers.push({ label: 'Intégrations API tierces (CRM, ERP…)', amount: 800 });

  // 3. Détermination du plan recommandé (cohérent classification précédente)
  let plan = 'Essentiel';
  let reason = 'Site clé en main jusqu\'à 5 pages - plan Essentiel suffisant';
  let needsReview = false;

  if (pages > 25 || isYes(c.has_member_area) || isYes(c.has_api_integrations)) {
    plan = 'Sur mesure';
    reason = isYes(c.has_member_area)
      ? 'Espace membre demandé - projet personnalisé'
      : isYes(c.has_api_integrations)
        ? 'Intégrations tierces - architecture sur mesure'
        : 'Projet ambitieux (plus de 25 pages) - accompagnement personnalisé';
    needsReview = true;
  } else if (pages >= 6 || isYes(c.has_blog) || isYes(c.has_analytics)) {
    plan = 'Pro';
    reason = isYes(c.has_blog)
      ? 'Blog intégré - plan Pro avec SEO optimisé'
      : isYes(c.has_analytics)
        ? 'Analytics + Google My Business - plan Pro inclus'
        : 'Site complet de plus de 5 pages - plan Pro adapté';
  }

  const totalRaw = basePrice + modifiers.reduce((sum, m) => sum + m.amount, 0);
  const discountPct = projectDiscountPct(totalRaw);
  const totalFinal = applyDiscount(totalRaw, discountPct);

  return {
    plan,
    basePrice,
    modifiers,
    totalRaw,
    discountPct,
    totalFinal,
    isMonthly: false,
    needsExpertReview: needsReview,
    reason,
  };
}

// ─── Site e-commerce ───────────────────────────────────────────────────────

function estimateEcommerce(c: EstimatorChoices): EstimateResult {
  // 1. Base + produits
  //    Forfait 50 produits = 1 900 € (plan Boutique)
  //    Tranche 51-500 : ~+2.2 €/produit → atteint ~2 900 € à 500 (plan Pro)
  //    Tranche 501+   : +1.5 €/produit (économies d'échelle)
  const products = Math.max(1, parseInt0(c.products_count) || 50);

  let basePrice = 1900;
  const modifiers: BreakdownItem[] = [];

  if (products > 50) {
    const tier1 = Math.min(products - 50, 450); // 51 à 500
    if (tier1 > 0) modifiers.push({ label: `${tier1} produit${tier1 > 1 ? 's' : ''} supplémentaire${tier1 > 1 ? 's' : ''} (51-500)`, amount: Math.round(tier1 * 2.2) });
  }
  if (products > 500) {
    const tier2 = products - 500;
    if (tier2 > 0) modifiers.push({ label: `${tier2} produit${tier2 > 1 ? 's' : ''} supplémentaire${tier2 > 1 ? 's' : ''} (501+)`, amount: Math.round(tier2 * 1.5) });
  }

  // 2. Modificateurs fonctionnels
  if (isYes(c.has_marketing)) modifiers.push({ label: 'Email marketing + filtres avancés', amount: 400 });
  if (isYes(c.has_multi_payment)) modifiers.push({ label: 'Multi-paiement (PayPal, Apple Pay, etc.)', amount: 250 });
  if (isYes(c.has_erp)) modifiers.push({ label: 'Connexion ERP / CRM / PIM', amount: 1500 });
  if (isYes(c.is_b2b)) modifiers.push({ label: 'B2B / marketplace / abonnements récurrents', amount: 1000 });

  // 3. Plan recommandé
  let plan = 'Boutique';
  let reason = 'Catalogue jusqu\'à 50 produits - plan Boutique suffisant';
  let needsReview = false;

  if (products > 1000 || isYes(c.has_erp) || isYes(c.is_b2b)) {
    plan = 'Sur mesure';
    reason = isYes(c.is_b2b)
      ? 'B2B / marketplace / abonnements - architecture sur mesure'
      : isYes(c.has_erp)
        ? 'Connexion ERP/CRM - architecture sur mesure'
        : 'Catalogue très étendu (>1000 produits) - plan personnalisé';
    needsReview = true;
  } else if (products > 50 || isYes(c.has_marketing) || isYes(c.has_multi_payment)) {
    plan = 'E-commerce Pro';
    reason = isYes(c.has_marketing)
      ? 'Email marketing + filtres avancés - plan E-commerce Pro'
      : isYes(c.has_multi_payment)
        ? 'Multi-paiement - plan E-commerce Pro adapté'
        : `Catalogue de ${products} produits - plan E-commerce Pro`;
  }

  const totalRaw = basePrice + modifiers.reduce((sum, m) => sum + m.amount, 0);
  const discountPct = projectDiscountPct(totalRaw);
  const totalFinal = applyDiscount(totalRaw, discountPct);

  return {
    plan,
    basePrice,
    modifiers,
    totalRaw,
    discountPct,
    totalFinal,
    isMonthly: false,
    needsExpertReview: needsReview,
    reason,
  };
}

// ─── Référencement SEO ─────────────────────────────────────────────────────

function estimateSeo(c: EstimatorChoices): EstimateResult {
  // 1. Base + mots-clés
  //    Forfait 5 mots-clés = 190 €/mois (plan Essentiel)
  //    Tranche 6-15  : +20 €/mot-clé/mois → 15 = 390 € (plan Pro)
  //    Tranche 16-30 : +20 €/mot-clé/mois → 30 = 690 € (plan Autorité)
  //    Tranche 31+   : +15 €/mot-clé/mois (volume)
  const keywords = Math.max(1, parseInt0(c.keywords_count) || 5);

  let basePrice = 190;
  const modifiers: BreakdownItem[] = [];

  if (keywords > 5) {
    const tier = Math.min(keywords - 5, 25); // 6 à 30
    if (tier > 0) modifiers.push({ label: `${tier} mot${tier > 1 ? 's' : ''}-clé${tier > 1 ? 's' : ''} supplémentaire${tier > 1 ? 's' : ''}`, amount: tier * 20 });
  }
  if (keywords > 30) {
    const tier3 = keywords - 30;
    if (tier3 > 0) modifiers.push({ label: `${tier3} mot${tier3 > 1 ? 's' : ''}-clé${tier3 > 1 ? 's' : ''} additionnel${tier3 > 1 ? 's' : ''} (31+)`, amount: tier3 * 15 });
  }

  // 2. Contenus mensuels (radio : "1 / 4 / 8 contenus par mois")
  //    1 contenu inclus dans la base → modificateur uniquement si > 1
  const contentLabel = c.content_freq ?? '';
  if (contentLabel.startsWith('4 ')) {
    modifiers.push({ label: '4 contenus optimisés/mois (au lieu de 1)', amount: 200 });
  } else if (contentLabel.startsWith('8 ')) {
    modifiers.push({ label: '8 contenus optimisés/mois (au lieu de 1)', amount: 500 });
  }

  if (isYes(c.needs_link_building)) modifiers.push({ label: 'Stratégie de backlinks (link building)', amount: 200 });
  if (isYes(c.needs_pr)) modifiers.push({ label: 'Relations presse digitale (RP)', amount: 400 });
  if (c.geo_scope === 'National') modifiers.push({ label: 'Scope national (vs local)', amount: 200 });

  // 3. Plan recommandé
  let plan = 'Essentiel';
  let reason = 'Démarrage SEO local - plan Essentiel suffisant';
  let needsReview = false;

  if (keywords > 30 || isYes(c.needs_pr)) {
    plan = 'Autorité';
    reason = isYes(c.needs_pr)
      ? 'Relations presse digitale - plan Autorité'
      : `Stratégie SEO sur ${keywords} mots-clés - plan Autorité recommandé`;
    if (keywords > 50) {
      needsReview = true;
      reason = `${keywords} mots-clés : stratégie ambitieuse - affinage en échange recommandé`;
    }
  } else if (keywords > 15 || contentLabel.startsWith('4 ') || contentLabel.startsWith('8 ') || isYes(c.needs_link_building)) {
    plan = 'Pro';
    reason = isYes(c.needs_link_building)
      ? 'Link building actif - plan Pro avec backlinks'
      : contentLabel.startsWith('8 ')
        ? '8 contenus/mois - plan Pro/Autorité'
        : `Stratégie SEO sur ${keywords} mots-clés - plan Pro recommandé`;
  }

  const totalRaw = basePrice + modifiers.reduce((sum, m) => sum + m.amount, 0);
  const discountPct = recurringDiscountPct(totalRaw);
  const totalFinal = applyDiscount(totalRaw, discountPct);

  return {
    plan,
    basePrice,
    modifiers,
    totalRaw,
    discountPct,
    totalFinal,
    isMonthly: true,
    needsExpertReview: needsReview,
    reason,
  };
}

// ─── Façade ────────────────────────────────────────────────────────────────

export function estimate(service: EstimatorService, choices: EstimatorChoices): EstimateResult {
  switch (service) {
    case 'site-vitrine':
      return estimateVitrine(choices);
    case 'site-ecommerce':
      return estimateEcommerce(choices);
    case 'referencement-seo':
      return estimateSeo(choices);
  }
}
