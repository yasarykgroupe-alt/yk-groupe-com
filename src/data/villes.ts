import type { SeoFrontmatter } from '@lib/seo';

export interface ServiceItem {
  title: string;
  description: string;
  href: string;
  label: string;
}

export interface ArgumentItem {
  title: string;
  detail: string;
}

export interface VilleData {
  slug: string;
  name: string;
  frontmatter: SeoFrontmatter;
  subtitle: string;
  servicesSubheading: string;
  servicesDesc: string;
  argumentsDesc: string;
  ctaCardStrong: string;
  ctaCardBody: string;
  services: ServiceItem[];
  arguments_: ArgumentItem[];
}

export const villes: VilleData[] = [
  {
    slug: 'aubiere',
    name: 'Aubière',
    frontmatter: {
      title: 'Agence web Aubière — Création site & SEO | YK Groupe',
      description:
        'Aubière : création site internet professionnel, SEO local et Google Ads pour TPE/PME avec YK Groupe, agence digitale à Gerzat. Devis sous 24h.',
      ogImage: '/og/default.jpg',
      keywords: [
        'agence web Aubière',
        'création site internet Aubière',
        'SEO Aubière',
        'agence digitale Clermont-Ferrand',
        'site web PME Aubière',
        'référencement naturel Aubière',
        'Google Ads Aubière',
      ],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Aubière', url: '/agence-web-aubiere/' },
        ],
        service: {
          name: 'Agence web à Aubière — création de site & SEO local',
          description:
            "Création de site internet, SEO local et Google Ads pour les TPE/PME d'Aubière et de l'agglomération clermontoise. YK Groupe, agence digitale à Gerzat.",
          areaServed: ['Aubière', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Vous déplacez-vous à Aubière pour les rendez-vous ?',
            answer:
              "Bien sûr. Aubière est limitrophe de Clermont-Ferrand et à 15 minutes seulement de notre agence à Gerzat. Nous nous déplaçons facilement à Aubière pour les réunions de lancement, les points d'avancement et les formations. Visioconférence possible selon vos préférences.",
          },
          {
            question: 'Quel délai pour créer un site internet pour mon entreprise à Aubière ?',
            answer:
              'Un site vitrine standard est livré en 3 à 4 semaines. Un site e-commerce ou un site avec fonctionnalités avancées (espace client, catalogue, prise de rendez-vous) nécessite 5 à 8 semaines. Le planning est communiqué dans le devis et rigoureusement respecté.',
          },
          {
            question: "Quels types d'entreprises à Aubière accompagnez-vous ?",
            answer:
              "PME de la zone commerciale, artisans, professions de santé, consultants, commerces — Aubière concentre un tissu économique très dense en bordure de Clermont-Ferrand. Nous accompagnons tous les profils de TPE et PME avec des solutions adaptées à chaque secteur d'activité.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Aubière ?',
            answer:
              'Nos sites vitrine démarrent à 1 200€. Le tarif final dépend du nombre de pages, des fonctionnalités et du niveau de personnalisation graphique. Toutes nos offres incluent SEO on-page, responsive mobile, formulaire de contact sécurisé et 3 mois de suivi SEO. Devis gratuit sous 24h.',
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les TPE et PME d'Aubière dans leur transformation digitale. Création de site internet, SEO local et Google Ads — à 15 min de chez vous, depuis Gerzat.",
    servicesSubheading: "entreprises d'Aubière",
    servicesDesc:
      "Création de site internet, référencement SEO et campagnes Google Ads — une offre digitale complète pour les TPE et PME d'Aubière et de l'agglomération de Clermont-Ferrand.",
    argumentsDesc:
      "Nous intervenons dans toute la zone Aubière, Clermont-Ferrand, Cournon-d'Auvergne, Chamalières et le Puy-de-Dôme. Agence de proximité, réactive et orientée résultats.",
    ctaCardStrong: 'PME ou artisan à Aubière ?',
    ctaCardBody:
      "Votre concurrence à Clermont-Ferrand est déjà bien positionnée sur Google. Agir maintenant sur le SEO local d'Aubière, c'est capter un trafic qualifié avant que la concurrence s'en empare.",
    services: [
      {
        title: 'Création de site vitrine',
        description:
          "Site professionnel rapide et optimisé Google pour présenter votre activité à Aubière et dans l'agglomération clermontoise. Design sur mesure, 0 template générique.",
        href: '/creation-de-site-internet/site-vitrine/',
        label: 'En savoir plus sur le site vitrine',
      },
      {
        title: 'SEO local Aubière',
        description:
          'Référencement naturel ciblé sur Aubière, Clermont-Ferrand et le Puy-de-Dôme. Vos clients locaux vous trouvent sur Google avant vos concurrents directs.',
        href: '/strategie-digitale/referencement-seo/',
        label: 'En savoir plus sur le SEO',
      },
      {
        title: 'Google Ads Aubière',
        description:
          "Campagnes Google Ads géolocalisées sur Aubière et l'agglomération de Clermont-Ferrand. Leads qualifiés dès la première semaine, budget optimisé.",
        href: '/strategie-digitale/google-ads/',
        label: 'En savoir plus sur Google Ads',
      },
    ],
    arguments_: [
      {
        title: "À 15 min d'Aubière",
        detail:
          "Notre agence est basée à Gerzat, à seulement 15 minutes d'Aubière. Proximité maximale pour des échanges rapides et un suivi de projet sans friction.",
      },
      {
        title: "Connaissance de l'agglomération",
        detail:
          "Aubière est au cœur de la métropole clermontoise. Nous connaissons parfaitement les zones commerciales, le tissu PME et les habitudes des consommateurs locaux.",
      },
      {
        title: '150+ clients satisfaits',
        detail:
          "Plus de 150 TPE et PME d'Auvergne nous font confiance depuis 2022 : Clermont-Ferrand, Aubière, Gerzat, Cournon, Cébazat — toute l'agglomération est notre terrain.",
      },
      {
        title: 'Résultats mesurables',
        detail:
          'Positions Google, trafic organique, taux de conversion — chaque indicateur est suivi et reporté mensuellement. Vous mesurez le retour concret de votre investissement digital.',
      },
    ],
  },
  {
    slug: 'chamalieres',
    name: 'Chamalières',
    frontmatter: {
      title: 'Agence web Chamalières — Site & SEO | YK Groupe',
      description:
        "Chamalières : création site internet, SEO local et Google Ads pour professions libérales, commerces et PME. YK Groupe, agence digitale à Gerzat. Devis 24h.",
      ogImage: '/og/default.jpg',
      keywords: [
        'agence web Chamalières',
        'création site internet Chamalières',
        'SEO Chamalières',
        'agence digitale Clermont-Ferrand',
        'site web profession libérale Chamalières',
        'référencement naturel Chamalières',
        'Google Ads Chamalières',
      ],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Chamalières', url: '/agence-web-chamalieres/' },
        ],
        service: {
          name: 'Agence web à Chamalières — création de site & SEO local',
          description:
            "Création de site internet, SEO local et Google Ads pour professions libérales, commerces et PME de Chamalières et de la métropole clermontoise. YK Groupe, agence digitale à Gerzat.",
          areaServed: ['Chamalières', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Vous déplacez-vous à Chamalières pour les rendez-vous ?',
            answer:
              "Bien sûr. Chamalières est limitrophe de Clermont-Ferrand côté ouest et à environ 20 minutes de notre agence à Gerzat. Nous nous déplaçons facilement pour les réunions de cadrage, la présentation des maquettes et les formations à la prise en main de votre site. Visioconférence aussi disponible selon vos préférences.",
          },
          {
            question: 'Quel délai pour créer un site internet pour mon entreprise à Chamalières ?',
            answer:
              "Un site vitrine standard est livré en 3 à 4 semaines. Un site avec fonctionnalités avancées (espace client sécurisé, prise de rendez-vous, catalogue) nécessite 5 à 8 semaines. Nous communiquons un planning précis dès la signature du devis et le tenons rigoureusement.",
          },
          {
            question: "Quels types d'entreprises à Chamalières accompagnez-vous ?",
            answer:
              "Médecins, dentistes, avocats, notaires, kinésithérapeutes, opticiens, commerces de centre-ville, hôtels et établissements thermaux — Chamalières concentre une forte densité de professions libérales et de commerces premium. Nous adaptons chaque site à votre secteur d'activité et à votre clientèle.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Chamalières ?',
            answer:
              'Nos sites vitrine démarrent à 1 200€. Le tarif final dépend du nombre de pages, des fonctionnalités (formulaires sécurisés, prise de rendez-vous Doctolib, galerie, blog) et du niveau de personnalisation graphique. Toutes nos offres incluent SEO on-page, responsive mobile, formulaire RGPD et 3 mois de suivi SEO. Devis gratuit sous 24h.',
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les professions libérales, commerces et PME de Chamalières dans leur transformation digitale. Création de site internet, SEO local et Google Ads — à 20 min de chez vous, depuis Gerzat.",
    servicesSubheading: 'entreprises de Chamalières',
    servicesDesc:
      "Création de site internet, référencement SEO et campagnes Google Ads — une offre digitale premium pour les professions libérales, commerces et PME de Chamalières et de la métropole.",
    argumentsDesc:
      "Nous intervenons dans toute la zone Chamalières, Royat, Clermont-Ferrand, Beaumont et le Puy-de-Dôme. Agence de proximité, réactive et orientée résultats.",
    ctaCardStrong: 'Profession libérale, commerce ou PME à Chamalières ?',
    ctaCardBody:
      "88 % des patients et clients vérifient un professionnel sur Google avant de prendre rendez-vous. Un site internet soigné et un référencement local impeccable sont indispensables pour rester visible.",
    services: [
      {
        title: 'Création de site vitrine',
        description:
          "Site professionnel premium pour présenter votre activité à Chamalières et dans la métropole clermontoise. Design sur mesure, élégant et performant — adapté aux exigences des professions libérales.",
        href: '/creation-de-site-internet/site-vitrine/',
        label: 'En savoir plus sur le site vitrine',
      },
      {
        title: 'SEO local Chamalières',
        description:
          'Référencement naturel ciblé sur Chamalières, Clermont-Ferrand et le Puy-de-Dôme. Vos patients, clients et prospects locaux vous trouvent sur Google avant vos confrères.',
        href: '/strategie-digitale/referencement-seo/',
        label: 'En savoir plus sur le SEO',
      },
      {
        title: 'Google Ads Chamalières',
        description:
          "Campagnes Google Ads géolocalisées sur Chamalières, Royat et l'agglomération clermontoise. Leads qualifiés rapidement, budget optimisé pour TPE et professions libérales.",
        href: '/strategie-digitale/google-ads/',
        label: 'En savoir plus sur Google Ads',
      },
    ],
    arguments_: [
      {
        title: 'À 20 min de Chamalières',
        detail:
          "Notre agence est basée à Gerzat, à environ 20 minutes de Chamalières. Proximité, réactivité et déplacements simples — un suivi de projet fluide et toujours disponible.",
      },
      {
        title: 'Expertise professions libérales',
        detail:
          "Chamalières concentre une forte densité de médecins, avocats, notaires et professions de santé. Nous maîtrisons les codes de la communication premium et les contraintes RGPD/déontologiques propres à ces métiers.",
      },
      {
        title: '150+ clients satisfaits',
        detail:
          "Plus de 150 TPE, PME et professions libérales d'Auvergne nous font confiance depuis 2022 : Clermont-Ferrand, Chamalières, Royat, Aubière, Cournon-d'Auvergne — toute la métropole.",
      },
      {
        title: 'Résultats mesurables',
        detail:
          'Positions Google, trafic organique, prises de rendez-vous, demandes de contact — chaque indicateur est suivi et reporté mensuellement. Vous mesurez le ROI réel de votre investissement digital.',
      },
    ],
  },
  {
    slug: 'cournon-dauvergne',
    name: "Cournon-d'Auvergne",
    frontmatter: {
      title: "Agence web Cournon-d'Auvergne — Site & SEO | YK",
      description:
        "Cournon-d'Auvergne : création site internet, SEO local et Google Ads pour TPE/PME avec YK Groupe, agence digitale à Gerzat. Devis gratuit sous 24h.",
      ogImage: '/og/default.jpg',
      keywords: [
        "agence web Cournon-d'Auvergne",
        "création site internet Cournon-d'Auvergne",
        "SEO Cournon-d'Auvergne",
        'agence digitale Puy-de-Dôme',
        "site web PME Cournon-d'Auvergne",
        "référencement naturel Cournon-d'Auvergne",
        "Google Ads Cournon-d'Auvergne",
      ],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: "Agence web Cournon-d'Auvergne", url: '/agence-web-cournon-dauvergne/' },
        ],
        service: {
          name: "Agence web à Cournon-d'Auvergne — création de site & SEO local",
          description:
            "Création de site internet, SEO local et Google Ads pour les TPE/PME, commerces et artisans de Cournon-d'Auvergne et de l'agglomération clermontoise. YK Groupe, agence digitale à Gerzat.",
          areaServed: ["Cournon-d'Auvergne", 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: "Vous déplacez-vous à Cournon-d'Auvergne pour les rendez-vous ?",
            answer:
              "Bien sûr. Cournon-d'Auvergne est à environ 15 minutes de notre agence basée à Gerzat. Nous nous déplaçons pour les réunions de cadrage, la présentation des maquettes et les formations à la prise en main du site. Visioconférence également possible selon vos préférences.",
          },
          {
            question:
              "Quel délai pour créer un site internet pour mon entreprise à Cournon-d'Auvergne ?",
            answer:
              "Un site vitrine standard est livré en 3 à 4 semaines. Un site e-commerce ou un projet plus avancé (catalogue produits, espace client, réservation) nécessite 5 à 8 semaines. Le planning est précisé dans le devis et tenu rigoureusement.",
          },
          {
            question: "Quels types d'entreprises à Cournon-d'Auvergne accompagnez-vous ?",
            answer:
              "Commerces de centre-ville et de la Plaine, artisans, professions libérales, PME des zones d'activité, exposants de la Grande Halle d'Auvergne — Cournon-d'Auvergne réunit un tissu économique varié, de l'événementiel au commerce de proximité. Nous accompagnons tous les profils avec des solutions sur mesure.",
          },
          {
            question: "Quel est le tarif pour un site vitrine à Cournon-d'Auvergne ?",
            answer:
              "Nos sites vitrine démarrent à 1 200€. Le tarif final dépend du nombre de pages, des fonctionnalités (formulaires, galerie, blog, réservation) et du niveau de personnalisation. Toutes nos offres incluent SEO on-page, responsive mobile, formulaire sécurisé et 3 mois de suivi SEO. Devis gratuit sous 24h.",
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les TPE, PME et commerces de Cournon-d'Auvergne dans leur transformation digitale. Création de site internet, SEO local et Google Ads — à 15 min de chez vous, depuis Gerzat.",
    servicesSubheading: "entreprises de Cournon-d'Auvergne",
    servicesDesc:
      "Création de site internet, référencement SEO et campagnes Google Ads — une offre digitale complète pour les TPE, PME et commerces de Cournon-d'Auvergne et de la métropole clermontoise.",
    argumentsDesc:
      "Nous intervenons dans toute la zone Cournon-d'Auvergne, Clermont-Ferrand, Aubière, Lempdes et le Puy-de-Dôme. Agence de proximité, réactive et orientée résultats.",
    ctaCardStrong: "Commerce, artisan ou PME à Cournon-d'Auvergne ?",
    ctaCardBody:
      "La concurrence dans la métropole clermontoise est dense. Un site internet professionnel et un référencement local soigné font la différence pour capter les clients de Cournon, de la Plaine et de tout le bassin.",
    services: [
      {
        title: 'Création de site vitrine',
        description:
          "Site professionnel rapide et optimisé Google pour présenter votre activité à Cournon-d'Auvergne et dans l'agglomération clermontoise. Design sur mesure, 0 template générique.",
        href: '/creation-de-site-internet/site-vitrine/',
        label: 'En savoir plus sur le site vitrine',
      },
      {
        title: "SEO local Cournon-d'Auvergne",
        description:
          "Référencement naturel ciblé sur Cournon-d'Auvergne, Clermont-Ferrand et le Puy-de-Dôme. Vos clients locaux vous trouvent sur Google avant vos concurrents directs.",
        href: '/strategie-digitale/referencement-seo/',
        label: 'En savoir plus sur le SEO',
      },
      {
        title: "Google Ads Cournon-d'Auvergne",
        description:
          "Campagnes Google Ads géolocalisées sur Cournon-d'Auvergne et l'agglomération de Clermont-Ferrand. Leads qualifiés dès la première semaine, budget maîtrisé.",
        href: '/strategie-digitale/google-ads/',
        label: 'En savoir plus sur Google Ads',
      },
    ],
    arguments_: [
      {
        title: "À 15 min de Cournon-d'Auvergne",
        detail:
          "Notre agence est basée à Gerzat, à environ 15 minutes de Cournon-d'Auvergne. Proximité réelle, réactivité garantie.",
      },
      {
        title: 'Commerce, artisanat, industrie',
        detail:
          "Cournon-d'Auvergne réunit des zones commerciales denses, des artisans et des PME industrielles. Nous connaissons ce tissu économique et adaptons chaque projet.",
      },
      {
        title: '150+ clients locaux',
        detail:
          "Plus de 150 TPE et PME d'Auvergne nous font confiance depuis 2022. Nos réalisations couvrent tout le territoire de Cournon à Clermont-Ferrand.",
      },
      {
        title: 'Résultats mesurables',
        detail:
          "Tableau de bord SEO, rapports mensuels, positions Google suivies. Vous mesurez le retour sur investissement de chaque euro dépensé en digital.",
      },
    ],
  },
  {
    slug: 'issoire',
    name: 'Issoire',
    frontmatter: {
      title: 'Agence web Issoire — Création site & SEO | YK Groupe',
      description:
        'Issoire : création site internet professionnel, SEO local et Google Ads avec YK Groupe, agence digitale à Gerzat. Devis gratuit sous 24h.',
      ogImage: '/og/default.jpg',
      keywords: [
        'agence web Issoire',
        'création site internet Issoire',
        'SEO Issoire',
        'agence digitale Puy-de-Dôme',
        'référencement naturel Issoire',
        'site web PME Issoire',
      ],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Issoire', url: '/agence-web-issoire/' },
        ],
        service: {
          name: 'Agence web à Issoire — création de site & SEO local',
          description:
            "Création de site internet, SEO local et Google Ads pour les TPE/PME, artisans et industriels d'Issoire et du bassin Puy-de-Dôme. YK Groupe, agence digitale à Gerzat.",
          areaServed: ['Issoire', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Vous déplacez-vous à Issoire pour les rendez-vous ?',
            answer:
              "Oui. YK Groupe se déplace à Issoire et dans l'ensemble du Puy-de-Dôme pour les réunions de cadrage, les validations intermédiaires et les formations à la prise en main de votre site. Issoire est à environ 40 minutes de notre agence à Gerzat. Les réunions en visioconférence sont également disponibles.",
          },
          {
            question: 'Quel délai pour créer un site internet pour mon entreprise à Issoire ?',
            answer:
              'Un site vitrine standard est livré en 3 à 4 semaines. Un site e-commerce ou un projet avec des fonctionnalités spécifiques (catalogue produits, espace client, réservation) requiert 5 à 8 semaines. Nous vous fournissons un planning précis dès le devis accepté.',
          },
          {
            question: "Quels types d'entreprises à Issoire accompagnez-vous ?",
            answer:
              "Sous-traitants industriels, artisans du bâtiment, professions de santé, commerces de centre-ville, associations — nous accompagnons tous les profils de TPE et PME à Issoire. Notre expertise couvre aussi bien les secteurs industriels (Safran et équipementiers) que les commerces et services de proximité.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Issoire ?',
            answer:
              'Nos sites vitrine démarrent à 1 200€. Le tarif varie selon le nombre de pages, les fonctionnalités et le niveau de personnalisation. Tous nos projets incluent le SEO on-page, la version mobile, le formulaire de contact sécurisé et 3 mois de suivi SEO. Devis gratuit sous 24h.',
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les TPE, PME industrielles et artisans d'Issoire dans leur développement digital. Création de site internet, SEO local et Google Ads — résultats concrets, depuis Gerzat.",
    servicesSubheading: "entreprises d'Issoire",
    servicesDesc:
      "Création de site internet, référencement SEO et campagnes Google Ads — une offre digitale complète adaptée aux artisans, PME industrielles et commerces d'Issoire et du Puy-de-Dôme.",
    argumentsDesc:
      'Nous intervenons dans toute la zone Issoire, Clermont-Ferrand, Brioude et le Puy-de-Dôme. Agence de proximité, engagée sur les résultats des TPE/PME d’Auvergne.',
    ctaCardStrong: 'Sous-traitant, artisan ou commerçant à Issoire ?',
    ctaCardBody:
      "Un site internet professionnel vous rend visible sur Google 24h/24, même quand vous êtes en atelier ou en clientèle.",
    services: [
      {
        title: 'Création de site vitrine',
        description:
          'Site professionnel sur mesure pour présenter votre activité à Issoire et dans le bassin Puy-de-Dôme. Rapide, SEO-friendly et optimisé mobile dès la livraison.',
        href: '/creation-de-site-internet/site-vitrine/',
        label: 'En savoir plus sur le site vitrine',
      },
      {
        title: 'SEO local Issoire',
        description:
          'Référencement naturel ciblé sur Issoire, Clermont-Ferrand et le Puy-de-Dôme. Vos clients vous trouvent sur Google avant vos concurrents.',
        href: '/strategie-digitale/referencement-seo/',
        label: 'En savoir plus sur le SEO',
      },
      {
        title: 'Google Ads Issoire',
        description:
          'Campagnes Google Ads géolocalisées sur Issoire et la région Auvergne. Leads qualifiés dès la première semaine, budget optimisé.',
        href: '/strategie-digitale/google-ads/',
        label: 'En savoir plus sur Google Ads',
      },
    ],
    arguments_: [
      {
        title: "À 40 min d'Issoire",
        detail:
          "Notre agence est basée à Gerzat, à environ 40 minutes d'Issoire. Proximité réelle, réactivité garantie — nous nous déplaçons dès que nécessaire.",
      },
      {
        title: 'Terrain industriel et artisanal',
        detail:
          "Issoire abrite un tissu industriel dense (Safran, équipementiers) et un artisanat riche. Nous connaissons ces marchés et adaptons chaque projet au secteur d'activité.",
      },
      {
        title: '150+ clients en Auvergne',
        detail:
          "Plus de 150 TPE et PME d'Auvergne nous font confiance. Clermont-Ferrand, Gerzat, Cournon, Issoire — nos réalisations couvrent tout le territoire.",
      },
      {
        title: 'Résultats mesurables',
        detail:
          "Tableau de bord SEO, rapports mensuels, positions Google suivies. Vous mesurez le retour sur investissement de chaque euro dépensé en digital.",
      },
    ],
  },
  {
    slug: 'riom',
    name: 'Riom',
    frontmatter: {
      title: 'Agence web à Riom — Création site & SEO | YK Groupe',
      description:
        'Riom : création site internet professionnel, SEO local et Google Ads avec YK Groupe, agence digitale à Gerzat. Devis gratuit sous 24h.',
      ogImage: '/og/default.jpg',
      keywords: [
        'agence web Riom',
        'création site internet Riom',
        'SEO Riom',
        'agence digitale Puy-de-Dôme',
        'référencement naturel Riom',
        'site web professionnel Riom',
      ],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Riom', url: '/agence-web-riom/' },
        ],
        service: {
          name: 'Agence web à Riom — création de site & SEO local',
          description:
            "Création de site internet, SEO local et Google Ads pour les artisans, commerçants et PME de Riom et du bassin clermontois. YK Groupe, agence digitale à Gerzat.",
          areaServed: ['Riom', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Vous déplacez-vous à Riom pour les rendez-vous ?',
            answer:
              'Oui. YK Groupe se déplace à Riom et dans tout le Puy-de-Dôme pour les réunions de lancement, les points de suivi et les formations. Riom est à moins de 30 minutes de notre agence à Gerzat. Nous proposons aussi des réunions en visioconférence selon vos préférences.',
          },
          {
            question: 'Quel délai pour créer un site internet pour mon entreprise à Riom ?',
            answer:
              "Pour un site vitrine standard (jusqu'à 8 pages), comptez 3 à 4 semaines du brief à la mise en ligne. Un site e-commerce ou un projet avec fonctionnalités sur mesure nécessite 5 à 8 semaines. Nous vous communiquons un planning détaillé dès le devis.",
          },
          {
            question: "Quels types d'entreprises à Riom accompagnez-vous ?",
            answer:
              "Artisans, commerçants du centre-ville médiéval, professions libérales, PME industrielles, associations — nous travaillons avec tous les profils de TPE/PME à Riom et dans la région Auvergne. Notre portefeuille compte plus de 150 clients locaux avec des besoins très variés.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Riom ?',
            answer:
              'Nos sites vitrine démarrent à 1 200€ pour les structures simples. Le tarif final dépend du nombre de pages, des fonctionnalités souhaitées (formulaires, galerie, blog, réservation) et du niveau de personnalisation graphique. Devis gratuit et sans engagement sous 24h.',
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les artisans, commerçants et PME de Riom dans leur transformation digitale. Création de site internet, SEO local et Google Ads — à 30 min de chez vous, depuis Gerzat.",
    servicesSubheading: 'entreprises de Riom',
    servicesDesc:
      "De la création de site internet au référencement SEO local, YK Groupe propose une offre digitale complète pensée pour les TPE et PME de Riom et du Puy-de-Dôme.",
    argumentsDesc:
      'Nous intervenons dans toute la zone Riom, Vichy, Clermont-Ferrand et le Puy-de-Dôme. Agence de proximité, nous connaissons les enjeux locaux des TPE et PME auvergnates.',
    ctaCardStrong: 'Vous êtes artisan ou commerçant à Riom ?',
    ctaCardBody:
      "En 2025, 88 % des consommateurs cherchent un professionnel local sur Google avant de le contacter. Sans site internet professionnel, vous perdez des clients chaque jour.",
    services: [
      {
        title: 'Création de site vitrine',
        description:
          'Un site professionnel rapide, optimisé Google et adapté aux mobiles pour présenter votre activité à Riom et attirer de nouveaux clients en Auvergne.',
        href: '/creation-de-site-internet/site-vitrine/',
        label: 'En savoir plus sur le site vitrine',
      },
      {
        title: 'SEO local Riom',
        description:
          'Référencement naturel ciblé sur Riom et le bassin Puy-de-Dôme. Vos clients potentiels vous trouvent sur Google avant vos concurrents locaux.',
        href: '/strategie-digitale/referencement-seo/',
        label: 'En savoir plus sur le SEO',
      },
      {
        title: 'Google Ads Riom',
        description:
          'Campagnes Google Ads géolocalisées sur Riom et Clermont-Ferrand. Résultats visibles dès la première semaine, budget maîtrisé au centime.',
        href: '/strategie-digitale/google-ads/',
        label: 'En savoir plus sur Google Ads',
      },
    ],
    arguments_: [
      {
        title: 'À 30 min de Riom',
        detail:
          'Notre agence est basée à Gerzat, à moins de 30 minutes de Riom. Nous nous déplaçons facilement pour chaque étape de votre projet.',
      },
      {
        title: 'Connaissance du marché auvergnat',
        detail:
          "Nous connaissons le tissu économique de Riom, de Clermont-Ferrand et du Puy-de-Dôme. Artisans, commerces médiévaux, PME — nous comprenons vos clients.",
      },
      {
        title: '150+ clients locaux',
        detail:
          "Plus de 150 TPE et PME d'Auvergne nous font confiance depuis 2022. Nos réalisations parlent pour nous.",
      },
      {
        title: 'Résultats mesurables',
        detail:
          "Chaque mission inclut un suivi des positions SEO et du trafic. Vous voyez l'impact réel de votre investissement mois après mois.",
      },
    ],
  },
  {
    slug: 'thiers',
    name: 'Thiers',
    frontmatter: {
      title: 'Agence web Thiers — Création site & SEO | YK Groupe',
      description:
        'Thiers : création site internet pour artisans couteliers, PME et commerces. SEO local et Google Ads avec YK Groupe, agence Auvergne. Devis sous 24h.',
      ogImage: '/og/default.jpg',
      keywords: [
        'agence web Thiers',
        'création site internet Thiers',
        'SEO Thiers',
        'site web artisan coutelier Thiers',
        'agence digitale Puy-de-Dôme',
        'référencement naturel Thiers',
      ],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Thiers', url: '/agence-web-thiers/' },
        ],
        service: {
          name: 'Agence web à Thiers — création de site & SEO local',
          description:
            "Création de site internet, e-commerce et SEO local pour les couteliers, artisans et PME de Thiers et du Puy-de-Dôme. YK Groupe, agence digitale à Gerzat.",
          areaServed: ['Thiers', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Vous déplacez-vous à Thiers pour les rendez-vous ?',
            answer:
              "Oui. YK Groupe se déplace à Thiers pour les réunions de projet. Thiers est à environ 40 minutes de notre agence à Gerzat. Nous proposons également des réunions en visioconférence pour les échanges intermédiaires, selon votre emploi du temps.",
          },
          {
            question: 'Quel délai pour créer un site internet pour mon entreprise à Thiers ?',
            answer:
              'Un site vitrine pour un artisan ou un commerce est livré en 3 à 4 semaines. Un site e-commerce pour vendre vos produits en ligne (couteaux, articles artisanaux) nécessite 5 à 8 semaines selon le catalogue. Délai précisé dans le devis accepté.',
          },
          {
            question: "Quels types d'entreprises à Thiers accompagnez-vous ?",
            answer:
              "Couteliers, artisans du patrimoine, PME de la zone industrielle, commerces touristiques, hébergements — nous accompagnons toutes les entreprises de Thiers. Notre expertise en e-commerce est particulièrement adaptée aux artisans qui souhaitent vendre leurs créations en ligne.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Thiers ?',
            answer:
              "Nos sites vitrine démarrent à 1 200€. Un site e-commerce avec catalogue produits, paiement en ligne et gestion des commandes est tarifé à partir de 2 500€. Tous les projets incluent SEO on-page, responsive mobile et 3 mois de suivi. Devis gratuit sous 24h.",
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les couteliers, artisans et PME de Thiers dans leur transformation digitale. Création de site internet, SEO local, e-commerce — à 40 min de chez vous, depuis Gerzat.",
    servicesSubheading: 'entreprises de Thiers',
    servicesDesc:
      "Coutellerie artisanale, tourisme patrimonial, PME industrielles — YK Groupe propose une offre digitale complète pour les entreprises de Thiers et du Puy-de-Dôme.",
    argumentsDesc:
      'Nous intervenons dans toute la zone Thiers, Ambert, Clermont-Ferrand et le Puy-de-Dôme. Agence de proximité, nous valorisons le savoir-faire artisanal auvergnat sur le web.',
    ctaCardStrong: 'Artisan coutelier ou commerçant à Thiers ?',
    ctaCardBody:
      "Votre savoir-faire mérite d'être visible en ligne — à l'échelle locale et nationale. Un site e-commerce bien référencé vous permet de vendre vos créations au-delà du Puy-de-Dôme.",
    services: [
      {
        title: 'Création de site vitrine',
        description:
          'Site professionnel pour présenter votre savoir-faire à Thiers et au-delà. Design sur mesure, SEO intégré, optimisé pour les mobiles dès la livraison.',
        href: '/creation-de-site-internet/site-vitrine/',
        label: 'En savoir plus sur le site vitrine',
      },
      {
        title: 'SEO local Thiers',
        description:
          'Référencement naturel ciblé sur Thiers, Clermont-Ferrand et le Puy-de-Dôme. Vos clients et vos prospects vous trouvent en premier sur Google.',
        href: '/strategie-digitale/referencement-seo/',
        label: 'En savoir plus sur le SEO',
      },
      {
        title: 'Google Ads Thiers',
        description:
          'Campagnes Google Ads pour toucher des clients au-delà de Thiers : Clermont-Ferrand, Auvergne, toute la France pour les artisans qui vendent en ligne.',
        href: '/strategie-digitale/google-ads/',
        label: 'En savoir plus sur Google Ads',
      },
    ],
    arguments_: [
      {
        title: 'À 40 min de Thiers',
        detail:
          "Basée à Gerzat, YK Groupe est à moins de 40 minutes de Thiers. Nous nous déplaçons pour chaque étape clé de votre projet digital.",
      },
      {
        title: 'Expertise artisanat et e-commerce',
        detail:
          "Thiers est la capitale française de la coutellerie. Nous créons des sites qui mettent en valeur l'artisanat local et permettent aux artisans de vendre en ligne sur toute la France.",
      },
      {
        title: '150+ clients en Auvergne',
        detail:
          "Plus de 150 TPE et PME d'Auvergne nous font confiance depuis 2022. Des artisans de Thiers aux commerçants de Clermont-Ferrand.",
      },
      {
        title: 'Résultats concrets',
        detail:
          "Positions SEO, trafic, leads, ventes en ligne — chaque indicateur est suivi et rapporté. Vous mesurez ce que le digital apporte à votre activité.",
      },
    ],
  },
  {
    slug: 'vichy',
    name: 'Vichy',
    frontmatter: {
      title: 'Agence web Vichy — Création site & SEO | YK Groupe',
      description:
        'Vichy : création site internet, SEO local et Google Ads pour hôtels, restaurants et commerces. YK Groupe, agence digitale Auvergne. Devis sous 24h.',
      ogImage: '/og/default.jpg',
      keywords: [
        'agence web Vichy',
        'création site internet Vichy',
        'SEO Vichy',
        'agence digitale Allier',
        'site web hôtel Vichy',
        'référencement naturel Vichy',
        'Google Ads Vichy',
      ],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Vichy', url: '/agence-web-vichy/' },
        ],
        service: {
          name: 'Agence web à Vichy — création de site & SEO local',
          description:
            "Création de site internet, SEO local et Google Ads pour hôtels, restaurants, spas et commerces de Vichy et de l'Allier. YK Groupe, agence digitale à Gerzat.",
          areaServed: ['Vichy', 'Clermont-Ferrand', 'Allier', 'Auvergne'],
        },
        faq: [
          {
            question: 'Vous déplacez-vous à Vichy pour les rendez-vous ?',
            answer:
              "Oui. YK Groupe intervient à Vichy et dans tout le bassin Allier / Auvergne. Vichy est à environ 45 minutes de notre agence à Gerzat. Nous nous déplaçons pour le brief initial, la présentation des maquettes et la formation à la prise en main de votre site. Les échanges peuvent aussi se faire en visioconférence pour plus de flexibilité.",
          },
          {
            question: 'Quel délai pour créer un site internet pour mon hôtel ou restaurant à Vichy ?',
            answer:
              'Pour un hôtel ou un restaurant, comptez 4 à 6 semaines selon les fonctionnalités souhaitées : galerie photos, menu en ligne, module de réservation, intégration TripAdvisor. Un site vitrine simple (artisan, commerce) est livré en 3 à 4 semaines. Délai communiqué précisément dans le devis.',
          },
          {
            question: "Quels types d'entreprises à Vichy accompagnez-vous ?",
            answer:
              "Hôtels thermaux, restaurants, spas, commerces de centre-ville, professions libérales, artisans, associations — nous accompagnons tous les secteurs actifs à Vichy. Notre connaissance du tourisme thermal et de l'hôtellerie nous permet de créer des sites qui convertissent les visiteurs en réservations.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Vichy ?',
            answer:
              'Nos sites vitrine démarrent à 1 200€. Un site hôtel ou restaurant avec galerie, menus et système de réservation est tarifé sur devis selon les fonctionnalités. Tous nos projets incluent SEO on-page, responsive mobile, formulaire sécurisé et 3 mois de suivi SEO. Devis gratuit sous 24h.',
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les hôtels, restaurants, spas et commerces de Vichy dans leur transformation digitale. Création de site internet, SEO local et Google Ads — à 45 min de chez vous, depuis Gerzat.",
    servicesSubheading: 'entreprises de Vichy',
    servicesDesc:
      "Hôtellerie thermale, gastronomie, commerces de centre-ville, artisans — YK Groupe crée des sites internet performants adaptés à chaque secteur d'activité à Vichy et dans l'Allier.",
    argumentsDesc:
      "Nous intervenons dans toute la zone Vichy, Moulins, Clermont-Ferrand et l'Allier. Agence de proximité, nous comprenons les enjeux du tourisme thermal et du commerce local.",
    ctaCardStrong: 'Votre établissement à Vichy est-il bien visible en ligne ?',
    ctaCardBody:
      'Les touristes et les clients locaux cherchent hôtels, restaurants et soins sur Google avant de réserver. Un site internet professionnel et bien référencé est indispensable pour capter cette clientèle.',
    services: [
      {
        title: 'Création de site vitrine',
        description:
          'Site professionnel sur mesure pour hôtels, restaurants, spas et commerces de Vichy. Design soigné, SEO intégré, réservation en ligne si besoin.',
        href: '/creation-de-site-internet/site-vitrine/',
        label: 'En savoir plus sur le site vitrine',
      },
      {
        title: 'SEO local Vichy',
        description:
          "Référencement naturel ciblé sur Vichy et la région Allier. Vos clients — touristes, locaux, professionnels — vous trouvent en premier sur Google.",
        href: '/strategie-digitale/referencement-seo/',
        label: 'En savoir plus sur le SEO',
      },
      {
        title: 'Google Ads Vichy',
        description:
          "Campagnes Google Ads saisonnières et géolocalisées sur Vichy. Idéal pour l'hôtellerie, la restauration et les commerces touristiques en période haute.",
        href: '/strategie-digitale/google-ads/',
        label: 'En savoir plus sur Google Ads',
      },
    ],
    arguments_: [
      {
        title: 'À 45 min de Vichy',
        detail:
          'Notre agence est basée à Gerzat, à moins de 45 minutes de Vichy. Déplacements faciles, réactivité maximale sur chaque étape de votre projet.',
      },
      {
        title: 'Expertise tourisme et hôtellerie',
        detail:
          'Vichy concentre une offre hôtelière, thermale et gastronomique unique en Auvergne. Nous créons des sites qui mettent en valeur cette singularité et génèrent des réservations.',
      },
      {
        title: '150+ clients locaux satisfaits',
        detail:
          "Plus de 150 TPE et PME d'Auvergne nous font confiance depuis 2022. Clermont-Ferrand, Riom, Issoire, Vichy — nous intervenons dans toute la région.",
      },
      {
        title: 'ROI mesurable',
        detail:
          'Positions Google suivies, trafic analysé, leads comptabilisés. Vous savez exactement ce que votre investissement digital vous rapporte, mois après mois.',
      },
    ],
  },
];

export function getVilleBySlug(slug: string): VilleData | undefined {
  return villes.find((v) => v.slug === slug);
}
