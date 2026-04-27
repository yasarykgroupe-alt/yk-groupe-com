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

import type { BreadcrumbItem, FaqItem } from './seo';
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
];

// ─── Organization (réutilisable sur toutes les pages) ─────────
export const organizationSchema = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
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
} as const;

// ─── LocalBusiness (page d'accueil et contact) ────────────────
export const localBusinessSchema = {
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#localbusiness`,
  name: `${SITE_NAME} — Agence digitale à Clermont-Ferrand`,
  image: `${SITE_URL}/logo.svg`,
  priceRange: 'À partir de 1 200€',
  address: YK_GERZAT_ADDRESS,
  geo: YK_GPS,
  areaServed: YK_AREA_SERVED,
  openingHoursSpecification: YK_OPENING_HOURS,
  telephone: '+33635061066',
};

// ─── WebSite (toutes pages) ───────────────────────────────────
export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: 'fr-FR',
  publisher: { '@id': `${SITE_URL}/#organization` },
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
type ServiceSchemaOptions = {
  name: string;
  description: string;
  areaServed?: string[];
  priceRange?: string;
  url?: string;
};

export function buildServiceSchema(options: ServiceSchemaOptions) {
  return {
    '@type': 'Service',
    name: options.name,
    description: options.description,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: options.areaServed ?? YK_AREA_SERVED,
    ...(options.url ? { url: options.url } : {}),
    offers: {
      '@type': 'Offer',
      priceRange: options.priceRange ?? '€€',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      areaServed: options.areaServed ?? YK_AREA_SERVED,
    },
  };
}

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

// ─── Assembleur @graph ──────────────────────────────────────
export function buildJsonLdGraph(entities: object[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': entities,
  };
}
