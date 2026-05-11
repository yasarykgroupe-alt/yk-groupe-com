import type { SeoFrontmatter } from '@lib/seo';

export interface ServiceItem {
  title: string;
  description: string;
  href: string;
  label?: string;
}

export interface ArgumentItem {
  title: string;
  detail: string;
}

export interface VilleVoisine {
  name: string;
  slug: string;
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
  voisines?: readonly VilleVoisine[];
}

export const villes: VilleData[] = [
  {
    slug: 'aubiere',
    name: 'Aubière',
    frontmatter: {
      title: 'Agence web Aubière : Création site & SEO | YK Groupe',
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
          name: 'Agence web à Aubière : création de site & SEO local',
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
              "PME de la zone commerciale, artisans, professions de santé, consultants, commerces : Aubière concentre un tissu économique très dense en bordure de Clermont-Ferrand. Nous accompagnons tous les profils de TPE et PME avec des solutions adaptées à chaque secteur d'activité.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Aubière ?',
            answer:
              'Nos sites vitrine démarrent à 590 €. Le tarif final dépend du nombre de pages, des fonctionnalités et du niveau de personnalisation graphique. Toutes nos offres incluent SEO on-page, responsive mobile, formulaire de contact sécurisé et 3 mois de suivi SEO. Devis gratuit sous 24h.',
          },
          {
            question: "Intervenez-vous pour les entreprises situées dans la zone universitaire et le Biopôle d'Aubière ?",
            answer:
              "Oui. La zone universitaire d'Aubière (Polytech Clermont, IUT, laboratoires de recherche) et le Biopôle accueillent de nombreuses entreprises innovantes et prestataires B2B. Nous créons des sites web adaptés à ces secteurs : présentation technique, recrutement, veille concurrentielle, des projets digitaux qui parlent à un public de professionnels et de décideurs.",
          },
          {
            question: "Le SEO local est-il efficace pour les entreprises qui ciblent à la fois Aubière et Clermont-Ferrand ?",
            answer:
              "C'est même la stratégie optimale. Aubière étant limitrophe de Clermont-Ferrand, une page bien optimisée sur 'agence web Aubière' capte les recherches locales d'Aubière tout en remontant sur les requêtes de la métropole. Nous travaillons un maillage de pages SEO qui couvre les deux communes, et les zones d'activités comme La Pardieu, Le Brézet et les secteurs universitaires.",
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les TPE et PME d'Aubière dans leur transformation digitale. Création de site internet, SEO local et Google Ads, à 15 min de chez vous, depuis Gerzat.",
    servicesSubheading: "entreprises d'Aubière",
    servicesDesc:
      "Aubière abrite un tissu économique dense et diversifié : zone universitaire (Polytech Clermont, IUT, laboratoires CNRS), Biopôle Clermont-Limagne, zone commerciale de la Plaine et nombreux artisans et commerçants de proximité. Nous créons des sites internet adaptés à chaque profil (du prestataire B2B technologique à la boutique de quartier) et pilotez votre visibilité Google pour capter les clients d'Aubière, Clermont-Ferrand et Cournon-d'Auvergne.",
    argumentsDesc:
      "Nous intervenons dans toute la zone Aubière, Clermont-Ferrand, Cournon-d'Auvergne, Chamalières et le Puy-de-Dôme. Agence de proximité, réactive et orientée résultats. Nos clients d'Aubière bénéficient du même niveau d'expertise que ceux de la métropole clermontoise, à deux pas de leurs bureaux.",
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
          "Plus de 150 TPE et PME d'Auvergne nous font confiance depuis 2022 : Clermont-Ferrand, Aubière, Gerzat, Cournon, Cébazat. Toute l'agglomération est notre terrain.",
      },
      {
        title: 'Résultats mesurables',
        detail:
          'Positions Google, trafic organique, taux de conversion : chaque indicateur est suivi et reporté mensuellement. Vous mesurez le retour concret de votre investissement digital.',
      },
    ],
    voisines: [
      { name: 'Royat', slug: 'royat' },
      { name: "Cournon-d'Auvergne", slug: 'cournon-dauvergne' },
      { name: 'Beaumont', slug: 'beaumont' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
  },
  {
    slug: 'chamalieres',
    name: 'Chamalières',
    frontmatter: {
      title: 'Agence web Chamalières (63400) — Création site & SEO | YK',
      description:
        "Chamalières : création site internet, SEO local et Google Ads pour professions libérales, commerces et PME. YK Groupe, agence digitale à Gerzat, à 20 min. Devis 24h.",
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
          name: 'Agence web à Chamalières : création de site & SEO local',
          description:
            "Création de site internet, SEO local et Google Ads pour professions libérales, commerces et PME de Chamalières et de la métropole clermontoise. YK Groupe, agence digitale à Gerzat.",
          areaServed: ['Chamalières', 'Royat', 'Beaumont', 'Ceyrat', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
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
              "Médecins, dentistes, avocats, notaires, kinésithérapeutes, opticiens, commerces de centre-ville, hôtels et établissements thermaux : Chamalières concentre une forte densité de professions libérales et de commerces premium. Nous adaptons chaque site à votre secteur d'activité et à votre clientèle.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Chamalières ?',
            answer:
              'Nos sites vitrine démarrent à 590 €. Le tarif final dépend du nombre de pages, des fonctionnalités (formulaires sécurisés, prise de rendez-vous Doctolib, galerie, blog) et du niveau de personnalisation graphique. Toutes nos offres incluent SEO on-page, responsive mobile, formulaire RGPD et 3 mois de suivi SEO. Devis gratuit sous 24h.',
          },
          {
            question: 'Quelles communes voisines de Chamalières couvrez-vous ?',
            answer:
              "YK Groupe intervient à Chamalières et dans les communes limitrophes : Royat, Beaumont, Ceyrat et l'ensemble de la métropole clermontoise ouest. Pour les professions libérales de Chamalières qui reçoivent des patients de Royat ou du centre de Clermont-Ferrand, nous optimisons votre référencement sur l'ensemble de cette zone de chalandise.",
          },
          {
            question: 'Comment se déroule un projet de site internet avec YK Groupe depuis Chamalières ?',
            answer:
              "Le projet se déroule en 5 étapes claires : (1) appel découverte gratuit de 30 min pour cadrer votre besoin, (2) devis détaillé sous 24h, (3) réunion de lancement à Chamalières ou en visio, (4) validations intermédiaires sans surprise, (5) mise en ligne et formation à la prise en main. Aucune compétence technique requise de votre côté.",
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les professions libérales, commerces et PME de Chamalières dans leur transformation digitale. Création de site internet, SEO local et Google Ads, à 20 min de chez vous, depuis Gerzat.",
    servicesSubheading: 'entreprises de Chamalières',
    servicesDesc:
      "Création de site internet, référencement SEO et campagnes Google Ads : une offre digitale premium pour les professions libérales, commerces et PME de Chamalières et de la métropole.",
    argumentsDesc:
      "Nous intervenons dans toute la zone Chamalières, Royat, Clermont-Ferrand, Beaumont et le Puy-de-Dôme. Agence de proximité, réactive et orientée résultats.",
    ctaCardStrong: 'Profession libérale, commerce ou PME à Chamalières ?',
    ctaCardBody:
      "88 % des patients et clients vérifient un professionnel sur Google avant de prendre rendez-vous. Un site internet soigné et un référencement local impeccable sont indispensables pour rester visible.",
    services: [
      {
        title: 'Création de site vitrine',
        description:
          "Site professionnel premium pour présenter votre activité à Chamalières et dans la métropole clermontoise. Design sur mesure, élégant et performant, adapté aux exigences des professions libérales.",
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
          "Notre agence est basée à Gerzat, à environ 20 minutes de Chamalières. Proximité, réactivité et déplacements simples : un suivi de projet fluide et toujours disponible.",
      },
      {
        title: 'Expertise professions libérales',
        detail:
          "Chamalières concentre une forte densité de médecins, avocats, notaires et professions de santé. Nous maîtrisons les codes de la communication premium et les contraintes RGPD/déontologiques propres à ces métiers.",
      },
      {
        title: '150+ clients satisfaits',
        detail:
          "Plus de 150 TPE, PME et professions libérales d'Auvergne nous font confiance depuis 2022 : Clermont-Ferrand, Chamalières, Royat, Aubière, Cournon-d'Auvergne. Toute la métropole.",
      },
      {
        title: 'Résultats mesurables',
        detail:
          'Positions Google, trafic organique, prises de rendez-vous, demandes de contact : chaque indicateur est suivi et reporté mensuellement. Vous mesurez le ROI réel de votre investissement digital.',
      },
    ],
    voisines: [
      { name: 'Royat', slug: 'royat' },
      { name: 'Beaumont', slug: 'beaumont' },
      { name: 'Ceyrat', slug: 'ceyrat' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
  },
  {
    slug: 'cournon-dauvergne',
    name: "Cournon-d'Auvergne",
    frontmatter: {
      title: "Agence web Cournon-d'Auvergne : Site & SEO | YK",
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
          name: "Agence web à Cournon-d'Auvergne : création de site & SEO local",
          description:
            "Création de site internet, SEO local et Google Ads pour les TPE/PME, commerces et artisans de Cournon-d'Auvergne et de l'agglomération clermontoise. YK Groupe, agence digitale à Gerzat.",
          areaServed: ["Cournon-d'Auvergne", 'Clermont-Ferrand', 'Pérignat-lès-Sarliève', 'Les Martres-d\'Artière', 'Lempdes', 'Aubière', 'Puy-de-Dôme', 'Auvergne'],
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
              "Commerces de centre-ville et de la Plaine, artisans, professions libérales, PME des zones d'activité, exposants de la Grande Halle d'Auvergne : Cournon-d'Auvergne réunit un tissu économique varié, de l'événementiel au commerce de proximité. Nous accompagnons tous les profils avec des solutions sur mesure.",
          },
          {
            question: "Quel est le tarif pour un site vitrine à Cournon-d'Auvergne ?",
            answer:
              "Nos sites vitrine démarrent à 590 €. Le tarif final dépend du nombre de pages, des fonctionnalités (formulaires, galerie, blog, réservation) et du niveau de personnalisation. Toutes nos offres incluent SEO on-page, responsive mobile, formulaire sécurisé et 3 mois de suivi SEO. Devis gratuit sous 24h.",
          },
          {
            question: "Accompagnez-vous les exposants et prestataires de la Grande Halle d'Auvergne ?",
            answer:
              "Oui. La Grande Halle d'Auvergne (Zénith, Polydome, parc des expositions) attire chaque année plus de 600 000 visiteurs et accueille des centaines d'exposants régionaux et nationaux. Nous créons des sites vitrine événementiels, des landing pages dédiées aux salons, et des campagnes Google Ads géociblées pour capter le trafic des événements. Idéal pour les artisans, restaurateurs et entreprises qui souhaitent rentabiliser leur présence sur les salons cournonnais.",
          },
          {
            question: "Le SEO local fonctionne-t-il pour les commerces de la zone de la Plaine et du centre-ville de Cournon ?",
            answer:
              "Absolument. La zone commerciale de la Plaine (Carrefour, Décathlon, Bricomarché, restaurants) et le centre-ville historique de Cournon-d'Auvergne ont des dynamiques de recherche distinctes. Nous travaillons des pages SEO ciblées sur 'commerce Cournon-d'Auvergne', 'restaurant Plaine de Cournon' ou 'artisan Cournon-d'Auvergne' selon votre activité. Les clients de Cournon, Aubière et Clermont-Ferrand vous trouvent en priorité, avant les chaînes nationales.",
          },
          {
            question: "Comment améliorer la visibilité de mon entreprise à Cournon sur Google Maps ?",
            answer:
              "Pour apparaître dans le Pack Local Google Maps sur des requêtes comme 'agence web Cournon-d'Auvergne' ou '[votre activité] Cournon', trois leviers sont indispensables : un Google Business Profile complet et actif (photos récentes, réponses aux avis, publications régulières), une page web optimisée avec Schema.org LocalBusiness pointant vers votre adresse à Cournon, et des citations cohérentes sur les annuaires locaux (Pagesjaunes, Kompass, annuaire Cournon). YK Groupe déploie ces trois leviers simultanément pour un positionnement durable.",
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les TPE, PME et commerces de Cournon-d'Auvergne dans leur transformation digitale. Création de site internet, SEO local et Google Ads, à 15 min de chez vous, depuis Gerzat.",
    servicesSubheading: "entreprises de Cournon-d'Auvergne",
    servicesDesc:
      "Cournon-d'Auvergne abrite un tissu économique varié et dense : la ZI Artière-Moissat avec ses PME industrielles et logistiques, la ZA du Brezet, les exposants de la Grande Halle d'Auvergne, et les commerces de proximité du centre-ville. Nous créons des sites internet adaptés à chaque profil — du sous-traitant industriel au commerce de détail — et pilotons votre référencement SEO pour capter les clients de Cournon, de Pérignat-lès-Sarliève, de Les Martres-d'Artière et de l'ensemble du bassin sud-est clermontois.",
    argumentsDesc:
      "Nous intervenons dans toute la zone Cournon-d'Auvergne, Aubière, Lempdes, Pérignat-lès-Sarliève et le Puy-de-Dôme. Agence de proximité, réactive et orientée résultats.",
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
    voisines: [
      { name: 'Aubière', slug: 'aubiere' },
      { name: 'Lempdes', slug: 'lempdes' },
      { name: 'Billom', slug: 'billom' },
      { name: 'Issoire', slug: 'issoire' },
    ],
  },
  {
    slug: 'issoire',
    name: 'Issoire',
    frontmatter: {
      title: 'Agence web Issoire (63500) — Création site & SEO | YK Groupe',
      description:
        'Issoire : création site internet professionnel, SEO local et Google Ads pour TPE/PME et sous-traitants industriels avec YK Groupe, agence digitale à Gerzat. Devis gratuit sous 24h.',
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
          name: 'Agence web à Issoire : création de site & SEO local',
          description:
            "Création de site internet, SEO local et Google Ads pour les TPE/PME, artisans et industriels d'Issoire et du bassin Puy-de-Dôme. YK Groupe, agence digitale à Gerzat.",
          areaServed: ['Issoire', 'Brioude', 'Sauxillanges', 'Brassac-les-Mines', 'La Roche-Blanche', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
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
              "Sous-traitants industriels, artisans du bâtiment, professions de santé, commerces de centre-ville, associations : nous accompagnons tous les profils de TPE et PME à Issoire. Notre expertise couvre aussi bien les secteurs industriels (Safran et équipementiers) que les commerces et services de proximité.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Issoire ?',
            answer:
              'Nos sites vitrine démarrent à 590 €. Le tarif varie selon le nombre de pages, les fonctionnalités et le niveau de personnalisation. Tous nos projets incluent le SEO on-page, la version mobile, le formulaire de contact sécurisé et 3 mois de suivi SEO. Devis gratuit sous 24h.',
          },
          {
            question: 'Quelles communes du bassin d’Issoire couvrez-vous ?',
            answer:
              "YK Groupe intervient à Issoire et dans les communes voisines : Brioude, Sauxillanges, Brassac-les-Mines, La Roche-Blanche, Le Breuil-sur-Couze et l'ensemble du sud du Puy-de-Dôme. Les réunions peuvent se tenir à Issoire ou en visioconférence selon vos préférences.",
          },
          {
            question: 'Comment se déroule un projet de site internet avec YK Groupe depuis Issoire ?',
            answer:
              "Le projet se déroule en 5 étapes claires : (1) appel découverte gratuit de 30 min pour cadrer votre besoin, (2) devis détaillé sous 24h, (3) réunion de lancement à Issoire ou en visio, (4) validations intermédiaires sans surprise, (5) mise en ligne et prise en main. Aucune compétence technique requise de votre côté.",
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les TPE, PME industrielles et artisans d'Issoire dans leur développement digital. Création de site internet, SEO local et Google Ads, résultats concrets, depuis Gerzat.",
    servicesSubheading: "entreprises d'Issoire",
    servicesDesc:
      "Création de site internet, référencement SEO et campagnes Google Ads : une offre digitale complète adaptée aux artisans, PME industrielles et commerces d'Issoire et du Puy-de-Dôme.",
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
          "Notre agence est basée à Gerzat, à environ 40 minutes d'Issoire. Proximité réelle, réactivité garantie : nous nous déplaçons dès que nécessaire.",
      },
      {
        title: 'Terrain industriel et artisanal',
        detail:
          "Issoire abrite un tissu industriel dense (Safran, équipementiers) et un artisanat riche. Nous connaissons ces marchés et adaptons chaque projet au secteur d'activité.",
      },
      {
        title: '150+ clients en Auvergne',
        detail:
          "Plus de 150 TPE et PME d'Auvergne nous font confiance. Clermont-Ferrand, Gerzat, Cournon, Issoire : nos réalisations couvrent tout le territoire.",
      },
      {
        title: 'Résultats mesurables',
        detail:
          "Tableau de bord SEO, rapports mensuels, positions Google suivies. Vous mesurez le retour sur investissement de chaque euro dépensé en digital.",
      },
    ],
    voisines: [
      { name: 'Brioude', slug: 'brioude' },
      { name: "Cournon-d'Auvergne", slug: 'cournon-dauvergne' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
  },
  {
    slug: 'riom',
    name: 'Riom',
    frontmatter: {
      title: 'Agence web Riom (63200) : Création site internet & SEO | YK Groupe',
      description:
        'Riom : création site internet professionnel, SEO local et Google Ads pour artisans, commerçants et PME avec YK Groupe, agence digitale à Gerzat. Devis gratuit sous 24h.',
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
          name: 'Agence web à Riom : création de site & SEO local',
          description:
            "Création de site internet, SEO local et Google Ads pour les artisans, commerçants et PME de Riom et du bassin clermontois. YK Groupe, agence digitale à Gerzat.",
          areaServed: ['Riom', 'Mozac', 'Ennezat', 'Châtel-Guyon', 'Volvic', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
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
              "Artisans, commerçants du centre-ville médiéval, professions libérales, PME industrielles, associations : nous travaillons avec tous les profils de TPE/PME à Riom et dans la région Auvergne. Notre portefeuille compte plus de 150 clients locaux avec des besoins très variés.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Riom ?',
            answer:
              'Nos sites vitrine démarrent à 590 € pour les structures simples. Le tarif final dépend du nombre de pages, des fonctionnalités souhaitées (formulaires, galerie, blog, réservation) et du niveau de personnalisation graphique. Devis gratuit et sans engagement sous 24h.',
          },
          {
            question: 'Quelles communes autour de Riom intervenez-vous ?',
            answer:
              "YK Groupe intervient à Riom et dans les communes voisines : Mozac, Ennezat, Châtel-Guyon, Volvic, Lempdes et l'ensemble du bassin nord de Clermont-Ferrand. Pour les projets plus éloignés (Vichy, Moulins), nous travaillons en visioconférence sans surcoût.",
          },
          {
            question: 'Comment se déroule un projet de site internet avec YK Groupe depuis Riom ?',
            answer:
              "Le projet se déroule en 5 étapes : (1) appel découverte gratuit de 30 min pour cadrer votre besoin, (2) devis détaillé sous 24h, (3) réunion de lancement à Riom ou en visio, (4) livrables intermédiaires pour validation, (5) mise en ligne et formation à la prise en main. Vous êtes impliqué à chaque étape clé, sans jargon technique.",
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les artisans, commerçants et PME de Riom dans leur transformation digitale. Création de site internet, SEO local et Google Ads, à 30 min de chez vous, depuis Gerzat.",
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
          "Nous connaissons le tissu économique de Riom, de Clermont-Ferrand et du Puy-de-Dôme. Artisans, commerces médiévaux, PME : nous comprenons vos clients.",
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
    voisines: [
      { name: 'Mozac', slug: 'mozac' },
      { name: 'Cébazat', slug: 'cebazat' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
  },
  {
    slug: 'thiers',
    name: 'Thiers',
    frontmatter: {
      title: 'Agence web Thiers : Création site & SEO | YK Groupe',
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
          name: 'Agence web à Thiers : création de site & SEO local',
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
              "Couteliers, artisans du patrimoine, PME de la zone industrielle, commerces touristiques, hébergements : nous accompagnons toutes les entreprises de Thiers. Notre expertise en e-commerce est particulièrement adaptée aux artisans qui souhaitent vendre leurs créations en ligne.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Thiers ?',
            answer:
              "Nos sites vitrine démarrent à 590 €. Un site e-commerce avec catalogue produits, paiement en ligne et gestion des commandes est tarifé à partir de 1 900 €. Tous les projets incluent SEO on-page, responsive mobile et 3 mois de suivi. Devis gratuit sous 24h.",
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les couteliers, artisans et PME de Thiers dans leur transformation digitale. Création de site internet, SEO local, e-commerce, à 40 min de chez vous, depuis Gerzat.",
    servicesSubheading: 'entreprises de Thiers',
    servicesDesc:
      "Coutellerie artisanale, tourisme patrimonial, PME industrielles : YK Groupe propose une offre digitale complète pour les entreprises de Thiers et du Puy-de-Dôme.",
    argumentsDesc:
      'Nous intervenons dans toute la zone Thiers, Ambert, Clermont-Ferrand et le Puy-de-Dôme. Agence de proximité, nous valorisons le savoir-faire artisanal auvergnat sur le web.',
    ctaCardStrong: 'Artisan coutelier ou commerçant à Thiers ?',
    ctaCardBody:
      "Votre savoir-faire mérite d'être visible en ligne, à l'échelle locale et nationale. Un site e-commerce bien référencé vous permet de vendre vos créations au-delà du Puy-de-Dôme.",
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
          "Positions SEO, trafic, leads, ventes en ligne : chaque indicateur est suivi et rapporté. Vous mesurez ce que le digital apporte à votre activité.",
      },
    ],
  },
  {
    slug: 'vichy',
    name: 'Vichy',
    frontmatter: {
      title: 'Agence web Vichy (03200) — Création site & SEO | YK Groupe',
      description:
        'Vichy : création site internet, SEO local et Google Ads pour hôtels thermaux, restaurants et commerces. YK Groupe, agence digitale Auvergne, à 45 min. Devis sous 24h.',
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
          name: 'Agence web à Vichy : création de site & SEO local',
          description:
            "Création de site internet, SEO local et Google Ads pour hôtels, restaurants, spas et commerces de Vichy et de l'Allier. YK Groupe, agence digitale à Gerzat.",
          areaServed: ['Vichy', 'Riom', 'Cusset', 'Bellerive-sur-Allier', 'Clermont-Ferrand', 'Allier', 'Auvergne'],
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
              "Hôtels thermaux, restaurants, spas, commerces de centre-ville, professions libérales, artisans, associations : nous accompagnons tous les secteurs actifs à Vichy. Notre connaissance du tourisme thermal et de l'hôtellerie nous permet de créer des sites qui convertissent les visiteurs en réservations.",
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Vichy ?',
            answer:
              'Nos sites vitrine démarrent à 590 €. Un site hôtel ou restaurant avec galerie, menus et système de réservation est tarifé sur devis selon les fonctionnalités. Tous nos projets incluent SEO on-page, responsive mobile, formulaire sécurisé et 3 mois de suivi SEO. Devis gratuit sous 24h.',
          },
          {
            question: 'Quelles communes du bassin vichyssois couvrez-vous ?',
            answer:
              "YK Groupe intervient à Vichy et dans les communes de l'agglomération : Cusset, Bellerive-sur-Allier, Abrest, Saint-Yorre et l'ensemble du bassin allier. Pour les établissements thermaux ou touristiques qui accueillent des visiteurs de toute la région, nous adaptons la stratégie SEO à votre zone de notoriété réelle.",
          },
          {
            question: "Comment se déroule la création d'un site internet avec YK Groupe depuis Vichy ?",
            answer:
              "Le projet se déroule en 5 étapes : (1) appel découverte gratuit de 30 min, (2) devis détaillé sous 24h, (3) réunion de lancement à Vichy ou en visio, (4) validations intermédiaires (maquette, contenu, fonctionnalités), (5) mise en ligne et formation à la prise en main. Vichy est à 45 min de notre agence : nous nous déplaçons sans surcoût.",
          },
        ],
      },
    },
    subtitle:
      "YK Groupe accompagne les hôtels, restaurants, spas et commerces de Vichy dans leur transformation digitale. Création de site internet, SEO local et Google Ads, à 45 min de chez vous, depuis Gerzat.",
    servicesSubheading: 'entreprises de Vichy',
    servicesDesc:
      "Hôtellerie thermale, gastronomie, commerces de centre-ville, artisans : YK Groupe crée des sites internet performants adaptés à chaque secteur d'activité à Vichy et dans l'Allier.",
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
          "Référencement naturel ciblé sur Vichy et la région Allier. Vos clients (touristes, locaux, professionnels) vous trouvent en premier sur Google.",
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
          "Plus de 150 TPE et PME d'Auvergne nous font confiance depuis 2022. Clermont-Ferrand, Riom, Issoire, Vichy : nous intervenons dans toute la région.",
      },
      {
        title: 'ROI mesurable',
        detail:
          'Positions Google suivies, trafic analysé, leads comptabilisés. Vous savez exactement ce que votre investissement digital vous rapporte, mois après mois.',
      },
    ],
    voisines: [
      { name: 'Riom', slug: 'riom' },
      { name: 'Thiers', slug: 'thiers' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
  },

  // ── Nouvelles villes ────────────────────────────────────────────

  {
    slug: 'gerzat',
    name: 'Gerzat',
    frontmatter: {
      title: 'Agence web Gerzat (63360) — Création site & SEO | YK Groupe',
      description:
        'YK Groupe est la seule agence web installée à Gerzat (63360). Création de site internet sur mesure, SEO local top 3 et Google Ads pour TPE/PME du Puy-de-Dôme. Devis gratuit sous 24h.',
      canonical: 'https://yk-groupe.com/agence-web-gerzat/',
      ogImage: '/og/default.jpg',
      keywords: [
        'agence web Gerzat',
        'création site internet Gerzat',
        'SEO Gerzat',
        'agence digitale Gerzat 63360',
        'référencement naturel Gerzat',
        'Google Ads Gerzat',
        'agence web Puy-de-Dôme',
        'création site Cébazat',
        'agence web Aulnat',
      ],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Gerzat', url: '/agence-web-gerzat/' },
        ],
        service: {
          name: 'Agence web à Gerzat : création de site internet & SEO local',
          description:
            'YK Groupe, seule agence web basée à Gerzat (63360). Création de site internet professionnel, référencement SEO local et campagnes Google Ads pour les TPE et PME de Gerzat, Cébazat, Aulnat, Mozac et du bassin clermontois.',
          areaServed: ['Gerzat', 'Clermont-Ferrand', 'Cébazat', 'Aulnat', 'Mozac', 'Cournon-d\'Auvergne', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'YK Groupe est-il vraiment basé à Gerzat ?',
            answer:
              'Oui, et c\'est unique sur le marché. Notre agence est installée à Gerzat (63360), au cœur du bassin clermontois. À la différence de certaines agences qui se présentent comme locales sans y avoir de bureau réel, nous intervenons chez vous en moins de 30 minutes. Rendez-vous sur place, suivi de projet de proximité, connaissance directe du tissu économique gerzatois.',
          },
          {
            question: 'Quel est le tarif pour un site internet à Gerzat ?',
            answer:
              'Nos sites vitrine démarrent à 590 € et nos sites e-commerce à 990 €. Ces tarifs incluent le design sur mesure, l\'optimisation SEO on-page, le responsive mobile, le formulaire de contact sécurisé (anti-spam Turnstile) et 3 mois de suivi SEO. Pas de frais cachés : devis fixe remis sous 24h. Le tarif est identique que vous soyez à Gerzat, Clermont-Ferrand ou dans le Puy-de-Dôme.',
          },
          {
            question: 'Quel est le délai pour créer un site internet pour mon entreprise à Gerzat ?',
            answer:
              'Un site vitrine standard est livré en 3 à 4 semaines. Un site e-commerce ou avec fonctionnalités avancées (prise de rendez-vous, catalogue produits, espace client) nécessite 5 à 8 semaines. Le planning détaillé est inclus dans le devis et rigoureusement tenu : aucun projet YK Groupe n\'a jamais été livré en retard.',
          },
          {
            question: 'Proposez-vous le référencement SEO pour les entreprises de Gerzat ?',
            answer:
              'C\'est l\'un de nos points forts. Nous optimisons votre visibilité sur les requêtes "votre métier + Gerzat" mais aussi sur l\'ensemble du bassin clermontois (Clermont-Ferrand, Cébazat, Aulnat, Mozac, Cournon). Nos clients Gerzat remontent en top 3 Google en moins de 4 mois sur leurs mots-clés stratégiques. Résultats suivis et reportés mensuellement.',
          },
          {
            question: 'Intervenez-vous aussi à Cébazat, Aulnat et dans les communes voisines de Gerzat ?',
            answer:
              'Absolument. Gerzat est au centre d\'un bassin économique qui inclut Cébazat (nord), Aulnat (zone aéroportuaire, ZI du Brézet), Mozac (Riom agglomération) et Clermont-Ferrand. Nous travaillons avec des entreprises de tout ce secteur. Nos pages SEO couvrent chaque commune pour maximiser votre visibilité locale sur toute la zone de chalandise.',
          },
          {
            question: 'Comment se déroule un projet web avec YK Groupe à Gerzat ?',
            answer:
              '4 étapes : (1) Devis gratuit sous 24h après votre demande. (2) Réunion de lancement chez vous ou en visioconférence (brief complet, recueil des contenus). (3) Maquette validée en 1 semaine, intégration et développement en 2 à 3 semaines. (4) Mise en ligne, formation à l\'administration et suivi SEO 3 mois inclus. Vous avez un interlocuteur unique, basé à Gerzat, joignable directement.',
          },
        ],
      },
    },
    subtitle:
      'YK Groupe est la seule agence web installée à Gerzat (63360). Création de site internet sur mesure, SEO local top 3 et Google Ads : votre partenaire digital de proximité dans le Puy-de-Dôme.',
    servicesSubheading: 'artisans, commerçants et PME de Gerzat',
    servicesDesc:
      'Gerzat (63360) concentre un tissu économique varié et en croissance : la Zone Artisanale des Entrepreneurs accueille des dizaines d\'ateliers d\'artisans et de prestataires BTP, la ZA des Volcans regroupe des entreprises industrielles et logistiques, et le tissu commercial de proximité (commerces rue Blaise Pascal, professions libérales, prestataires de services) reste très actif. La proximité de l\'aéroport Clermont-Ferrand Auvergne (Aulnat, 5 min) génère aussi une demande en services B2B spécifiques. Être la seule agence web localement implantée à Gerzat nous donne un avantage concret : nous connaissons vos clients, vos concurrents directs et les habitudes de recherche Google sur ce secteur. Résultat : des sites web qui convertissent et un SEO local qui génère des leads qualifiés dès les premiers mois.',
    argumentsDesc:
      'Basés à Gerzat depuis 2022, nous sommes vos voisins digitaux. Parmi nos clients gerzatois : un prestataire BTP de la ZA des Entrepreneurs qui a doublé ses demandes de devis en 4 mois grâce au SEO local, et un cabinet de kinésithérapie qui a rempli son agenda en 6 semaines après refonte du site. Nos clients du 63360 bénéficient d\'une réactivité unique (intervention sous 2h en urgence), d\'une connaissance fine du marché et d\'un suivi post-lancement sans intermédiaire. Contrairement aux agences parisiennes qui se positionnent sur "agence web Gerzat" sans présence réelle, YK Groupe est ancré dans votre commune.',
    ctaCardStrong: 'TPE ou PME à Gerzat ?',
    ctaCardBody:
      'Vos concurrents sur Clermont-Ferrand et les communes voisines investissent déjà dans leur visibilité Google. Un site professionnel et un SEO local bien calibré peuvent positionner votre entreprise en top 3 sur votre secteur d\'activité en moins de 4 mois.',
    services: [
      {
        title: 'Création de site internet à Gerzat',
        description:
          'Site vitrine ou e-commerce sur mesure, livré en 3 à 4 semaines. Design premium, Lighthouse 100/100, optimisation SEO on-page incluse. À partir de 590 €.',
        href: '/creation-de-site-internet/',
        label: 'En savoir plus sur la création de site',
      },
      {
        title: 'SEO local Gerzat & bassin clermontois',
        description:
          'Top 3 Google sur vos mots-clés stratégiques : "votre métier + Gerzat", "… Clermont-Ferrand", "… Cébazat". Audit SEO gratuit offert au démarrage.',
        href: '/strategie-digitale/referencement-seo/',
        label: 'En savoir plus sur le SEO local',
      },
      {
        title: 'Google Ads & visibilité immédiate',
        description:
          'Campagnes Search géolocalisées sur Gerzat, Clermont-Ferrand et le Puy-de-Dôme. Leads qualifiés dès la première semaine. Budget maîtrisé, ROI transparent.',
        href: '/strategie-digitale/google-ads/',
        label: 'En savoir plus sur Google Ads',
      },
    ],
    arguments_: [
      {
        title: 'La seule agence web à Gerzat',
        detail:
          'Physiquement installés à Gerzat (63360) depuis 2022. Pas un nom sur une liste d\'annuaires : une présence réelle, un interlocuteur joignable directement, des rendez-vous possibles chez vous.',
      },
      {
        title: 'Sites livrés en 3 à 4 semaines',
        detail:
          'Processus éprouvé sur 150+ projets. Devis fixe, délai respecté sans exception. Vous savez exactement ce que vous recevez et quand.',
      },
      {
        title: 'SEO local top 3 en moins de 4 mois',
        detail:
          'Nos clients de Gerzat et du Puy-de-Dôme remontent en top 3 Google sur leurs mots-clés locaux en 3 à 4 mois. Positions suivies et reportées chaque mois.',
      },
      {
        title: 'Réactivité sous 2h en urgence',
        detail:
          'Modification urgente, incident hébergement, question technique : notre équipe Gerzat répond sous 2h en heures ouvrées. Pas de ticket support anonyme.',
      },
    ],
    voisines: [
      { name: 'Cébazat', slug: 'cebazat' },
      { name: 'Aulnat', slug: 'aulnat' },
      { name: 'Mozac', slug: 'mozac' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
  },

  {
    slug: 'clermont-ferrand',
    name: 'Clermont-Ferrand',
    frontmatter: {
      title: 'Agence web Clermont-Ferrand : YK Groupe',
      description:
        'Agence web à Clermont-Ferrand : création de site, SEO, Google Ads. YK Groupe accompagne les TPE/PME auvergnates vers le top Google. Devis gratuit sous 24h.',
      canonical: 'https://yk-groupe.com/agence-web-clermont-ferrand/',
      ogImage: '/og/default.jpg',
      keywords: [
        'agence web Clermont-Ferrand',
        'création site Clermont-Ferrand',
        'SEO Clermont-Ferrand',
        'agence digitale 63000',
        'agence digitale Clermont-Ferrand',
        'création site internet Clermont-Ferrand',
        'référencement Clermont-Ferrand',
        'agence web 63',
      ],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Clermont-Ferrand', url: '/agence-web-clermont-ferrand/' },
        ],
        service: {
          name: 'Agence web à Clermont-Ferrand',
          description: 'Création de site internet, SEO local et Google Ads pour les TPE/PME de Clermont-Ferrand et d\'Auvergne.',
          areaServed: ['Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Pourquoi choisir YK Groupe comme agence web à Clermont-Ferrand ?',
            answer:
              'Basée à Gerzat, notre agence intervient quotidiennement à Clermont-Ferrand. 150+ clients locaux, Lighthouse 100/100, devis gratuit sous 24h : résultats prouvés.',
          },
          {
            question: 'Quel budget prévoir pour un site internet à Clermont-Ferrand ?',
            answer:
              'Un site vitrine professionnel démarre à partir de 590 €. Un e-commerce débute à 1 900 €. Chaque projet fait l\'objet d\'un devis personnalisé gratuit.',
          },
          {
            question: 'Combien de temps pour apparaître sur Google à Clermont-Ferrand ?',
            answer:
              'Avec notre SEO local, les premiers résultats sont visibles en 4 à 8 semaines. Top 3 sur les mots-clés ciblés en 3 à 6 mois selon la concurrence.',
          },
          {
            question: 'Intervenez-vous pour des clients à Clermont-Ferrand uniquement ?',
            answer:
              'Non, nous couvrons tout le Puy-de-Dôme et l\'Auvergne. Clermont-Ferrand est notre principale zone d\'intervention, mais nous travaillons avec des clients dans toute la région.',
          },
          {
            question: 'Travaillez-vous avec des entreprises des zones d\'activités clermontoises comme La Pardieu ou le Brezet ?',
            answer:
              'Oui, c\'est une partie importante de notre clientèle. La ZAC de La Pardieu, la ZI du Brezet et les Carmes concentrent de nombreuses PME, prestataires B2B et activités tertiaires. Nous créons des sites web orientés génération de leads professionnels pour ces secteurs, avec des stratégies SEO ciblant les décideurs locaux et les prescripteurs du bassin clermontois.',
          },
          {
            question: 'Comment YK Groupe se différencie des autres agences web de Clermont-Ferrand ?',
            answer:
              'Trois différences concrètes : (1) Transparence tarifaire totale, notre grille de prix est publique sur /tarifs/, ce qu\'aucun concurrent local n\'affiche. (2) Estimateur interactif, obtenez une estimation de projet en 3 minutes sans RDV. (3) Lighthouse 100/100 garanti, chaque site livré est audité et certifié avant mise en ligne. Nous ne promettons que ce que nous livrons, vérifiable et mesuré.',
          },
        ],
      },
    },
    subtitle:
      'L\'agence web de référence en Auvergne, à votre service à Clermont-Ferrand. Sites performants, SEO local, Google Ads : votre croissance digitale commence ici, depuis Gerzat à 15 min.',
    servicesSubheading: 'entreprises clermontoises',
    servicesDesc:
      'Clermont-Ferrand (63000) est notre principal terrain d\'action. De la ZAC de La Pardieu — pôle économique tertiaire qui concentre les sièges régionaux (BNP Paribas, SNCF, AXA) — au Brezet et sa zone industrielle (ateliers mécaniques, fournisseurs Michelin), nous connaissons chaque quartier et chaque secteur d\'activité. La capitale auvergnate accueille les sièges de Michelin, CHU Gabriel-Montpied, Limagrain (4e semencier mondial), l\'Université Clermont Auvergne et l\'IFMA : un écosystème de 150 000 habitants actifs avec une forte demande en services B2B et B2C numériques. Nos clients clermontois vont des artisans du quartier des Carmes aux PME de Royat-lès-Clermont en passant par les professions libérales du quartier Saint-Jacques. Chaque site est conçu pour capter le trafic local sur Google et convertir les visiteurs en clients, pas seulement en impressions.',
    argumentsDesc:
      'Choisir YK Groupe à Clermont-Ferrand c\'est travailler avec une agence ancrée localement depuis Gerzat (15 min du centre). Parmi nos clients clermontois : un cabinet d\'architecture du quartier Saint-Jacques qui a triplé ses demandes de devis en 5 mois, un restaurant de la place de Jaude qui a atteint le Pack Local Google en 3 mois, et une PME de La Pardieu dont le site génère 12 leads qualifiés/mois. Résultats mesurés, rapportés, améliorés chaque mois.',
    ctaCardStrong: 'Top agence web à Clermont-Ferrand',
    ctaCardBody:
      '150+ clients auvergnats nous font confiance. Rejoignez-les et faites passer votre activité au niveau supérieur grâce à un site internet qui performe vraiment.',
    services: [
      {
        title: 'Création de site internet',
        description:
          'Site vitrine ou boutique en ligne, responsive, Lighthouse 100/100, livré clé en main en 3 à 5 semaines.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'SEO Clermont-Ferrand',
        description:
          'Audit SEO offert, stratégie mots-clés locaux, optimisation technique : top 3 Google garanti contractuellement.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Google Ads Clermont-Ferrand',
        description:
          'Campagnes publicitaires pilotées au ROI. Pas de budget gaspillé : uniquement des leads qualifiés pour votre secteur.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Expert du marché clermontois',
        detail:
          'Nous connaissons vos concurrents locaux, vos clients cibles et les spécificités du marché de Clermont-Ferrand. Une longueur d\'avance dès le départ.',
      },
      {
        title: 'Lighthouse 100/100 garanti',
        detail:
          'Chaque site livré score 100 en Performance, Accessibilité, SEO et Best Practices Lighthouse. C\'est notre standard, pas une option.',
      },
      {
        title: 'Résultats SEO en 3 mois',
        detail:
          'Nos stratégies SEO locales placent vos pages en top 3 Google sur "votre métier + Clermont-Ferrand" en moins de 6 mois.',
      },
      {
        title: 'Devis gratuit sous 24h',
        detail:
          'Envoyez votre demande ce soir, recevez un devis complet et personnalisé demain matin. Pas d\'engagement, pas de frais cachés.',
      },
    ],
    voisines: [
      { name: 'Gerzat', slug: 'gerzat' },
      { name: 'Aubière', slug: 'aubiere' },
      { name: 'Chamalières', slug: 'chamalieres' },
      { name: 'Cournon-d\'Auvergne', slug: 'cournon-dauvergne' },
    ],
  },

  {
    slug: 'beaumont',
    name: 'Beaumont',
    frontmatter: {
      title: 'Agence web à Beaumont (63) : YK Groupe',
      description:
        'Agence web à Beaumont : création de site internet, SEO local et Google Ads pour les entreprises du Puy-de-Dôme. YK Groupe, résultats prouvés. Devis gratuit.',
      canonical: 'https://yk-groupe.com/agence-web-beaumont/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Beaumont', 'création site Beaumont 63', 'SEO Beaumont Puy-de-Dôme'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Beaumont', url: '/agence-web-beaumont/' },
        ],
        service: {
          name: 'Agence web à Beaumont',
          description: 'Création de site internet, SEO local et Google Ads pour les entreprises de Beaumont et du Puy-de-Dôme.',
          areaServed: ['Beaumont', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'YK Groupe intervient-il à Beaumont dans le Puy-de-Dôme ?',
            answer:
              'Oui, nous accompagnons les entreprises de Beaumont (63110) et des communes voisines. Rendez-vous sur place ou en visioconférence selon votre préférence.',
          },
          {
            question: 'Quel type de site internet pouvez-vous créer pour mon entreprise à Beaumont ?',
            answer:
              'Vitrine, e-commerce, portfolio ou landing page : nous créons tous types de sites, adaptés à votre secteur et optimisés pour Google.',
          },
          {
            question: 'Combien coûte un site vitrine pour une PME à Beaumont ?',
            answer:
              'Nos sites vitrines professionnels démarrent à 590 €, tout compris (design, développement, SEO de base, hébergement). Devis gratuit sous 24h.',
          },
          {
            question: 'Comment améliorer le référencement de mon site à Beaumont ?',
            answer:
              'Nous réalisons un audit SEO complet de votre site existant, puis mettons en œuvre une stratégie locale ciblée sur Beaumont, Clermont-Ferrand et le 63.',
          },
        ],
      },
    },
    subtitle:
      'YK Groupe vous accompagne à Beaumont pour votre projet digital. Site internet rapide, SEO local efficace et Google Ads rentable : expertise Auvergne à votre service.',
    servicesSubheading: 'entreprises de Beaumont',
    servicesDesc:
      'Commune résidentielle et commerciale au sud de Clermont-Ferrand, Beaumont mérite une stratégie digitale locale. Nous la concevons pour vous, clé en main.',
    argumentsDesc:
      'Notre agence de Gerzat intervient à Beaumont et dans tout le Puy-de-Dôme. Proximité, réactivité et expertise technique au même tarif qu\'à Clermont-Ferrand.',
    ctaCardStrong: 'Votre site internet à Beaumont, prêt en 3 semaines',
    ctaCardBody:
      'Devis gratuit sous 24h, accompagnement personnalisé, résultats visibles rapidement. Commencez maintenant.',
    services: [
      {
        title: 'Création de site internet',
        description: 'Site vitrine ou e-commerce livré en 3 à 5 semaines, optimisé mobile et SEO.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'Référencement SEO local',
        description: 'Visibilité Google sur Beaumont, Clermont-Ferrand et le Puy-de-Dôme. Résultats mesurables.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Campagnes Google Ads',
        description: 'Publicité ciblée sur votre zone de chalandise. Budget maîtrisé, ROI maximum.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Proximité Beaumont / Clermont',
        detail:
          'Notre agence est à quelques minutes de Beaumont. Intervention rapide, réunions sur place possibles.',
      },
      {
        title: 'Sites mobile-first ultra-rapides',
        detail:
          'Chaque site livré charge en moins d\'une seconde sur mobile. Performance = meilleur classement Google.',
      },
      {
        title: 'SEO local ciblé 63',
        detail:
          'Mots-clés "votre métier + Beaumont / Clermont-Ferrand" optimisés pour dominer la concurrence locale.',
      },
      {
        title: '150+ clients satisfaits en Auvergne',
        detail:
          'Notre référence locale parle d\'elle-même. Rejoignez le réseau d\'entreprises qui nous font confiance dans le Puy-de-Dôme.',
      },
    ],
  },

  {
    slug: 'ceyrat',
    name: 'Ceyrat',
    frontmatter: {
      title: 'Agence web à Ceyrat (63) : YK Groupe',
      description:
        'Agence web à Ceyrat : création site internet, SEO et Google Ads pour TPE/PME du Puy-de-Dôme. Expertise locale, Lighthouse 100/100. Devis gratuit sous 24h.',
      canonical: 'https://yk-groupe.com/agence-web-ceyrat/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Ceyrat', 'création site Ceyrat 63', 'SEO Ceyrat', 'agence digitale Ceyrat'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Ceyrat', url: '/agence-web-ceyrat/' },
        ],
        service: {
          name: 'Agence web à Ceyrat',
          description: 'Création de site internet, SEO local et Google Ads pour les entreprises de Ceyrat et du Puy-de-Dôme.',
          areaServed: ['Ceyrat', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Pouvez-vous créer un site internet pour mon entreprise à Ceyrat ?',
            answer:
              'Bien sûr ! Nous intervenons à Ceyrat (63122) et dans toutes les communes du Puy-de-Dôme. Devis gratuit sous 24h, livraison en 3 à 5 semaines.',
          },
          {
            question: 'Quel est le coût d\'un site e-commerce pour une boutique à Ceyrat ?',
            answer:
              'Un site e-commerce professionnel démarre à 1 900 € chez YK Groupe. Paiement en ligne, gestion des stocks, livraison : tout est inclus dans notre offre sur-mesure.',
          },
          {
            question: 'Le SEO est-il efficace pour les entreprises situées à Ceyrat ?',
            answer:
              'Absolument. Le SEO local vous positionne sur "votre activité + Ceyrat / Clermont-Ferrand". Vos clients vous trouvent avant vos concurrents.',
          },
          {
            question: 'Proposez-vous un suivi après la mise en ligne du site à Ceyrat ?',
            answer:
              'Oui, nous assurons la maintenance, les mises à jour de sécurité et le suivi mensuel des performances SEO. Votre site reste performant dans la durée.',
          },
        ],
      },
    },
    subtitle:
      'Agence web à portée de Ceyrat : sites internet rapides, SEO local et publicité Google pour propulser votre activité sur la première page des résultats.',
    servicesSubheading: 'entreprises de Ceyrat',
    servicesDesc:
      'Ceyrat est une commune dynamique du sud clermontois. Nous créons des sites internet qui mettent en valeur votre savoir-faire auprès de vos clients locaux et au-delà.',
    argumentsDesc:
      'Réactivité, expertise technique et connaissance du marché local : c\'est ce que YK Groupe apporte aux entreprises de Ceyrat et du Puy-de-Dôme.',
    ctaCardStrong: 'Votre agence web partenaire à Ceyrat',
    ctaCardBody:
      'Création de site, SEO ou Google Ads : nous bâtissons votre présence digitale locale avec rigueur et transparence.',
    services: [
      {
        title: 'Site internet professionnel',
        description: 'Design soigné, chargement ultra-rapide, référencement intégré. Livré en 3 semaines.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'SEO local Ceyrat & 63',
        description: 'Audit gratuit, stratégie sur-mesure, top Google sur vos mots-clés locaux.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Google Ads rentable',
        description: 'Campagnes pilotées au résultat, budget optimisé, leads qualifiés pour votre secteur.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Intervention rapide dans le 63',
        detail:
          'Basés à Gerzat, nous sommes à moins de 20 minutes de Ceyrat. Rendez-vous sur place ou en visioconférence, à votre convenance.',
      },
      {
        title: 'Performance Lighthouse garantie',
        detail:
          '100/100 en Performance, SEO, Accessibilité et Best Practices sur chaque site livré. Aucun compromis sur la qualité.',
      },
      {
        title: 'Stratégie SEO locale sur-mesure',
        detail:
          'Mots-clés Ceyrat et alentours, fiches Google Business Profile optimisées, backlinks locaux : une stratégie complète.',
      },
      {
        title: 'Transparence totale',
        detail:
          'Devis fixe, pas de surcoût caché, reporting mensuel accessible. Vous savez toujours où en est votre projet.',
      },
    ],
  },

  {
    slug: 'royat',
    name: 'Royat',
    frontmatter: {
      title: 'Agence web Royat (63130) — Création site & SEO tourisme | YK Groupe',
      description:
        'Royat (63130) : création de site internet pour hôtels thermaux, spas et commerces. SEO local, Google Ads saisonnier. YK Groupe, agence Auvergne à 15 min. Devis gratuit 24h.',
      canonical: 'https://yk-groupe.com/agence-web-royat/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Royat', 'création site Royat 63130', 'SEO Royat', 'site internet établissement thermal Royat', 'agence web Chamalières'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Royat', url: '/agence-web-royat/' },
        ],
        service: {
          name: 'Agence web à Royat',
          description: 'Création de site internet pour hôtels, spas et établissements thermaux à Royat. SEO tourisme et Google Ads saisonnier.',
          areaServed: ['Royat', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Pouvez-vous créer un site internet pour un établissement thermal ou spa à Royat ?',
            answer:
              'Oui, nous avons une expertise dans les secteurs bien-être, hôtellerie et tourisme. Nous créons des sites élégants avec réservation en ligne pour les établissements de Royat.',
          },
          {
            question: 'Quel est le délai de création d\'un site internet à Royat ?',
            answer:
              'Comptez 3 à 5 semaines pour un site vitrine, 6 à 10 semaines pour un e-commerce ou un site avec réservation en ligne. Devis précis sous 24h.',
          },
          {
            question: 'Le SEO est-il utile pour une activité touristique à Royat ?',
            answer:
              'Indispensable. Le SEO local et le SEO saisonnier permettent d\'attirer des visiteurs à la recherche de cures, spas et hébergements à Royat tout au long de l\'année.',
          },
          {
            question: 'Proposez-vous des sites multilingues pour les touristes étrangers à Royat ?',
            answer:
              'Oui, nous pouvons intégrer une version anglaise ou bilingue de votre site pour attirer une clientèle internationale curiste ou touristique.',
          },
          {
            question: 'Un site internet peut-il aider à remplir un planning de cures ou de soins à Royat ?',
            answer:
              "Oui, c'est même l'un des cas d'usage les plus rentables que nous traitons à Royat. Les curistes et les touristes recherchent 'cure thermale Royat', 'spa Clermont-Ferrand', 'hôtel Royat Puy-de-Dôme' sur Google avant de réserver. Un site rapide, bien référencé, avec un module de réservation ou un lien vers votre agenda en ligne peut multiplier vos réservations directes — sans commission d'intermédiaire. Devis gratuit sous 24h.",
          },
          {
            question: 'Quelles communes proches de Royat desservez-vous ?',
            answer:
              "YK Groupe accompagne les professionnels de Royat et des communes limitrophes : Chamalières, Beaumont, Ceyrat, Orcines et l'ensemble de la métropole clermontoise ouest. Pour les établissements thermaux ou les hôtels de Royat qui accueillent une clientèle de Chamalières ou du centre de Clermont-Ferrand, nous optimisons votre référencement sur l'ensemble de cette zone de chalandise — pas seulement sur 'Royat'.",
          },
        ],
      },
    },
    subtitle:
      'Royat (63130), ville thermale et touristique du Puy-de-Dôme, mérite une vitrine digitale à la hauteur. YK Groupe crée des sites haut de gamme pour vos établissements locaux.',
    servicesSubheading: 'professionnels de Royat',
    servicesDesc:
      'De l\'établissement thermal à l\'hôtel boutique, nous concevons des sites internet élégants et performants pour mettre en valeur l\'offre touristique et bien-être de Royat.',
    argumentsDesc:
      'Expertise sectorielle (tourisme, bien-être, restauration), SEO local et international, site avec réservation en ligne : YK Groupe est l\'agence web adaptée aux activités de Royat.',
    ctaCardStrong: 'Un site à la hauteur de Royat',
    ctaCardBody:
      'Ville thermale de prestige, vos clients méritent un site internet élégant et performant. Nous le créons pour vous en 3 semaines.',
    services: [
      {
        title: 'Site vitrine premium',
        description:
          'Design soigné, photos optimisées, réservation en ligne. Idéal pour hôtels, spas et établissements thermaux de Royat.',
        href: '/creation-de-site-internet/site-vitrine/',
      },
      {
        title: 'SEO tourisme & bien-être',
        description:
          'Positionnement sur les requêtes "cure Royat", "spa Clermont", "hôtel Puy-de-Dôme". Trafic qualifié garanti.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Google Ads saisonnier',
        description:
          'Campagnes adaptées aux saisons thermales. Vous remplissez votre planning avant même la saison.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Spécialiste tourisme & bien-être',
        detail:
          'Nous connaissons les attentes des clients de Royat : réservation en ligne, galerie photo soignée, avis Google valorisés.',
      },
      {
        title: 'Site responsive haut de gamme',
        detail:
          'Un design premium qui reflète la qualité de vos prestations. Vos visiteurs sont convaincus avant même de vous appeler.',
      },
      {
        title: 'SEO saisonnier maîtrisé',
        detail:
          'Optimisation du calendrier SEO pour maximiser votre visibilité avant les grandes saisons thermales et estivales.',
      },
      {
        title: 'Proximité géographique',
        detail:
          'À 15 minutes de Royat, notre équipe peut vous rencontrer sur place pour un brief complet de votre projet.',
      },
    ],
    voisines: [
      { name: 'Chamalières', slug: 'chamalieres' },
      { name: 'Beaumont', slug: 'beaumont' },
      { name: 'Ceyrat', slug: 'ceyrat' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
  },

  {
    slug: 'pont-du-chateau',
    name: 'Pont-du-Château',
    frontmatter: {
      title: 'Agence web Pont-du-Château (63) : YK Groupe',
      description:
        'Agence web à Pont-du-Château : création site internet, SEO et Google Ads pour TPE/PME du 63. Expertise locale Auvergne, devis gratuit sous 24h.',
      canonical: 'https://yk-groupe.com/agence-web-pont-du-chateau/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Pont-du-Château', 'création site 63430', 'SEO Pont-du-Château'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Pont-du-Château', url: '/agence-web-pont-du-chateau/' },
        ],
        service: {
          name: 'Agence web à Pont-du-Château',
          description: 'Création de site internet, SEO local et Google Ads pour les entreprises de Pont-du-Château et du Puy-de-Dôme.',
          areaServed: ['Pont-du-Château', 'Clermont-Ferrand', 'Lempdes', 'Aulnat', 'Gerzat', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Intervenez-vous à Pont-du-Château pour la création de sites internet ?',
            answer:
              'Oui, nous accompagnons les entreprises de Pont-du-Château (63430) et de l\'agglomération clermontoise. Rendez-vous sur place ou en visio selon votre préférence.',
          },
          {
            question: 'Quel est le prix d\'un site internet pour une PME à Pont-du-Château ?',
            answer:
              'Nos offres démarrent à 590 € pour un site vitrine professionnel jusqu\'à 5 pages, et 1 300 € pour un site complet avec blog. Chaque projet fait l\'objet d\'un devis personnalisé gratuit, sans engagement.',
          },
          {
            question: 'Pouvez-vous améliorer le référencement de mon site existant à Pont-du-Château ?',
            answer:
              'Absolument. Nous réalisons un audit SEO complet (technique, on-page, SEO local) et mettons en œuvre les corrections pour améliorer votre positionnement sur Pont-du-Château, Lempdes et l\'agglomération. Résultats visibles en 6 à 12 semaines.',
          },
          {
            question: 'Proposez-vous la gestion des réseaux sociaux pour les entreprises de Pont-du-Château ?',
            answer:
              'Oui, notre service de community management couvre Facebook, Instagram et LinkedIn. Nous créons les contenus, gérons votre présence sociale et pouvons lancer des campagnes publicitaires ciblées sur Pont-du-Château et l\'agglomération clermontoise.',
          },
          {
            question: 'Pont-du-Château est-il bien couvert par votre zone d\'intervention ?',
            answer:
              'Oui. Pont-du-Château (63430) fait partie de l\'agglomération Clermont Auvergne Métropole, à moins de 15 km de notre agence à Gerzat. Nous intervenons régulièrement auprès des PME industrielles, des artisans et des commerces de la zone d\'activités de la Plaine et du centre-bourg. Les communes voisines — Lempdes, Aulnat, Gerzat — sont également couvertes.',
          },
          {
            question: 'Pourquoi les entreprises de Pont-du-Château ont-elles intérêt à soigner leur SEO local ?',
            answer:
              'Pont-du-Château est un pôle secondaire à l\'est de Clermont-Ferrand avec un tissu d\'entreprises industrielles, artisanales et commerciales dense. La concurrence SEO y est moins intense qu\'en centre-ville : il est souvent possible d\'atteindre le top 3 Google sur "votre activité + Pont-du-Château" en moins de 3 mois, là où il faudrait 6 à 12 mois sur des requêtes clermontoise centrales.',
          },
        ],
      },
    },
    voisines: [
      { name: 'Lempdes', slug: 'lempdes' },
      { name: 'Aulnat', slug: 'aulnat' },
      { name: 'Gerzat', slug: 'gerzat' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
    subtitle:
      'Pont-du-Château (63430), commune dynamique à l\'est de Clermont-Ferrand : YK Groupe crée votre site internet et pilote votre stratégie digitale pour attirer plus de clients locaux.',
    servicesSubheading: 'entreprises de Pont-du-Château',
    servicesDesc:
      'PME industrielles, commerces, artisans : nous créons des sites internet adaptés à chaque secteur d\'activité présent à Pont-du-Château et dans l\'agglomération.',
    argumentsDesc:
      'Notre agence Auvergne livre des sites performants, mesurables et évolutifs. Pont-du-Château bénéficie des mêmes standards qualité que nos clients clermontois.',
    ctaCardStrong: 'Votre agence web à proximité de Pont-du-Château',
    ctaCardBody:
      'Création de site ou SEO, nous répondons sous 24h. Votre projet digital démarre quand vous le décidez.',
    services: [
      {
        title: 'Création de site internet',
        description: 'Site vitrine ou e-commerce, optimisé mobile et performance. Livraison en 3 à 5 semaines.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'SEO local & technique',
        description:
          'Audit offert, stratégie mots-clés locaux, top Google sur Pont-du-Château et alentours.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Réseaux sociaux',
        description:
          'Community management, création de contenus, publicité sociale : votre marque partout où sont vos clients.',
        href: '/strategie-digitale/reseaux-sociaux/',
      },
    ],
    arguments_: [
      {
        title: 'Connaissance du marché local',
        detail:
          'Nous connaissons le tissu économique de Pont-du-Château : PME industrielles, commerces de centre-ville, artisans. Une stratégie adaptée à chaque profil.',
      },
      {
        title: 'Sites à Lighthouse 100',
        detail:
          'Performance maximale garantie. Votre site charge instantanément, Google le récompense avec de meilleures positions.',
      },
      {
        title: 'SEO qui performe en 63',
        detail:
          'Stratégie locale avec mots-clés "votre activité + Pont-du-Château / Clermont-Ferrand". Résultats visibles en moins de 3 mois.',
      },
      {
        title: 'Accompagnement dans la durée',
        detail:
          'Maintenance, évolutions, nouveaux contenus : nous restons partenaires de votre croissance digitale au fil des mois.',
      },
    ],
  },

  {
    slug: 'lempdes',
    name: 'Lempdes',
    frontmatter: {
      title: 'Agence web à Lempdes (63) : YK Groupe',
      description:
        'Agence web à Lempdes : création site internet, SEO local et Google Ads pour les entreprises du Puy-de-Dôme. Devis gratuit sous 24h, expertise Auvergne.',
      canonical: 'https://yk-groupe.com/agence-web-lempdes/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Lempdes', 'création site Lempdes 63', 'SEO Lempdes', 'site internet 63370'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Lempdes', url: '/agence-web-lempdes/' },
        ],
        service: {
          name: 'Agence web à Lempdes',
          description: 'Création de site internet, SEO local et Google Ads pour les entreprises de Lempdes et de l\'agglomération clermontoise.',
          areaServed: ['Lempdes', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Créez-vous des sites internet pour les entreprises de Lempdes ?',
            answer:
              'Oui, nous travaillons avec de nombreuses entreprises de Lempdes (63370) et de l\'agglomération clermontoise. Devis gratuit sous 24h.',
          },
          {
            question: 'Quel type de site internet me conseillez-vous pour mon activité à Lempdes ?',
            answer:
              'Tout dépend de votre secteur et de vos objectifs. Après un brief gratuit, nous vous recommandons la solution la plus adaptée : vitrine, e-commerce ou landing page.',
          },
          {
            question: 'Combien de temps dure la création d\'un site à Lempdes ?',
            answer:
              'Un site vitrine est livré en 3 à 5 semaines. Un site e-commerce ou sur-mesure nécessite 6 à 10 semaines. Vous êtes informé à chaque étape.',
          },
          {
            question: 'Proposez-vous un accompagnement SEO pour les commerces de Lempdes ?',
            answer:
              'Oui. Notre stratégie SEO locale cible les recherches "votre activité + Lempdes / Clermont-Ferrand" pour vous apporter des clients qualifiés chaque mois.',
          },
        ],
      },
    },
    subtitle:
      'YK Groupe accompagne les entreprises de Lempdes dans leur transformation digitale. Site internet performant, SEO local, Google Ads : votre croissance en ligne démarre ici.',
    servicesSubheading: 'entreprises de Lempdes',
    servicesDesc:
      'Lempdes, commune de l\'est de l\'agglomération clermontoise : nous créons des sites web qui attirent vos clients locaux et les convertissent en contacts qualifiés.',
    argumentsDesc:
      'YK Groupe apporte à Lempdes la même qualité d\'exécution qu\'à Clermont-Ferrand : sites ultra-rapides, SEO efficace et accompagnement personnalisé.',
    ctaCardStrong: 'Votre partenaire digital à Lempdes',
    ctaCardBody:
      'Créons ensemble votre présence en ligne. Devis gratuit sous 24h, livraison rapide, résultats mesurables.',
    services: [
      {
        title: 'Création de site internet',
        description:
          'Site vitrine ou boutique en ligne, responsive, Lighthouse 100/100. Livraison clé en main.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'Référencement SEO',
        description:
          'Top Google sur "votre métier + Lempdes / Clermont". Audit gratuit, stratégie sur-mesure.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Google Ads local',
        description:
          'Publicité ciblée sur votre zone de chalandise. Leads qualifiés, budget maîtrisé.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Réactivité agence locale',
        detail:
          'À quelques kilomètres de Lempdes, nous intervenons rapidement. Rendez-vous sur place ou en visio selon votre préférence.',
      },
      {
        title: 'Site livré en 3 semaines',
        detail:
          'Notre processus éprouvé sur 150+ projets garantit une livraison rapide et sans surprises. Devis fixe tenu.',
      },
      {
        title: 'SEO locale qui convertit',
        detail:
          'Nos clients Lempdes et environs reçoivent des contacts qualifiés dès les premiers mois. Résultats documentés et partagés.',
      },
      {
        title: 'Support dédié post-lancement',
        detail:
          'Votre site est lancé, mais notre accompagnement continue. Mises à jour, évolutions, support technique : tout est inclus dans nos forfaits.',
      },
    ],
  },

  {
    slug: 'aulnat',
    name: 'Aulnat',
    frontmatter: {
      title: 'Agence web Aulnat (63510) — Création site, SEO & Ads | YK Groupe',
      description:
        'Agence web à Aulnat (63510) : création site internet, SEO local et Google Ads pour les entreprises de la zone aéroportuaire, ZI du Brézet et agglomération clermontoise. Devis gratuit sous 24h.',
      canonical: 'https://yk-groupe.com/agence-web-aulnat/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Aulnat', 'création site Aulnat 63510', 'SEO Aulnat', 'agence digitale zone aéroportuaire clermont', 'site internet ZI Brézet', 'agence web 63510'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Aulnat', url: '/agence-web-aulnat/' },
        ],
        service: {
          name: 'Agence web à Aulnat (63510)',
          description: 'Création de site internet, SEO local et Google Ads pour les entreprises d\'Aulnat — zone aéroportuaire, ZI du Brézet et agglomération clermontoise.',
          areaServed: ['Aulnat', 'Clermont-Ferrand', 'Gerzat', 'Lempdes', 'Cournon-d\'Auvergne', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Pouvez-vous créer un site internet pour une entreprise basée à Aulnat ?',
            answer:
              'Oui, nous accompagnons les entreprises d\'Aulnat (63510), notamment celles liées aux activités de la zone aéroportuaire Clermont-Ferrand Auvergne, de la ZI du Brézet et de l\'agglomération clermontoise. Rendez-vous sur place ou en visio selon votre préférence.',
          },
          {
            question: 'Quels secteurs d\'activité servez-vous à Aulnat ?',
            answer:
              'Transport aérien et logistique, maintenance aéronautique, commerce, artisanat, services aux entreprises : nous créons des sites internet adaptés à chaque secteur présent à Aulnat et dans le 63. Notre connaissance de la ZI du Brézet et de la zone aéroportuaire nous permet de cibler précisément vos prospects locaux.',
          },
          {
            question: 'Le SEO est-il pertinent pour les entreprises d\'Aulnat ?',
            answer:
              'Absolument. Les entreprises basées à Aulnat ont souvent une clientèle dans tout le bassin clermontois. Un bon référencement local vous positionne en tête de Google pour vos mots-clés métier sur Aulnat, Gerzat, Lempdes et Clermont-Ferrand. La concurrence SEO sur Aulnat est moins forte qu\'en centre de Clermont — idéal pour atteindre le top 3 rapidement.',
          },
          {
            question: 'Combien coûte un site internet professionnel à Aulnat ?',
            answer:
              'Nos sites vitrines démarrent à 590 €, les sites e-commerce à 1 900 €. Chaque projet fait l\'objet d\'un devis personnalisé gratuit sous 24h. Le délai de livraison est de 3 à 5 semaines pour un site vitrine standard.',
          },
          {
            question: 'Pourquoi choisir YK Groupe plutôt qu\'une agence de Clermont-Ferrand centre ?',
            answer:
              'Basés à Gerzat (2 km d\'Aulnat), nous connaissons parfaitement le tissu économique local : entreprises de la zone aéroportuaire, prestataires ZI du Brézet, artisans et commerces de l\'est clermontois. Proximité, réactivité et tarifs compétitifs — sans les frais d\'une grande agence du centre-ville.',
          },
          {
            question: 'Proposez-vous Google Ads pour les entreprises d\'Aulnat ?',
            answer:
              'Oui. Nous créons des campagnes Google Ads Search géolocalisées sur Aulnat, Clermont-Ferrand, Gerzat et Lempdes. Budget à partir de 200 €/mois de publicité. Résultats visibles dès la première semaine, rapport de conversions mensuel inclus.',
          },
        ],
      },
    },
    voisines: [
      { name: 'Gerzat', slug: 'gerzat' },
      { name: 'Lempdes', slug: 'lempdes' },
      { name: "Cournon-d'Auvergne", slug: 'cournon-dauvergne' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
    subtitle:
      'Aulnat (63510), porte d\'entrée de la zone aéroportuaire de Clermont-Ferrand : YK Groupe crée votre site internet et pilote votre SEO pour attirer plus de clients dans l\'agglomération clermontoise.',
    servicesSubheading: 'entreprises d\'Aulnat',
    servicesDesc:
      'Zone d\'activités, commerces, artisans et prestataires de services : nous concevons des sites internet qui génèrent des contacts qualifiés pour les entreprises d\'Aulnat.',
    argumentsDesc:
      'YK Groupe couvre toute l\'agglomération clermontoise. Les entreprises d\'Aulnat bénéficient des mêmes standards de qualité que nos clients clermont-ferrandais.',
    ctaCardStrong: 'Développez votre activité à Aulnat avec un site performant',
    ctaCardBody:
      'Devis gratuit sous 24h. Création, SEO ou publicité Google : votre projet démarre dès demain.',
    services: [
      {
        title: 'Création de site internet',
        description: 'Site vitrine ou e-commerce, optimisé mobile et Lighthouse 100/100. Livré en 3 semaines.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'SEO local Aulnat & 63',
        description: 'Positionnement Google sur vos mots-clés métier locaux. Audit gratuit inclus.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Google Ads rentable',
        description: 'Campagnes search géolocalisées. Leads qualifiés, zéro budget gaspillé.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Expertise agglomération clermontoise',
        detail:
          'Nous connaissons les zones d\'activités d\'Aulnat et leurs spécificités concurrentielles. Une stratégie adaptée à votre marché local.',
      },
      {
        title: 'Performance technique maximale',
        detail:
          'Lighthouse 100/100 sur chaque livraison. Google récompense les sites rapides avec de meilleures positions organiques.',
      },
      {
        title: 'SEO local efficace',
        detail:
          'Top 3 Google sur "votre activité + Aulnat / Clermont-Ferrand". Résultats visibles en 3 à 6 mois.',
      },
      {
        title: 'Devis fixe, délais tenus',
        detail:
          'Pas de surprise sur le prix, pas de dépassement de délai. Notre processus est rodé sur 150+ projets livrés.',
      },
    ],
  },

  {
    slug: 'cebazat',
    name: 'Cébazat',
    frontmatter: {
      title: 'Agence web à Cébazat (63) | YK Groupe',
      description:
        'Agence web à Cébazat : création site internet, SEO et Google Ads pour TPE/PME du Puy-de-Dôme. Agence locale Auvergne, Lighthouse 100/100. Devis gratuit.',
      canonical: 'https://yk-groupe.com/agence-web-cebazat/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Cébazat', 'création site Cébazat 63', 'SEO Cébazat', 'site internet 63118'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Cébazat', url: '/agence-web-cebazat/' },
        ],
        service: {
          name: 'Agence web à Cébazat',
          description: 'Création de site internet, SEO local et Google Ads pour les entreprises de Cébazat et du nord de l\'agglomération clermontoise.',
          areaServed: ['Cébazat', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Créez-vous des sites internet pour les entreprises de Cébazat ?',
            answer:
              'Oui, nous accompagnons les entreprises de Cébazat (63118) et du nord de l\'agglomération clermontoise. Devis gratuit sous 24h.',
          },
          {
            question: 'Quel est le délai de création d\'un site vitrine à Cébazat ?',
            answer:
              'Comptez 3 à 5 semaines pour un site vitrine professionnel complet, avec design sur-mesure et SEO de base intégré.',
          },
          {
            question: 'Pouvez-vous aider à développer la notoriété locale d\'une entreprise à Cébazat ?',
            answer:
              'Oui : SEO local, Google Business Profile, réseaux sociaux et Google Ads. Une stratégie 360° pour votre notoriété à Cébazat et dans le 63.',
          },
          {
            question: 'Mon site actuel est-il optimisé pour Google ? Pouvez-vous l\'auditer ?',
            answer:
              'Nous proposons un audit SEO gratuit de votre site existant. Rapport détaillé avec les axes d\'amélioration prioritaires pour Cébazat et alentours.',
          },
        ],
      },
    },
    subtitle:
      'YK Groupe crée votre site internet et pilote votre stratégie SEO à Cébazat. Expertise locale nord-agglomération, résultats mesurables, proximité garantie.',
    servicesSubheading: 'entreprises de Cébazat',
    servicesDesc:
      'Cébazat, au nord de Clermont-Ferrand, un tissu économique actif qui mérite une visibilité digitale à la hauteur. Nous créons les sites qui font la différence.',
    argumentsDesc:
      'Notre agence de Gerzat est votre voisine. Nous intervenons rapidement à Cébazat avec la même excellence que pour nos clients clermont-ferrandais.',
    ctaCardStrong: 'Votre site internet à Cébazat, prêt en 3 semaines',
    ctaCardBody:
      'Devis gratuit sous 24h. Votre site optimisé, rapide et bien référencé vous attend.',
    services: [
      {
        title: 'Site internet professionnel',
        description:
          'Vitrine ou e-commerce, mobile-first, Lighthouse 100/100, livré clé en main.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'SEO local nord-agglomération',
        description:
          'Audit SEO gratuit, stratégie Cébazat / Clermont-Ferrand, top Google sur vos requêtes clés.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Google Ads ciblé',
        description:
          'Campagnes géolocalisées sur votre zone de chalandise. ROI maîtrisé dès le lancement.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Agence voisine de Cébazat',
        detail:
          'Basés à Gerzat, nous sommes à moins de 10 minutes. Réunion sur place, disponibilité et réactivité maximales.',
      },
      {
        title: 'Sites ultra-rapides et accessibles',
        detail:
          'LCP < 1 seconde, Core Web Vitals verts, WCAG 2.1 AA : des standards qui favorisent votre référencement naturel.',
      },
      {
        title: 'Visibilité Google locale garantie',
        detail:
          'Mots-clés "votre activité + Cébazat / Clermont-Ferrand" optimisés. Vos concurrents ne savent pas encore ce qui les attend.',
      },
      {
        title: 'Support inclus 12 mois',
        detail:
          'Mises à jour de sécurité, petites modifications, suivi SEO mensuel : tout est inclus dans nos offres la première année.',
      },
    ],
  },

  {
    slug: 'mozac',
    name: 'Mozac',
    frontmatter: {
      title: 'Agence web à Mozac (63) | YK Groupe',
      description:
        'Agence web à Mozac : site internet, SEO et Google Ads pour les entreprises de Mozac et Riom. Expertise Puy-de-Dôme. Devis gratuit sous 24h.',
      canonical: 'https://yk-groupe.com/agence-web-mozac/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Mozac', 'création site Mozac 63', 'SEO Mozac', 'agence web 63200'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Mozac', url: '/agence-web-mozac/' },
        ],
        service: {
          name: 'Agence web à Mozac',
          description: 'Création de site internet, SEO local et Google Ads pour les entreprises de Mozac, Riom et du Puy-de-Dôme.',
          areaServed: ['Mozac', 'Riom', 'Clermont-Ferrand', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Intervenez-vous à Mozac pour la création de sites internet ?',
            answer:
              'Oui, nous accompagnons les entreprises de Mozac (63200) et du bassin riomois. Devis gratuit sous 24h, intervention sur place ou en visio.',
          },
          {
            question: 'Quel est le tarif d\'un site internet pour une TPE à Mozac ?',
            answer:
              'Nos sites vitrines professionnels démarrent à 590 € tout compris. Devis personnalisé gratuit adapté à votre activité et vos objectifs.',
          },
          {
            question: 'Le référencement SEO est-il utile pour une petite entreprise à Mozac ?',
            answer:
              'Oui. Le SEO local vous place en tête de Google sur "votre activité + Mozac / Riom / Clermont-Ferrand". Vos clients vous trouvent facilement.',
          },
          {
            question: 'Proposez-vous la refonte de site internet pour des entreprises de Mozac ?',
            answer:
              'Absolument. Nous analysons votre site actuel, identifions les points d\'amélioration et proposons une refonte complète ou partielle selon vos besoins.',
          },
          {
            question: 'Mozac est une petite commune, est-ce vraiment pertinent d\'avoir une page SEO dédiée ?',
            answer:
              'Très pertinent, et c\'est même un avantage compétitif. Les recherches "agence web Mozac" ou "création site Mozac" sont moins concurrentielles que pour Clermont-Ferrand, ce qui permet de se positionner en top 3 plus rapidement et pour moins cher. De plus, être visible à Mozac renforce votre autorité locale sur toute la zone Riom / bassin nord, où nos clients décrochent régulièrement des positions top 3 en moins de 4 mois.',
          },
          {
            question: 'Est-ce que YK Groupe intervient pour des artisans ou des commerçants installés dans la zone artisanale de Mozac ?',
            answer:
              'Oui. La zone artisanale et commerciale de Mozac concentre de nombreux artisans du bâtiment, prestataires de services et PME locales. Nous créons des sites vitrine adaptés à ces profils : rapides à livrer (3 à 4 semaines), optimisés pour Google et calibrés pour générer des contacts qualifiés sur Mozac, Riom, Châtel-Guyon et l\'ensemble du bassin nord.',
          },
        ],
      },
    },
    subtitle:
      'Mozac, aux portes de Riom. YK Groupe crée votre site internet et développe votre visibilité digitale dans le Puy-de-Dôme. Expertise locale, résultats mesurables.',
    servicesSubheading: 'entreprises de Mozac',
    servicesDesc:
      'Entre Riom et Clermont-Ferrand, Mozac bénéficie d\'une position stratégique. Nous créons des sites internet qui captent les recherches locales sur tout le bassin.',
    argumentsDesc:
      'YK Groupe intervient à Mozac et dans le bassin riomois avec la même rigueur qu\'à Clermont-Ferrand. Expertise SEO locale, sites performants, accompagnement durable.',
    ctaCardStrong: 'Votre partenaire digital à Mozac',
    ctaCardBody:
      'Création de site, SEO ou Google Ads : démarrons votre projet digital ensemble. Devis gratuit sous 24h.',
    services: [
      {
        title: 'Création de site internet',
        description:
          'Site vitrine ou boutique, mobile-first, Lighthouse 100/100. Livraison en 3 à 5 semaines.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'SEO local Mozac & Riom',
        description:
          'Positionnement top Google sur Mozac, Riom et Clermont-Ferrand. Audit SEO gratuit.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Google Ads local',
        description:
          'Campagnes géolocalisées sur votre zone. Budget optimisé, leads qualifiés chaque semaine.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Couverture Mozac, Riom et 63',
        detail:
          'Nous optimisons votre visibilité sur Mozac, Riom, Clermont-Ferrand et tout le Puy-de-Dôme. Un seul partenaire pour toute la région.',
      },
      {
        title: 'Sites rapides et bien référencés',
        detail:
          'Performance Lighthouse 100, Core Web Vitals verts : chaque critère technique joue en faveur de votre référencement naturel.',
      },
      {
        title: 'SEO local avec résultats',
        detail:
          'Nos clients du bassin riomois constatent des progressions Google en moins de 4 mois. Résultats documentés et partagés.',
      },
      {
        title: 'Accompagnement dans la durée',
        detail:
          'Maintenance, nouveaux contenus, rapports SEO mensuels : nous restons à vos côtés après la mise en ligne.',
      },
    ],
    voisines: [
      { name: 'Riom', slug: 'riom' },
      { name: 'Cébazat', slug: 'cebazat' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
  },

  {
    slug: 'ambert',
    name: 'Ambert',
    frontmatter: {
      title: 'Agence web à Ambert (63) | YK Groupe',
      description:
        'Agence web à Ambert : création de site internet, SEO local et Google Ads pour les entreprises du Livradois-Forez. Expertise Auvergne, devis gratuit sous 24h.',
      canonical: 'https://yk-groupe.com/agence-web-ambert/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Ambert', 'création site Ambert 63', 'SEO Ambert', 'agence digitale Livradois'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Ambert', url: '/agence-web-ambert/' },
        ],
        service: {
          name: 'Agence web à Ambert',
          description: 'Création de site internet, SEO local et Google Ads pour les entreprises d\'Ambert et du Livradois-Forez.',
          areaServed: ['Ambert', 'Livradois-Forez', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Créez-vous des sites internet pour des entreprises à Ambert dans le 63 ?',
            answer:
              'Oui, nous accompagnons les entreprises d\'Ambert (63600) et du Livradois-Forez. Travail à distance ou déplacement sur place selon votre préférence.',
          },
          {
            question: 'Est-ce que le SEO local fonctionne pour une petite ville comme Ambert ?',
            answer:
              'Oui, d\'autant plus que la concurrence y est moindre. Un bon SEO local vous place rapidement en tête de Google sur vos mots-clés à Ambert et en Livradois.',
          },
          {
            question: 'Pouvez-vous travailler à distance pour un client d\'Ambert ?',
            answer:
              'Absolument. Nous travaillons avec des clients dans tout le Puy-de-Dôme à distance. Visioconférence, partage d\'écran, validation en ligne : le processus est fluide.',
          },
          {
            question: 'Quel budget prévoir pour un site internet à Ambert ?',
            answer:
              'Nos offres démarrent à 590 € pour un site vitrine complet. Devis personnalisé gratuit sous 24h, sans engagement.',
          },
        ],
      },
    },
    subtitle:
      'YK Groupe accompagne les entreprises d\'Ambert et du Livradois-Forez dans leur développement digital. Site internet, SEO et Google Ads, travail à distance ou sur place.',
    servicesSubheading: 'entreprises d\'Ambert',
    servicesDesc:
      'Ambert et le Livradois, une région riche en savoir-faire artisanaux et industriels. Nous les mettons en valeur avec des sites web performants et un SEO local efficace.',
    argumentsDesc:
      'Dans le Livradois comme en plaine, YK Groupe offre des solutions digitales de qualité. Distance n\'est pas un obstacle quand le travail est bien organisé.',
    ctaCardStrong: 'Votre site internet depuis Ambert',
    ctaCardBody:
      'Tout se passe en ligne, simplement. Devis gratuit sous 24h, projet livré en 3 semaines, résultats Google dès 3 mois.',
    services: [
      {
        title: 'Création de site internet',
        description:
          'Site vitrine ou e-commerce, livré clé en main, optimisé SEO et mobile. Devis sous 24h.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'SEO local Ambert & Livradois',
        description:
          'Positionnement top Google sur "votre activité + Ambert". Faible concurrence = résultats rapides.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Google Ads géolocalisé',
        description:
          'Publicité ciblée sur Ambert et le Livradois-Forez. Budget maîtrisé, clients qualifiés.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Travail à distance rodé',
        detail:
          'Visio, partage d\'écran, livraisons en ligne : notre processus est pensé pour les clients éloignés. Aucun déplacement nécessaire.',
      },
      {
        title: 'SEO local très accessible',
        detail:
          'Sur Ambert, la concurrence digitale est faible. Vos pages montent rapidement en top Google, pour un coût inférieur aux grandes villes.',
      },
      {
        title: 'Site livré en 3 semaines',
        detail:
          'Notre méthode garantit une livraison rapide, quel que soit la localisation du client. Délais tenus, qualité constante.',
      },
      {
        title: 'Valorisation du savoir-faire local',
        detail:
          'Artisans, producteurs, commerçants du Livradois : nous créons des sites qui racontent votre histoire et valorisent votre terroir.',
      },
    ],
  },

  {
    slug: 'brioude',
    name: 'Brioude',
    frontmatter: {
      title: 'Agence web à Brioude (43) | YK Groupe',
      description:
        'Agence web à Brioude : site internet, SEO et Google Ads pour les entreprises de Haute-Loire. Expertise Auvergne, travail à distance. Devis gratuit.',
      canonical: 'https://yk-groupe.com/agence-web-brioude/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Brioude', 'création site Brioude 43', 'SEO Brioude', 'agence digitale Haute-Loire'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Brioude', url: '/agence-web-brioude/' },
        ],
        service: {
          name: 'Agence web à Brioude',
          description: 'Création de site internet, SEO local et Google Ads pour les entreprises de Brioude et de Haute-Loire.',
          areaServed: ['Brioude', 'Haute-Loire', 'Auvergne'],
        },
        faq: [
          {
            question: 'YK Groupe intervient-il à Brioude en Haute-Loire ?',
            answer:
              'Oui, nous étendons notre accompagnement aux entreprises de Brioude (43100) et de Haute-Loire. Travail à distance efficace ou déplacement sur demande.',
          },
          {
            question: 'Quel type de site internet créez-vous pour les entreprises de Brioude ?',
            answer:
              'Site vitrine, e-commerce, site avec prise de rendez-vous, catalogue en ligne : nous créons tous types de sites adaptés à votre secteur à Brioude.',
          },
          {
            question: 'Le SEO est-il compétitif à Brioude ?',
            answer:
              'La concurrence digitale est plus faible à Brioude qu\'à Clermont-Ferrand. C\'est une opportunité : vous pouvez rapidement dominer Google sur vos mots-clés locaux.',
          },
          {
            question: 'Proposez-vous Google Ads pour des entreprises de Brioude ?',
            answer:
              'Oui. Nous créons et gérons vos campagnes Google Ads ciblées sur Brioude, la Haute-Loire et la région Auvergne pour générer des leads qualifiés.',
          },
        ],
      },
    },
    subtitle:
      'YK Groupe accompagne les entreprises de Brioude et de Haute-Loire dans leur développement digital. Sites performants, SEO local et publicité Google, à distance.',
    servicesSubheading: 'entreprises de Brioude',
    servicesDesc:
      'Capitale du bassin brioude, ville commerçante et touristique : votre présence digitale doit être à la hauteur de votre territoire. Nous la créons pour vous.',
    argumentsDesc:
      'En Haute-Loire comme dans le Puy-de-Dôme, YK Groupe livre des sites performants et des stratégies SEO locales qui génèrent des résultats mesurables.',
    ctaCardStrong: 'Votre partenaire digital à Brioude',
    ctaCardBody:
      'Tout en ligne, sans déplacement obligatoire. Devis gratuit sous 24h, résultats Google dès 3 mois.',
    services: [
      {
        title: 'Création de site internet',
        description:
          'Site vitrine ou e-commerce, responsive, Lighthouse 100/100. Livraison clé en main sous 5 semaines.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'SEO local Brioude',
        description:
          'Top Google sur "votre activité + Brioude / Haute-Loire". Opportunité faible concurrence à saisir.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Google Ads Haute-Loire',
        description:
          'Publicité géolocalisée sur Brioude et alentours. Leads qualifiés, budget maîtrisé.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Faible concurrence digitale locale',
        detail:
          'À Brioude, peu d\'entreprises ont investi le digital. C\'est le moment idéal pour prendre une longueur d\'avance avec un site SEO-optimisé.',
      },
      {
        title: 'Expertise Auvergne-Rhône-Alpes',
        detail:
          'Nous intervenons dans le Puy-de-Dôme et la Haute-Loire. Un seul interlocuteur pour toute votre stratégie digitale régionale.',
      },
      {
        title: 'Travail à distance sans friction',
        detail:
          'Notre processus en ligne est fluide et transparent. Devis, maquettes, validation, livraison : tout se passe simplement depuis votre bureau.',
      },
      {
        title: 'ROI mesurable rapidement',
        detail:
          'Positions Google suivies, trafic documenté, leads comptabilisés. Vous voyez exactement le retour de votre investissement digital.',
      },
    ],
  },

  {
    slug: 'la-bourboule',
    name: 'La Bourboule',
    frontmatter: {
      title: 'Agence web La Bourboule (63) | YK Groupe',
      description:
        'Agence web à La Bourboule : création site internet hôtels, spas et commerce thermal. SEO local et Google Ads pour les professionnels du 63. Devis gratuit.',
      canonical: 'https://yk-groupe.com/agence-web-la-bourboule/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web La Bourboule', 'création site La Bourboule', 'SEO thermal Auvergne', 'site hôtel 63'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web La Bourboule', url: '/agence-web-la-bourboule/' },
        ],
        service: {
          name: 'Agence web à La Bourboule',
          description: 'Création de site internet pour hôtels, spas et établissements thermaux à La Bourboule. SEO tourisme et Google Ads saisonnier.',
          areaServed: ['La Bourboule', 'Mont-Dore', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Créez-vous des sites internet pour les établissements thermaux de La Bourboule ?',
            answer:
              'Oui, nous avons une expertise dans le secteur thermal, hôtelier et bien-être. Sites avec réservation en ligne, galerie, avis Google : tout est prévu.',
          },
          {
            question: 'Pouvez-vous aider un hôtel de La Bourboule à attirer plus de curistes en ligne ?',
            answer:
              'Absolument. SEO sur "cure La Bourboule", "hôtel cure Auvergne" + Google Ads saisonnier : une stratégie digitale complète pour remplir votre planning.',
          },
          {
            question: 'Proposez-vous des sites multilingues pour les clients étrangers à La Bourboule ?',
            answer:
              'Oui, nous intégrons des versions bilingues (français/anglais) pour attirer une clientèle internationale curiste ou touristique.',
          },
          {
            question: 'Quel budget pour un site internet d\'hôtel à La Bourboule ?',
            answer:
              'Un site hôtelier avec réservation en ligne démarre à 1 900 €. Devis personnalisé gratuit sous 24h selon vos besoins spécifiques.',
          },
        ],
      },
    },
    subtitle:
      'La Bourboule, ville thermale d\'Auvergne. YK Groupe crée des sites web qui attirent curistes et touristes. Réservation en ligne, SEO saisonnier, Google Ads ciblé.',
    servicesSubheading: 'établissements de La Bourboule',
    servicesDesc:
      'Hôtels, résidences thermales, restaurants, commerces de La Bourboule : nous créons des sites élégants et fonctionnels pour capter la clientèle touristique en ligne.',
    argumentsDesc:
      'Expertise sectorielle tourisme thermal, SEO saisonnier et réservation en ligne : YK Groupe est le partenaire digital des professionnels de La Bourboule.',
    ctaCardStrong: 'Remplissez votre planning grâce au digital',
    ctaCardBody:
      'Un site avec réservation en ligne + SEO saisonnier = plus de curistes et de touristes chaque saison. Commençons votre projet.',
    services: [
      {
        title: 'Site hôtelier & thermal',
        description:
          'Design premium, réservation en ligne, galerie photo optimisée. Idéal pour hôtels et résidences de cure à La Bourboule.',
        href: '/creation-de-site-internet/site-vitrine/',
      },
      {
        title: 'SEO tourisme & cure',
        description:
          'Positionnement sur "cure La Bourboule", "hôtel thermal Auvergne". Trafic qualifié toute l\'année.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Google Ads saisonnier',
        description:
          'Campagnes ciblées sur les saisons thermales. Remplissez vos disponibilités avant même l\'ouverture.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Spécialiste tourisme thermal',
        detail:
          'Réservation en ligne, calendrier disponibilités, galerie photos : nous savons ce qu\'attendent les curistes et comment les convaincre.',
      },
      {
        title: 'SEO saisonnier maîtrisé',
        detail:
          'Calendrier éditorial aligné sur les saisons thermales. Votre site est visible au bon moment, pour les bonnes requêtes.',
      },
      {
        title: 'Multilingue disponible',
        detail:
          'Version anglaise intégrée pour capter la clientèle étrangère. Plus de portée, plus de réservations.',
      },
      {
        title: 'Photos optimisées AVIF',
        detail:
          'Vos photos de La Bourboule au format moderne AVIF : qualité maximale, chargement ultra-rapide sur mobile.',
      },
    ],
  },

  {
    slug: 'saint-flour',
    name: 'Saint-Flour',
    frontmatter: {
      title: 'Agence web Saint-Flour (15) | YK Groupe',
      description:
        'Agence web à Saint-Flour : site internet, SEO et Google Ads pour les entreprises du Cantal. Expertise Auvergne, travail à distance. Devis gratuit.',
      canonical: 'https://yk-groupe.com/agence-web-saint-flour/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Saint-Flour', 'création site Saint-Flour 15', 'SEO Saint-Flour Cantal'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Saint-Flour', url: '/agence-web-saint-flour/' },
        ],
        service: {
          name: 'Agence web à Saint-Flour',
          description: 'Création de site internet, SEO local et e-commerce pour les entreprises de Saint-Flour et du Cantal.',
          areaServed: ['Saint-Flour', 'Cantal', 'Auvergne'],
        },
        faq: [
          {
            question: 'Intervenez-vous à Saint-Flour dans le Cantal ?',
            answer:
              'Oui, nous accompagnons les entreprises de Saint-Flour (15100) et du Cantal entièrement à distance. Visioconférence, partage d\'écran, validation en ligne, livraison numérique du site : tout est fluide et sans friction. Aucun déplacement nécessaire, mêmes résultats qu\'en présentiel.',
          },
          {
            question: 'Le SEO est-il pertinent pour une ville de la taille de Saint-Flour ?',
            answer:
              'Très pertinent. La faible concurrence digitale à Saint-Flour est un avantage considérable : là où une agence de Clermont-Ferrand mettrait 6 mois à atteindre le top 3, vos pages locales peuvent y arriver en 2 à 3 mois. Artisans, commerces, hôtels et professionnels de santé à Saint-Flour ont quasi-gratuitement le haut du SERP Google — il faut juste un site et une stratégie correctement optimisés.',
          },
          {
            question: 'Proposez-vous des sites e-commerce pour les producteurs du Cantal ?',
            answer:
              'Absolument. Fromage du Cantal AOP, truffade, charcuteries cantalaises, artisanat local et produits fermiers : nous créons des boutiques en ligne adaptées aux producteurs et artisans de Saint-Flour. Paiement sécurisé, gestion des commandes, click & collect, expédition : une boutique complète, simple à administrer, livrée en 4 à 6 semaines.',
          },
          {
            question: 'Quel est le tarif d\'un site vitrine pour une entreprise à Saint-Flour ?',
            answer:
              'Nos sites vitrines démarrent à 590 € (jusqu\'à 5 pages, design sur mesure, SEO on-page, responsive mobile). Les sites e-commerce démarrent à 1 900 €. Devis personnalisé gratuit sous 24h, adapté à votre activité et votre budget cantalien. Aucun frais de déplacement : tout se passe en ligne.',
          },
          {
            question: 'Saint-Flour est une ville touristique : le SEO est-il différent pour les hébergements et restaurants ?',
            answer:
              'Oui, le SEO touristique à Saint-Flour intègre une saisonnalité marquée (pic estival juin–août, événements comme la foire de la Saint-Flour). On cible des requêtes comme "hôtel Saint-Flour Cantal", "restaurant Saint-Flour", "gîte Planèze" et on optimise Google Business Profile avec photos, horaires saisonniers et menu structuré. Résultat : vous captez les voyageurs qui planifient leur séjour 2 à 6 semaines avant, sans dépendre des plateformes OTA.',
          },
          {
            question: 'Comment YK Groupe gère-t-il la communication digitale pour les acteurs économiques de Saint-Flour ?',
            answer:
              'Saint-Flour concentre des secteurs variés : commerces du centre historique, artisans de la Planèze, Intermarché et grandes surfaces en périphérie, prestataires de services aux collectivités. Nous créons des stratégies digitales sur mesure pour chaque profil : site vitrine local pour les artisans, boutique en ligne pour les producteurs, site institutionnel pour les associations professionnelles. Un seul interlocuteur, basé en Auvergne, qui comprend le marché cantal.',
          },
        ],
      },
    },
    subtitle:
      'YK Groupe accompagne les entreprises de Saint-Flour et du Cantal dans leur développement digital. Sites web performants, SEO local et e-commerce, entièrement à distance depuis Gerzat.',
    servicesSubheading: 'entreprises de Saint-Flour et du Cantal',
    servicesDesc:
      'Saint-Flour (15100), capitale du Cantal, concentre un tissu économique diversifié : commerces du centre historique médiéval (rue des Martyrs, place d\'Armes), artisans et prestataires de la Planèze de Saint-Flour, hôtels et restaurants liés au tourisme (la ville accueille 80 000 visiteurs/an), et une zone commerciale en périphérie (Leclerc, Intermarché). La concurrence digitale y est faible : la majorité des entreprises n\'ont pas de site optimisé SEO. C\'est une fenêtre d\'opportunité rare pour dominer Google sur vos mots-clés locaux avant que vos concurrents investissent dans leur présence en ligne.',
    argumentsDesc:
      'Dans le Cantal comme partout en Auvergne, YK Groupe livre des sites performants et des stratégies SEO qui génèrent des résultats mesurables. Tout se passe à distance, sans friction : devis en ligne, maquette validée en visio, livrables numériques. Vos concurrents de Saint-Flour n\'ont souvent pas encore franchi le cap du digital : c\'est maintenant qu\'il faut prendre de l\'avance.',
    ctaCardStrong: 'Votre partenaire digital à Saint-Flour',
    ctaCardBody:
      'La faible concurrence digitale en Cantal est une fenêtre limitée. Devis gratuit sous 24h, site livré en 3 à 4 semaines, top Google dès le 2e mois sur vos requêtes locales.',
    services: [
      {
        title: 'Création de site internet',
        description:
          'Site vitrine ou boutique en ligne, Lighthouse 100/100. Livraison clé en main depuis Gerzat.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'SEO local Saint-Flour & 15',
        description:
          'Faible concurrence = résultats rapides. Top Google sur vos requêtes locales dans le Cantal.',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'E-commerce producteurs',
        description:
          'Boutique en ligne pour vendre vos produits cantaliens partout en France. Simple à gérer.',
        href: '/creation-de-site-internet/site-e-commerce/',
      },
    ],
    arguments_: [
      {
        title: 'Opportunité faible concurrence',
        detail:
          'À Saint-Flour, peu d\'acteurs ont un site digital performant. Saisissez l\'avantage maintenant avec un site optimisé SEO.',
      },
      {
        title: 'E-commerce produits locaux',
        detail:
          'Fromage du Cantal, charcuterie, artisanat : nous créons des boutiques en ligne qui valorisent vos produits du terroir à l\'échelle nationale.',
      },
      {
        title: 'Travail 100% à distance',
        detail:
          'Visio, outils collaboratifs, livraisons en ligne : pas besoin de se déplacer. Efficacité maximale depuis votre bureau.',
      },
      {
        title: 'Résultats documentés',
        detail:
          'Positions Google suivies, trafic analysé, conversions mesurées. Vous voyez exactement ce que votre investissement génère.',
      },
    ],
    voisines: [
      { name: 'Issoire', slug: 'issoire' },
      { name: 'Brioude', slug: 'brioude' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
  },

  {
    slug: 'billom',
    name: 'Billom',
    frontmatter: {
      title: 'Agence web Billom (63160) — Création site & SEO | YK Groupe',
      description:
        'Billom (63160) : création site internet, SEO local et Google Ads pour artisans, commerçants et TPE du Billomois. Faible concurrence = top Google rapide. Devis gratuit 24h.',
      canonical: 'https://yk-groupe.com/agence-web-billom/',
      ogImage: '/og/default.jpg',
      keywords: ['agence web Billom', 'création site Billom 63160', 'SEO Billom', 'agence digitale Billomois', 'création site web Billom'],
      schema: {
        type: 'Service',
        breadcrumb: [
          { name: 'Accueil', url: '/' },
          { name: 'Agence web Billom', url: '/agence-web-billom/' },
        ],
        service: {
          name: 'Agence web à Billom',
          description: 'Création de site internet, SEO local et Google Ads pour les TPE/PME de Billom et du Billomois.',
          areaServed: ['Billom', 'Thiers', 'Ambert', 'Lempdes', 'Clermont-Ferrand', 'Billomois', 'Livradois-Forez', 'Puy-de-Dôme', 'Auvergne'],
        },
        faq: [
          {
            question: 'Créez-vous des sites internet pour les entreprises de Billom ?',
            answer:
              'Oui, nous accompagnons les entreprises de Billom (63160) et du Billomois. Devis gratuit sous 24h, intervention à distance ou sur place.',
          },
          {
            question: 'Le SEO est-il pertinent pour une petite ville comme Billom ?',
            answer:
              'Très pertinent. La faible concurrence digitale à Billom permet une montée rapide en tête de Google sur vos mots-clés locaux, pour un budget accessible.',
          },
          {
            question: 'Pouvez-vous créer un site internet pour un producteur ou un artisan à Billom ?',
            answer:
              'Absolument. Artisans, agriculteurs, commerçants, prestataires de services : nous créons des sites adaptés à chaque profil d\'activité à Billom.',
          },
          {
            question: 'Quel est le tarif pour un site vitrine à Billom ?',
            answer:
              'Nos sites vitrines professionnels démarrent à 590 € tout compris. Devis personnalisé gratuit sous 24h, sans engagement.',
          },
          {
            question: "Quelles entreprises du Billomois et de la zone Billom-Thiers accompagnez-vous ?",
            answer:
              "YK Groupe accompagne les entreprises du Billomois et du corridor Billom-Thiers : artisans des métiers d'art proches de Thiers (coutellerie, tabletterie), producteurs de la plaine de la Limagne (vignerons de Billom, maraîchers AOC), commerçants du centre-ville médiéval, prestataires de services locaux et TPE industrielles. La faible densité concurrentielle de cette zone permet une montée en tête de Google sur vos mots-clés locaux souvent en moins de 4 à 8 semaines.",
          },
          {
            question: 'Comment vous déplacez-vous jusqu\'à Billom pour un projet de site internet ?',
            answer:
              "Billom est à environ 40 minutes de notre agence à Gerzat (63360). Nous nous déplaçons sur place pour le brief initial et la présentation des maquettes. Les réunions de suivi se font en visioconférence pour plus d'efficacité. Vous pouvez aussi nous appeler directement au 06 35 06 10 66 — réponse garantie sous 24h, intervention possible la semaine même.",
          },
        ],
      },
    },
    subtitle:
      'Billom (63160), ville médiévale du Billomois — YK Groupe crée votre site internet et développe votre visibilité Google pour attirer plus de clients locaux et régionaux depuis Clermont-Ferrand.',
    servicesSubheading: 'entreprises de Billom et du Billomois',
    servicesDesc:
      "Billom est au carrefour entre la plaine de la Limagne et les premières pentes du Livradois-Forez. Artisans des métiers d'art, producteurs locaux (Billom est célèbre pour son ail et son vignoble AOC Côtes d'Auvergne), commerçants du centre médiéval, et PME de service — nous créons des sites internet qui valorisent chaque activité et attirent les clients de tout le Billomois, de Thiers et d'Ambert.",
    argumentsDesc:
      'YK Groupe intervient dans tout le Puy-de-Dôme, de Billom à Thiers et Ambert. Même rigueur, même qualité, même engagement que pour nos clients de Clermont-Ferrand.',
    ctaCardStrong: 'Votre site internet à Billom, prêt en 3 semaines',
    ctaCardBody:
      'Devis gratuit sous 24h, livraison rapide, résultats mesurables. Votre développement digital commence maintenant.',
    services: [
      {
        title: 'Création de site internet',
        description:
          'Site vitrine ou boutique en ligne, responsive, optimisé SEO et Lighthouse 100/100.',
        href: '/creation-de-site-internet/',
      },
      {
        title: 'SEO local Billom & 63',
        description:
          'Faible concurrence locale = résultats rapides. Top Google sur "votre activité + Billom".',
        href: '/strategie-digitale/referencement-seo/',
      },
      {
        title: 'Google Ads local',
        description:
          'Publicité ciblée sur Billom et le Billomois. Budget optimisé, leads qualifiés.',
        href: '/strategie-digitale/google-ads/',
      },
    ],
    arguments_: [
      {
        title: 'Opportunité SEO à saisir',
        detail:
          'À Billom, peu d\'entreprises ont un site digital performant. Soyez le premier de votre secteur en tête de Google.',
      },
      {
        title: 'Sites rapides et accessibles',
        detail:
          'LCP < 1 seconde, Core Web Vitals verts, mobile-first : des standards qui favorisent votre référencement naturel.',
      },
      {
        title: 'Valorisation de votre terroir',
        detail:
          'Artisans, producteurs, commerçants : nous créons des sites qui racontent votre histoire et valorisent le Billomois.',
      },
      {
        title: 'Accompagnement post-lancement',
        detail:
          'Maintenance, mises à jour, suivi SEO mensuel : nous restons votre partenaire digital bien après la mise en ligne.',
      },
    ],
    voisines: [
      { name: 'Thiers', slug: 'thiers' },
      { name: 'Ambert', slug: 'ambert' },
      { name: 'Issoire', slug: 'issoire' },
      { name: 'Clermont-Ferrand', slug: 'clermont-ferrand' },
    ],
  },
];

export function getVilleBySlug(slug: string): VilleData | undefined {
  return villes.find((v) => v.slug === slug);
}
