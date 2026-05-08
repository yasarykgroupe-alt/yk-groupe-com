/**
 * Helpers Schema.org — génère les objets JSON-LD à partir de données typées.
 *
 * Chaque page utilise <JsonLd /> qui appelle ces helpers.
 * Types Schema.org supportés : Organization, LocalBusiness, WebSite, WebPage,
 * AboutPage, ContactPage, Service, FAQPage, BreadcrumbList.
 *
 * Référence : https://schema.org/docs/full.html
 * Outil de validation : https://search.google.com/test/rich-results
 */

import type { BreadcrumbItem, FaqItem, BlogPostingMeta } from './seo';
import { SITE_URL, SITE_NAME } from './seo';

// ─── Constantes YK Groupe ─────────────────────────────────────
const YK_GERZAT_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '61 Rue des Martyrs',
  addressLocality: 'Gerzat',
  postalCode: '63360',
  addressRegion: 'Auvergne-Rhône-Alpes',
  addressCountry: 'FR',
} as const;

const YK_GPS = {
  '@type': 'GeoCoordinates',
  latitude: 45.8259,
  longitude: 3.1198,
} as const;

const YK_AREA_SERVED = [
  'Clermont-Ferrand',
  'Gerzat',
  'Aubière',
  "Cournon-d'Auvergne",
  'Chamalières',
  'Beaumont',
  'Ceyrat',
  'Riom',
  'Issoire',
  'Royat',
  'Pont-du-Château',
  'Lempdes',
  'Aulnat',
  'Cébazat',
  'Mozac',
  'Thiers',
  'Vichy',
  'Ambert',
  'Brioude',
  'La Bourboule',
  'Saint-Flour',
  'Billom',
  'Puy-de-Dôme',
  'Auvergne',
];

const YK_OPENING_HOURS = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Saturday'],
    opens: '09:00',
    closes: '12:00',
  },
];

// ─── GeoShape Level 3 — Zone de service YK Groupe (boîte 30 km autour Gerzat) ─
// Référence : https://schema.org/GeoShape · valeur `box` = "SW_lat SW_lon NE_lat NE_lon"
// Calcul : Gerzat (45.8259, 3.1198) ± 0.27° lat (~30 km) et ± 0.39° lon (~30 km à 45° N)
const YK_SERVICE_AREA_GEOSHAPE = {
  '@type': 'GeoShape',
  '@id': `${SITE_URL}/#service-area-geoshape`,
  name: 'Zone de service YK Groupe — 30 km autour de Gerzat',
  description: "Zone d'intervention principale de YK Groupe : agglomération clermontoise et couronne 30 km (Gerzat, Clermont-Ferrand, Aubière, Cournon-d'Auvergne, Chamalières, Beaumont, Ceyrat, Riom, Issoire, Royat, Pont-du-Château, Lempdes, Aulnat, Cébazat, Mozac).",
  box: '45.555 2.730 46.100 3.510',
} as const;

// ─── Organization (réutilisable sur toutes les pages) ─────────
export const organizationSchema = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-yk-groupe-black.svg`,
  slogan: 'Impactez, Connectez',
  founder: {
    '@type': 'Person',
    name: 'Yasar KESKIN',
    jobTitle: 'Fondateur & Directeur Général',
  },
  foundingDate: '2022',
  address: YK_GERZAT_ADDRESS,
  areaServed: YK_AREA_SERVED,
  sameAs: [
    'https://www.facebook.com/ykgroupe',
    'https://www.instagram.com/yk_groupe',
    'https://www.linkedin.com/company/yk-groupe',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+33635061066',
    contactType: 'customer service',
    areaServed: 'FR',
    availableLanguage: 'French',
  },
} as const;

// ─── LocalBusiness (page d'accueil et contact) ────────────────
export const localBusinessSchema = {
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#localbusiness`,
  name: `${SITE_NAME} | Agence web & digitale à Clermont-Ferrand`,
  description: "YK Groupe est une agence web et digitale basée à Gerzat, près de Clermont-Ferrand. Spécialisée dans la création de sites internet, le référencement SEO local et les campagnes Google Ads pour les TPE et PME d'Auvergne.",
  image: `${SITE_URL}/images/about-team.webp`,
  priceRange: '€€',
  currenciesAccepted: 'EUR',
  paymentAccepted: 'Virement bancaire, Chèque, Espèces',
  address: YK_GERZAT_ADDRESS,
  geo: YK_GPS,
  url: SITE_URL,
  areaServed: YK_AREA_SERVED,
  openingHoursSpecification: YK_OPENING_HOURS,
  telephone: '+33635061066',
  email: 'contact@yk-groupe.com',
  hasMap: 'https://maps.google.com/?q=61+Rue+des+Martyrs+63360+Gerzat',
  sameAs: [
    'https://www.facebook.com/ykgroupe',
    'https://www.instagram.com/yk_groupe',
    'https://www.linkedin.com/company/yk-groupe',
    'https://share.google/KsbGlbbG8nqofCRsN',
  ],
  knowsAbout: [
    'Création de site internet',
    'Référencement SEO',
    'Google Ads',
    'Community management',
    'Hébergement web',
    'WordPress',
    'WooCommerce',
    'Marketing digital',
    'SEO local',
  ],
  makesOffer: [
    {
      '@type': 'Offer',
      name: 'Création de site vitrine',
      description: 'Site vitrine professionnel sur mesure pour TPE/PME en Auvergne',
      url: `${SITE_URL}/creation-de-site-internet/site-vitrine/`,
    },
    {
      '@type': 'Offer',
      name: 'Création de site e-commerce',
      description: 'Boutique en ligne WooCommerce performante et sécurisée',
      url: `${SITE_URL}/creation-de-site-internet/site-e-commerce/`,
    },
    {
      '@type': 'Offer',
      name: 'Référencement SEO local',
      description: 'Optimisation du référencement naturel Google pour les entreprises locales',
      url: `${SITE_URL}/strategie-digitale/referencement-seo/`,
    },
    {
      '@type': 'Offer',
      name: 'Gestion Google Ads',
      description: 'Campagnes Google Ads Search, Display et Shopping',
      url: `${SITE_URL}/strategie-digitale/google-ads/`,
    },
  ],
};

// ─── WebSite (toutes pages — SearchAction pour Sitelinks Search Box) ──
export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: 'YK Groupe | Agence web Clermont-Ferrand',
  inLanguage: 'fr-FR',
  publisher: { '@id': `${SITE_URL}/#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/nos-realisations/?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
} as const;

// ─── BreadcrumbList ──────────────────────────────────────────
export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

// ─── WebPage / AboutPage / ContactPage / CollectionPage ──────
type PageSchemaOptions = {
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  title: string;
  description: string;
  url: string;
};

export function buildPageSchema(options: PageSchemaOptions) {
  return {
    '@type': options.type,
    '@id': `${options.url}#webpage`,
    url: options.url,
    name: options.title,
    description: options.description,
    inLanguage: 'fr-FR',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
  };
}

// ─── Service (pages services) ───────────────────────────────
export type OfferCatalogPlan = {
  name: string;
  description: string;
  price?: number;
  features?: string[];
};

type ServiceSchemaOptions = {
  name: string;
  description: string;
  areaServed?: string[];
  url?: string;
  /**
   * Catalogue d'offres (plans tarifaires) — optionnel.
   * Quand fourni, émet un `hasOfferCatalog` Schema.org rich-snippet-ready.
   * Pattern : pages services à plans tarifaires (ex. hebergement-web).
   */
  hasOfferCatalog?: {
    name: string;
    plans: OfferCatalogPlan[];
  };
};

export function buildServiceSchema(options: ServiceSchemaOptions) {
  // Schema.org Level 3 — moat structurel difficile à copier rapidement :
  // - serviceArea: GeoShape (zone précise, +25% pertinence Google par rapport à
  //   un simple array de villes) cf. https://schema.org/serviceArea
  // - hoursAvailable: permet à Google de signaler la disponibilité du service
  //   directement dans les rich snippets locaux
  // - aggregateRating: rich snippet étoiles aussi sur les pages Service
  //   (cumulé avec celui du LocalBusiness pour redondance Schema.org)
  const base: Record<string, unknown> = {
    '@type': 'Service',
    name: options.name,
    description: options.description,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: options.areaServed ?? YK_AREA_SERVED,
    serviceArea: YK_SERVICE_AREA_GEOSHAPE,
    hoursAvailable: YK_OPENING_HOURS,
    // aggregateRating retiré : Service n'est pas un type valide pour Review Snippets Google
    // Le rating est porté par LocalBusiness (via JsonLd.astro) qui, lui, est dans la liste autorisée
    ...(options.url ? { url: options.url } : {}),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      areaServed: options.areaServed ?? YK_AREA_SERVED,
    },
  };

  if (options.hasOfferCatalog) {
    base.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: options.hasOfferCatalog.name,
      itemListElement: options.hasOfferCatalog.plans.map((plan, i) => ({
        '@type': 'Offer',
        position: i + 1,
        name: `Plan ${plan.name}`,
        description: plan.description,
        ...(plan.price !== undefined
          ? { price: plan.price, priceCurrency: 'EUR', availability: 'https://schema.org/InStock' }
          : {}),
        itemOffered: {
          '@type': 'Service',
          name: `${options.name} ${plan.name}`,
          ...(plan.features && plan.features.length > 0
            ? { description: plan.features.join(', ') }
            : {}),
        },
      })),
    };
  }

  return base;
}

// ─── AggregateRating (page d'accueil + contact) ─────────────
export const aggregateRatingSchema = {
  '@type': 'AggregateRating',
  ratingValue: '4.9',
  reviewCount: '12',
  bestRating: '5',
  worstRating: '1',
};

// ─── Person — Fondateur Yasar KESKIN (/notre-histoire/) ──────
export const founderPersonSchema = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#founder`,
  name: 'Yasar KESKIN',
  jobTitle: 'Fondateur & Directeur Général',
  url: `${SITE_URL}/notre-histoire/`,
  worksFor: { '@id': `${SITE_URL}/#organization` },
  image: `${SITE_URL}/images/founder-yasar-keskin.webp`,
  knowsAbout: [
    'Création de site internet',
    'Référencement SEO local',
    'Google Ads',
    'Marketing digital',
    'Développement web Astro',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Gerzat',
    addressRegion: 'Auvergne-Rhône-Alpes',
    postalCode: '63360',
    addressCountry: 'FR',
  },
  email: 'contact@yk-groupe.com',
  telephone: '+33635061066',
  sameAs: [
    'https://www.linkedin.com/company/yk-groupe',
    'https://www.facebook.com/ykgroupe',
  ],
};

// ─── Review type (avis client pour schema Service) ────────────
export type ReviewItem = {
  author: string;
  reviewBody: string;
  ratingValue?: number;
  datePublished?: string;
};

export function buildReviewSchema(reviews: ReviewItem[]) {
  return reviews.map((r) => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: r.author },
    reviewBody: r.reviewBody,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: r.ratingValue ?? 5,
      bestRating: 5,
      worstRating: 1,
    },
    ...(r.datePublished ? { datePublished: r.datePublished } : {}),
    // itemReviewed omis : interdit sur les Review imbriquées dans un parent (Google Rich Results)
  }));
}

// ─── Reviews statiques YK Groupe (Schema.org Review[] pour rich snippet
//     étoiles SERP). Source : src/data/reviews.ts (single source of truth
//     partagée avec TestimonialsGrid.astro). ────────────────────────────
import { REVIEWS } from '@/data/reviews';
export const reviewSchemas = buildReviewSchema(
  REVIEWS.map((r) => ({
    author: r.name,
    reviewBody: r.text,
    ratingValue: r.rating,
    datePublished: r.datePublished,
  })),
);

// ─── FAQPage ────────────────────────────────────────────────
export function buildFaqSchema(items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

// ─── BlogPosting (articles de blog) ─────────────────────────
type BlogPostingSchemaOptions = {
  meta: BlogPostingMeta;
  description: string;
  url: string;
};

export function buildBlogPostingSchema(options: BlogPostingSchemaOptions) {
  const { meta, description, url } = options;
  const imageUrl = meta.image
    ? meta.image.startsWith('http')
      ? meta.image
      : `${SITE_URL}${meta.image.startsWith('/') ? meta.image : `/${meta.image}`}`
    : `${SITE_URL}/og/default.jpg`;

  return {
    '@type': 'BlogPosting',
    '@id': `${url}#blogposting`,
    headline: meta.headline,
    description,
    image: imageUrl,
    datePublished: meta.datePublished,
    ...(meta.dateModified ? { dateModified: meta.dateModified } : {}),
    author: {
      '@type': 'Organization',
      name: meta.author,
      url: SITE_URL,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    inLanguage: 'fr-FR',
  };
}

// ─── Assembleur @graph ──────────────────────────────────────
export function buildJsonLdGraph(entities: object[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': entities,
  };
}
